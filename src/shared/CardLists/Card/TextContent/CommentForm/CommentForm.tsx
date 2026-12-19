import React, { ChangeEvent, FormEvent, useContext, useRef } from "react";
import styles from "./CommentForm.css";
import { useUserData } from "../../../../../utils/hooks/useUserData";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../store/reducer";

interface ICommentFormProps {
  onTextareaMount?: (element: HTMLTextAreaElement | null) => void;
  value: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (event: FormEvent) => void;
}

export function CommentForm({
  onTextareaMount,
  value,
  onChange,
  onSubmit,
}: ICommentFormProps) {
  const userData = useSelector<RootState, RootState["userData"]>(
    (state) => state.userData,
  );
  const nameUser = userData.name ? userData.name : "Аноним";

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <textarea
        className={styles.input}
        value={value}
        onChange={onChange}
        ref={onTextareaMount}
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
