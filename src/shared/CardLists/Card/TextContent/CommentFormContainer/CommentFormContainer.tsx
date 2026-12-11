import React, { ChangeEvent, FormEvent, useContext, useRef } from "react";
import styles from "./CommentForm.css";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";
import { userContext } from "../../../../../context/userContext";
import { useDispatch, useSelector, useStore } from "react-redux";
import { RootState, updateComment } from "../../../../../store";
import { CommentForm } from "../CommentForm/CommentForm";
import { useUserData } from "../../../../../utils/hooks/useUserData";
interface ICommentFormProps {
  onTextareaMount?: (element: HTMLTextAreaElement | null) => void;
}
export function CommentFormContainer({ onTextareaMount }: ICommentFormProps) {
  const refArea = useRef<HTMLTextAreaElement>(null);
  // const userData = useContext(userContext);
  const [userData] = useUserData();
  const nameUser = userData.name ? userData.name : "Аноним";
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
    <CommentForm
      onTextareaMount={onTextareaMount}
      value={value}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
}
