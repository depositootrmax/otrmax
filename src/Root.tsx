import { Composition } from "remotion";
import { HelloWorld, helloWorldSchema } from "./compositions/HelloWorld";
import { TextAnimation } from "./compositions/TextAnimation";
import { LogoReveal } from "./compositions/LogoReveal";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={helloWorldSchema}
        defaultProps={{
          titleText: "Hola, Remotion!",
          titleColor: "#ffffff",
          bgColor: "#0f0f23",
        }}
      />
      <Composition
        id="TextAnimation"
        component={TextAnimation}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          text: "Tu texto aquí",
          color: "#00d4ff",
        }}
      />
      <Composition
        id="LogoReveal"
        component={LogoReveal}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          logoText: "OTRMAX",
          accentColor: "#ff6b6b",
        }}
      />
    </>
  );
};
