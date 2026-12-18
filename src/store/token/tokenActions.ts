// import { Action, ActionCreator } from "redux"
// import { IUUserData } from "../../utils/hooks/useUserData"
// import { ThunkAction } from "redux-thunk"
// import { RootState, Token } from "../reducer"
// import Axios from "axios"
// //TOKEN_REQUEST
// export const TOKEN_REQUEST='TOKEN_REQUEST' //константа
// //тип экшена который будет отдавться экшине креатером
// export type TokenRequestActon={
//     type: typeof TOKEN_REQUEST
// }
// //экшин креатор
// export  const tokenRequest: ActionCreator<TokenRequestActon>=()=>({
//     type:TOKEN_REQUEST
// })

// //SUCCESS
// export const TOKEN_REQUEST_SUCCESS='TOKEN_REQUEST_SUCCESS'
// export type TokenRequestSuccessActon={
//     type: typeof TOKEN_REQUEST_SUCCESS;
//     token: Token
// }
// export  const tokenRequestSuccess: ActionCreator<TokenRequestSuccessActon>=(token: Token)=>({
//     type:TOKEN_REQUEST_SUCCESS,
//     token
// })

// //ERROR
// export const TOKEN_REQUEST_ERROR='TOKEN_REQUEST_ERROR'
// export type TokenRequestErrorActon={
//     type: typeof TOKEN_REQUEST_ERROR;
//     error:string
// }
// export  const tokenRequestError: ActionCreator<TokenRequestErrorActon>=(error:string)=>({
//     type:TOKEN_REQUEST_ERROR,
//     error
// })

// //акшин креатор создает фанк
// //типизация из документрации (можно в отдельный тип) ThunkAction<void, RootState, unknown, Action<string>>
// //ф-я кот возвращает фанк
// export const tokenRequestAsync=(): ThunkAction<void, RootState, unknown, Action<string>>=>(dispatch, getState)=>{
//     dispatch(tokenRequest());
//     try {
//       let token = localStorage.getItem('token') || window.__token__;
      
//          if (localStorage.getItem('token')!==window.__token__) {
//             token=window.__token__
//          }
//          console.log('token', token)
//           dispatch(tokenRequestSuccess(token))
//           if(token){
//             localStorage.setItem('token', token)
//           }
//     } catch (error) {
//         console.log('ERR token',error)
//         dispatch(tokenRequestError(String(error)))
//     }
// }