import type { FC, ReactElement } from "react";

import styles from "./MileStones.module.css";

interface MileStoneProps {
  header: string;
  list: string[];
}

export const MileStone: FC<MileStoneProps> = ({ header, list }): ReactElement => {
  return (
    <article className={styles.mileStones__article}>
      <p className={styles.mileStones__articleTitle}>{header}</p>
      <ul className={styles.mileStones__articleList}>
        {list.map((value, index) => (
          <li key={index} className={styles.mileStones__articleItem}>
            {value}
          </li>
        ))}
      </ul>
    </article>
  );
};
