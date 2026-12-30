import React, { useRef } from "react";
import styles from "./Post.css";
import ReactDOM from "react-dom";
import { CommentPost } from "../CommentPost";
import { Controls } from "../../Controls";
import { TextContent } from "../TextContent";
import { useContentPostModal } from "../../../../../utils/hooks/useContentPostModal";
import { useModalClose } from "../../../../../utils/hooks/useModalClose";
import { IPostContextData, RootState } from "../../../../../store/reducer";
import { Redirect, useHistory, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export function PostContentNotHttp() {
  //запрос контента статьи и состояния его зугрузки
  let { id } = useParams<{ id: string }>();
  //получаем страницу  и ссотояние лоадера
  const { post, loading, error } = useContentPostModal(id);
  // if (error) {
  //   return <Redirect to="/404" />; // попадёт в <Route path="*">404 — страница не найдена</Route>
  // }

  // 2. Ищем этот пост (для заголовка в модалке) в общем списке постов в Redux по совпадению id
  const postData = useSelector<RootState, IPostContextData | undefined>(
    (state) => state.postsData.postsData.data.find((item) => item.id === id),
  );

  // Закрытие при клике вне модалки
  const ref = useRef<HTMLDivElement>(null);
  const history = useHistory();

  useModalClose(ref, () => history.push("/posts"));
  //проверка наличия соттвествующего текга для загузки модального окна
  const node = document.getElementById("modal_root");
  if (!node) return null;

  return ReactDOM.createPortal(
    <div className={styles.modal} ref={ref}>
      <div className={styles.wrapHeader}>
        <Controls />
        <TextContent {...postData} modal={false} />
      </div>

      {postData?.thumbnail && postData.thumbnail !== "self" && (
        <div className={styles.wrapImg}>
          <img src={postData.thumbnail} alt="" className={styles.img} />
        </div>
      )}

      <div className={styles.content}>
        {loading && <p className={styles.descr}>Загружаем содержимое...</p>}
        {error && (
          <p className={styles.descr}>404 : Пост не найден или был удалён</p>
        )}
        {post && (
          <div
            className={styles.descr}
            dangerouslySetInnerHTML={{ __html: post.body_html }}
          />
        )}
        <CommentPost />
      </div>
    </div>,
    node,
  );
}
