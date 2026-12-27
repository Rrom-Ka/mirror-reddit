import React from "react";
import styles from "./Title.css";
import { ITextContentProps } from "../TextContent";
import { Link } from "react-router-dom";

export function Title(textContentData: ITextContentProps) {
  textContentData.id;
  return (
    <>
      {textContentData.modal ? (
        <h2 className={styles.title}>
          <Link to={`/posts/${textContentData.id}`} className={styles.postLink}>
            {textContentData.title}
          </Link>
        </h2>
      ) : (
        <h2 className={styles.title}>{textContentData.title}</h2>
      )}
    </>
  );
}
