/** Wraps every page so it fades in on navigation (no motion when reduced motion is on). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-[pageIn_.5s_ease-out_both] motion-reduce:animate-none">{children}</div>;
}
