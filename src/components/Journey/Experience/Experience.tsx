import type { FC, ReactElement } from "react";

import type { JourneyEmployer } from "../journeyData";
import { journeyEmployers } from "../journeyData";

import styles from "./Experience.module.css";

type ExperienceProps = {
  className?: string;
};

export const Experience: FC<ExperienceProps> = ({
  className,
}): ReactElement => {
  const rootClassName = className
    ? `${styles.experience} ${className}`
    : styles.experience;

  return (
    <section className={rootClassName}>
      <p className={styles.experience__title}>Experience</p>
      {journeyEmployers.map((employer) => (
        <EmployerBlock key={employer.name} employer={employer} />
      ))}
    </section>
  );
};

type EmployerBlockProps = {
  employer: JourneyEmployer;
};

const EmployerBlock: FC<EmployerBlockProps> = ({
  employer,
}): ReactElement => (
  <div className={styles.experience__employer}>
    <header className={styles.experience__header}>
      <img
        className={styles.experience__logo}
        src={employer.logo}
        alt={employer.name}
      />
      <div className={styles.experience__company}>
        <p>{employer.name}</p>
        <p>{employer.location}</p>
      </div>
    </header>
    {employer.roles.map((role) => (
      <article key={role.title} className={styles.experience__role}>
        <p>{role.title}</p>
        <p>{role.period}</p>
      </article>
    ))}
  </div>
);