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
  const [valueError, setValueError] = useState(""); //состояние если в поле введено не валидное значение
  const [touched, setTouched] = useState(false); //состояние если в поле введено не валидное значение
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setTouched(true);

    setValueError(validateValue());
    const isFormValid = !validateValue();
    if (!isFormValid) return;
    alert(`forma  GO-Go -:), ${value}`);
    setValue("");
  }

  function habdleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setValue(event.target.value);
    // setValueTouched(true);
  }

  // function handleBlur() {
  //   setValueTouched(true);
  // }

  //вычисление валидации на лету
  function validateValue() {
    if (value.length <= 3) return "Введиет больше 3х символов";
    if (value.length > 30) return "Введиет меньше 30-т символов";
    return "";
  }

  //запрет отрпавки формы
  // const isFormValid = !validateValue();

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
        // onBlur={handleBlur}
        ref={ref}
        aria-invalid={valueError ? true : undefined} //для отображения ошибки валидации
        // aria-invalid={validateValue() ? true : undefined} //для отображения ошибки валидации
      />
      {touched &&
        //если поторогано то можем вывести ошибку
        //  || valueTouched
        // validateValue() && <div>{validateValue()}</div>}
        valueError && <div>{valueError}</div>}
      {/* //placeholder */}
      {!value && (
        <div className={styles.wrapPlacholder}>
          <span className={styles.placeholderName}>{nameUser}</span>
          <span className={styles.placeholderDescr}>
            , оставьте ваш комментарий
          </span>
        </div>
      )}
      <button
        type="submit"
        className={styles.button}
        //  disabled={!isFormValid}
      >
        Комментировать
      </button>
    </form>
  );
}
