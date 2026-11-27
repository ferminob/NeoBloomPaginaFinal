import { useEffect, useRef, useState, type ReactNode } from "react";

const A = `${import.meta.env.BASE_URL}assets`;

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

const transmedia = [
  {
    label: "01 Póster",
    title: "Póster y primer contacto",
    image: "dd8a4.png",
    text: "Póster intervenido con forma de zapatilla eléctrica cuyos tomas contienen brotes con el sticker de NeoBloom, dando inicio al recorrido.",
  },
  {
    label: "02 Flyer",
    title: "La invitación al ecosistema",
    image: "2a107.png",
    text: "Una pieza que funciona como umbral: anticipa el lenguaje visual del universo y acerca las primeras coordenadas del encuentro.",
  },
  {
    label: "03 Web",
    title: "Archivo vivo digital",
    image: "179e4.png",
    text: "El recorrido continúa en una experiencia digital que reúne señales, historias y fragmentos del sistema NeoBloom.",
  },
  {
    label: "04 Simulador",
    title: "Exploración del cultivo",
    image: "d01d1.png",
    text: "Una interfaz para inspeccionar el comportamiento de las unidades y comprender los vínculos que sostienen el ecosistema.",
  },
  {
    label: "05 Coordenadas",
    title: "Rastros en la ciudad",
    image: "ca9ca.png",
    text: "Las piezas físicas conectan puntos del recorrido y transforman cada hallazgo en una nueva entrada al universo.",
  },
  {
    label: "06 Enlace",
    title: "Un sistema conectado",
    image: "cb20d.png",
    text: "Cada soporte conduce al siguiente y construye una narrativa que se despliega entre lo digital y lo material.",
  },
];

const materials = [
  {
    code: "NB-01",
    name: "Membrana Bloom",
    image: "1036e.png",
    text: "Una piel táctil y sonora que cuida la vida sin cambiarle la esencia.",
    cycle: "14 días",
    origin: "Huerto sur",
  },
  {
    code: "NB-02",
    name: "Panel Bio-Link",
    image: "5ea63.png",
    text: "Tocalo y la presión de tu mano se convierte en energía para la ciudad.",
    cycle: "8 meses",
    origin: "Torre H",
  },
  {
    code: "NB-03",
    name: "Emulador de olor",
    image: "a60c2.png",
    text: "Un purificador de ambientes donde naturaleza y tecnología trabajan codo a codo.",
    cycle: "72 horas",
    origin: "Estación C",
  },
];

const reels = [
  ["fc899.png", "Registro y equipo"],
  ["cb20d.png", "Piezas del recorrido"],
  ["57dda.png", "Producción audiovisual"],
  ["19478.png", "Pruebas de instalación"],
  ["ca9ca.png", "Montaje del espacio"],
  ["d01d1.png", "Proyección del sistema"],
  ["2a107.png", "Construcción de piezas"],
  ["179e4.png", "Primeros prototipos"],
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
    name: "Estefania\nRafaelli",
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

function Eyebrow({ children, index }: { children: ReactNode; index: string }) {
  return (
    <div className="eyebrow">
      <span>{index}</span>
      {children}
    </div>
  );
}

function InlineMedia({
  image,
  title,
  className = "",
  children,
}: {
  image: string;
  title: string;
  className?: string;
  children?: ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <div ref={frameRef} className={`inline-media ${playing ? "playing" : ""} ${className}`}>
      <img src={`${A}/${image}`} alt={title} />
      <button
        className="play-button"
        onClick={() => setPlaying((value) => !value)}
        aria-label={playing ? `Pausar ${title}` : `Reproducir ${title}`}
      >
        {playing ? "Ⅱ" : "▶"}
      </button>
      <button
        className="fullscreen-button"
        onClick={() => frameRef.current?.requestFullscreen?.()}
        aria-label="Ver en pantalla completa"
      >
        ⛶
      </button>
      <span className="media-progress" />
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [transmediaIndex, setTransmediaIndex] = useState(0);
  const [deviceOpen, setDeviceOpen] = useState(false);
  const [materialActive, setMaterialActive] = useState(0);
  const [materialsPaused, setMaterialsPaused] = useState(false);
  const [deviceTilt, setDeviceTilt] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState<SectionId>("inicio");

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
    document.body.style.overflow = deviceOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [deviceOpen]);

  useEffect(() => {
    if (materialsPaused) return;
    const timer = window.setInterval(() => {
      setMaterialActive((current) => (current + 1) % materials.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [materialsPaused]);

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
        <img className="particles" src={`${A}/c5fda.svg`} alt="" />
        <div className="hero-content">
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
        <button className="scroll-cue" onClick={() => navigate("manifiesto")}>
          <span>Descender</span>
          <i />
        </button>
      </section>

      <section id="manifiesto" className="manifesto section-shell grid-bg">
        <div className="content-wrap">
          <Eyebrow index="01">Manifiesto</Eyebrow>
          <h2>Un nuevo ciclo comienza a crecer</h2>
          <div className="manifesto-grid">
            <div className="manifesto-copy">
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
            <div className="manifesto-portrait">
              <img src={`${A}/20088.png`} alt="Retrato dentro del universo NeoBloom" />
              <span>01 — El vínculo</span>
            </div>
          </div>

          <div className="device-intro">
            <div>
              <Eyebrow index="02">Unidad de cultivo</Eyebrow>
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
            <button
              className="device-visual"
              onClick={() => setDeviceOpen(true)}
              onPointerMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                setDeviceTilt({
                  x: ((event.clientY - bounds.top) / bounds.height - 0.5) * -10,
                  y: ((event.clientX - bounds.left) / bounds.width - 0.5) * 12,
                });
              }}
              onPointerLeave={() => setDeviceTilt({ x: 0, y: 0 })}
              aria-label="Explorar NB-04"
            >
              <img
                src={`${A}/8f3e3.png`}
                alt="Unidad de cultivo NB-04"
                style={{
                  transform: `perspective(800px) rotateX(${deviceTilt.x}deg) rotateY(${deviceTilt.y}deg)`,
                }}
              />
              <b>NB—04</b>
            </button>
          </div>
        </div>
      </section>

      <section id="transmedia" className="transmedia section-shell">
        <div className="content-wrap">
          <div className="split-heading">
            <div>
              <Eyebrow index="03">Transmedia</Eyebrow>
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

          <div className="transmedia-panel">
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
            <div className="community-heading">
              <div>
                <span>COMUNIDAD</span>
                <h3>Comunidad CO-BLOOM</h3>
              </div>
              <a
                href="https://www.instagram.com/comunidad_cobloom"
                target="_blank"
                rel="noreferrer"
              >
                @comunidad_cobloom ↗
              </a>
            </div>
            <p>
              Una cuenta cercana y juvenil que amplifica cada acontecimiento: survival kit, GRWM,
              memes del universo y cuenta regresiva hacia la cosecha.
            </p>
            <div className="community-cards">
              {[
                ["fb149.png", "La señal apareció", "VER PUBLICACIÓN"],
                ["462ea.png", "Survival kit", "ABRIR ARCHIVO"],
                ["1db33.png", "Cuenta regresiva", "DESCUBRIR"],
              ].map(([image, title, label]) => (
                <article key={image}>
                  <InlineMedia image={image} title={title} />
                  <strong>{title}</strong>
                  <a
                    href="https://www.instagram.com/comunidad_cobloom"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {label} ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="biomateriales" className="materials section-shell">
        <div className="content-wrap">
          <Eyebrow index="04">Biomateriales</Eyebrow>
          <h2>Nueve biomateriales que ya están creciendo</h2>
          <p className="section-lead">
            Tres organismos tecnológicos que combinan materia viva, energía y respuesta sensorial.
          </p>
          <div className="material-grid">
            {materials.map((material, index) => (
              <article
                key={material.code}
                className={materialActive === index ? "active" : ""}
                onMouseEnter={() => {
                  setMaterialActive(index);
                  setMaterialsPaused(true);
                }}
                onMouseLeave={() => setMaterialsPaused(false)}
              >
                <div className="specimen">
                  <span className="scan-line" />
                  <img src={`${A}/${material.image}`} alt={material.name} />
                </div>
                <span className="material-code">{material.code}</span>
                <h3>{material.name}</h3>
                <p>{material.text}</p>
                <dl>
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
        </div>
      </section>

      <section id="instalacion" className="installation section-shell">
        <img className="installation-bg" src={`${A}/c9984.png`} alt="" />
        <div className="content-wrap">
          <Eyebrow index="05">Instalación</Eyebrow>
          <h2>La noche del CO-Bloom</h2>
          <p className="section-lead">
            Una experiencia inmersiva de cultivo colaborativo. El sistema responde a los acuerdos,
            las acciones y la sincronía entre quienes lo habitan.
          </p>
          <div className="installation-layout">
            <InlineMedia
              image="59127.png"
              title="Registro de la experiencia"
              className="installation-hero"
            >
              <em>REGISTRO DE LA EXPERIENCIA</em>
            </InlineMedia>
            <div className="installation-data">
              <div>
                <span>01</span>
                <b>Interfaz</b>
                <p>10 cápsulas y sensores. Cinco especímenes por lateral.</p>
              </div>
              <div>
                <span>02</span>
                <b>Señalización</b>
                <p>Secuencia de luces LED que exige diálogo.</p>
              </div>
              <div>
                <span>03</span>
                <b>Feedback</b>
                <p>Proyección orgánica ante la armonía o glitcheada ante el desfasaje.</p>
              </div>
            </div>
            <div className="installation-still">
              <img src={`${A}/c9984.png`} alt="Detalle de cultivo verde" />
            </div>
            <div className="installation-still">
              <img src={`${A}/b4dac.png`} alt="Mesa de cultivo" />
            </div>
            <div className="installation-still">
              <img src={`${A}/d01d1.png`} alt="Proyección del sistema" />
            </div>
            <div className="installation-still">
              <img src={`${A}/54a43.png`} alt="Cápsulas de cultivo" />
            </div>
          </div>
          <div className="system-icons">
            {[
              ["fdd06.png", "Proyección"],
              ["ef67e.png", "Señal"],
              ["7d6f2.png", "Interfaz"],
              ["dd8a4.png", "Cultivo"],
            ].map(([image, label]) => (
              <div key={image}>
                <img src={`${A}/${image}`} alt="" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process section-shell">
        <div className="content-wrap">
          <Eyebrow index="06">Proceso</Eyebrow>
          <h2>Grupo Windou</h2>
          <p className="section-lead">
            Una mirada al detrás de escena del proyecto y al recorrido que atravesamos para
            construir NeoBloom.
          </p>
          <div className="reel-grid">
            {reels.map(([image, title], index) => (
              <InlineMedia key={`${image}-${index}`} image={image} title={title}>
                <strong>{title}</strong>
                <small>0{index + 1}</small>
              </InlineMedia>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="team section-shell grid-bg">
        <div className="content-wrap">
          <h2 className="team-title">Integrantes</h2>
          <div className="team-list">
            {team.map((member, index) => (
              <article key={member.name}>
                <div className="team-image">
                  <img className="team-background" src={`${A}/${member.background}`} alt="" />
                  <img
                    className="team-person"
                    src={`${A}/${member.image}`}
                    alt={member.name.replace("\n", " ")}
                  />
                </div>
                <div className="team-copy">
                  <div className="team-index">0{index + 1}</div>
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
        <div className="content-wrap footer-grid">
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
        <div className="content-wrap footer-bottom">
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
