import React, { ChangeEvent, FormEvent, useContext, useState } from "react";
import styles from "./CommentPost.css";
import { commentConext } from "../../../../../context/commentContext";
import { userContext } from "../../../../../context/userContext";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";
import { CommentList, CommentListProps } from "../CommentList";
import { CommentFiltr } from "../CommentFiltr";
import { CommentForm } from "../CommentForm";

export function CommentPost() {
  const userData = useContext(userContext);
  // const nameUser = userData.name ? userData.name : "Аноним";
  // //достаем value из textarea из контекста
  // const { value, onChange } = useContext(commentConext);
  let comentList: string =
    "Сторонники тоталитаризма в науке будут объективно рассмотрены соответствующими инстанциями. Лишь реплицированные с зарубежных источников, современные исследования будут описаны максимально подробно. ";
  console.log(comentList);
  // function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
  //   onChange(event.target.value);
  // }
  // function handleSubmit(event: FormEvent) {
  //   console.log(value, "123");
  // }
  return (
    <>
      <CommentForm />
      {/* <form className={styles.form} onSubmit={preventAll(handleSubmit)}>
        <textarea
          className={styles.input}
          value={value}
          onChange={handleChange}
        /> */}
      {/* //placeholder */}
      {/* {!value && (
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
      </form> */}
      {comentList !== undefined && (
        <>
          <CommentFiltr />
          <CommentList comentList={comentList} />
        </>
      )}
    </>
  );
}
