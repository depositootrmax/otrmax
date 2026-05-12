import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  text: string;
  color: string;
};

export const TextAnimation: React.FC<Props> = ({ text, color }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const chars = text.split("");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: "monospace",
          fontSize: 80,
          fontWeight: 900,
          letterSpacing: 8,
          display: "flex",
        }}
      >
        {chars.map((char, i) => {
          const delay = i * 3;
          const opacity = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const y = interpolate(frame, [delay, delay + 20], [40, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const exitOpacity = interpolate(
            frame,
            [durationInFrames - 30, durationInFrames - 10],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <span
              key={i}
              style={{
                color: char === " " ? "transparent" : color,
                opacity: opacity * exitOpacity,
                transform: `translateY(${y}px)`,
                display: "inline-block",
                minWidth: char === " " ? "0.5em" : undefined,
              }}
            >
              {char === " " ? " " : char}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
