import { ActionCreator } from "redux"
import { IUUserData } from "../../utils/hooks/useUserData"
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