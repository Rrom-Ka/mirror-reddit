import { Reducer } from "react";
import { IPostsContextData } from "../reducer";
import { POSTS_REQUEST, POSTS_REQUEST_ERROR, POSTS_REQUEST_SUCCESS, PostsRequestActon, PostsRequestErrorActon, PostsRequestSuccessActon } from "./postsActions";

export type PostsState={
    loading:boolean;
    error:string
    postsData:IPostsContextData
}

export type PostsActions = PostsRequestActon|PostsRequestSuccessActon|PostsRequestErrorActon
export const postsReducer: Reducer<PostsState, PostsActions>=(state, action)=>{
    switch(action.type){
        case POSTS_REQUEST:
            return {
                ...state,
                loading:true//переключаем в тру
            };
        case POSTS_REQUEST_ERROR:
            return{
                ...state,
                error: action.error,
                loading:false//переключаем в false
            }
        case POSTS_REQUEST_SUCCESS:
            return{
                ...state,
                postsData: action.postsData,
                loading:false//переключаем в false
            }
        default:
            return state; 
    }
}