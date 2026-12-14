//REDUX
import { ActionCreator, AnyAction, Reducer } from "redux";
import { IUUserData } from "../utils/hooks/useUserData";

export interface IPostContextData {
  author?: string;
  created_utc?: Date;
  id?: string;
  num_comments?: number;
  score?: number;
  selftext?: string;
  icon_img?: string;
  subreddit?: string;
  thumbnail?: string;
  title?: string;
  url?: string;
}

export interface IPostsContextData {
  data?: IPostContextData[];
}


export type RootState = {
  commentText: string;
  token:string|undefined;
  userData:IUUserData;
  postsData?: IPostsContextData;
  postData:IPostContextData;
};
//первое наполнение
const initialState: RootState = {
  commentText: "",
  token:undefined,
  userData:{},
  postsData:{},
  postData:{}
};

//ГЕНЕРАТОР ЭКШЕНОВ
const UPDATE_COMMENT = "UPDATE_COMMENT";
const SET_TOKEN = "SET_TOKEN";
const USER_DATA = "USER_DATA";
const POSTs_DATA = "POSTs_DATA";
const POST_DATA = "POST_DATA";
//ф-я принимает текст возвращает объект
export const updateComment: ActionCreator<AnyAction> = (text) => ({
  type: UPDATE_COMMENT,
  text,
});
export const setToken: ActionCreator<AnyAction> = (token:string|undefined) => ({
  type:SET_TOKEN,
  token,
});

export const updateUserData: ActionCreator<AnyAction> = (userData:IUUserData) => ({
  type: USER_DATA,
  userData,
});

export const updatePostsData: ActionCreator<AnyAction> = (postsData: IPostsContextData) => ({
  type: POSTs_DATA,
  postsData,
});
export const updatePostData: ActionCreator<AnyAction> = (postData: IPostContextData) => ({
  type: POST_DATA,
  postData,
});

//корневой редюсер
export const rootReducer: Reducer<RootState> = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_COMMENT:
      //если подошел перзаписываем
      return {
        ...state,
        commentText: action.text,
      };
    case SET_TOKEN:
      //если подошел перзаписываем
      return {
        ...state,
        token: action.token,
      };
    case USER_DATA:
      //если подошел перзаписываем
      return {
        ...state,
        userData: action.userData,
      };
    case POSTs_DATA:
      //если подошел перзаписываем
      return {
        ...state,
        postsData: action.postsData,
      };
    case POST_DATA:
      //если подошел перзаписываем
      return {
        ...state,
        postData: action.postData,
      };
    default:
      return state; //если никакой экшин редюсер не подошол вернет не изменнеый стате
  }
  //reducr возвращает изменнеый стайт
};

//\REDUX