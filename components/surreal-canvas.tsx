import { useMemo } from "react";

type ElementSpec = {
  id: string;
  size: number;
  top: string;
  left: string;
  blur: number;
  delay: number;
  hue: number;
  opacity: number;
};

const ELEMENT_COUNT = 18;

const randomSeed = (seed: number) => () => {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
};

const generateElements = (seed = 7): ElementSpec[] => {
  const rand = randomSeed(seed)();
  return Array.from({ length: ELEMENT_COUNT }, (_, idx) => {
    const size = 12 + rand() * 38;
    const top = `${rand() * 80 + 10}%`;
    const left = `${rand() * 80 + 10}%`;
    const blur = rand() * 14;
    const delay = rand() * 6;
    const hue = rand() * 360;
    const opacity = 0.25 + rand() * 0.35;
    return {
      id: `element-${idx}`,
      size,
      top,
      left,
      blur,
      delay,
      hue,
      opacity
    };
  });
};

export default function SurrealCanvas() {
  const elements = useMemo(() => generateElements(13), []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 stardust opacity-80" />
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute rounded-full mix-blend-screen animate-[drift_12s_ease-in-out_infinite]"
          style={{
            width: `${element.size}rem`,
            height: `${element.size}rem`,
            top: element.top,
            left: element.left,
            filter: `blur(${element.blur}px)`,
            animationDelay: `${element.delay}s`,
            background: `radial-gradient(circle at 30% 30%, hsla(${element.hue}, 85%, 72%, ${element.opacity}), transparent 70%)`
          }}
        />
      ))}
    </div>
  );
}
