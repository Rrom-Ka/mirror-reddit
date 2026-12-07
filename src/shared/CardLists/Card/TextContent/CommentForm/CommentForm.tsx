import React, { ChangeEvent, FormEvent, useContext, useRef } from "react";
import styles from "./CommentForm.css";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";
import { userContext } from "../../../../../context/userContext";
import { commentConext } from "../../../../../context/commentContext";
import { useDispatch, useSelector, useStore } from "react-redux";
import { RootState, updateComment } from "../../../../../App";
interface ICommentFormProps {
  onTextareaMount?: (element: HTMLTextAreaElement | null) => void;
}
export function CommentForm({ onTextareaMount }: ICommentFormProps) {
  const refArea = useRef<HTMLTextAreaElement>(null);
  const userData = useContext(userContext);
  const nameUser = userData.name ? userData.name : "Аноним";
  //-------------REDUX
  //получем доступ к стор
  //useSelector - принимает селектор
  const value = useSelector<RootState, string>((state) => state.commentText);
  //то же самое в две строки
  // const store = useStore<RootState>();
  // const value = store.getState().commentText;

  //ACTION
  const dispatch = useDispatch();
  //--------------
  //не РЕДАКС
  //достаем value из textarea из контекста
  // const { value, onChange } = useContext(commentConext);

  //-------------REDUX
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    //переадем в dispatch актион
    dispatch(updateComment(event.target.value));
    // dispatch({ type: "UPDATE_COMMENT", text: event.target.value });
  }
  //не РЕДАКС
  // function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
  //   onChange(event.target.value);
  // }
  function handleSubmit(event: FormEvent) {
    console.log(value, "123");
  }
  return (
    <form className={styles.form} onSubmit={preventAll(handleSubmit)}>
      <textarea
        className={styles.input}
        value={value}
        onChange={handleChange}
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
