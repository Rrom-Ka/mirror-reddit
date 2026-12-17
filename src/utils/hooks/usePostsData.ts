import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postsRequestAsync } from "../../store/posts/postsActions";
import { IPostsContextData, RootState } from "../../store/reducer";

export function usePostsData(){
  const posts=useSelector<RootState, IPostsContextData>(state=>state.postsData.postsData)
  const loading = useSelector<RootState, boolean>(state=>state.postsData.loading)
   
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(postsRequestAsync())
    },[dispatch])
    return {posts, loading}
}
