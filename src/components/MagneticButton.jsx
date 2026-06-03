import { motion, useMotionValue, useSpring } from "framer-motion";

function MagneticButton({
  href,
  children,
  download = false,
  target,
  rel,
  size = "default",
  className = "",
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 160, damping: 18 });
  const springY = useSpring(y, { stiffness: 160, damping: 18 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const mouseX = event.clientX - rect.left - rect.width / 2;
    const mouseY = event.clientY - rect.top - rect.height / 2;

    x.set(mouseX * 0.25);
    y.set(mouseY * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeClass =
    size === "sm"
      ? "px-5 md:px-6 py-2.5 text-sm"
      : "px-10 md:px-14 py-4 md:py-5 text-base";

  return (
    <motion.a
      href={href}
      download={download}
      target={target}
      rel={rel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`liquid-glass inline-flex items-center justify-center rounded-full text-foreground transition-transform hover:scale-[1.03] ${sizeClass} ${className}`}
    >
      {children}
    </motion.a>
  );
}

export default MagneticButton;