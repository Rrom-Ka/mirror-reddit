//REDUX
import { ActionCreator, AnyAction, Reducer } from "redux";
import { IUserContextData } from "./context/userContext";
import { IUUserData } from "./utils/hooks/useUserData";


export type RootState = {
  commentText: string;
  token:string|undefined;
  userData:IUUserData;
};
//первое наполнение
const initialState: RootState = {
  commentText: "Привет, Skillbox!",
  token:undefined,
  userData:{}
};

//ГЕНЕРАТОР ЭКШЕНОВ
const UPDATE_COMMENT = "UPDATE_COMMENT";
const SET_TOKEN = "SET_TOKEN";
const USER_DATA = "USER_DATA";
//ф-я принимает текст возвращает объект
export const updateComment: ActionCreator<AnyAction> = (text) => ({
  type: UPDATE_COMMENT,
  text,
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
        token: action.userData,
      };
    default:
      return state; //если никакой экшин редюсер не подошол вернет не изменнеый стате
  }
  //reducr возвращает изменнеый стайт
};

//\REDUX