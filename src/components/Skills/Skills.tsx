import type { FC, ReactElement } from "react";

import { skills } from "./skillsData";

import styles from "./Skills.module.css";

export type { SkillCategory, SkillTech } from "./skillsData";

export const Skills: FC = (): ReactElement => {
  return (
    <section className={styles.skills}>
      <h2 className={styles.skills__title}>Skills & Technologies</h2>
      <div className={styles.skills__container}>
        {skills.map((skill, index) => (
          <article key={index} className={styles.skills__article}>
            <p className={styles.skills__articleTitle}>{skill.header}</p>
            <ul className={styles.skills__articleList}>
              {skill.tech.map((e, index) => (
                <li key={index} className={styles.skills__articleItem}>
                  <img src={e.icon} alt={e.name} width={20} height={20} />
                  {e.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};