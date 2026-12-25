import { Action, ActionCreator } from "redux"
import { ThunkAction } from "redux-thunk"
import { IPostsContextData, RootState } from "../reducer"
import Axios from "axios"
import { useState } from "react"
//POSTS_REQUEST
export const POSTS_REQUEST='POSTS_REQUEST' //константа
export type PostsRequestActon={
    type: typeof POSTS_REQUEST
}
//экшин креатор
export  const postsRequest: ActionCreator<PostsRequestActon>=()=>({
    type:POSTS_REQUEST
})
//SUCCESS-Успех
export const POSTS_REQUEST_SUCCESS='POSTS_REQUEST_SUCCESS'
export type PostsRequestSuccessActon={
    type: typeof POSTS_REQUEST_SUCCESS;
    postsData:IPostsContextData;
    page:number;
}
export  const postsRequestSuccess: ActionCreator<PostsRequestSuccessActon>=(postsData:IPostsContextData, page:number)=>({
    type:POSTS_REQUEST_SUCCESS,
    postsData,
    page
})
//ERROR-Ошибка
export const POSTS_REQUEST_ERROR='POSTS_REQUEST_ERROR'
export type PostsRequestErrorActon={
    type: typeof POSTS_REQUEST_ERROR;
    error:string
}
export  const postsRequestError: ActionCreator<PostsRequestErrorActon>=(error:string)=>({
    type:POSTS_REQUEST_ERROR,
    error
})
//акшин креатор создает фанк
//типизация из документрации (можно в отдельный тип) ThunkAction<void, RootState, unknown, Action<string>>
//ф-я кот возвращает фанк
export const postsRequestAsync=(page:number): ThunkAction<void, RootState, unknown, Action<string>>=>(dispatch, getState)=>{
    // const [posts, setPosts] = useState({});
    console.log('postsRequestAsync page :',page )
    dispatch(postsRequest());

     Axios
        .get("/api/posts", {
            params:{
                page:page
            }
        })
        .then((resp) => {
        const children = resp.data?.data?.children || [];
        // Превращаем массив Reddit ({ data: { ... } }) в плоский массив IPostContextData[]
        const formattedPosts = children.map((item: any) => ({
          ...item.data,
          // Достаем icon_img из вложенного sr_detail на верхний уровень, как в вашем интерфейсе IPostContextData
          icon_img: item.data?.sr_detail?.icon_img || "",
        }));
        dispatch(postsRequestSuccess({data: formattedPosts},page))
        // setPosts({ data: formattedPosts });
      })
      .catch((error)=>{
        console.log('ERR posts action',error)
        dispatch(postsRequestError(String(error)))
      })
}