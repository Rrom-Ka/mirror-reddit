//REDUX
import { ActionCreator, AnyAction, Reducer } from "redux";
import { IUUserData } from "./utils/hooks/useUserData";


export type RootState = {
  commentText: string;
  token:string|undefined;
};
//первое наполнение
const initialState: RootState = {
  commentText: "",
  token:undefined,
};

//ГЕНЕРАТОР ЭКШЕНОВ
const UPDATE_COMMENT = "UPDATE_COMMENT";
const SET_TOKEN = "SET_TOKEN";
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
        default:
      return state; //если никакой экшин редюсер не подошол вернет не изменнеый стате
  }
  //reducr возвращает изменнеый стайт
};

//\REDUX