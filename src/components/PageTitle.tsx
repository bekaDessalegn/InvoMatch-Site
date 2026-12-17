import { useEffect } from "react";

const home = "InvoMatch: catch price changes before they hit your shelf";

/** Sets the browser tab title. index.html holds the same default for link previews. */
export function PageTitle({ children }: { children?: string }) {
  useEffect(() => {
    document.title = children ? `${children} | InvoMatch` : home;
  }, [children]);
  return null;
}
