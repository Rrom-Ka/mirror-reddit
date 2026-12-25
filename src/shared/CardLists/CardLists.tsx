import React, { useEffect, useRef } from "react";
import styles from "./CardLists.css";
import { Card } from "./Card/Card";
import { usePostsData } from "../../utils/hooks/usePostsData";
import { IPostContextData, RootState, Token } from "../../store/reducer";
import { Text } from "../HOC/Text";
import { Ecolors } from "../../types/Ecolors";
import { useSelector } from "react-redux";
import { FixedSizeList as List } from "react-window";

export function CardLists() {
  const token = useSelector<RootState, Token>((state) => state.token); //получаем токен из редакс
  const bottomOfList = useRef<HTMLDivElement>(null); //реф метки
  const { posts, loading, errorLoading, loadNextPage } = usePostsData(token); //получаем данные для постов и состояния для лоадера и еррор(с ошибкой)

  return (
    <ul className={styles.cardLists}>
      {posts.data.length === 0 && !loading && !errorLoading && (
        //если нет ни одного поста
        <Text size={20} color={Ecolors.gray99}>
          Нет ни одного поста
        </Text>
      )}
      {/* List рендерится ОДИН раз, без .map() */}
      {posts.data.length > 0 && (
        <List
          height={600}
          itemCount={posts.data.length}
          itemSize={150}
          width="100%"
          onItemsRendered={({ visibleStopIndex }) => {
            if (visibleStopIndex >= posts.data.length - 3 && !loading) {
              loadNextPage();
            }
          }}
        >
          {({ index, style }) => {
            const item = posts.data[index];
            return (
              <div style={style}>
                <Card key={item.id} {...item} />
              </div>
            );
          }}
        </List>
      )}
      {
        // //загруззка постов
        // posts.data.map((item: IPostContextData) => (
        //   <Card key={item.id} {...item} />
        // ))
      }
      {/* создаем метку для обсервер */}
      <div ref={bottomOfList} />

      {loading && (
        //когда загрузка
        <Text size={20} color={Ecolors.gray99}>
          Loader...
        </Text>
      )}

      {errorLoading && (
        <Text size={20} color={Ecolors.gray99}>
          {errorLoading}
        </Text>
      )}
    </ul>
  );
}
