import React from "react";
import styles from "./CommentPost.css";
import { CommentList } from "../CommentList";
import { CommentFiltr } from "../CommentFiltr";
import { CommentForm } from "../CommentForm";

export function CommentPost() {
  let comentList: string =
    "Сторонники тоталитаризма в науке будут объективно рассмотрены соответствующими инстанциями. Лишь реплицированные с зарубежных источников, современные исследования будут описаны максимально подробно. ";
  console.log(comentList);

  return (
    <>
      <CommentForm />
      {comentList !== undefined && (
        <>
          <CommentFiltr />
          <CommentList comentList={comentList} />
        </>
      )}
    </>
  );
}
