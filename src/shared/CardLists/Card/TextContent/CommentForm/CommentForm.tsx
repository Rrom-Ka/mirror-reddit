import React, { ChangeEvent, FormEvent, useContext } from "react";
import styles from "./CommentForm.css";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";
import { userContext } from "../../../../../context/userContext";
import { commentConext } from "../../../../../context/commentContext";

export function CommentForm() {
  const userData = useContext(userContext);
  const nameUser = userData.name ? userData.name : "Аноним";
  //достаем value из textarea из контекста
  const { value, onChange } = useContext(commentConext);
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onChange(event.target.value);
  }
  function handleSubmit(event: FormEvent) {
    console.log(value, "123");
  }
  return (
    <form className={styles.form} onSubmit={preventAll(handleSubmit)}>
      <textarea
        className={styles.input}
        value={value}
        onChange={handleChange}
      />
      {/* //placeholder */}
      {!value && (
        <div className={styles.wrapPlacholder}>
          <span className={styles.placeholderName}>{nameUser}</span>
          <span className={styles.placeholderDescr}>
            , оставьте ваш комментарий
          </span>
        </div>
      )}
      <button type="submit" className={styles.button}>
        Комментировать
      </button>
    </form>
  );
}
