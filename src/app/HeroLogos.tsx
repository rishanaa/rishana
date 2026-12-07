import Image from "next/image";

const logos = [
  { file: "cellugltz", name: "Celluglitz by Cellupro Green", color: "#fff" },
  { file: "creamverse", name: "Cream Verse", color: "#643d24" },
  { file: "elevon", name: "Elevon", color: "#000" },
  { file: "lapstore", name: "Lapstore Infotech", color: "#000" },
  { file: "latveria", name: "Latveria", color: "#000" },
  { file: "sign", name: "Sign Laban", color: "#fff" },
  { file: "unomaze", name: "Unomaze", color: "#fff" },
  { file: "winshya", name: "Winshya Stories", color: "#0b3925" },
  { file: "woxro", name: "Woxro", color: "#000" },
];

export default function HeroLogos() {
  return (
    <div className="home-hero-logos" role="group" aria-label="Client logos">
      <div className="home-hero-logo-grid">
        {[0, 1, 2].map((column) => (
          <div className="home-hero-logo-column" key={column}>
            <div className="home-hero-logo-track">
              {[-1, 0, 1].map((repeat) => (
                <div className="home-hero-logo-sequence" key={repeat} aria-hidden={repeat !== 0}>
                  {logos.slice(column * 3, column * 3 + 3).map(({ file, name, color }) => (
                    <div className="home-hero-logo" key={file} style={{ backgroundColor: color }}>
                      <div className="home-hero-logo-art">
                        <Image
                          src={`/assets/hero-logos/${file}.webp`}
                          alt={repeat === 0 ? name : ""}
                          fill
                          sizes="(max-width: 700px) 26vw, 12vw"
                          loading="eager"
                          draggable={false}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
