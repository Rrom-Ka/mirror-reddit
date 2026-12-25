import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postsRequestAsync } from "../../store/posts/postsActions";
import { IPostsContextData, RootState, Token } from "../../store/reducer";

export function usePostsData(token:Token, bottomOfList:React.RefObject<HTMLDivElement>){
  // const  [page, setPage]=useState(1)
  // Храним номер следующей страницы в useRef, чтобы он не сбрасывался при ререндерах
  const nextPage = useRef<number>(1);
  const posts=useSelector<RootState, IPostsContextData>(state=>state.postsData.postsData)
  const loading = useSelector<RootState, boolean>(state=>state.postsData.loading)
  const errorLoading = useSelector<RootState, string>(state=>state.postsData.error)
    const dispatch=useDispatch()
    useEffect(()=>{
      if (!token) return //проверка на наличие токена если есть продлоджаем гурзить
         //подключаем обсервер
    //создаем обсервер
    //1 арг калбык кот запускается при достжения метки,
    //2 арг не обязательный, за сколько до метки буедт запущен калбэк
    const observer = new IntersectionObserver(
      //исправление постоянного вызова используя entries
      (entries) => {
        // Загружаем только если маячок в кадре и сейчас не идет другая загрузка
       if( entries[0].isIntersecting && !loading){
         dispatch(postsRequestAsync(nextPage.current));
         nextPage.current +=1 
       }
      },
      { rootMargin: "100px" },
    );
    //подключаем обсервер, те наблюдатель наблюдац за тем что находися в каррент
    if (bottomOfList.current) {
      observer.observe(bottomOfList.current);
    }
    //отписка от того что считал предудщий эффект
    return () => {
      if (bottomOfList.current) {
        observer.unobserve(bottomOfList.current);
      }
    };

    },[dispatch, token, bottomOfList.current, nextPage.current])
    return {posts, loading, errorLoading}
}
