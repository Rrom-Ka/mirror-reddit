import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postsRequestAsync } from "../../store/posts/postsActions";
import { IPostsContextData, RootState, Token } from "../../store/reducer";

export function usePostsData(token:Token, bottomOfList:React.RefObject<HTMLDivElement>){

  // Храним номер следующей страницы в useRef, чтобы он не сбрасывался при ререндерах
  const nextPage = useRef<number>(1);
  const [nextRound, setNextRound] = useState(false);//флаг для загрузки/остановки след авто загрузок при скроле

  const posts=useSelector<RootState, IPostsContextData>(state=>state.postsData.postsData)
  const loading = useSelector<RootState, boolean>(state=>state.postsData.loading)
  const errorLoading = useSelector<RootState, string>(state=>state.postsData.error)
  const dispatch=useDispatch()
  //выносим код для загрузки следующей страницы в фукци и помещаем в useCallback, что бы небыло лишних редеров
    const loadNextPage=
      useCallback(()=>{
        dispatch(postsRequestAsync(nextPage.current));
        //  setNextRound(false)
        nextPage.current +=1 
        if(nextPage.current%3===0){
            setNextRound(true)//переводим флаг по достижении трех страниц в положение закрыт
        }
      },[dispatch])

    useEffect(()=>{
      if (!token || loading || nextRound) return //проверка на наличие токена, лоадера и флага если есть продлоджаем гурзить
         //подключаем обсервер
    //создаем обсервер
    //1 арг калбык кот запускается при достжения метки,
    //2 арг не обязательный, за сколько до метки буедт запущен калбэк
    const observer = new IntersectionObserver(
      //исправление постоянного вызова используя entries
      (entries) => {
        // Загружаем только если маячок в кадре и сейчас не идет другая загрузка
       if( entries[0].isIntersecting){
        loadNextPage()//вызываем ф-ю загрузки при скроле
        // }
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

    
  },[token, loading, nextRound, bottomOfList, loadNextPage])
  //функция нажатия на кнопку и загрпузки след стр (передаем в CardLists)
    const handleNextRound = () => {
      loadNextPage()//загузка страницы
      setNextRound(false);//перевод флага в открыто
    };
    return {posts, loading, errorLoading, nextRound, handleNextRound}
}
