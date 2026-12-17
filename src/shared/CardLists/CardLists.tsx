import React from "react";
import styles from "./CardLists.css";
import { Card } from "./Card/Card";
import { usePostsData } from "../../utils/hooks/usePostsData";
import { IPostContextData } from "../../store/reducer";
import { Text } from "../HOC/Text";
import { Ecolors } from "../../types/Ecolors";

export function CardLists() {
  const { posts, loading } = usePostsData();

  return (
    <ul className={styles.cardLists}>
      {loading ? (
        <Text size={20} color={Ecolors.gray99}>
          Loader...
        </Text>
      ) : (
        posts.data.map((item: IPostContextData) => (
          <Card key={item.id} {...item} />
        ))
      )}
    </ul>
  );
}
