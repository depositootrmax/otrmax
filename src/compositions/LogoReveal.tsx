import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  logoText: string;
  accentColor: string;
};

export const LogoReveal: React.FC<Props> = ({ logoText, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineWidth = interpolate(frame, [10, 50], [0, 100], {
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = spring({
    fps,
    frame: frame - 40,
    config: { damping: 100, stiffness: 200 },
  });

  const glowOpacity = interpolate(frame, [70, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050505",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 24,
      }}
    >
      <div
        style={{
          width: `${lineWidth}%`,
          height: 3,
          backgroundColor: accentColor,
          boxShadow: `0 0 20px ${accentColor}`,
          borderRadius: 2,
        }}
      />
      <div
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 120,
          fontWeight: 900,
          letterSpacing: 20,
          color: "#ffffff",
          opacity: textOpacity,
          transform: `scale(${scale})`,
          textShadow: `0 0 ${40 * glowOpacity}px ${accentColor}`,
        }}
      >
        {logoText}
      </div>
      <div
        style={{
          width: `${lineWidth}%`,
          height: 3,
          backgroundColor: accentColor,
          boxShadow: `0 0 20px ${accentColor}`,
          borderRadius: 2,
        }}
      />
    </AbsoluteFill>
  );
};
