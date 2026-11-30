"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefCallback,
} from "react";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { HOME_SECTION_IDS, type HomeSectionId } from "@/lib/home-sections";

// Una sección pasa a ser la activa cuando su tope cruza esta fracción del viewport:
// con el borde del header (88 px) el nav seguía marcando la anterior aunque ya se leyera la nueva.
const ACTIVATE_AT = 0.35;
// Piso en px: debe superar el scroll-mt más grande (about, 96 px) para que un clic lo deje activo.
const MIN_LINE = 224;

type Marker = { left: number; width: number };

type Ctx = {
  isHome: boolean;
  active: HomeSectionId;
  setHeaderEl: RefCallback<HTMLElement>;
  setTarget: (id: HomeSectionId, el: HTMLElement | null) => void;
  getTarget: (id: HomeSectionId) => HTMLElement | undefined;
};

const HeaderScrollSpyContext = createContext<Ctx | null>(null);

export function HeaderScrollSpyProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<HomeSectionId>("hero");
  const headerRef = useRef<HTMLElement | null>(null);
  const targetsRef = useRef<Partial<Record<HomeSectionId, HTMLElement>>>({});

  const setHeaderEl = useCallback<RefCallback<HTMLElement>>((el) => {
    headerRef.current = el;
  }, []);

  const setTarget = useCallback((id: HomeSectionId, el: HTMLElement | null) => {
    if (el) targetsRef.current[id] = el;
    else delete targetsRef.current[id];
  }, []);

  const getTarget = useCallback(
    (id: HomeSectionId) => targetsRef.current[id],
    [],
  );

  useEffect(() => {
    if (!isHome) return;

    const read = () => {
      let current: HomeSectionId = "hero";
      const line = Math.max(window.innerHeight * ACTIVATE_AT, MIN_LINE);
      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const scheduleRead = () => {
      read();
      window.setTimeout(read, 350);
    };

    read();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        read();
        ticking = false;
      });
    };

    const onHashChange = () => scheduleRead();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("scrollend", onScroll);

    if (window.location.hash) scheduleRead();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scrollend", onScroll);
    };
  }, [isHome]);

  const value = useMemo(
    () => ({
      isHome,
      active: isHome ? active : "hero",
      setHeaderEl,
      setTarget,
      getTarget,
    }),
    [isHome, active, setHeaderEl, setTarget, getTarget],
  );

  return (
    <HeaderScrollSpyContext.Provider value={value}>
      {children}
    </HeaderScrollSpyContext.Provider>
  );
}

function useHeaderScrollSpy() {
  const ctx = useContext(HeaderScrollSpyContext);
  if (!ctx) {
    throw new Error("HeaderScrollSpyProvider required");
  }
  return ctx;
}

export function useHeaderTarget(id: HomeSectionId) {
  const { setTarget } = useHeaderScrollSpy();
  return useCallback(
    (el: HTMLElement | null) => setTarget(id, el),
    [id, setTarget],
  );
}

export function useHeaderActiveSection() {
  return useHeaderScrollSpy();
}

/** `<header>` sticky con la línea activa en el borde inferior. */
export function HeaderRoot({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { isHome, active, setHeaderEl, getTarget } = useHeaderScrollSpy();
  const headerRef = useRef<HTMLElement | null>(null);
  const [marker, setMarker] = useState<Marker | null>(null);

  const setHeader = useCallback<RefCallback<HTMLElement>>(
    (el) => {
      headerRef.current = el;
      setHeaderEl(el);
    },
    [setHeaderEl],
  );

  const placeMarker = useCallback(() => {
    if (!isHome) {
      setMarker(null);
      return;
    }

    const navHidden = !window.matchMedia("(min-width: 1024px)").matches;
    if (navHidden && active !== "hero") {
      setMarker(null);
      return;
    }

    const header = headerRef.current;
    const target = getTarget(active);
    if (!header || !target) {
      setMarker(null);
      return;
    }

    const h = header.getBoundingClientRect();
    // Se mide el texto, no la caja: si el nombre se parte en dos líneas (móvil), la caja ocupa todo el ancho libre.
    const range = document.createRange();
    range.selectNodeContents(target);
    const t = range.getBoundingClientRect();
    setMarker({ left: t.left - h.left, width: t.width });
  }, [active, getTarget, isHome]);

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => placeMarker());
    return () => cancelAnimationFrame(frame);
  }, [placeMarker]);

  useEffect(() => {
    const onResize = () => placeMarker();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [placeMarker]);

  return (
    <header
      ref={setHeader}
      className={cn(
        "sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-[10px]",
        className,
      )}
    >
      {children}
      {marker && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-accent transition-[transform,width] duration-300 ease-brand motion-reduce:transition-none"
          style={{
            width: marker.width,
            transform: `translateX(${marker.left}px)`,
          }}
        />
      )}
    </header>
  );
}
