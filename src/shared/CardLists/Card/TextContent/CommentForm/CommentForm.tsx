import React, { ChangeEvent, FormEvent, useContext, useRef } from "react";
import styles from "./CommentForm.css";
import { userContext } from "../../../../../context/userContext";
import { useUserData } from "../../../../../utils/hooks/useUserData";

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
  // const userData = useContext(userContext);
  const [userData] = useUserData();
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
