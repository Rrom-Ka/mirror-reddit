import React, { useContext } from "react";
import styles from "./CardLists.css";
import { Card } from "./Card/Card";
import { usePostsData } from "../../utils/hooks/usePostsData";
import { useSelector } from "react-redux";
import { IPostContextData, RootState } from "../../store/reducer";

export function CardLists() {
  const { posts, loading } = usePostsData();
  // const postData = useSelector<RootState, IPostContextData[] | undefined>(
  //   (state) => state.postsData?.postsData,
  // );

  console.log("CardLists - posts", posts);

  return (
    <ul className={styles.cardLists}>
      {posts &&
        posts.data.map((item: IPostContextData) => (
          <Card key={item.id} {...item} />
        ))}
    </ul>
  );
}
