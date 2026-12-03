import React, { useEffect } from "react";
import styles from "./TextContent.css";
import { usePostsData } from "../../../../utils/hooks/usePostsData";
import { IPostContextData } from "../../../../context/postContext";
import { Title } from "./Title";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ru";
import { MetaData } from "./MetaData";
// import { timeAgo } from "../../../../utils/js/timeAgo";

dayjs.extend(relativeTime);
dayjs.locale("ru");

export interface ITextContentProps extends IPostContextData {
  modal: boolean;
  revers?: boolean;
}

export function TextContent(textContentData: ITextContentProps) {
  if (textContentData.modal === false) console.log(textContentData.url);
  //собственная ф-я для времени выхода статьи
  // const myTimeAgo = timeAgo(textContentData.created_utc);

  return (
    <div className={styles.textConent}>
      <MetaData {...textContentData} />

      <Title {...textContentData} />
    </div>
  );
}
