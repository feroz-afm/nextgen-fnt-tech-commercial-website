/**
 * A small 3D object made only with CSS: a slowly turning glass cube carrying an icon, three floating orbs and a ring.
 * No script and no WebGL, so it costs almost nothing on every page. Stops in calm mode.
 */
export function Scene3D({ icon, className = "" }: { icon: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden className={`scene ${className}`} data-tilt="12">
      <span className="scene-ring" />
      <div className="scene-cube">
        <span className="face f-front">{icon}</span>
        <span className="face f-back">{icon}</span>
        <span className="face f-right">{icon}</span>
        <span className="face f-left">{icon}</span>
        <span className="face f-top" />
        <span className="face f-bottom" />
      </div>
      <span className="scene-orb o1" />
      <span className="scene-orb o2" />
      <span className="scene-orb o3" />
    </div>
  );
}
