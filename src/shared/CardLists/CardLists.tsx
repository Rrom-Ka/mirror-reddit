import React, { useRef } from "react";
import styles from "./CardLists.css";
import { Card } from "./Card/Card";
import { usePostsData } from "../../utils/hooks/usePostsData";
import { IPostContextData, RootState, Token } from "../../store/reducer";
import { Text } from "../HOC/Text";
import { Ecolors } from "../../types/Ecolors";
import { useSelector } from "react-redux";

export function CardLists() {
  const token = useSelector<RootState, Token>((state) => state.token); //получаем токен из редакс
  const bottomOfList = useRef<HTMLDivElement>(null); //реф метки
  const { posts, loading, errorLoading, nextRound, handleNextRound } =
    usePostsData(token, bottomOfList); //получаем данные для постов и состояния для лоадера и еррор(с ошибкой)

  return (
    <ul className={styles.cardLists}>
      {posts.data.length === 0 && !loading && !errorLoading && (
        //если нет ни одного поста
        <Text size={20} color={Ecolors.gray99}>
          Нет ни одного поста
        </Text>
      )}

      {
        //загруззка постов
        posts.data.map((item: IPostContextData) => (
          <Card key={item.id} {...item} />
        ))
      }
      {/* создаем метку для обсервер */}
      <div ref={bottomOfList} />

      {loading && (
        //когда загрузка
        <Text size={20} color={Ecolors.gray99}>
          Loader...
        </Text>
      )}

      {/* {nextRound && ( */}
      {nextRound && !loading && (
        //когда загрузка
        <button className={styles.button} onClick={handleNextRound}>
          <Text size={20} color={Ecolors.gray99}>
            КНОПКА
          </Text>
        </button>
      )}

      {errorLoading && (
        <Text size={20} color={Ecolors.gray99}>
          {errorLoading}
        </Text>
      )}
    </ul>
  );
}
