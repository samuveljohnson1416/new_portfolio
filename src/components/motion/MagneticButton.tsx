import { useMotionPreference } from './useMotionPreference';
import { useEffect, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from 'framer-motion';

type MagneticButtonProps = HTMLMotionProps<'button'> & {
  children: ReactNode;
  maxDistance?: number;
};

const MagneticButton = ({
  children,
  className,
  maxDistance = 8,
  onBlur,
  onPointerLeave,
  onPointerDown,
  onPointerMove,
  ...buttonProps
}: MagneticButtonProps) => {
  const prefersReducedMotion = useMotionPreference();
  const [supportsFinePointer, setSupportsFinePointer] = useState(false);
  const xTarget = useMotionValue(0);
  const yTarget = useMotionValue(0);
  const spring = { stiffness: 460, damping: 22, mass: 0.3 };
  const x = useSpring(xTarget, spring);
  const y = useSpring(yTarget, spring);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updatePointerSupport = () => setSupportsFinePointer(mediaQuery.matches);

    updatePointerSupport();
    mediaQuery.addEventListener('change', updatePointerSupport);
    return () => mediaQuery.removeEventListener('change', updatePointerSupport);
  }, []);

  const resetOffset = () => { xTarget.set(0); yTarget.set(0); };
  const isEnabled = supportsFinePointer && !prefersReducedMotion;

  return (
    <motion.button
      {...buttonProps}
      className={className}
      style={{ ...buttonProps.style, x: isEnabled ? x : 0, y: isEnabled ? y : 0 }}
      transition={{ duration: 0.17, ease: 'easeInOut' }}
      whileHover={isEnabled ? { scale: 1.03 } : undefined}
      whileTap={prefersReducedMotion ? undefined : { scaleX: 1.02, scaleY: 0.93 }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.transformOrigin =
          (event.clientX - box.left) + 'px ' + (event.clientY - box.top) + 'px';
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (!isEnabled) return;

        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - (bounds.left + bounds.width / 2)) * 0.16;
        const y = (event.clientY - (bounds.top + bounds.height / 2)) * 0.16;

        const limit = Math.max(0.01, maxDistance);
        xTarget.set(limit * Math.tanh(x / limit));
        yTarget.set(limit * Math.tanh(y / limit));
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        resetOffset();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        resetOffset();
      }}
    >
      {children}
    </motion.button>
  );
};

export default MagneticButton;
