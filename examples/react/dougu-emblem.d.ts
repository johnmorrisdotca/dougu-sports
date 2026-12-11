import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  // biome-ignore lint/style/noNamespace: React declares its intrinsic elements in this namespace.
  namespace JSX {
    interface IntrinsicElements {
      "dougu-emblem": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { emblem?: string; size?: number | string; variant?: string; turnable?: boolean; autoplay?: boolean };
    }
  }
}
