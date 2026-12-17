//REDUX
import { ActionCreator, AnyAction, Reducer } from "redux";
import { IUUserData } from "../utils/hooks/useUserData";
import { ME_REQUEST, ME_REQUEST_ERROR, ME_REQUEST_SUCCESS, MeRequestActon, MeRequestErrorActon, MeRequestSuccessActon } from "./me/meActions";
import { MeActions, meReducer, MeState } from "./me/meReducer";
import { TokenActions, tokenReducer, TokenState } from "./token/tokenReducer";
import { TOKEN_REQUEST, TOKEN_REQUEST_ERROR, TOKEN_REQUEST_SUCCESS } from "./token/tokenActions";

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

export type Token = string | undefined;


export type RootState = {
  commentText: string;
  token:TokenState;
  userData:IUUserData;
  postsData?: IPostsContextData;
  postData:IPostContextData;
  me:MeState
};
//первое наполнение
const initialState: RootState = {
  commentText: "",
  token: {
    loading:false,
    error:  '',
    token:undefined
  },
  userData:{},
  postsData:{},
  postData:{},
  me:{
    loading:false,
    error:  '',
    data:{}
  }
};

//ГЕНЕРАТОР ЭКШЕНОВ
const UPDATE_COMMENT = "UPDATE_COMMENT";
type UpdateCommentAction={
  type:typeof UPDATE_COMMENT;
  text:string
}
//ф-я принимает текст возвращает объект
export const updateComment: ActionCreator<UpdateCommentAction> = (text) => ({
  type: UPDATE_COMMENT,
  text,
});

// const SET_TOKEN = "SET_TOKEN";
// type SetTokenAction={
//   type: typeof SET_TOKEN;
//   token: Token;
// }
// export const setToken: ActionCreator<SetTokenAction> = (token:Token) => ({
//   type:SET_TOKEN,
//   token,
// });


// const USER_DATA = "USER_DATA";
// type UpdateUserDataAction ={
//   type: typeof USER_DATA;
//   userData:IUUserData
// }
// export const updateUserData: ActionCreator<UpdateUserDataAction> = (userData:IUUserData) => ({
//   type: USER_DATA,
//   userData,
// });


const POSTs_DATA = "POSTs_DATA";
type UpdatePostsDataAction={
  type: typeof POSTs_DATA;
  postsData:IPostsContextData
}
export const updatePostsData: ActionCreator<UpdatePostsDataAction> = (postsData: IPostsContextData) => ({
  type: POSTs_DATA,
  postsData,
});

const POST_DATA = "POST_DATA";
type UpdatePostDataAction={
  type: typeof POST_DATA;
  postData:IPostContextData
}

export const updatePostData: ActionCreator<UpdatePostDataAction> = (postData: IPostContextData) => ({
  type: POST_DATA,
  postData,
});
type MyAction = UpdateCommentAction|UpdatePostsDataAction|UpdatePostDataAction|MeActions|TokenActions
// type MyAction = UpdateCommentAction|SetTokenAction|UpdateUserDataAction|UpdatePostsDataAction|UpdatePostDataAction|MeActions|TokenActions

//корневой редюсер
export const rootReducer: Reducer<RootState, MyAction> = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_COMMENT:
      //если подошел перзаписываем
      return {
        ...state,
        commentText: action.text,
      };
    // case SET_TOKEN:
    //   //если подошел перзаписываем
    //   return {
    //     ...state,
    //     token: action.token,
    //   };
      //Композиция ассинхронных редюсеров token
    case TOKEN_REQUEST:
    case TOKEN_REQUEST_SUCCESS:
    case TOKEN_REQUEST_ERROR:
      return {
        ...state,
        token: tokenReducer(state.token, action)
      }
    // case USER_DATA:
    //   //если подошел перзаписываем
    //   return {
    //     ...state,
    //     userData: action.userData,
    //   };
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
      //Композиция ассинхронных редюсеров аватар
    case ME_REQUEST:
    case ME_REQUEST_SUCCESS:
    case ME_REQUEST_ERROR:
      return {
        ...state,
        me: meReducer(state.me, action)
      }
    default:
      return state; //если никакой экшин редюсер не подошол вернет не изменнеый стате
  }
  //reducr возвращает изменнеый стайт
};

//\REDUX