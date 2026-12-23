import React from "react";
import styles from "./CardLists.css";
import { Card } from "./Card/Card";
import { usePostsData } from "../../utils/hooks/usePostsData";
import { IPostContextData, RootState, Token } from "../../store/reducer";
import { Text } from "../HOC/Text";
import { Ecolors } from "../../types/Ecolors";
import { useSelector } from "react-redux";

export function CardLists() {
  const token = useSelector<RootState, Token>((state) => state.token);
  const { posts, loading, errorLoading } = usePostsData(token);

  return (
    <ul className={styles.cardLists}>
      {posts.data.length === 0 && !loading && !errorLoading && (
        //если нет ни одного поста
        <Text size={20} color={Ecolors.gray99}>
          Нет ни одного поста
        </Text>
      )}
      {loading && (
        //когда загрузка
        <Text size={20} color={Ecolors.gray99}>
          Loader...
        </Text>
      )}
      {
        //загруззка постов
        posts.data.map((item: IPostContextData) => (
          <Card key={item.id} {...item} />
        ))
      }

      {errorLoading && (
        <Text size={20} color={Ecolors.gray99}>
          {errorLoading}
        </Text>
      )}
    </ul>
  );
}
