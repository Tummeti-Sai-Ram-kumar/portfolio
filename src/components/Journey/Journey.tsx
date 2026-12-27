import type { FC, ReactElement } from "react";

import { Achievements } from "./Achievements/Achievements";
import { Education } from "./Education/Education";
import { Experience } from "./Experience/Experience";

import styles from "./Journey.module.css";

export type {
  JourneyAchievement,
  JourneyEducation,
  JourneyEmployer,
  JourneyRole,
} from "./journeyData";

export const Journey: FC = (): ReactElement => {
  return (
    <section className={styles.journey}>
      <h2 className={styles.journey__title}>My Journey So Far</h2>
      <div className={styles.journey__grid}>
        <Education className={styles.journey__area_education} />
        <Experience className={styles.journey__area_experience} />
        <Achievements className={styles.journey__area_achievements} />
      </div>
    </section>
  );
};