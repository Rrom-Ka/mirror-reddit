import React, { MouseEvent, useState } from "react";
import styles from "./CommentFiltr.css";
import { IconArrowDown } from "../../../../Icon/IconArrowDown";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";

export function CommentFiltr() {
  const [isOpen, setIsOpen] = useState(false);
  const [valueButton, setValueButton] = useState("Лучшее");
  function handleListControll(event: MouseEvent<HTMLLIElement>) {
    setIsOpen(!isOpen);
    setValueButton(event.currentTarget.textContent ?? "");
  }
  return (
    <div className={styles.commentFiltr}>
      <span className={styles.sortLabel}>Сортировать по:</span>
      <div className={styles.wrapList}>
        <button
          type={"button"}
          className={styles.buttonList}
          onClick={preventAll(() => setIsOpen(!isOpen))}
        >
          <span className={styles.buttonLabel}>{valueButton}</span>
          <span
            className={`${styles.buttonArrow} ${isOpen && styles.buttonArrowOpen}`}
          >
            <IconArrowDown />
          </span>
        </button>

        {/* {isOpen && ( */}
        <ul className={`${styles.filtrList} ${isOpen && styles.filtrListOpen}`}>
          <li
            className={styles.filtrItem}
            onClick={preventAll(handleListControll)}
          >
            Лучшее
          </li>
          <li
            className={styles.filtrItem}
            onClick={preventAll(handleListControll)}
          >
            Новые
          </li>
          <li
            className={styles.filtrItem}
            onClick={preventAll(handleListControll)}
          >
            Старые
          </li>
        </ul>
        {/* )} */}
      </div>
    </div>
  );
}
