import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";

export const helloWorldSchema = z.object({
  titleText: z.string(),
  titleColor: z.string(),
  bgColor: z.string(),
});

type Props = z.infer<typeof helloWorldSchema>;

export const HelloWorld: React.FC<Props> = ({
  titleText,
  titleColor,
  bgColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    fps,
    frame,
    config: { damping: 200 },
  });

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const slideUp = interpolate(frame, [0, 40], [60, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) translateY(${slideUp}px)`,
          opacity,
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 96,
          fontWeight: 700,
          color: titleColor,
          textAlign: "center",
          padding: "0 80px",
          lineHeight: 1.2,
        }}
      >
        {titleText}
      </div>
    </AbsoluteFill>
  );
};
