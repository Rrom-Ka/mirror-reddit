import React, { FormEvent, useContext, useRef, useState } from "react";
import styles from "./CommentForm.css";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";
import { useUserData } from "../../../../../utils/hooks/useUserData";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../store/reducer";

export function CommentFormUnControled() {
  const [value, setValue] = useState<string | undefined>(undefined);
  const userData = useSelector<RootState, RootState["userData"]>(
    (state) => state.userData,
  );
  const nameUser = userData.name ? userData.name : "Аноним";
  //достаем value из textarea
  const ref = useRef<HTMLTextAreaElement>(null);
  function handleSubmit(event: FormEvent) {
    setValue(ref.current?.value);
    console.log(value);
  }
  function handleChange(event: FormEvent) {
    setValue(ref.current?.value);
    console.log(value);
  }
  return (
    <form className={styles.form} onSubmit={preventAll(handleSubmit)}>
      <textarea className={styles.input} ref={ref} onChange={handleChange} />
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
