import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import preparationVideo from "../seccion3.2/preparacion.mp4?url";
import installationVideo from "../seccion5/VIDEO MUESTRA.mp4?url";
import backstageVideo from "../seccion6/backstage.mp4?url";
import cablesVideo from "../seccion6/Cables_Sensores.mp4?url";
import logoVideo from "../seccion6/logotipo.mov?url";
import maquetasPt1Video from "../seccion6/maquetas_pt1.mp4?url";
import maquetasPt2Video from "../seccion6/maquetas_pt2.mp4?url";
import montageVideo from "../seccion6/Montaje.mp4?url";

const A = `${import.meta.env.BASE_URL}assets`;
const splineSceneUrl = "https://prod.spline.design/P3klksN04WxGM6pD/scene.splinecode";
const splineRuntimeUrl = "https://cdn.jsdelivr.net/npm/@splinetool/runtime@2.0.57/build/runtime.js";

type SplineTransform = {
  rotation: { x: number; y: number; z: number };
  scale: { x: number; y: number; z: number };
};

type SplineApplication = {
  load: (url: string) => Promise<void>;
  findObjectByName: (name: string) => SplineTransform | undefined;
  play: () => void;
  dispose: () => void;
};

type SplineRuntimeModule = {
  Application: new (
    canvas: HTMLCanvasElement,
    options: { renderMode: "auto" },
  ) => SplineApplication;
};

const manifestoPhotos = [
  { image: "manifesto-slide-01.jpg", alt: "Retrato con implante vegetal en un invernadero" },
  { image: "manifesto-slide-02.jpg", alt: "Invernadero NeoBloom con esferas vegetales" },
  { image: "manifesto-slide-03.jpg", alt: "Retrato junto a vegetación integrada en la pared" },
  { image: "manifesto-slide-04.jpg", alt: "Estructura de vidrio orgánico con plantas" },
  { image: "manifesto-slide-02.jpg", alt: "Invernadero NeoBloom con esferas vegetales" },
];

type SectionId =
  | "inicio"
  | "manifiesto"
  | "transmedia"
  | "biomateriales"
  | "instalacion"
  | "nosotros";

const navItems: { label: string; id: SectionId }[] = [
  { label: "Manifiesto", id: "manifiesto" },
  { label: "Transmedia", id: "transmedia" },
  { label: "Biomateriales", id: "biomateriales" },
  { label: "Instalación", id: "instalacion" },
  { label: "Nosotros", id: "nosotros" },
];

const transmedia: {
  label: string;
  title: string;
  image: string;
  text: string;
  detail?: string;
}[] = [
  {
    label: "01 Póster",
    title: "Póster y primer contacto",
    image: "transmedia-poster.png",
    text: "Póster intervenido con forma de zapatilla eléctrica cuyos tomas contienen brotes con el sticker de NeoBloom, dando inicio al recorrido.",
    detail:
      "La elección de este objeto responde a su función cotidiana de distribuir y multiplicar energía. Al invitar a retirar los brotes con la mano, anticipa el gesto de cosecha final, que en nuestro universo es justamente el proceso encargado de generar y abastecer de energía al sistema.",
  },
  {
    label: "02 Flyer",
    title: "Flyer y anticipo",
    image: "transmedia-flyer.png",
    text: "Una pieza digital que presenta la identidad visual de NeoBloom y anticipa el encuentro, acercando al público al universo del proyecto.",
  },
  {
    label: "03 Web",
    title: "Web y exploración",
    image: "transmedia-web.png",
    text: "La plataforma digital reúne el manifiesto, el concepto y los biomateriales del universo NeoBloom, ofreciendo un espacio para conocer y explorar sus contenidos.",
  },
  {
    label: "04 Simulador",
    title: "Simulador y síntesis",
    image: "transmedia-simulator.png",
    text: "Un minijuego biotecnológico invita a equilibrar distintas especies y descubrir cómo se relacionan los especímenes del sistema.",
  },
  {
    label: "05 Coordenadas",
    title: "Coordenadas y búsqueda",
    image: "transmedia-coordinates.png",
    text: "Las coordenadas y la imagen obtenida durante el juego orientan al usuario hacia un punto específico de la ciudad y la instalación.",
  },
  {
    label: "06 Enlace",
    title: "Módulo de enlace",
    image: "transmedia-link.png",
    text: "Un tubo intervenido funciona como objeto de hallazgo dentro del espacio físico e integra el lenguaje visual de NeoBloom en el recorrido.",
  },
  {
    label: "07 QR",
    title: "QR y tráiler",
    image: "transmedia-qr.png",
    text: "El código QR incorporado al objeto físico permite acceder al tráiler y enlaza el descubrimiento presencial con la experiencia audiovisual.",
  },
  {
    label: "08 Tráiler",
    title: "Tráiler y Co-Bloom",
    image: "transmedia-trailer.png",
    text: "Un avance audiovisual presenta la identidad y las actividades de La noche del Co-Bloom, anticipando la experiencia del encuentro.",
  },
  {
    label: "09 Entrevista",
    title: "Entrevista",
    image: "transmedia-interview.png",
    text: "Un programa especial explora el universo NeoBloom a través de una entrevista, la presentación del equipamiento y distintos segmentos interactivos.",
  },
];

const communityReels = [
  {
    image: "community-backstage.jpg",
    video: preparationVideo,
    title: "Preparando el equipamiento de recolección",
    label: "REEL — BACKSTAGE",
    instagram:
      "https://www.instagram.com/reel/DfAMF6COtkD/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA%3D%3D&avpt=MzRlODBiNWFlZA%3D%3D",
  },
  {
    image: "community-kit.jpg",
    video: `${A}/community-kit.mp4`,
    title: "Kit de supervivencia para el evento",
    label: "REEL — COMUNIDAD",
    instagram:
      "https://www.instagram.com/reel/DerS1wBun9e/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA%3D%3D&avpt=MzRlODBiNWFlZA%3D%3D",
  },
  {
    image: "community-humor.jpg",
    video: `${A}/community-humor.mp4`,
    title: "Humor en el universo NeoBloom",
    label: "REEL — HUMOR",
    instagram:
      "https://www.instagram.com/reel/De-lIc1OJeO/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA%3D%3D&avpt=MzRlODBiNWFlZA%3D%3D",
  },
];

const materials = [
  {
    code: "NB-01",
    name: "Membrana Bloom",
    image: "material-02.jpg",
    accent: "verde",
    text: "Una piel táctil y sonora que cuida la vida sin cambiarle la esencia.",
    cycle: "14 días",
    origin: "Huerto Sur",
  },
  {
    code: "NB-02",
    name: "Panel Bio-Link",
    image: "material-03.jpg",
    accent: "celeste",
    text: "Tocalo y la presión de tu mano se convierte en energía para la ciudad.",
    cycle: "8 meses",
    origin: "Torre Húmeda",
  },
  {
    code: "NB-03",
    name: "Emulador de Olor",
    image: "material-05.jpg",
    accent: "verde",
    text: "Un purificador de ambientes donde naturaleza y tecnología trabajan codo a codo.",
    cycle: "72 horas",
    origin: "Estación Central",
  },
  {
    code: "NB-04",
    name: "Esferas Moleculares",
    image: "material-04.jpg",
    accent: "celeste",
    text: "Pequeñas piezas de diseño molecular para concentrarte y recargar la cabeza.",
    cycle: "21 días",
    origin: "Laboratorio Bio",
  },
  {
    code: "NB-05",
    name: "Lemon Stream",
    image: "material-06.jpg",
    accent: "verde",
    text: "Una bebida fresca y cítrica, con perfiles botánicos para sorprender al paladar.",
    cycle: "5 días",
    origin: "Laboratorio Bio",
  },
  {
    code: "NB-06",
    name: "Esferas Cognitivas",
    image: "material-09.jpg",
    accent: "celeste",
    text: "Sabores que despejan la mente y le dan un respiro a la fatiga.",
    cycle: "30 días",
    origin: "Laboratorio Bio",
  },
  {
    code: "NB-07",
    name: "Neuroflora",
    image: "material-08.jpg",
    accent: "verde",
    text: "Un rincón para mirar de cerca cómo naturaleza y tecnología conviven en equilibrio.",
    cycle: "10 días",
    origin: "Invernadero",
  },
  {
    code: "NB-08",
    name: "Aroma Menta",
    image: "material-07.jpg",
    accent: "celeste",
    text: "Frescura y aire limpio gracias a plantas híbridas que conducen el aroma.",
    cycle: "12 días",
    origin: "Olfativo",
  },
  {
    code: "NB-09",
    name: "Sistema de Audio Orgánico",
    image: "material-01.jpg",
    accent: "verde",
    text: "Hongos bio-modificados que reinterpretan tu música en tiempo real.",
    cycle: "2 horas",
    origin: "Sector Auditivo",
  },
];

const structureVideos = import.meta.glob<string>("../seccion6/estructura pt*.mp4", {
  eager: true,
  query: "?url",
  import: "default",
});

const reels: { image: string; title: string; video?: string }[] = [
  { image: "fc899.png", title: "Backstage rodaje", video: backstageVideo },
  { image: "cb20d.png", title: "Cables y sensores", video: cablesVideo },
  {
    image: "57dda.png",
    title: "Estructura pt.1",
    video: structureVideos["../seccion6/estructura pt1.mp4"],
  },
  { image: "19478.png", title: "Maquetas pt.1", video: maquetasPt1Video },
  {
    image: "ca9ca.png",
    title: "Estructura pt.2",
    video: structureVideos["../seccion6/estructura pt2.mp4"],
  },
  { image: "d01d1.png", title: "Maquetas pt.2", video: maquetasPt2Video },
  { image: "2a107.png", title: "Logotipo", video: logoVideo },
  { image: "179e4.png", title: "Montaje", video: montageVideo },
];

const team = [
  {
    name: "Juliana\nQuines Streisys",
    roles: ["Diseño Visual", "Ilustración", "Interacción", "Escenografía", "Redes", "Sonido"],
    image: "32858.png",
    background: "526d2.png",
    instagram: "https://www.instagram.com/empanumita",
    handle: "@empanumita",
  },
  {
    name: "Agostina\nMilla",
    roles: ["Producción", "Diseño Visual", "Interacción", "Escenografía", "Redes"],
    image: "0d65a.png",
    background: "526d2.png",
    instagram: "https://www.instagram.com/agossmilla",
    handle: "@agossmilla",
  },
  {
    name: "Fiorella\nGavilán",
    roles: ["Software", "Diseño Visual", "Ilustración", "Interacción", "Escenografía", "Redes"],
    image: "6db1e.png",
    background: "d2bf6.png",
    instagram: "https://www.instagram.com/rella.gav/",
    handle: "@rella.gav",
  },
  {
    name: "Fermin\nOberti",
    roles: ["Hardware", "Software", "Interacción"],
    image: "b8ec9.png",
    background: "bc8e7.png",
    instagram: "https://www.instagram.com/obertifermin_",
    handle: "@obertifermin_",
  },
  {
    name: "Viviana\nQuiñonez Lugones",
    roles: ["Escenografía"],
    image: "fc5d7.png",
    background: "526d2.png",
    instagram: "https://www.instagram.com/viviana.quinonez.7",
    handle: "@viviana.quinonez.7",
  },
  {
    name: "Estefania\nRaffaelli",
    roles: ["Escenografía"],
    image: "6ef8b.png",
    background: "d2bf6.png",
    instagram: "https://www.instagram.com/teffraff",
    handle: "@teffraff",
  },
];

function scrollToSection(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <button className="brand" onClick={onClick} aria-label="Volver al inicio">
      <img src={`${A}/04455.png`} alt="" />
      <span>NeoBloom</span>
    </button>
  );
}

function Eyebrow({ children, delay }: { children: ReactNode; delay?: string }) {
  return (
    <p className="section-tag" data-reveal data-reveal-delay={delay}>
      {children}
    </p>
  );
}

function InlineMedia({
  image,
  title,
  videoSrc,
  externalHref,
  controls = false,
  hoverPreviewWithControls = false,
  className = "",
  children,
}: {
  image: string;
  title: string;
  videoSrc?: string;
  externalHref?: string;
  controls?: boolean;
  hoverPreviewWithControls?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const originRectRef = useRef<DOMRect | null>(null);
  const originRadiusRef = useRef("20px");
  const expandAnimationRef = useRef<Animation | null>(null);
  const expansionFallbackRef = useRef<number | null>(null);
  const closeFallbackRef = useRef<number | null>(null);
  const closingRef = useRef(false);
  const previewAttemptRef = useRef(0);
  const previewActiveRef = useRef(false);
  const previewStartTimeoutRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [previewStarted, setPreviewStarted] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const canHover = window.matchMedia("(hover: hover)").matches;
  const shouldPreviewOnHover = hoverPreviewWithControls && canHover;

  useEffect(
    () => () => {
      if (previewStartTimeoutRef.current !== null) {
        window.clearTimeout(previewStartTimeoutRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    if (!hoverPreviewWithControls) return;
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === frameRef.current);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, [hoverPreviewWithControls]);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const origin = originRectRef.current;
    if (!expanded || !frame || !origin) return;

    const target = frame.getBoundingClientRect();
    const animation = frame.animate(
      [
        {
          top: `${origin.top}px`,
          left: `${origin.left}px`,
          width: `${origin.width}px`,
          height: `${origin.height}px`,
          transform: "none",
          borderRadius: originRadiusRef.current,
        },
        {
          top: "50%",
          left: "50%",
          width: `${target.width}px`,
          height: `${target.height}px`,
          transform: "translate(-50%, -50%)",
          borderRadius: "20px",
        },
      ],
      { duration: 420, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "both" },
    );
    expandAnimationRef.current = animation;
    expansionFallbackRef.current = window.setTimeout(() => {
      if (!closingRef.current && animation.playState !== "finished") animation.finish();
      expansionFallbackRef.current = null;
    }, 500);
    return () => {
      if (expansionFallbackRef.current !== null) {
        window.clearTimeout(expansionFallbackRef.current);
        expansionFallbackRef.current = null;
      }
      if (closeFallbackRef.current !== null) {
        window.clearTimeout(closeFallbackRef.current);
        closeFallbackRef.current = null;
      }
      animation.cancel();
      expandAnimationRef.current = null;
    };
  }, [expanded]);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeExpanded();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expanded]);

  const openExpanded = () => {
    const frame = frameRef.current;
    if (frame) {
      originRectRef.current = frame.getBoundingClientRect();
      originRadiusRef.current = window.getComputedStyle(frame.parentElement ?? frame).borderRadius;
    }
    closingRef.current = false;
    setExpanded(true);
  };

  const finishClose = () => {
    if (!closingRef.current) return;
    if (closeFallbackRef.current !== null) {
      window.clearTimeout(closeFallbackRef.current);
      closeFallbackRef.current = null;
    }
    const video = videoRef.current;
    if (video && videoSrc) {
      video.pause();
      video.currentTime = 0;
      video.load();
    }
    setPlaying(false);
    closingRef.current = false;
    setExpanded(false);
  };

  const closeExpanded = () => {
    if (!expanded || closingRef.current) return;
    closingRef.current = true;
    if (expansionFallbackRef.current !== null) {
      window.clearTimeout(expansionFallbackRef.current);
      expansionFallbackRef.current = null;
    }
    const animation = expandAnimationRef.current;
    if (!animation) {
      finishClose();
      return;
    }
    animation.onfinish = finishClose;
    closeFallbackRef.current = window.setTimeout(() => {
      if (closingRef.current) {
        if (animation.playState !== "finished") animation.finish();
        finishClose();
      }
    }, 500);
    animation.reverse();
  };

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) {
      setPlaying((value) => !value);
      return;
    }

    setPlaybackError(null);
    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        setPlaybackError("No se pudo reproducir este video.");
        console.error(`No se pudo reproducir "${title}".`, error);
      }
    } else {
      video.pause();
    }
  };

  const toggleFullscreen = async () => {
    const frame = frameRef.current;
    if (!frame) return;

    try {
      if (document.fullscreenElement === frame) {
        await document.exitFullscreen();
      } else {
        await frame.requestFullscreen();
      }
    } catch (error) {
      setPlaybackError("No se pudo cambiar el modo de pantalla completa.");
      console.error(`No se pudo cambiar el modo de pantalla completa de "${title}".`, error);
    }
  };

  const startPreview = async () => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    if (!video.paused) {
      setHovered(true);
      return;
    }
    if (previewActiveRef.current && previewStartTimeoutRef.current !== null) return;

    const attempt = ++previewAttemptRef.current;
    previewActiveRef.current = true;
    setHovered(true);
    setPlaybackError(null);
    video.muted = shouldPreviewOnHover;
    setMuted(video.muted);
    video.volume = 1;
    if (previewStartTimeoutRef.current !== null) {
      window.clearTimeout(previewStartTimeoutRef.current);
    }
    previewStartTimeoutRef.current = window.setTimeout(() => {
      previewStartTimeoutRef.current = null;
      if (
        attempt !== previewAttemptRef.current ||
        !previewActiveRef.current ||
        !video.paused ||
        video.readyState < 2
      ) {
        return;
      }

      setPlaybackError(
        shouldPreviewOnHover
          ? "El navegador no inició el video."
          : "El navegador no inició el video con sonido. Hacé clic para intentarlo.",
      );
      console.warn(`La reproducción de "${title}" no comenzó.`);
    }, 3000);

    try {
      await video.play();
    } catch (error) {
      if (attempt !== previewAttemptRef.current) return;
      if (previewStartTimeoutRef.current !== null) {
        window.clearTimeout(previewStartTimeoutRef.current);
        previewStartTimeoutRef.current = null;
      }
      if (error instanceof DOMException && error.name === "AbortError") return;

      const blockedByBrowser = error instanceof DOMException && error.name === "NotAllowedError";
      setPlaying(false);
      setPlaybackError(
        blockedByBrowser
          ? shouldPreviewOnHover
            ? "El navegador bloqueó la reproducción automática."
            : "El navegador bloqueó la reproducción con sonido. Hacé clic para activarla."
          : "No se pudo reproducir este video.",
      );
      console.error(`No se pudo reproducir "${title}".`, error);
    }
  };

  const stopPreview = () => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    previewAttemptRef.current += 1;
    previewActiveRef.current = false;
    if (previewStartTimeoutRef.current !== null) {
      window.clearTimeout(previewStartTimeoutRef.current);
      previewStartTimeoutRef.current = null;
    }
    video.pause();
    if (video.readyState > 0) video.currentTime = 0;
    setHovered(false);
    setPlaying(false);
    setPreviewStarted(false);
    setCurrentTime(0);
    setPlaybackError(null);
  };

  const formatMediaTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <>
      {expanded &&
        createPortal(
          <button
            type="button"
            className="media-backdrop"
            onClick={closeExpanded}
            aria-label="Cerrar vista ampliada"
          />,
          document.body,
        )}
      <div
        ref={frameRef}
        className={`inline-media ${playing ? "playing" : ""} ${videoSrc ? "has-video" : ""} ${controls ? "has-controls" : ""} ${shouldPreviewOnHover ? "hover-preview" : ""} ${hovered && !playing && !playbackError ? "is-loading" : ""} ${expanded ? "is-expanded" : ""} ${className}`}
        role={expanded ? "dialog" : videoSrc && !controls && !externalHref ? "button" : undefined}
        aria-modal={expanded ? true : undefined}
        aria-label={
          expanded
            ? `Vista ampliada: ${title}`
            : videoSrc && !controls && !externalHref
              ? `Vista previa con sonido: ${title}`
              : undefined
        }
        tabIndex={videoSrc && !controls && !externalHref ? 0 : undefined}
        onMouseEnter={
          videoSrc && (!controls || shouldPreviewOnHover) ? () => void startPreview() : undefined
        }
        onMouseLeave={videoSrc && (!controls || shouldPreviewOnHover) ? stopPreview : undefined}
        onFocus={
          videoSrc && (!controls || shouldPreviewOnHover)
            ? (event) => {
                if (
                  event.relatedTarget instanceof Node &&
                  event.currentTarget.contains(event.relatedTarget)
                ) {
                  return;
                }
                void startPreview();
              }
            : undefined
        }
        onBlur={
          videoSrc && (!controls || shouldPreviewOnHover)
            ? (event) => {
                if (
                  event.relatedTarget instanceof Node &&
                  event.currentTarget.contains(event.relatedTarget)
                ) {
                  return;
                }
                if (event.currentTarget.matches(":hover")) return;
                stopPreview();
              }
            : undefined
        }
        onKeyDown={
          videoSrc && !controls && !externalHref
            ? (event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                void startPreview();
              }
            : undefined
        }
        onClick={videoSrc && !controls && !externalHref ? () => void startPreview() : undefined}
      >
        {videoSrc ? (
          <>
            <video
              ref={videoRef}
              poster={`${A}/${image}`}
              preload={controls ? "metadata" : "none"}
              playsInline
              controls={controls && !shouldPreviewOnHover}
              loop={!controls}
              muted={false}
              onPlaying={() => {
                if (previewStartTimeoutRef.current !== null) {
                  window.clearTimeout(previewStartTimeoutRef.current);
                  previewStartTimeoutRef.current = null;
                }
                setPlaybackError(null);
                setPlaying(true);
                setPreviewStarted(true);
              }}
              onWaiting={() => setPlaying(false)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
              onDurationChange={(event) => setDuration(event.currentTarget.duration)}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
              onError={(event) => {
                if (!controls && !previewActiveRef.current) return;
                if (previewStartTimeoutRef.current !== null) {
                  window.clearTimeout(previewStartTimeoutRef.current);
                  previewStartTimeoutRef.current = null;
                }
                setPlaybackError("No se pudo cargar este video.");
                console.error(`No se pudo cargar "${title}".`, event.currentTarget.error);
              }}
              aria-label={title}
            >
              <source src={videoSrc} />
            </video>
            {(!controls || (shouldPreviewOnHover && !previewStarted)) && (
              <img className="video-poster" src={`${A}/${image}`} alt="" aria-hidden="true" />
            )}
          </>
        ) : (
          <img src={`${A}/${image}`} alt={title} />
        )}
        {shouldPreviewOnHover && hovered && (
          <div className="inline-media-controls" role="group" aria-label={`Controles de ${title}`}>
            <button
              type="button"
              onClick={() => void togglePlayback()}
              aria-label={playing ? `Pausar ${title}` : `Reproducir ${title}`}
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
            <input
              type="range"
              min="0"
              max={Math.max(duration, 0.1)}
              step="0.1"
              value={Math.min(currentTime, duration)}
              onChange={(event) => {
                const nextTime = Number(event.currentTarget.value);
                const video = videoRef.current;
                if (!video) return;
                video.currentTime = nextTime;
                setCurrentTime(nextTime);
              }}
              aria-label={`Línea de tiempo de ${title}`}
              aria-valuetext={`${formatMediaTime(currentTime)} de ${formatMediaTime(duration)}`}
              disabled={!duration}
            />
            <output>
              {formatMediaTime(currentTime)} / {formatMediaTime(duration)}
            </output>
            <button
              type="button"
              onClick={() => {
                const video = videoRef.current;
                if (!video) return;
                video.muted = !video.muted;
                setMuted(video.muted);
              }}
              aria-label={muted ? `Activar sonido de ${title}` : `Silenciar ${title}`}
            >
              {muted ? "♪×" : "♪"}
            </button>
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={
                isFullscreen
                  ? `Salir de pantalla completa de ${title}`
                  : `Ver ${title} en pantalla completa`
              }
            >
              ⛶
            </button>
          </div>
        )}
        {!videoSrc && (
          <button
            type="button"
            className="play-button"
            onClick={() => void togglePlayback()}
            aria-label={playing ? `Pausar ${title}` : `Reproducir ${title}`}
          >
            {playing ? "Ⅱ" : "▶"}
          </button>
        )}
        {!videoSrc && (
          <button
            type="button"
            className="fullscreen-button"
            onClick={expanded ? closeExpanded : openExpanded}
            aria-label={expanded ? "Volver al tamaño original" : "Ampliar imagen"}
          >
            {expanded ? "×" : "⛶"}
          </button>
        )}
        {videoSrc && hovered && !playing && !playbackError && !shouldPreviewOnHover && (
          <span className="media-loading" role="status" aria-label="Cargando video">
            <span aria-hidden="true" />
          </span>
        )}
        {playbackError && (
          <span className="media-error" role="status">
            {playbackError}
          </span>
        )}
        {externalHref && (
          <a
            className="media-link-overlay"
            href={externalHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir ${title} en Instagram`}
          />
        )}
        <span className="media-progress" />
        {children}
      </div>
    </>
  );
}

function InstallationVideo({
  title,
  source,
  poster,
}: {
  title: string;
  source: string;
  poster: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        setPlaybackError(null);
        await video.play();
      } catch (error) {
        setPlaybackError("No se pudo reproducir el video.");
        console.error(`No se pudo reproducir "${title}".`, error);
      }
    } else {
      video.pause();
    }
  };

  return (
    <div className={`installation-video ${playing ? "is-playing" : ""}`}>
      <video
        ref={videoRef}
        poster={`${A}/${poster}`}
        controls
        preload="metadata"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={(event) => {
          setPlaybackError("No se pudo cargar el video de la instalación.");
          console.error(`No se pudo cargar "${title}".`, event.currentTarget.error);
        }}
        aria-label={title}
      >
        <source src={source} type="video/mp4" />
      </video>
      {!playing && (
        <button
          type="button"
          className="installation-video-play"
          onClick={() => void togglePlayback()}
          aria-label={`Reproducir ${title}`}
        >
          <span aria-hidden="true">▶</span>
        </button>
      )}
      {playbackError && (
        <span className="installation-video-error" role="alert">
          {playbackError}
        </span>
      )}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [transmediaIndex, setTransmediaIndex] = useState(0);
  const [deviceOpen, setDeviceOpen] = useState(false);
  const [materialActive, setMaterialActive] = useState(0);
  const [materialsPerPage, setMaterialsPerPage] = useState(3);
  const [materialsPaused, setMaterialsPaused] = useState(false);
  const [materialsInteracted, setMaterialsInteracted] = useState(false);
  const [manifestoSlide, setManifestoSlide] = useState(0);
  const [deviceModelStatus, setDeviceModelStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const splineStageRef = useRef<HTMLDivElement | null>(null);
  const splineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const splineInteractionRef = useRef<HTMLDivElement | null>(null);
  const materialsCarouselRef = useRef<HTMLDivElement | null>(null);
  const heroParticlesRef = useRef<HTMLCanvasElement | null>(null);
  const manifestoSwipeStartRef = useRef<number | null>(null);
  const materialsPerPageRef = useRef(3);
  const materialResumeTimeoutRef = useRef<number | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>("inicio");

  useEffect(() => {
    const canvas = heroParticlesRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let particles: {
      x: number;
      y: number;
      radius: number;
      velocityX: number;
      velocityY: number;
      alpha: number;
      isLime: boolean;
    }[] = [];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const count = Math.min(48, Math.floor((width * height) / 24000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 0.8,
        velocityX: (Math.random() - 0.5) * 0.35,
        velocityY: -Math.random() * 0.45 - 0.1,
        alpha: Math.random() * 0.6 + 0.2,
        isLime: Math.random() > 0.35,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        if (!prefersReducedMotion) {
          particle.x += particle.velocityX;
          particle.y += particle.velocityY;
          if (particle.y < -10) particle.y = height + 10;
          if (particle.x < -10) particle.x = width + 10;
          if (particle.x > width + 10) particle.x = -10;
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.isLime
          ? `rgba(159, 220, 86, ${particle.alpha})`
          : `rgba(255, 255, 255, ${particle.alpha * 0.55})`;
        context.shadowBlur = particle.isLime ? 10 : 0;
        context.shadowColor = "#9FDC56";
        context.fill();
      });
      if (!prefersReducedMotion) animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    manifestoPhotos.forEach(({ image }) => {
      const preload = new Image();
      preload.src = `${A}/${image}`;
    });
  }, []);

  useEffect(() => {
    const ids: SectionId[] = [
      "inicio",
      "manifiesto",
      "transmedia",
      "biomateriales",
      "instalacion",
      "nosotros",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id as SectionId);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0, 0.2, 0.5] },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!revealItems.length) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    const revealVisibleItems = () => {
      const revealBottom = window.innerHeight * 0.92;
      revealItems.forEach((item) => {
        if (item.classList.contains("is-visible")) return;
        const rect = item.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, revealBottom) - Math.max(rect.top, 0),
        );
        if (rect.height > 0 && visibleHeight / rect.height >= 0.18) {
          item.classList.add("is-visible");
          observer.unobserve(item);
        }
      });
    };

    let animationFrame = 0;
    const scheduleRevealCheck = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        revealVisibleItems();
      });
    };

    revealItems.forEach((item) => observer.observe(item));
    revealVisibleItems();
    window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
    window.addEventListener("resize", scheduleRevealCheck);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleRevealCheck);
      window.removeEventListener("resize", scheduleRevealCheck);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = deviceOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [deviceOpen]);

  useEffect(() => {
    const stage = splineStageRef.current;
    const canvas = splineCanvasRef.current;
    const interaction = splineInteractionRef.current;
    if (!stage || !canvas || !interaction) return;

    let application: SplineApplication | undefined;
    let model: SplineTransform | undefined;
    let disposed = false;
    let visible = false;
    let loadStarted = false;
    let dragging = false;
    let hovering = false;
    let hoverX = 0;
    let hoverY = 0;
    let zoom = 1;
    let lastX = 0;
    let lastY = 0;
    let lastFrameTime = 0;
    let animationFrame = 0;
    let baseRotationX = 0;
    let baseScale = { x: 1, y: 1, z: 1 };
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = (time: number) => {
      if (disposed || !model || !visible) {
        animationFrame = 0;
        return;
      }

      const delta = lastFrameTime ? Math.min((time - lastFrameTime) / 1000, 0.05) : 1 / 60;
      lastFrameTime = time;
      if (!dragging) {
        const rotationSpeed = prefersReducedMotion ? 0 : 0.18 + Math.abs(hoverX) * 0.06;
        model.rotation.y -= rotationSpeed * delta;
        const targetRotationX = baseRotationX + (hovering ? hoverY * 0.12 : 0);
        model.rotation.x += (targetRotationX - model.rotation.x) * Math.min(1, delta * 4);
      }

      const scaleEase = Math.min(1, delta * 8);
      model.scale.x += (baseScale.x * zoom - model.scale.x) * scaleEase;
      model.scale.y += (baseScale.y * zoom - model.scale.y) * scaleEase;
      model.scale.z += (baseScale.z * zoom - model.scale.z) * scaleEase;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (visible && model && !animationFrame) {
        lastFrameTime = 0;
        animationFrame = window.requestAnimationFrame(animate);
      }
    };

    const loadScene = async () => {
      try {
        const runtimeModule = (await import(
          /* @vite-ignore */
          splineRuntimeUrl
        )) as SplineRuntimeModule;
        if (disposed) return;

        application = new runtimeModule.Application(canvas, { renderMode: "auto" });
        await application.load(splineSceneUrl);
        if (disposed) return;

        application.play();
        model = application.findObjectByName("Neobloom_3d");
        if (!model) throw new Error("No se encontró el grupo Neobloom_3d en la escena.");

        baseRotationX = model.rotation.x;
        baseScale = { x: model.scale.x, y: model.scale.y, z: model.scale.z };
        interaction.style.pointerEvents = "auto";
        setDeviceModelStatus("ready");
        startAnimation();
      } catch (error) {
        if (disposed) return;
        application?.dispose();
        application = undefined;
        model = undefined;
        console.error("No se pudo cargar el modelo 3D de NeoBloom.", error);
        setDeviceModelStatus("error");
      }
    };

    const handlePointerEnter = () => {
      hovering = true;
    };
    const handlePointerLeave = () => {
      if (!dragging) hovering = false;
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!model || (event.pointerType === "mouse" && event.button !== 0)) return;
      dragging = true;
      zoom = 1;
      lastX = event.clientX;
      lastY = event.clientY;
      interaction.dataset.dragging = "true";
      interaction.setPointerCapture(event.pointerId);
      event.preventDefault();
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (!model) return;
      if (dragging) {
        const deltaX = event.clientX - lastX;
        const deltaY = event.clientY - lastY;
        model.rotation.y += deltaX * 0.008;
        model.rotation.x = Math.max(
          baseRotationX - 0.5,
          Math.min(baseRotationX + 0.5, model.rotation.x - deltaY * 0.006),
        );
        lastX = event.clientX;
        lastY = event.clientY;
      } else {
        const bounds = interaction.getBoundingClientRect();
        hoverX = (event.clientX - bounds.left) / bounds.width - 0.5;
        hoverY = (event.clientY - bounds.top) / bounds.height - 0.5;
      }
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      zoom = 1;
      interaction.dataset.dragging = "false";
      if (interaction.hasPointerCapture(event.pointerId)) {
        interaction.releasePointerCapture(event.pointerId);
      }
    };
    const handleWheel = (event: WheelEvent) => {
      if (!dragging || !model) return;
      event.preventDefault();
      zoom = Math.max(0.72, Math.min(1.4, zoom * Math.exp(-event.deltaY * 0.001)));
    };

    interaction.addEventListener("pointerenter", handlePointerEnter);
    interaction.addEventListener("pointerleave", handlePointerLeave);
    interaction.addEventListener("pointerdown", handlePointerDown);
    interaction.addEventListener("pointermove", handlePointerMove);
    interaction.addEventListener("pointerup", handlePointerUp);
    interaction.addEventListener("pointercancel", handlePointerUp);
    interaction.addEventListener("wheel", handleWheel, { passive: false });

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !loadStarted) {
          loadStarted = true;
          void loadScene();
        }
        if (visible) {
          startAnimation();
        } else if (animationFrame) {
          window.cancelAnimationFrame(animationFrame);
          animationFrame = 0;
          lastFrameTime = 0;
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(stage);

    return () => {
      disposed = true;
      observer.disconnect();
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      interaction.removeEventListener("pointerenter", handlePointerEnter);
      interaction.removeEventListener("pointerleave", handlePointerLeave);
      interaction.removeEventListener("pointerdown", handlePointerDown);
      interaction.removeEventListener("pointermove", handlePointerMove);
      interaction.removeEventListener("pointerup", handlePointerUp);
      interaction.removeEventListener("pointercancel", handlePointerUp);
      interaction.removeEventListener("wheel", handleWheel);
      application?.dispose();
    };
  }, []);

  useEffect(() => {
    const carousel = materialsCarouselRef.current;
    if (!carousel) return;

    const mobileQuery = window.matchMedia("(max-width: 48rem)");
    const updateMaterialsPerPage = () => {
      const nextPageSize = window.matchMedia("(max-width: 48rem)").matches ? 1 : 3;
      if (materialsPerPageRef.current === nextPageSize) return;
      materialsPerPageRef.current = nextPageSize;
      setMaterialsPerPage(nextPageSize);
      setMaterialActive(0);
    };

    const resizeObserver = new ResizeObserver(updateMaterialsPerPage);
    resizeObserver.observe(carousel);
    updateMaterialsPerPage();
    mobileQuery.addEventListener("change", updateMaterialsPerPage);
    window.addEventListener("resize", updateMaterialsPerPage);
    return () => {
      resizeObserver.disconnect();
      mobileQuery.removeEventListener("change", updateMaterialsPerPage);
      window.removeEventListener("resize", updateMaterialsPerPage);
    };
  }, []);

  useEffect(() => {
    if (
      materialsPaused ||
      materialsInteracted ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setMaterialActive((current) => (current + materialsPerPage) % materials.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [materialsPaused, materialsInteracted, materialsPerPage]);

  useEffect(
    () => () => {
      if (materialResumeTimeoutRef.current !== null) {
        window.clearTimeout(materialResumeTimeoutRef.current);
      }
    },
    [],
  );

  const changeMaterialPage = (direction: number) => {
    setMaterialActive(
      (current) => (current + direction * materialsPerPage + materials.length) % materials.length,
    );
    setMaterialsInteracted(true);
    if (materialResumeTimeoutRef.current !== null) {
      window.clearTimeout(materialResumeTimeoutRef.current);
    }
    materialResumeTimeoutRef.current = window.setTimeout(() => {
      setMaterialsInteracted(false);
      materialResumeTimeoutRef.current = null;
    }, 3000);
  };

  const navigate = (id: SectionId) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Brand onClick={() => navigate("inicio")} />
          <nav className="desktop-nav" aria-label="Navegación principal">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={activeSection === item.id ? "active" : ""}
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label="Abrir menú"
          >
            <span />
            <span />
          </button>
        </div>
        <nav className={`mobile-nav ${menuOpen ? "open" : ""}`} aria-label="Navegación móvil">
          {navItems.map((item, index) => (
            <button key={item.id} onClick={() => navigate(item.id)}>
              <span>0{index + 1}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <section id="inicio" className="hero">
        <canvas ref={heroParticlesRef} className="hero-particles" aria-hidden="true" />
        <img className="particles" src={`${A}/c5fda.svg`} alt="" />
        <div className="hero-content" data-reveal>
          <div className="status-pill">
            <strong>Nuevo</strong>
            <span>Grupo Windou Presenta</span>
          </div>
          <h1>
            NeoBloom
            <span>
              <em>regeneración</em> y tecnología
            </span>
          </h1>
          <p className="hero-copy">
            La infraestructura alimenta a la flora, la flora nutre a la ciudad y la participación
            humana perpetúa este ciclo de supervivencia recíproca.
          </p>
          <button className="text-link" onClick={() => navigate("manifiesto")}>
            Leer el Manifiesto <span>↘</span>
          </button>
        </div>
        <button
          className="scroll-cue"
          data-reveal
          data-reveal-delay="2"
          onClick={() => navigate("manifiesto")}
        >
          <span>Descender</span>
          <i />
        </button>
      </section>

      <section id="manifiesto" className="manifesto section-shell grid-bg">
        <div className="content-wrap">
          <Eyebrow>Manifiesto</Eyebrow>
          <h2 data-reveal data-reveal-delay="1">
            Un nuevo ciclo comienza a crecer
          </h2>
          <div className="manifesto-grid">
            <div className="manifesto-copy" data-reveal data-reveal-delay="1">
              <p>
                <strong>NeoBloom</strong> nació de una idea simple: la ciudad y la naturaleza se
                cuidan mejor juntas. Creemos en un futuro donde la tecnología, la naturaleza y las
                personas trabajan en equipo para regenerar lo que hoy se daña.
              </p>
              <p>
                Imaginamos infraestructuras que respiran, circuitos que acompañan el crecimiento
                orgánico y vínculos cotidianos donde cuidar lo vivo sea tan natural como encender
                una luz.
              </p>
              <p>
                <strong>Y vos sos parte de esto. Sin tu mano, el ciclo no gira.</strong>
              </p>
            </div>
            <div className="manifesto-media" data-reveal data-reveal-delay="2">
              <div className="manifesto-portrait" aria-live="polite">
                <img
                  key={manifestoPhotos[manifestoSlide].image}
                  src={`${A}/${manifestoPhotos[manifestoSlide].image}`}
                  alt={manifestoPhotos[manifestoSlide].alt}
                />
                <div
                  className="manifesto-swipe-area"
                  onPointerDown={(event) => {
                    if (event.pointerType !== "touch") return;
                    manifestoSwipeStartRef.current = event.clientX;
                    event.currentTarget.setPointerCapture(event.pointerId);
                  }}
                  onPointerUp={(event) => {
                    const startX = manifestoSwipeStartRef.current;
                    manifestoSwipeStartRef.current = null;
                    if (startX === null || event.pointerType !== "touch") return;
                    const deltaX = event.clientX - startX;
                    if (Math.abs(deltaX) < 40) return;
                    setManifestoSlide(
                      (current) =>
                        (current + (deltaX < 0 ? 1 : -1) + manifestoPhotos.length) %
                        manifestoPhotos.length,
                    );
                  }}
                  onPointerCancel={() => {
                    manifestoSwipeStartRef.current = null;
                  }}
                  aria-hidden="true"
                />
              </div>
              <div className="manifesto-carousel-controls">
                <button
                  className="manifesto-carousel-arrow"
                  onClick={() =>
                    setManifestoSlide(
                      (current) => (current - 1 + manifestoPhotos.length) % manifestoPhotos.length,
                    )
                  }
                  aria-label="Foto anterior"
                >
                  ←
                </button>
                <button
                  className="manifesto-carousel-arrow"
                  onClick={() =>
                    setManifestoSlide((current) => (current + 1) % manifestoPhotos.length)
                  }
                  aria-label="Foto siguiente"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="device-intro">
            <div data-reveal>
              <Eyebrow>Unidad de cultivo NB-04</Eyebrow>
              <h2>
                Conocé el dispositivo
                <br />
                de conversión
              </h2>
              <p>
                Un fragmento vivo del universo NeoBloom diseñado para que lo explores de cerca.
                Inspeccioná su estructura y descubrí el sistema detrás del equilibrio del
                ecosistema.
              </p>
              <button className="primary-button" onClick={() => setDeviceOpen(true)}>
                Conocer NB-04 <span>↗</span>
              </button>
            </div>
            <div
              className="device-visual"
              data-reveal
              data-reveal-delay="1"
              role="group"
              aria-label="Modelo 3D de la unidad NB-04"
            >
              <div className="device-model-frame">
                <div className="device-spline-mount" ref={splineStageRef}>
                  <canvas
                    ref={splineCanvasRef}
                    className="device-spline-canvas"
                    aria-label="Modelo NeoBloom: arrastra para girar y usa la rueda mientras mantienes pulsado para acercar o alejar."
                  />
                  <div
                    ref={splineInteractionRef}
                    className="device-spline-interaction"
                    aria-hidden="true"
                  />
                </div>
                <span className="device-model-label">MODELO 3D</span>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {deviceModelStatus === "loading"
                  ? "Cargando modelo 3D."
                  : deviceModelStatus === "ready"
                    ? "Modelo 3D listo."
                    : ""}
              </span>
              {deviceModelStatus === "error" && (
                <p className="device-model-error" role="alert">
                  No se pudo cargar el modelo 3D. Intenta recargar la página.
                </p>
              )}
              <dl className="device-model-stats" aria-label="Estado del ecosistema">
                <div>
                  <dt>Humedad</dt>
                  <dd>68%</dd>
                </div>
                <div>
                  <dt>Esporas activas</dt>
                  <dd>12.400</dd>
                </div>
                <div>
                  <dt>Energía de red</dt>
                  <dd>3,2 kWh</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="transmedia" className="transmedia section-shell">
        <div className="content-wrap">
          <div className="split-heading" data-reveal>
            <div>
              <Eyebrow>Transmedia</Eyebrow>
              <h2>
                <span>RECORRIDO DEL</span>
                <br /> USUARIO
              </h2>
            </div>
            <p>
              NeoBloom se expandió a través de diferentes plataformas y experiencias que se
              complementan entre sí. Cada soporte conecta lo digital con lo físico e invita a
              descubrir, explorar y formar parte del ecosistema.
            </p>
          </div>

          <div className="transmedia-panel" data-reveal data-reveal-delay="2">
            <div className="tab-row" role="tablist" aria-label="Piezas transmedia">
              {transmedia.map((item, index) => (
                <button
                  key={item.label}
                  role="tab"
                  aria-selected={index === transmediaIndex}
                  className={index === transmediaIndex ? "active" : ""}
                  onClick={() => setTransmediaIndex(index)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="transmedia-body">
              <img
                key={transmedia[transmediaIndex].image}
                src={`${A}/${transmedia[transmediaIndex].image}`}
                alt={transmedia[transmediaIndex].title}
              />
              <div>
                <span>PIEZA 0{transmediaIndex + 1}</span>
                <h3>{transmedia[transmediaIndex].title}</h3>
                <p>{transmedia[transmediaIndex].text}</p>
                {transmedia[transmediaIndex].detail && <p>{transmedia[transmediaIndex].detail}</p>}
                {transmediaIndex > 0 && (
                  <button
                    className="circle-arrow circle-arrow--prev"
                    onClick={() =>
                      setTransmediaIndex(
                        (transmediaIndex - 1 + transmedia.length) % transmedia.length,
                      )
                    }
                    aria-label="Ver pieza anterior"
                  >
                    ←
                  </button>
                )}
                <button
                  className="circle-arrow"
                  onClick={() => setTransmediaIndex((transmediaIndex + 1) % transmedia.length)}
                  aria-label="Ver siguiente pieza"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="community">
            <div className="community-heading" data-reveal>
              <div>
                <span>COMUNIDAD</span>
                <h3>Comunidad CO-BLOOM</h3>
              </div>
              <a
                href="https://www.instagram.com/comunidad_cobloom/"
                target="_blank"
                rel="noreferrer"
              >
                Ver @comunidad_cobloom
              </a>
            </div>
            <p data-reveal data-reveal-delay="1">
              En paralelo a la comunicación institucional de NeoBloom, creamos una cuenta
              comunitaria con tono cercano y juvenil que amplifica cada acontecimiento: survival kit
              para el evento, GRWM de la indumentaria, memes del universo y cuenta regresiva hacia
              la cosecha.
            </p>
            <div className="community-cards">
              {communityReels.map((reel, index) => (
                <article key={reel.video} data-reveal data-reveal-delay={String((index % 3) + 1)}>
                  <InlineMedia
                    image={reel.image}
                    videoSrc={reel.video}
                    title={reel.title}
                    externalHref={reel.instagram}
                    controls
                    hoverPreviewWithControls
                  />
                  <span className="community-card-label">{reel.label}</span>
                  <strong>{reel.title}</strong>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="biomateriales" className="materials section-shell">
        <div className="content-wrap">
          <header className="materials-heading">
            <Eyebrow>Biomateriales</Eyebrow>
            <h2 data-reveal data-reveal-delay="1">
              Nueve biomateriales que ya están creciendo
            </h2>
            <p className="materials-lead" data-reveal data-reveal-delay="2">
              Date una vuelta por el registro de materiales activos. Cada ficha te cuenta cuánto
              dura su ciclo y de qué rincón del ecosistema viene.
            </p>
          </header>
          <div
            className="material-carousel catalog-container"
            aria-label="Muestrario de biomateriales"
            ref={materialsCarouselRef}
            data-reveal
            data-reveal-delay="3"
            onMouseEnter={() => setMaterialsPaused(true)}
            onMouseLeave={() => setMaterialsPaused(false)}
          >
            <button
              type="button"
              className="carousel-btn carousel-btn--prev"
              aria-label="Biomateriales anteriores"
              onClick={() => changeMaterialPage(-1)}
            >
              ←
            </button>
            <div className="material-grid catalog__grid" id="material-pages">
              {Array.from(
                { length: Math.ceil(materials.length / materialsPerPage) },
                (_, pageIndex) => {
                  const pageStart = pageIndex * materialsPerPage;
                  const isActive = materialActive === pageStart;
                  return (
                    <div
                      className={`carousel-page${isActive ? " is-active" : ""}`}
                      key={pageStart}
                      aria-hidden={!isActive}
                    >
                      {materials.slice(pageStart, pageStart + materialsPerPage).map((material) => (
                        <article
                          className="material-card"
                          data-accent={material.accent}
                          key={material.code}
                        >
                          <div className="card__image-box">
                            <img src={`${A}/${material.image}`} alt={material.name} />
                          </div>
                          <p className="card__code">{material.code}</p>
                          <h3 className="card__title">{material.name}</h3>
                          <p className="card__text">{material.text}</p>
                          <dl className="card__meta">
                            <div>
                              <dt>Ciclo</dt>
                              <dd>{material.cycle}</dd>
                            </div>
                            <div>
                              <dt>Origen</dt>
                              <dd>{material.origin}</dd>
                            </div>
                          </dl>
                        </article>
                      ))}
                    </div>
                  );
                },
              )}
            </div>
            <button
              type="button"
              className="carousel-btn carousel-btn--next"
              aria-label="Siguientes biomateriales"
              onClick={() => changeMaterialPage(1)}
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section id="instalacion" className="installation section-shell">
        <img className="installation-bg" src={`${A}/c9984.png`} alt="" />
        <div className="content-wrap">
          <Eyebrow>Instalación</Eyebrow>
          <h2 data-reveal>La noche del Co-Bloom</h2>
          <p className="section-lead installation-intro" data-reveal data-reveal-delay="1">
            La idea del evento de cosecha surgió porque este momento simboliza la maduración plena
            de la planta y el fruto, un punto clave que vinculamos directamente con la nueva ola de
            su nutrición de energía limpia y regenerativa.
          </p>
          <p className="installation-description" data-reveal data-reveal-delay="2">
            Se trata de una cabina invernadero de 2 x 2 metros donde dos personas ingresan y se
            disponen en cada banca invertidas en espejo (de espaldas entre sí). Para recolectar las
            muestras deben ponerse de acuerdo y comunicarse en voz alta.
          </p>
          <p className="installation-description" data-reveal data-reveal-delay="3">
            Dependiendo de las combinaciones y la sincronía que logren entre ambos, el sistema
            proyecta una{" "}
            <span className="installation-highlight">imagen favorecedora y limpia</span>, donde
            predomina la vitalidad orgánica de las plantas, o una visual más rota y desfavorecedora,
            saturada de interferencia tecnológica.
          </p>
          <div className="installation-layout" data-reveal data-reveal-delay="2">
            <div className="installation-featured">
              <InstallationVideo
                title="Registro de la experiencia Co-Bloom"
                source={installationVideo}
                poster="59127.png"
              />
              <div className="installation-data">
                <div>
                  <img src={`${A}/fdd06.png`} alt="" />
                  <div>
                    <span>INTERFAZ</span>
                    <b>10 cápsulas y sensores</b>
                    <p>5 especímenes por lateral</p>
                  </div>
                </div>
                <div>
                  <img src={`${A}/ef67e.png`} alt="" />
                  <div>
                    <span>SEÑALIZACIÓN</span>
                    <b>Secuencia de luces LED</b>
                    <p>Patrones luminosos cruzados entre bancos que exigen diálogo</p>
                  </div>
                </div>
                <div>
                  <img src={`${A}/7d6f2.png`} alt="" />
                  <div>
                    <span>FEEDBACK</span>
                    <b>Proyección</b>
                    <p>Visual orgánica ante la armonía o glitcheada ante el desfasaje</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="installation-gallery">
              <div className="installation-still">
                <img src={`${A}/54a43.png`} alt="Cápsulas de cultivo iluminadas en verde" />
              </div>
              <div className="installation-still">
                <img src={`${A}/526d2.png`} alt="Sala del Co-Bloom con proyección orgánica" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="nosotros" className="process section-shell grid-bg">
        <div className="content-wrap">
          <Eyebrow>Nosotros</Eyebrow>
          <h2 data-reveal>Grupo Windou</h2>
          <p className="section-lead" data-reveal data-reveal-delay="1">
            Bitácora viva de nuestro recorrido en Taller 3: desde el prototipado de sensores y
            biomateriales hasta el montaje final.
          </p>
          <div className="reel-grid" data-reveal data-reveal-delay="2">
            {reels.map((reel, index) => (
              <InlineMedia
                key={`${reel.image}-${index}`}
                image={reel.image}
                title={reel.title}
                videoSrc={reel.video}
                controls
                hoverPreviewWithControls
              >
                <strong>{reel.title}</strong>
              </InlineMedia>
            ))}
          </div>
        </div>
      </section>

      <section className="team section-shell grid-bg">
        <div className="content-wrap">
          <h2 className="team-title" data-reveal>
            Integrantes
          </h2>
          <div className="team-list">
            {team.map((member, index) => (
              <article key={member.name} data-reveal data-reveal-delay={String((index % 3) + 1)}>
                <div className="team-image">
                  <a
                    className="team-photo-link"
                    href={member.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir Instagram de ${member.name.replace("\n", " ")}`}
                  >
                    <img className="team-background" src={`${A}/${member.background}`} alt="" />
                    <img
                      className={`team-person${member.image === "32858.png" ? " team-person--extended" : ""}`}
                      src={`${A}/${member.image}`}
                      alt={member.name.replace("\n", " ")}
                    />
                  </a>
                </div>
                <div className="team-copy">
                  <h3>
                    {member.name.split("\n").map((part) => (
                      <span key={part}>{part}</span>
                    ))}
                  </h3>
                  <ul>
                    {member.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                  <a href={member.instagram} target="_blank" rel="noreferrer">
                    {member.handle} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <img className="footer-background" src={`${A}/d2bf6.png`} alt="" aria-hidden="true" />
        <div className="content-wrap footer-grid" data-reveal>
          <div>
            <Brand onClick={() => navigate("inicio")} />
            <p>
              Tecnología y regeneración. Proyecto realizado por Grupo Windou.
              <br />
              Taller 3 — Diseño Multimedial (FDA, UNLP)
            </p>
          </div>
          <a href="https://www.instagram.com/neobloom.tdm3" target="_blank" rel="noreferrer">
            <span>Instagram Universo</span>
            <b>@neobloom.tdm3</b>
            <small>Archivo oficial ↗</small>
          </a>
          <a href="https://www.instagram.com/windou.tdm3" target="_blank" rel="noreferrer">
            <span>Instagram Windou</span>
            <b>@windou.tdm3</b>
            <small>Proceso y producción ↗</small>
          </a>
        </div>
        <div className="content-wrap footer-bottom" data-reveal data-reveal-delay="1">
          <nav>
            {navItems.map((item) => (
              <button key={item.id} onClick={() => navigate(item.id)}>
                {item.label}
              </button>
            ))}
          </nav>
          <p>Grupo Windou · UNLP · 2026</p>
        </div>
      </footer>

      {deviceOpen && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Unidad de cultivo NB-04"
          onMouseDown={() => setDeviceOpen(false)}
        >
          <div className="device-modal" onMouseDown={(event) => event.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setDeviceOpen(false)}
              aria-label="Cerrar"
            >
              ×
            </button>
            <div>
              <h2>¿De qué se trata este dispositivo?</h2>
              <p>
                La <strong>NB-04</strong> es una unidad de reciclaje simbiótico encargada de
                transformar residuos tecnológicos en energía limpia.
              </p>
              <p>
                Al ingresar componentes electrónicos en desuso, el módulo se activa a través de tres
                etapas internas: primero <strong>tritura</strong> el material sólido, luego{" "}
                <strong>purifica y sintetiza</strong> los elementos mediante compuestos biológicos,
                y finalmente <strong>materializa</strong> el resultado en una cápsula energética
                lista para alimentar la red urbana.
              </p>
            </div>
            <div className="device-model">
              <img src={`${A}/908f4.png`} alt="Unidad de reciclaje simbiótico NB-04" />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
