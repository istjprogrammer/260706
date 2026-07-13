import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import "./styles.css";

const albums = [
  {
    artist: "Balming Tiger",
    title: "Gongbu",
    cover: "https://www.datocms-assets.com/59180/1779185695-gongbu-2000.jpg?auto=format&w=500",
    tracks: [["01. Stretching", "0:55"], ["02. Cha Cha Cha", "3:01"], ["03. Janjan", "2:37"], ["04. Gongbu", "2:42"]],
    links: ["Spotify", "YouTube Music", "Apple Music", "Melon"]
  },
  {
    artist: "Balming Tiger",
    title: "Gojingamrae",
    cover: "https://www.datocms-assets.com/59180/1781162197-2026051311291431747_l-jpg.webp?auto=format&w=500",
    tracks: [["01. Gojingamrae", "1:43"]],
    links: ["Spotify", "Apple Music", "YouTube Music", "Genie"]
  },
  {
    artist: "Balming Tiger",
    title: "Home",
    cover: "https://www.datocms-assets.com/59180/1777368439-3000x3000.jpg?auto=format&w=500",
    tracks: [["01. Home", "3:55"]],
    links: ["Spotify", "Apple Music", "Tidal", "Line Music"]
  },
  {
    artist: "Omega Sapien",
    title: "Leader",
    cover: "https://www.datocms-assets.com/59180/1771082229-20791150.jpg?auto=format&w=500",
    tracks: [["01. Krapow", "2:29"], ["02. I Get Money", "1:45"], ["03. Chi", "3:06"]],
    links: ["Spotify", "Apple Music", "Melon", "TIDAL"]
  }
];

const videos = [
  {
    title: "Balming Tiger - Cunning City",
    poster: "https://www.datocms-assets.com/59180/1735110443-untitled-4.jpg?auto=format&w=500",
    src: "https://player.vimeo.com/progressive_redirect/playback/1042093941/rendition/1080p/file.mp4?loc=external&log_user=0&signature=3f2f02a16a4afabb8c1cea35671114b163bca2fe11658b20b63c519d650c36c5"
  },
  {
    title: "Balming Tiger - Big Butt",
    poster: "https://www.datocms-assets.com/59180/1731411920-maxresdefault.jpg?auto=format&w=500",
    src: "https://player.vimeo.com/progressive_redirect/playback/1020032947/rendition/720p/file.mp4?loc=external&log_user=0&signature=f286d65ad38ca941c9eee3520accd5211425141f30654f03b8d724b5c5efff3a"
  },
  {
    title: "Balming Tiger - UP!",
    poster: "https://www.datocms-assets.com/59180/1710514507-1280-720.jpg?auto=format&w=500",
    src: "https://player.vimeo.com/progressive_redirect/playback/915083189/rendition/1080p/file.mp4?loc=external&log_user=0&signature=00658d59c725e1969452fe29987cc1a6f8f399e9658bcb6f035ab273761ab9d4"
  }
];

const tours = [
  ["WORLD TOUR", "Seoul, KR", "2026.08.22"],
  ["SUMMER SONIC", "Tokyo, JP", "2026.08.29"],
  ["ALTERNATIVE K-POP NIGHT", "Los Angeles, US", "2026.09.13"]
];

function Plane({ position, rotation, args, color = "#ffffff", roughness = 0.72 }) {
  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} side={THREE.DoubleSide} />
    </mesh>
  );
}

function Box({ position, scale, color, roughness = 0.62 }) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} roughness={roughness} />
    </mesh>
  );
}

function Cylinder({ position, rotation = [0, 0, 0], args, color, roughness = 0.52, metalness = 0 }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <cylinderGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

function Torus({ position, rotation = [0, 0, 0], args, color, roughness = 0.3, metalness = 0.7, emissiveIntensity = 0 }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <torusGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} emissive={color} emissiveIntensity={emissiveIntensity} />
    </mesh>
  );
}

function EmissiveBox({ position, scale, color = "#ffe8b8", intensity = 1.4 }) {
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} toneMapped={false} />
    </mesh>
  );
}

function MarbleVeins() {
  const veins = [
    [[-7.7, -1.93, 3.4], [5.8, 0.018, 0.025], 0.18],
    [[-5.4, -1.925, -0.3], [4.8, 0.016, 0.022], -0.34],
    [[-1.2, -1.92, 2.2], [6.6, 0.018, 0.024], 0.38],
    [[2.6, -1.915, -2.2], [4.4, 0.014, 0.02], -0.2],
    [[6.1, -1.91, 1.1], [3.4, 0.012, 0.018], 0.52]
  ];

  return (
    <group>
      {veins.map(([position, scale, rotation], index) => (
        <mesh key={index} position={position} rotation={[-Math.PI / 2, 0, rotation]} scale={scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#c9c1b6" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function BasketballArena({ lightsOff }) {
  const light = lightsOff ? 0.38 : 1;

  return (
    <group>
      <ambientLight intensity={0.45 * light} />
      <directionalLight position={[0, 7, 4]} intensity={1.2 * light} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-5.5, 3.6, -3]} intensity={2.2 * light} distance={13} color="#fff4dc" />
      <pointLight position={[5.5, 3.6, -3]} intensity={2.2 * light} distance={13} color="#fff4dc" />
      <pointLight position={[0, 3.2, -9]} intensity={2.8 * light} distance={12} color="#fff1d0" />

      <Plane position={[0, -2, -1]} rotation={[-Math.PI / 2, 0, 0]} args={[20, 24]} color="#c7833f" roughness={0.42} />
      <Plane position={[0, 4, -1]} rotation={[Math.PI / 2, 0, 0]} args={[20, 24]} color="#1f2329" />
      <Plane position={[0, 1, -11]} rotation={[0, 0, 0]} args={[20, 6]} color="#23272f" />
      <Plane position={[0, 1, 9]} rotation={[0, Math.PI, 0]} args={[20, 6]} color="#1e2229" />
      <Plane position={[-10, 1, -1]} rotation={[0, Math.PI / 2, 0]} args={[20, 6]} color="#272b33" />
      <Plane position={[10, 1, -1]} rotation={[0, -Math.PI / 2, 0]} args={[20, 6]} color="#272b33" />

      {[-8, -4, 0, 4, 8].map((x) => (
        <Box key={`wood-x-${x}`} position={[x, -1.985, -1]} scale={[0.035, 0.02, 22.5]} color="#a86d33" roughness={0.5} />
      ))}
      {[-8, -4, 0, 4, 8].map((z) => (
        <Box key={`wood-z-${z}`} position={[0, -1.98, z]} scale={[18.8, 0.02, 0.028]} color="#d89b55" roughness={0.45} />
      ))}

      <Box position={[0, -1.91, -1]} scale={[16.2, 0.03, 0.055]} color="#f8f2e6" />
      <Box position={[0, -1.91, -9]} scale={[16.2, 0.03, 0.055]} color="#f8f2e6" />
      <Box position={[-8.1, -1.91, -5]} scale={[0.055, 0.03, 8.05]} color="#f8f2e6" />
      <Box position={[8.1, -1.91, -5]} scale={[0.055, 0.03, 8.05]} color="#f8f2e6" />
      <Box position={[0, -1.9, -5]} scale={[16.2, 0.03, 0.045]} color="#f8f2e6" />
      <Torus position={[0, -1.885, -5]} rotation={[Math.PI / 2, 0, 0]} args={[1.35, 0.022, 12, 96]} color="#f8f2e6" roughness={0.35} />
      <Torus position={[0, -1.885, -9]} rotation={[Math.PI / 2, 0, 0]} args={[1.8, 0.024, 12, 96]} color="#f8f2e6" roughness={0.35} />
      <Box position={[0, -1.89, -9.05]} scale={[3.6, 0.025, 2.45]} color="#243a73" roughness={0.48} />
      <Box position={[0, -1.875, -9.05]} scale={[2.7, 0.025, 1.8]} color="#c7833f" roughness={0.42} />

      <Box position={[0, 0.4, -10.82]} scale={[18.2, 4.8, 0.18]} color="#141820" roughness={0.58} />
      <Box position={[0, 1.88, -10.58]} scale={[4.8, 1.15, 0.12]} color="#08090b" roughness={0.38} />
      <EmissiveBox position={[0, 1.94, -10.48]} scale={[4.25, 0.08, 0.06]} color="#f68b2f" intensity={1.4} />
      <EmissiveBox position={[-1.25, 1.55, -10.48]} scale={[1.05, 0.08, 0.06]} color="#ffffff" intensity={1.2} />
      <EmissiveBox position={[1.25, 1.55, -10.48]} scale={[1.05, 0.08, 0.06]} color="#ffffff" intensity={1.2} />

      <Box position={[0, 0.72, -10.52]} scale={[2.2, 1.35, 0.08]} color="#edf3ff" roughness={0.2} />
      <Box position={[0, 0.72, -10.43]} scale={[1.6, 0.88, 0.05]} color="#fafcff" roughness={0.18} />
      <Box position={[0, -0.03, -10.1]} scale={[0.16, 1.55, 0.16]} color="#253144" roughness={0.4} />
      <Torus position={[0, 0.02, -9.68]} rotation={[Math.PI / 2, 0, 0]} args={[0.42, 0.035, 16, 64]} color="#f26b22" roughness={0.3} metalness={0.2} />
      {[-0.26, -0.13, 0, 0.13, 0.26].map((x) => (
        <Box key={`net-v-${x}`} position={[x, -0.22, -9.68]} scale={[0.012, 0.42, 0.012]} color="#f2f2f2" roughness={0.5} />
      ))}
      {[-0.18, -0.31].map((y) => (
        <Torus key={`net-h-${y}`} position={[0, y, -9.68]} rotation={[Math.PI / 2, 0, 0]} args={[0.32, 0.01, 8, 48]} color="#f2f2f2" roughness={0.5} />
      ))}

      {[-8.8, 8.8].map((x) => (
        <group key={`stands-${x}`}>
          {[0, 1, 2, 3].map((i) => (
            <Box key={i} position={[x, -1.55 + i * 0.42, -4.5 - i * 0.5]} scale={[1.25, 0.22, 5.8]} color={i % 2 ? "#e56b2f" : "#293b6f"} roughness={0.58} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <Cylinder key={`seat-${i}`} position={[x, -1.05 + (i % 3) * 0.38, -7.2 + i * 0.9]} args={[0.14, 0.14, 0.12, 18]} color={i % 2 ? "#f6d04d" : "#efefef"} roughness={0.55} />
          ))}
        </group>
      ))}

      <Box position={[-4.3, -1.55, -2.05]} scale={[2.7, 0.28, 0.8]} color="#20242b" roughness={0.48} />
      <Box position={[-4.3, -1.25, -2.42]} scale={[2.7, 0.72, 0.18]} color="#293b6f" roughness={0.52} />
      <Box position={[4.3, -1.55, -2.05]} scale={[2.7, 0.28, 0.8]} color="#20242b" roughness={0.48} />
      <Box position={[4.3, -1.25, -2.42]} scale={[2.7, 0.72, 0.18]} color="#e56b2f" roughness={0.52} />

      <mesh position={[2.0, -1.55, -3.5]} castShadow>
        <sphereGeometry args={[0.34, 32, 16]} />
        <meshStandardMaterial color="#d56b2a" roughness={0.55} />
      </mesh>
      <Torus position={[2.0, -1.55, -3.5]} rotation={[0.35, 0.2, 0]} args={[0.34, 0.006, 8, 48]} color="#2a211b" />

      <EmissiveBox position={[-5.5, 3.35, -5]} scale={[2.6, 0.08, 0.35]} color="#fff6df" intensity={1.5} />
      <EmissiveBox position={[5.5, 3.35, -5]} scale={[2.6, 0.08, 0.35]} color="#fff6df" intensity={1.5} />
      <EmissiveBox position={[0, 3.35, -8.8]} scale={[3.2, 0.08, 0.35]} color="#fff6df" intensity={1.65} />
    </group>
  );
}

function CameraRig() {
  const { camera, gl } = useThree();
  const drag = useRef({ active: false, x: 0, y: 0, yaw: 0, pitch: 0 });
  const view = useRef({ yaw: 0, pitch: 0 });

  useEffect(() => {
    camera.position.set(0, 0, 6.2);
    camera.fov = 68;
    camera.updateProjectionMatrix();
  }, [camera]);

  useEffect(() => {
    const el = gl.domElement;
    const down = (event) => {
      drag.current = { active: true, x: event.clientX, y: event.clientY, yaw: view.current.yaw, pitch: view.current.pitch };
      el.setPointerCapture?.(event.pointerId);
    };
    const move = (event) => {
      if (!drag.current.active) return;
      view.current.yaw = drag.current.yaw - (event.clientX - drag.current.x) * 0.004;
      view.current.pitch = THREE.MathUtils.clamp(drag.current.pitch - (event.clientY - drag.current.y) * 0.003, -0.75, 0.72);
    };
    const up = () => {
      drag.current.active = false;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl]);

  useFrame(() => {
    camera.rotation.order = "YXZ";
    camera.rotation.y = view.current.yaw;
    camera.rotation.x = view.current.pitch;
  });

  return null;
}

function Hotspot({ position, label, onClick }) {
  return (
    <Html position={position} transform occlude={false} distanceFactor={9}>
      <button className="spot" onClick={onClick} aria-label={label}>
        <span>{label}</span>
      </button>
    </Html>
  );
}

function Scene3D({ setActivePanel, lightsOff, setLightsOff, selectedVideo }) {
  return (
    <Canvas camera={{ position: [0, 0, 6.2], fov: 68 }} gl={{ antialias: true }} shadows dpr={[1, 1.75]}>
      <color attach="background" args={[lightsOff ? "#080b12" : "#151a22"]} />
      <BasketballArena lightsOff={lightsOff} />
      <CameraRig />
      <Hotspot position={[-4.3, -0.75, -2.35]} label="MUSIC" onClick={() => setActivePanel("music")} />
      <Hotspot position={[0, 1.58, -10.28]} label="VIDEO" onClick={() => setActivePanel("video")} />
      <Hotspot position={[0, -0.95, -5.05]} label="TOUR" onClick={() => setActivePanel("tour")} />
      <Hotspot position={[-8.25, 0.1, -5.2]} label="CONTACT" onClick={() => setActivePanel("contact")} />
      <Hotspot position={[8.25, 0.1, -5.2]} label="SHOP" onClick={() => window.open("https://heights-store.com/brand/detail.html?cate_no=3279&sort_method=5", "_blank", "noopener")} />
      <Hotspot position={[5.5, 3.0, -5]} label={lightsOff ? "ON" : "OFF"} onClick={() => setLightsOff((value) => !value)} />
      <Html position={[0, 1.58, -10.32]} transform distanceFactor={5.1}>
        <div className={`tv ${selectedVideo ? "active" : ""}`}>
          {selectedVideo && <video key={selectedVideo.src} src={selectedVideo.src} poster={selectedVideo.poster} muted playsInline loop autoPlay />}
        </div>
      </Html>
    </Canvas>
  );
}

function Menu({ activePanel, setActivePanel }) {
  return (
    <nav className="menu" aria-label="Primary">
      {["music", "video", "tour", "contact", "shop"].map((name) => (
        <button
          key={name}
          className={activePanel === name ? "active" : ""}
          onClick={() => (name === "shop" ? window.open("https://heights-store.com/brand/detail.html?cate_no=3279&sort_method=5", "_blank", "noopener") : setActivePanel(activePanel === name ? null : name))}
        >
          {name.toUpperCase()}
          <i />
          <b>x</b>
        </button>
      ))}
    </nav>
  );
}

function Panel({ name, activePanel, close, children }) {
  return (
    <section className={`panel panel-${name} ${activePanel === name ? "open" : ""}`}>
      <button className="back" onClick={close}>BACK</button>
      <div className="panel-scroll">{children}</div>
    </section>
  );
}

function Pill({ children }) {
  return <a className="pill" href="https://balmingtiger.com/" target="_blank" rel="noreferrer">{children}</a>;
}

function Panels({ activePanel, setActivePanel, selectedAlbum, setSelectedAlbum, selectedVideo, setSelectedVideo }) {
  const close = () => {
    setActivePanel(null);
    setSelectedAlbum(null);
  };

  return (
    <>
      <Panel name="music" activePanel={activePanel} close={close}>
        {albums.map((album) => (
          <button className={`item ${selectedAlbum === album ? "active" : ""}`} key={album.title} onClick={() => setSelectedAlbum(album)}>
            <img className="thumb" src={album.cover} alt={album.title} />
            <span className="meta"><strong>{album.artist}</strong><span>{album.title}</span></span>
          </button>
        ))}
      </Panel>
      <Panel name="video" activePanel={activePanel} close={close}>
        {videos.map((video) => (
          <button className={`item ${selectedVideo === video ? "active" : ""}`} key={video.title} onClick={() => setSelectedVideo(video)}>
            <img className="thumb video-thumb" src={video.poster} alt={video.title} />
            <span className="meta"><strong>{video.title}</strong></span>
          </button>
        ))}
      </Panel>
      <Panel name="tour" activePanel={activePanel} close={close}>
        {tours.map(([title, location, date]) => (
          <article className="item text-item" key={title}>
            <span className="meta"><strong>{title}</strong><span>{location}<br />{date}</span></span>
            <span className="pill-row"><Pill>VIEW DETAILS</Pill></span>
          </article>
        ))}
      </Panel>
      <Panel name="contact" activePanel={activePanel} close={close}>
        {[
          ["MANAGEMENT", ["Contact"]],
          ["BOOKING", ["Korea", "NA / SA", "UK / Europe", "Asia", "Australia"]],
          ["FOLLOW US", ["Instagram", "YouTube", "Facebook", "Twitter", "Soundcloud"]]
        ].map(([title, links]) => (
          <article className="item text-item" key={title}>
            <span className="meta"><strong>{title}</strong></span>
            <span className="pill-row">{links.map((link) => <Pill key={link}>{link}</Pill>)}</span>
          </article>
        ))}
      </Panel>
      <aside className={`detail ${selectedAlbum ? "open" : ""}`}>
        <button className="back" onClick={() => setSelectedAlbum(null)}>BACK</button>
        {selectedAlbum && (
          <div className="detail-inner">
            <img className="thumb" src={selectedAlbum.cover} alt={selectedAlbum.title} />
            <span className="meta"><strong>{selectedAlbum.artist}</strong><span>{selectedAlbum.title}</span></span>
            <ul className="tracks">
              {selectedAlbum.tracks.map(([title, time]) => <li key={title}><span>{title}</span><span>{time}</span></li>)}
            </ul>
            <span className="pill-row">{selectedAlbum.links.map((link) => <Pill key={link}>{link}</Pill>)}</span>
          </div>
        )}
      </aside>
    </>
  );
}

function Intro({ entered, setEntered }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((value) => Math.min(100, value + Math.ceil(Math.random() * 12)));
    }, 115);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={`intro ${entered ? "hide" : ""}`}>
      <div className="intro-inner">
        <img src="https://balmingtiger.com/imgs/logo.svg" alt="Balming Tiger" />
        {progress < 100 ? <p>LOADING <b>{progress}%</b></p> : <button onClick={() => setEntered(true)}>CLICK TO ENTER</button>}
      </div>
    </div>
  );
}

function App() {
  const [entered, setEntered] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [lightsOff, setLightsOff] = useState(false);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [muted, setMuted] = useState(false);
  const audio = useRef(null);

  useEffect(() => {
    if (!entered || !audio.current) return;
    audio.current.volume = 0.45;
    audio.current.play().catch(() => setMuted(true));
  }, [entered]);

  useEffect(() => {
    if (audio.current) audio.current.muted = muted;
  }, [muted]);

  return (
    <div className={lightsOff ? "app lights-off" : "app"}>
      <Scene3D setActivePanel={setActivePanel} lightsOff={lightsOff} setLightsOff={setLightsOff} selectedVideo={selectedVideo} />
      <div className="shade" />
      <Menu activePanel={activePanel} setActivePanel={setActivePanel} />
      <Panels activePanel={activePanel} setActivePanel={setActivePanel} selectedAlbum={selectedAlbum} setSelectedAlbum={setSelectedAlbum} selectedVideo={selectedVideo} setSelectedVideo={setSelectedVideo} />
      <button className={`mute ${muted ? "is-muted" : ""}`} onClick={() => setMuted((value) => !value)} aria-label="Toggle sound" />
      <Intro entered={entered} setEntered={setEntered} />
      <audio ref={audio} loop src="https://www.datocms-assets.com/59180/1711697745-elevator-music-sample-1.mp3" />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
