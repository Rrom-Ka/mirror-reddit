import { Reducer } from "react";
import { ME_REQUEST, ME_REQUEST_ERROR, ME_REQUEST_SUCCESS, MeRequestActon, MeRequestErrorActon, MeRequestSuccessActon } from "./meActions";
import { IUUserData } from "../../utils/hooks/useUserData";

export type MeState={
    loading:boolean;
    error:string
    data: IUUserData
}

export type MeActions = MeRequestActon|MeRequestSuccessActon|MeRequestErrorActon
export const meReducer: Reducer<MeState, MeActions>=(state, action)=>{
    switch(action.type){
        case ME_REQUEST:
            return {
                ...state,
                loading:true//переключаем в тру
            };
        case ME_REQUEST_ERROR:
            return{
                ...state,
                error: action.error,
                loading:false//переключаем в false
            }
        case ME_REQUEST_SUCCESS:
            return{
                ...state,
                data: action.data,
                loading:false//переключаем в false
            }
        default:
            return state; 
    }
}