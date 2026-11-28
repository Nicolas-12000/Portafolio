import * as runtime from "react/jsx-runtime";
import type { ReactNode } from "react";
import { mdxComponents } from "./mdx-components";

type MdxFn = (props: { components: typeof mdxComponents }) => ReactNode;

// Velite compila el MDX a una función; se evalúa en el servidor durante el build (SSG).
// Se llama como función (no como componente) para no crear un componente nuevo en cada render.
export function MdxContent({ code }: { code: string }) {
  const render: MdxFn = new Function(code)({ ...runtime }).default;
  return render({ components: mdxComponents });
}
