import React, {
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./CommentForm.css";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../store/reducer";
import { useFormik } from "formik";

const validate = (values: { textArea: string }) => {
  const errors: { textArea?: string } = {};
  if (!values.textArea) {
    errors.textArea = "Requared";
  } else if (values.textArea.length <= 3) {
    errors.textArea = "Введиет больше 3х символов";
  } else if (values.textArea.length > 30) {
    errors.textArea = "Введиет меньше 30-и символов";
  }
  return errors;
};

export function CommentFormFormik() {
  const formik = useFormik({
    initialValues: {
      textArea: "",
    },
    validate,
    validateOnChange: false,
    validateOnBlur: false,
    onSubmit: (values, { resetForm }) => {
      alert(JSON.stringify(values, null, 2));
      resetForm();
    },
  });

  const ref = useRef<HTMLTextAreaElement>(null);

  const userData = useSelector<RootState, RootState["userData"]>(
    (state) => state.userData,
  );
  const nameUser = userData.name ? userData.name : "Аноним";
  useEffect(() => {
    ref.current?.focus;
  }, []);
  return (
    <form className={styles.form} onSubmit={formik.handleSubmit}>
      <textarea
        name="textArea"
        className={styles.input}
        value={formik.values.textArea}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        ref={ref}
        aria-invalid={formik.errors.textArea ? true : undefined} //для отображения ошибки валидации
      />
      {console.log("touched", formik.touched.textArea)}
      {console.log("errors", formik.errors.textArea)}
      {formik.submitCount > 0 && formik.errors.textArea ? (
        <div>{formik.errors.textArea}</div>
      ) : null}
      {/* //placeholder */}
      {!formik.values.textArea && (
        <div className={styles.wrapPlacholder}>
          <span className={styles.placeholderName}>{nameUser}</span>
          <span className={styles.placeholderDescr}>
            ,FORMIK оставьте ваш комментарий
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
