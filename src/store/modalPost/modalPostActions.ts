import { Action, ActionCreator } from "redux"
import { ThunkAction } from "redux-thunk"
import { IPostContextData, RootState } from "../reducer"
import Axios from "axios"
import { string } from "prop-types"
import { IArticleData } from "../../utils/hooks/useContentPostModal"
//MODAL_POST_REQUEST
export const MODAL_POST_REQUEST='MODAL_POST_REQUEST' //константа
//тип экшена который будет отдавться экшине креатером
export type modalPostRequestActon={
    type: typeof MODAL_POST_REQUEST
}
//экшин креатор
export  const modalPostRequest: ActionCreator<modalPostRequestActon>=(id?:string)=>({
    type:MODAL_POST_REQUEST
})

//SUCCESS
export const MODAL_POST_REQUEST_SUCCESS='MODAL_POST_REQUEST_SUCCESS'
export type modalPostRequestSuccessActon={
    type: typeof MODAL_POST_REQUEST_SUCCESS;
    data: IArticleData
}
export  const modalPostRequestSuccess: ActionCreator<modalPostRequestSuccessActon>=(data:IArticleData)=>({
    type:MODAL_POST_REQUEST_SUCCESS,
    data
})

//ERROR
export const MODAL_POST_REQUEST_ERROR='MODAL_POST_REQUEST_ERROR'
export type modalPostRequestErrorActon={
    type: typeof MODAL_POST_REQUEST_ERROR;
    error:string
}
export  const modalPostRequestError: ActionCreator<modalPostRequestErrorActon>=(error:string)=>({
    type:MODAL_POST_REQUEST_ERROR,
    error
})

//акшин креатор создает фанк
//типизация из документрации (можно в отдельный тип) ThunkAction<void, RootState, unknown, Action<string>>
//ф-я кот возвращает фанк
export const modalPostRequestAsync=(id?:string): ThunkAction<void, RootState, unknown, Action<string>>=>(dispatch, getState)=>{

  dispatch(modalPostRequest());
    Axios
      .get(`https://dev.to/api/articles/${id}`)
      .then((res) => {
       const data={
          body_html: res.data.body_html,
        }
      dispatch(modalPostRequestSuccess(data))
      })
      .catch((error)=>{
        console.log('ERR modalPost action',error)
        dispatch(modalPostRequestError(String(error)))
      });
}