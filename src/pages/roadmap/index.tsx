import Layout from "@theme/Layout";
import type { ReactNode } from "react";

import { SectionHeading } from "../../components/shared/SectionHeading";
import { RoadmapCard } from "../../features/roadmap/components/RoadmapCard";
import styles from "./styles.module.css";

type RoadmapItem = {
  title: string;
  description: string;
  applicationText: string;
  isCompleted: boolean;
};

const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    title: "Pro Git",
    description:
      "Una mirada en profundidad a cómo funciona Git detrás de los comandos que utilizo cada día.",
    applicationText:
      "Trabajar con ramas e historiales con más confianza y tomar mejores decisiones al hacer merge o rebase.",
    isCompleted: true,
  },
  {
    title: "Inspirado",
    description:
      "Principios para crear productos tecnológicos que los clientes realmente valoran.",
    applicationText:
      "Descubrir problemas que merece la pena resolver y equilibrar las necesidades de los clientes, el negocio y la tecnología.",
    isCompleted: true,
  },
  {
    title: "The Mom Test",
    description:
      "Una guía para mantener mejores conversaciones con los clientes y validar una idea de negocio sin depender de opiniones complacientes.",
    applicationText:
      "Hacer preguntas que revelen problemas y comportamientos reales, evitando respuestas amables que pueden llevar a conclusiones equivocadas.",
    isCompleted: false,
  },
];

export default function RoadmapPage(): ReactNode {
  return (
    <Layout
      title="Roadmap"
      description="Hoja de ruta de Código & Pasta con los próximos hitos del sitio."
    >
      <main className={styles.page}>
        <div className="container">
          <section className={styles.section} aria-labelledby="roadmap-title">
            <SectionHeading
              className={styles.heading}
              eyebrow="Roadmap"
              title={
                <span id="roadmap-title">
                  Mi ruta de aprendizaje y proyectos
                </span>
              }
              description="Aquí organizo lo que aprendo, refuerzo fundamentos y lo llevo a proyectos reales, no solo a nivel técnico, también de producto."
            />

            <ol className={styles.list}>
              {[...ROADMAP_ITEMS].reverse().map((item) => (
                <li key={item.title} className={styles.item}>
                  <RoadmapCard className={styles.card} {...item} />
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    </Layout>
  );
}
