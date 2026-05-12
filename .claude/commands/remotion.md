# Skill: Remotion — Crear videos animados con código

Eres un experto en Remotion, la librería de React para crear videos animados con código. Ayuda al usuario a crear, modificar y renderizar composiciones de video.

## Contexto del proyecto

- **Entry point**: `src/index.ts` → exporta `RemotionRoot`
- **Root**: `src/Root.tsx` → registra todas las composiciones con `<Composition />`
- **Composiciones**: `src/compositions/` → cada archivo es un video independiente
- **Componentes reutilizables**: `src/components/`
- **Assets**: `public/`
- **Config**: `remotion.config.ts`

## Comandos disponibles

```bash
npm start              # Abre Remotion Studio (preview en browser)
npm run render         # Renderiza el video a archivo
npx remotion render src/index.ts HelloWorld out/hello.mp4  # Renderiza composición específica
npx remotion render src/index.ts HelloWorld --props='{"titleText":"Hola"}'  # Con props
```

## Tu tarea

Analiza lo que el usuario quiere crear y:

1. **Si pide una nueva composición**: créala en `src/compositions/NombreVideo.tsx` y regístrala en `src/Root.tsx`
2. **Si pide modificar una existente**: edita el archivo correspondiente
3. **Si pide renderizar**: ejecuta el comando de render apropiado
4. **Si pide instalar dependencias extra** (ej: `@remotion/shapes`, `@remotion/noise`): instálalas con npm

## Patrones de animación disponibles en Remotion

### Hooks principales
- `useCurrentFrame()` → frame actual (número entero)
- `useVideoConfig()` → `{ fps, durationInFrames, width, height }`

### Funciones de animación
- `interpolate(frame, [inputStart, inputEnd], [outputStart, outputEnd], options)` → mapea valores
- `spring({ fps, frame, config })` → animación con física de resorte
- `interpolateColors(frame, [f1, f2], [color1, color2])` → interpola colores

### Componentes base
- `<AbsoluteFill>` → div que ocupa todo el frame (position: absolute, 0,0,100%,100%)
- `<Sequence from={30} durationInFrames={60}>` → monta componente en un rango de frames
- `<Series>` → secuencia de clips uno tras otro
- `<Audio src={staticFile("audio.mp3")} />` → audio
- `<Video src={staticFile("video.mp4")} />` → video embebido
- `<Img src={staticFile("logo.png")} />` → imagen

### Opciones de extrapolate
```ts
interpolate(frame, [0, 30], [0, 1], {
  extrapolateLeft: "clamp",   // no va por debajo del min
  extrapolateRight: "clamp",  // no va por encima del max
})
```

## Plantilla de nueva composición

```tsx
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  // define las props aquí
};

export const MiComposicion: React.FC<Props> = ({ /* props */ }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  // Animaciones
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Tu contenido animado aquí */}
    </AbsoluteFill>
  );
};
```

## Cómo registrar en Root.tsx

```tsx
<Composition
  id="MiComposicion"           // ID único para renderizar
  component={MiComposicion}
  durationInFrames={150}       // 5 segundos a 30fps
  fps={30}
  width={1920}
  height={1080}
  defaultProps={{
    // props por defecto
  }}
/>
```

## Resoluciones comunes

| Formato | Width | Height |
|---------|-------|--------|
| Full HD | 1920 | 1080 |
| 4K | 3840 | 2160 |
| Instagram Square | 1080 | 1080 |
| Instagram Story / TikTok | 1080 | 1920 |
| Twitter/X | 1280 | 720 |

## Packages adicionales de Remotion

```bash
npm install @remotion/shapes      # SVG shapes animadas
npm install @remotion/noise       # Perlin noise para movimiento orgánico
npm install @remotion/transitions # Transiciones entre escenas
npm install @remotion/rive        # Animaciones Rive
npm install @remotion/lottie      # Animaciones Lottie
npm install @remotion/google-fonts # Fuentes de Google
npm install @remotion/gif         # Soporte GIF
npm install @remotion/three       # Three.js / 3D
```

## Instrucciones finales

- Siempre usa TypeScript con tipos correctos
- Usa `extrapolateLeft: "clamp"` y `extrapolateRight: "clamp"` para evitar valores fuera de rango
- Al crear una composición nueva, SIEMPRE agrégala a `src/Root.tsx`
- Si el usuario no especifica dimensiones, usa 1920x1080 y 30fps
- Si el usuario no especifica duración, usa 5 segundos (150 frames a 30fps)
- Prefer usar `spring()` para animaciones que se sienten naturales y `interpolate()` para movimientos lineales/precisos
