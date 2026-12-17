import { Action, ActionCreator } from "redux"
import { IUUserData } from "../../utils/hooks/useUserData"
import { ThunkAction } from "redux-thunk"
import { RootState } from "../reducer"
import Axios from "axios"
//ME_REQUEST
export const ME_REQUEST='ME_REQUEST' //константа
//тип экшена который будет отдавться экшине креатером
export type MeRequestActon={
    type: typeof ME_REQUEST
}
//экшин креатор
export  const meRequest: ActionCreator<MeRequestActon>=()=>({
    type:ME_REQUEST
})

//SUCCESS
export const ME_REQUEST_SUCCESS='ME_REQUEST_SUCCESS'
export type MeRequestSuccessActon={
    type: typeof ME_REQUEST_SUCCESS;
    data: IUUserData
}
export  const meRequestSuccess: ActionCreator<MeRequestSuccessActon>=(data:IUUserData)=>({
    type:ME_REQUEST_SUCCESS,
    data
})

//ERROR
export const ME_REQUEST_ERROR='ME_REQUEST_ERROR'
export type MeRequestErrorActon={
    type: typeof ME_REQUEST_ERROR;
    error:string
}
export  const meRequestError: ActionCreator<MeRequestErrorActon>=(error:string)=>({
    type:ME_REQUEST_ERROR,
    error
})

//акшин креатор создает фанк
//типизация из документрации (можно в отдельный тип) ThunkAction<void, RootState, unknown, Action<string>>
//ф-я кот возвращает фанк
export const meRequestAsync=(): ThunkAction<void, RootState, unknown, Action<string>>=>(dispatch, getState)=>{
      const token = getState().token.token;
      console.log('me action token', token)
    // Не отправляем запрос, если токена ещё нет в сторе
    if (!token || token === undefined) {
      return;
    }  
  dispatch(meRequest());

    Axios
      .get("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((resp) => {
        console.log('me action resp',resp)
        const userData = resp.data;
        const myUserData={
          name: userData.name || userData.login,
          iconImg: userData.avatar_url,
        }
      //  dispatch(updateUserData(myUserData))
        dispatch(meRequestSuccess(myUserData))
      })
      .catch((error)=>{
        console.log('ERR me action',error)
        dispatch(meRequestError(String(error)))
      });
}