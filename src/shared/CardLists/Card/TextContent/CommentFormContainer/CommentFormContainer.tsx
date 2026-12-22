import React, { ChangeEvent, FormEvent, useContext, useRef } from "react";
import styles from "./CommentForm.css";
import { useDispatch, useSelector, useStore } from "react-redux";
import { RootState, updateComment } from "../../../../../store/reducer";
import { CommentForm } from "../CommentForm/CommentForm";
import { useUserData } from "../../../../../utils/hooks/useUserData";
import { CommentFormFormik } from "../CommentForm/CommentFormFormik";
interface ICommentFormProps {
  onTextareaMount?: (element: HTMLTextAreaElement | null) => void;
}
export function CommentFormContainer({ onTextareaMount }: ICommentFormProps) {
  // const refArea = useRef<HTMLTextAreaElement>(null);

  // const nameUser = userData.name ? userData.name : "Аноним";
  //-------------REDUX
  //получем доступ к стор
  //useSelector - принимает селектор
  const value = useSelector<RootState, string>((state) => state.commentText);

  //ACTION
  const dispatch = useDispatch();
  //--------------

  //-------------REDUX
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    //переадем в dispatch актион
    dispatch(updateComment(event.target.value));
  }

  function handleSubmit(event: FormEvent) {
    console.log(value, "123");
  }
  return (
    <>
      <CommentForm
      /* // onTextareaMount={onTextareaMount}
      // value={value}
      // onChange={handleChange}
      // onSubmit={handleSubmit} */
      />
      {/* <CommentFormFormik /> */}
    </>
  );
}
