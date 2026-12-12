import React, { useContext } from "react";
import styles from "./CardLists.css";
import { Card } from "./Card/Card";
import { usePostsData } from "../../utils/hooks/usePostsData";
import { useSelector } from "react-redux";
import { IPostContextData, IPostsContextData, RootState } from "../../store";

export function CardLists() {
  usePostsData();
  const postData = useSelector<RootState, IPostContextData[] | undefined>(
    (state) => state.postData?.data,
  );
  console.log("postData", postData);
  // const postData2 = useContext(postContext);
  // const postData = useContext(postContext).data;
  // console.log("postData2", postData2);

  return (
    <ul className={styles.cardLists}>
      {postData &&
        postData.map((item: IPostContextData) => (
          <Card key={item.id} {...item} />
        ))}
    </ul>
  );
}
