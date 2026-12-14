import { ActionCreator } from "redux"

export const ME_REQUEST='ME_REQUEST' //константа
//тип экшена который будет отдавться экшине креатером
export type MeRequestActon={
    type: typeof ME_REQUEST
}
//экшин креатор
export  const meRequest: ActionCreator<MeRequestActon>=()=>({
    type:ME_REQUEST
})