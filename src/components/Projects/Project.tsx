import type { FC, ReactElement } from "react";

import styles from "./Projects.module.css";

export type ProjectItem = {
  name: string;
  description: string;
  code: string;
  demo: string;
  image: string;
};

type ProjectProps = {
  project: ProjectItem;
};

export const Project: FC<ProjectProps> = ({ project }): ReactElement => {
  return (
    <article className={styles.project}>
      <img src={project.image} alt={project.name} className={styles.project__image} />
      <p className={styles.project__name}>{project.name}</p>
      <p className={styles.project__description}>{project.description}</p>
      <div className={styles.project__links}>
        <a href={project.demo} className={styles.project__demo}>
          Demo
        </a>
        <a href={project.code} className={styles.project__code}>
          Code
        </a>
      </div>
    </article>
  );
};
