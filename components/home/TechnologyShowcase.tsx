import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TechnologyRibbon } from "./TechnologyRibbon";
import styles from "./TechnologyShowcase.module.css";

// Intrinsic canvas, then optical width at desktop scale and optional spacing correction. Keep vendor clear space.
// Sources and trademark notes are in TECHNOLOGY_SHOWCASE.md.
const marks: [string, string, number, number, number, number?][] = [
  ["Google", "showcase/google.png", 544, 184, 147],
  ["n8n", "hero/n8n.svg", 480, 96, 178],
  ["Salesforce", "hero/icons/salesforce.png", 192, 134, 93],
  ["OpenAI", "showcase/openai.svg", 1212, 542, 231, 30],
  ["Zoho", "showcase/zoho.svg", 1024, 450, 119],
  ["Shopify", "showcase/shopify.svg", 446, 128, 163],
  ["React", "react.svg", 569, 512, 61],
  ["Vercel", "showcase/vercel.svg", 2048, 407, 166],
  ["Google Analytics", "hero/icons/analytics.svg", 192, 192, 60],
  ["Claude", "showcase/claude.svg", 9156, 2000, 181],
  ["Meta", "showcase/meta.svg", 6962, 3000, 212, 27],
  ["WordPress", "hero/wordpress.png", 400, 136, 245, 17],
  ["Figma", "showcase/figma.svg", 1024, 640, 222, 44],
  ["HubSpot", "showcase/hubspot.svg", 1915, 543, 161],
  ["PostgreSQL", "postgresql.svg", 432, 445, 57],
  ["Make", "hero/make.svg", 963, 198, 157],
  ["Google Ads", "hero/icons/google-ads.svg", 192, 192, 63],
  ["Anthropic", "showcase/anthropic.svg", 590, 68, 209],
  ["WhatsApp", "showcase/whatsapp.svg", 1487, 346, 187],
  ["Next.js", "hero/nextjs.svg", 394, 80, 167],
  ["Google Gemini", "hero/icons/gemini.png", 128, 128, 62],
  ["Docker", "showcase/docker.svg", 4585, 758, 185],
  ["Firebase", "showcase/firebase.svg", 749, 205, 172],
  ["Zapier", "hero/zapier.svg", 500, 136, 144],
  ["Flutter", "showcase/flutter.svg", 585, 170, 151],
  ["Tailwind CSS", "showcase/tailwind.svg", 262, 33, 221],
];

const symbolOnly = new Set(["React", "Google Analytics", "PostgreSQL", "Google Ads", "Google Gemini"]);

export function TechnologyShowcase() {
  return (
    <section className={styles.section} aria-labelledby="technology-title">
      <Container>
        <Eyebrow className={styles.eyebrow}>SYSTEMS &amp; TECHNOLOGY</Eyebrow>
        <h2 id="technology-title" className="mt-4 text-balance font-display text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl">
          The technology behind the system.
        </h2>
        <p className="mt-4 text-balance text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
          The right tools. Working together for your business.
        </p>
      </Container>
      <TechnologyRibbon>
        {marks.map(([name, file, width, height, opticalWidth, inset = 0]) => (
          <li
            key={name}
            style={{
              marginInline: `calc(${-inset}px * var(--scale))`,
            }}
          >
            <Image
              unoptimized
              src={`/images/technology/${file}`}
              alt={symbolOnly.has(name) ? "" : name}
              style={{ width: `calc(${opticalWidth}px * var(--scale))` }}
              className={name === "Figma" ? styles.paddedWordmark : undefined}
              width={width}
              height={height}
            />
            {symbolOnly.has(name) && <span>{name}</span>}
          </li>
        ))}
      </TechnologyRibbon>
    </section>
  );
}
