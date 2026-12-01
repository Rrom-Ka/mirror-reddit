import React, { useContext } from "react";
import styles from "./CommentList.css";
import { userContext } from "../../../../../context/userContext";
import { TextContent } from "../TextContent";
export interface CommentListProps {
  comentList: string;
}

export function CommentList({ comentList }: CommentListProps) {
  // const userData = useContext(userContext);
  return (
    <div className={styles.commentlist}>
      <div className={styles.headerComment}>
        <TextContent modal={false} />
        <span className={styles.liga}>Лига юристов</span>
      </div>
      <div className={styles.descrComment}>{comentList}</div>
    </div>
  );
}
