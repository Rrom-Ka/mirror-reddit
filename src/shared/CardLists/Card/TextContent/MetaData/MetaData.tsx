import React from "react";
import styles from "./MetaData.css";
import { usePostsData } from "../../../../../utils/hooks/usePostsData";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ru";
import { IPostContextData } from "../../../../../store/reducer";
// import { timeAgo } from "../../../../utils/js/timeAgo";

dayjs.extend(relativeTime);
dayjs.locale("ru");

export interface ITextContentProps extends IPostContextData {
  modal: boolean;
  revers?: boolean;
}

export function MetaData(textContentData: ITextContentProps) {
  // console.log("MetaData>>", textContentData);
  return (
    <div
      className={`${styles.metaData} ${textContentData.revers === true && styles.metaDataRevers}`}
    >
      <div className={styles.userLik}>
        <div className={styles.wrapimg}>
          <img
            src={textContentData.icon_img}
            alt="avatar"
            className={styles.avatar}
          />
        </div>
        <a href={textContentData.url} className={styles.username}>
          {textContentData.author}
        </a>
      </div>
      <span className={styles.createdAt}>
        <span className={styles.publishedLabel}>Опубликовано</span>
        {textContentData.created_utc &&
          dayjs.unix(Number(textContentData.created_utc)).fromNow()}
        {/* {myTimeAgo} */}
      </span>
    </div>
  );
}
