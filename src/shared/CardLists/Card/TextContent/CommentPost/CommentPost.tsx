import React from "react";
import styles from "./CommentPost.css";
import { CommentList } from "../CommentList";
import { CommentFiltr } from "../CommentFiltr";
import { CommentFormContainer } from "../CommentFormContainer";

export function CommentPost() {
  let comentList: string =
    "Сторонники тоталитаризма в науке будут объективно рассмотрены соответствующими инстанциями. Лишь реплицированные с зарубежных источников, современные исследования будут описаны максимально подробно. ";
  // console.log(comentList);

  return (
    <>
      <CommentFormContainer />
      {comentList !== undefined && (
        <>
          <CommentFiltr />
          <CommentList comentList={comentList} />
        </>
      )}
    </>
  );
}
