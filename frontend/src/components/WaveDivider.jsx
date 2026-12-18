/**
 * Seamless full-bleed scalloped / wavy horizontal divider between atmospheric bands.
 * `fill` is the color of the bottom shape rising into the top background.
 * Use `bgClass` for the top zone's background (e.g., "bg-electric-grain", "bg-cream", "bg-indigo-grain").
 */
const WaveDivider = ({
  fill = "#FFFEF0",
  bgClass = "bg-electric-grain",
  variant = "scallop",
  flip = false,
  height = 36,
}) => {
  const path =
    variant === "zigzag"
      ? "M0,20 L40,6 L80,20 L120,6 L160,20 L200,6 L240,20 L280,6 L320,20 L360,6 L400,20 L440,6 L480,20 L520,6 L560,20 L600,6 L640,20 L680,6 L720,20 L760,6 L800,20 L840,6 L880,20 L920,6 L960,20 L1000,6 L1040,20 L1080,6 L1120,20 L1160,6 L1200,20 L1200,40 L0,40 Z"
      : "M0,20 C40,0 80,0 120,20 C160,40 200,40 240,20 C280,0 320,0 360,20 C400,40 440,40 480,20 C520,0 560,0 600,20 C640,40 680,40 720,20 C760,0 800,0 840,20 C880,40 920,40 960,20 C1000,0 1040,0 1080,20 C1120,40 1160,40 1200,20 L1200,40 L0,40 Z";

  return (
    <div
      className={`relative w-full overflow-hidden leading-none select-none ${bgClass} ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: `${height}px` }}
      >
        <path d={path} fill={fill} />
      </svg>
    </div>
  );
};

export default WaveDivider;
