import type { FC, ReactElement } from "react";

import { journeyAchievements } from "../journeyData";

import styles from "./Achievements.module.css";

type AchievementsProps = {
  className?: string;
};

export const Achievements: FC<AchievementsProps> = ({
  className,
}): ReactElement => {
  const rootClassName = className
    ? `${styles.achievements} ${className}`
    : styles.achievements;

  return (
    <section className={rootClassName}>
      <p className={styles.achievements__title}>Achievements</p>
      <article className={styles.achievements__card}>
        {journeyAchievements.map((achievement) => (
          <div key={achievement.title} className={styles.achievements__item}>
            <p>{achievement.title}</p>
            <p>{achievement.description}</p>
          </div>
        ))}
      </article>
    </section>
  );
};