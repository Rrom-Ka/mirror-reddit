import "./main.global.css";
import React, { useState } from "react";
import { hot } from "react-hot-loader/root";
import { Header } from "./shared/Header";
import { Layout } from "./shared/Layout/Layout";
import { Content } from "./shared/Content";
import { CardLists } from "./shared/CardLists";
import { useToken } from "./utils/hooks/useToken";
import { tokenContext } from "./context/tokencontext";
import { userContext, UserContextProvider } from "./context/userContext";
import { PostContextProvider } from "./context/postContext";
import { commentConext } from "./context/commentContext";
import { ActionCreator, AnyAction, createStore, Reducer } from "redux";
import { Provider } from "react-redux";
import { composeWithDevTools } from "redux-devtools-extension";

//REDUX
export type RootState = {
  commentText: string;
};
//первое наполнение
const initialState: RootState = {
  commentText: "Привет, Skillbox!",
};

//ГЕНЕРАТОР ЭКШЕНОВ
const UPDATE_COMMENT = "UPDATE_COMMENT";
//ф-я принимает текст возвращает объект
export const updateComment: ActionCreator<AnyAction> = (text) => ({
  type: UPDATE_COMMENT,
  text,
});
//корневой редюсер
const rootReducer: Reducer<RootState> = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_COMMENT:
      //если подошел перзаписываем
      return {
        ...state,
        commentText: action.text,
      };
    default:
      return state; //если никакой экшин редюсер не подошол вернет не изменнеый стате
  }
  //reducr возвращает изменнеый стайт
};

//создаем СТОР
//createStore - содержит редюсер(ф-я)
//второй аргумент "composeWithDevTools" для отслеживания вredux devtools
const store = createStore(rootReducer, composeWithDevTools());

//\REDUX
function AppCoponent() {
  const [token] = useToken();
  //для сохранения состояния textarea
  // const [commentValue, setCommentValue] = useState("");
  // const CommentProvider = commentConext.Provider;
  return (
    <Provider store={store}>
      {/* <CommentProvider
        value={{ value: commentValue, onChange: setCommentValue }}
      > */}
      <tokenContext.Provider value={token}>
        <UserContextProvider>
          <PostContextProvider>
            <Layout>
              <Header token={token} />
              <Content>
                <CardLists />
              </Content>
            </Layout>
          </PostContextProvider>
        </UserContextProvider>
      </tokenContext.Provider>
      {/* </CommentProvider> */}
    </Provider>
  );
}

export const App = hot(() => <AppCoponent />); //2.3 доп подключение react-hot-loader

// export const App = AppCoponent;
