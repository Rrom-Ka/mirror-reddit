import React, { useContext } from "react";
import styles from "./CommentList.css";
import { userContext } from "../../../../../context/userContext";
import { EIcons, Icon } from "../../../../HOC/Icon";
import { Ecolors, EcolorsVar } from "../../../../../types/Ecolors";
import { Break } from "../../../../HOC/Break";
import { Text } from "../../../../HOC/Text";
import { postContextList } from "../../../../../context/postContextList";
import { MetaData } from "../MetaData";
import { CommentListControl } from "../CommentListControl";
import { useUserData } from "../../../../../utils/hooks/useUserData";
export interface CommentListProps {
  comentList: string;
}

export function CommentList({ comentList }: CommentListProps) {
  const postData = useContext(postContextList);
  console.log(postData, "comentList");
  // const userData = useContext(userContext);
  const [userData] = useUserData();
  return (
    <div className={styles.commentlist}>
      <div className={styles.headerComment}>
        <MetaData
          icon_img={postData.icon_img}
          created_utc={postData.created_utc}
          author={postData.author}
          modal={false}
          revers={true}
        />
        <span className={styles.liga}>Лига юристов</span>
      </div>
      <div className={styles.descrComment}>{comentList}</div>
      <CommentListControl />
    </div>
  );
}
