import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { IPostContextData, RootState } from "../../store/reducer";
import { modalPostRequest, modalPostRequestAsync } from "../../store/modalPost/modalPostActions";
import { string } from "prop-types";

export interface IArticleData {
  body_html: string;
}

export function useContentPostModal(id?:string){
  const post=useSelector<RootState, IArticleData>(state=>state.postData.data)
  const loading = useSelector<RootState, boolean>(state=>state.postData.loading)
  const error = useSelector<RootState, string>((state) => state.postData.error);
 const dispatch=useDispatch()
const [article, setArticle] = useState<IArticleData | null>(null);
const [isLoading, setIsLoading] = useState(false);

  // Загрузка контента статьи с dev.to по переданному url
  useEffect(() => {
  if (!id) return ;
    dispatch(modalPostRequestAsync(id))
  }, [dispatch, id]);

  return {post, loading, error}
}