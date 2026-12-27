import type { FC, ReactElement } from "react";

import { Project, type ProjectItem } from "./Project";

import styles from "./Projects.module.css";

const projects: ProjectItem[] = [
  {
    name: "Housie Game",
    description:
      "An engaging bingo-style game designed for any number of players. Each participant receives a unique ticket featuring numbers ranging from 1 to 100. As Alexa announces the numbers, players mark them off on their tickets.",
    code: "https://github.com/Tummeti-Sai-Ram-kumar/Housie-Game",
    demo: "https://www.amazon.in/Tummeti-Sai-Ram-Kumar-skill/dp/B084FHFGM5",
    image: "src/components/Projects/assets/housie-game.png",
  },
  {
    name: "Treasure Hunt",
    description:
      "A fast-paced game where you have 15 seconds to pick 5 unique numbers from 1 to 48. Five random treasures are hidden in this range. Begin with a 1000 balance, place your bet, and if your numbers match the treasures and win",
    code: "https://github.com/Tummeti-Sai-Ram-kumar/treasure-hunt",
    demo: "https://tummeti-sai-ram-kumar.github.io/treasure-hunt/",
    image: "src/components/Projects/assets/treasure-hunt.png",
  },
  {
    name: "E - Commerce Platform",
    description:
      "A responsive Next.js storefront for browsing apparel and accessories, with category navigation, product listings, a shopping cart, and a polished mobile-first UI deployed on Vercel.",
    code: "https://github.com/Tummeti-Sai-Ram-kumar/E-Commerce-Platform",
    demo: "https://e-commerce-platform-five-chi.vercel.app/",
    image: "src/components/Projects/assets/e-commerce.png",
  },
  {
    name: "Todo List",
    description:
      "A React app for adding, editing, completing, and deleting tasks in the browser. Built to practice component state, controlled inputs, and rendering dynamic lists with a lightweight, responsive UI.",
    code: "https://github.com/Tummeti-Sai-Ram-kumar/todolist",
    demo: "https://tummeti-sai-ram-kumar.github.io/todolist/",
    image: "src/components/Projects/assets/todo-list.png",
  },
];

export const Projects: FC = (): ReactElement => {
  return (
    <section className={styles.projects}>
      <h2 className={styles.projects__title}>What I&apos;ve Built</h2>
      <section className={styles.projects__list}>
        {projects.map((project) => (
          <Project key={project.name} project={project} />
        ))}
      </section>
    </section>
  );
};