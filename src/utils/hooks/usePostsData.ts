import { useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postsRequestAsync } from "../../store/posts/postsActions";
import { IPostsContextData, RootState, Token } from "../../store/reducer";

export function usePostsData(token: Token) {
  // Храним номер следующей страницы, чтобы он не сбрасывался при ререндерах
  const nextPage = useRef<number>(1);

  const posts = useSelector<RootState, IPostsContextData>(
    (state) => state.postsData.postsData
  );
  const loading = useSelector<RootState, boolean>(
    (state) => state.postsData.loading
  );
  const errorLoading = useSelector<RootState, string>(
    (state) => state.postsData.error
  );
  const dispatch = useDispatch();

  // Функция загрузки следующей страницы
  const loadNextPage = useCallback(() => {
    if (!token || loading) return;

    dispatch(postsRequestAsync(nextPage.current));
    nextPage.current += 1;
  }, [dispatch, token, loading]);

  // Автоматическая загрузка первой страницы, когда появился токен и список ещё пуст
  useEffect(() => {
    if (token && posts.data.length === 0) {
      loadNextPage();
    }
  }, [token, posts.data.length, loadNextPage]);

  return { posts, loading, errorLoading, loadNextPage };
}
