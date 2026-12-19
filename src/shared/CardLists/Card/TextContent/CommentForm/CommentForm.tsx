import React, {
  ChangeEvent,
  FormEvent,
  useContext,
  useRef,
  useState,
} from "react";
import styles from "./CommentForm.css";
import { useUserData } from "../../../../../utils/hooks/useUserData";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../store/reducer";

export function CommentForm() {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(""); //состояние для value
  const [valueTouched, setValueTouched] = useState(false); //состояние для определения было ли поле задействовано
  const [valueError, setValueError] = useState(); //состояние если в поле введено не валидное значение
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
  }

  function habdleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setValue(event.target.value);
  }

  const userData = useSelector<RootState, RootState["userData"]>(
    (state) => state.userData,
  );
  const nameUser = userData.name ? userData.name : "Аноним";

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <textarea
        className={styles.input}
        value={value}
        onChange={habdleChange}
        ref={ref}
        aria-invalid={valueError ? true : undefined} //для отображения ошибки валидации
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
