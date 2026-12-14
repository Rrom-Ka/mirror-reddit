import React, { useContext } from "react";
import styles from "./CardLists.css";
import { Card } from "./Card/Card";
import { usePostsData } from "../../utils/hooks/usePostsData";
import { useSelector } from "react-redux";
import { IPostContextData, RootState } from "../../store/reducer";

export function CardLists() {
  usePostsData();
  const postData = useSelector<RootState, IPostContextData[] | undefined>(
    (state) => state.postsData?.data,
  );

  return (
    <ul className={styles.cardLists}>
      {postData &&
        postData.map((item: IPostContextData) => (
          <Card key={item.id} {...item} />
        ))}
    </ul>
  );
}
