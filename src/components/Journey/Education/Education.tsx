import type { FC, ReactElement } from "react";

import { journeyEducation } from "../journeyData";

import styles from "./Education.module.css";

type EducationProps = {
  className?: string;
};

export const Education: FC<EducationProps> = ({
  className,
}): ReactElement => {
  const rootClassName = className
    ? `${styles.education} ${className}`
    : styles.education;

  return (
    <section className={rootClassName}>
      <p className={styles.education__title}>Education</p>
      <article className={styles.education__card}>
        <p className={styles.education__institution}>
          {journeyEducation.institution}
        </p>
        <p className={styles.education__place}>{journeyEducation.place}</p>
        <p className={styles.education__degree}>{journeyEducation.degree}</p>
        <p className={styles.education__period}>{journeyEducation.period}</p>
      </article>
    </section>
  );
};