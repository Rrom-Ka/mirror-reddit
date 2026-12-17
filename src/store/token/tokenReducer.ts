import { Reducer } from "react";
import { Token } from "../reducer";
import { TOKEN_REQUEST, TOKEN_REQUEST_ERROR, TOKEN_REQUEST_SUCCESS, TokenRequestActon, TokenRequestErrorActon, TokenRequestSuccessActon } from "./tokenActions";

export type TokenState={
    loading:boolean;
    error:string
    token: Token
}

export type TokenActions = TokenRequestActon|TokenRequestSuccessActon|TokenRequestErrorActon
export const tokenReducer: Reducer<TokenState, TokenActions>=(state, action)=>{
    switch(action.type){
        case TOKEN_REQUEST:
            return {
                ...state,
                loading:true//переключаем в тру
            };
        case TOKEN_REQUEST_ERROR:
            return{
                ...state,
                error: action.error,
                loading:false//переключаем в false
            }
        case TOKEN_REQUEST_SUCCESS:
            return{
                ...state,
                token: action.token,
                loading:false//переключаем в false
            }
        default:
            return state; 
    }
}