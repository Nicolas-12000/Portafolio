"use client";

import { HomeSectionLink } from "@/components/home/HomeSectionLink";
import {
  HOME_NAV_SECTION_IDS,
  type HomeNavSectionId,
} from "@/lib/home-sections";
import { useHeaderActiveSection, useHeaderTarget } from "./HeaderScrollSpy";

type Props = {
  ariaLabel: string;
  labels: Record<HomeNavSectionId, string>;
};

function NavLink({ id, label }: { id: HomeNavSectionId; label: string }) {
  const targetRef = useHeaderTarget(id);
  const { isHome, active } = useHeaderActiveSection();
  const current = isHome && active === id;

  return (
    <li>
      <HomeSectionLink
        ref={targetRef}
        section={id}
        className="text-small text-fg/80 transition-colors duration-300 ease-brand hover:text-fg"
        aria-current={current ? "location" : undefined}
      >
        {label}
      </HomeSectionLink>
    </li>
  );
}

export function HeaderMainNav({ ariaLabel, labels }: Props) {
  return (
    <nav aria-label={ariaLabel} className="hidden lg:block">
      <ul className="flex items-center gap-6 pr-4">
        {HOME_NAV_SECTION_IDS.map((id) => (
          <NavLink key={id} id={id} label={labels[id]} />
        ))}
      </ul>
    </nav>
  );
}
