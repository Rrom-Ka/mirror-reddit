import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postsRequestAsync } from "../../store/posts/postsActions";
import { IPostsContextData, RootState, Token } from "../../store/reducer";

export function usePostsData(token:Token){
  const posts=useSelector<RootState, IPostsContextData>(state=>state.postsData.postsData)
  const loading = useSelector<RootState, boolean>(state=>state.postsData.loading)
  const errorLoading = useSelector<RootState, string>(state=>state.postsData.error)
    const dispatch=useDispatch()
    useEffect(()=>{
      if (!token) return //проверка на наличие токена если есть продлоджаем гурзить
        dispatch(postsRequestAsync())
    },[dispatch, token])
    return {posts, loading, errorLoading}
}
