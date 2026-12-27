import React, { useContext, useRef, useState } from "react";
import styles from "./Post.css";
import ReactDOM from "react-dom";
import axios from "axios";
import { CommentPost } from "../CommentPost";
import { Controls } from "../../Controls";
import { TextContent } from "../TextContent";
import { useContentPostModal } from "../../../../../utils/hooks/useContentPostModal";
import { useModalClose } from "../../../../../utils/hooks/useModalClose";
import { IPostContextData, RootState } from "../../../../../store/reducer";
import { useHistory, useParams } from "react-router";
import { postContextList } from "../../../../../context/postContextList";
import { useSelector } from "react-redux";

// interface IPostProps extends IPostContextData {
//   onClose?: () => void;
// }
interface IPostProps {
  onClose?: () => void;
}

export function PostContentNotHttp(onClose?: IPostProps) {
  //запрос контента статьи и состояния его зугрузки
  let { id } = useParams<{ id: string }>();
  const { post, loading } = useContentPostModal(id);
  // 2. Ищем этот пост в общем списке постов в Redux по совпадению id
  const postData = useSelector<RootState, IPostContextData | undefined>(
    (state) => state.postsData.postsData.data.find((item) => item.id === id),
  );

  // Закрытие при клике вне модалки
  const ref = useRef<HTMLDivElement>(null);

  const history = useHistory();

  // useModalClose(ref, postData.onClose);
  useModalClose(ref, () => history.push("/"));
  //проверка наличия соттвествующего текга для загузки модального окна
  const node = document.getElementById("modal_root");
  if (!node) return null;

  return ReactDOM.createPortal(
    <div className={styles.modal} ref={ref}>
      <div className={styles.wrapHeader}>
        <Controls />
        <TextContent {...postData} modal={false} />
      </div>

      <div className={styles.wrapImg}>
        <img src={postData?.thumbnail} alt="" className={styles.img} />
      </div>

      <div className={styles.content}>
        {loading && <p className={styles.descr}>Загружаем содержимое...</p>}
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
