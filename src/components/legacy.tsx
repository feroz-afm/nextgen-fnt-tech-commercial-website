/**
 * Wrapper for the earlier dark pages (shop, configurator, academy, admin). They keep their original
 * dark look inside the new light site; see the .legacy rules at the end of globals.css.
 */
export function Legacy({ children }: { children: React.ReactNode }) {
  return <div className="legacy">{children}</div>;
}
