import { Reducer } from "react";
import { IPostContextData } from "../reducer";
import { MODAL_POST_REQUEST, MODAL_POST_REQUEST_ERROR, MODAL_POST_REQUEST_SUCCESS, modalPostRequestActon, modalPostRequestErrorActon, modalPostRequestSuccessActon } from "./modalPostActions";
import { IArticleData } from "../../utils/hooks/useContentPostModal";


export type modalPostState={
    loading:boolean;
    error:string
    data: IArticleData
}

export type modalPostActions = modalPostRequestActon|modalPostRequestSuccessActon|modalPostRequestErrorActon
export const modalPostReducer: Reducer<modalPostState, modalPostActions>=(state, action)=>{
    switch(action.type){
        case MODAL_POST_REQUEST:
            return {
        ...state,
        loading: true,
        error: "", // сбрасываем прошлую ошибку при старте нового запроса
        data: { body_html: "" }, // очищаем старый текст, чтобы не мелькал при загрузке и не оставался при 404
      };
        case MODAL_POST_REQUEST_ERROR:
            return{
                ...state,
                error: action.error,
                loading:false//переключаем в false
            }
        case MODAL_POST_REQUEST_SUCCESS:
            return{
                ...state,
                data: action.data,
                loading:false//переключаем в false
            }
        default:
            return state; 
    }
}