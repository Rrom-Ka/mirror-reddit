import "./main.global.css";
import React from "react";
import { hot } from "react-hot-loader/root";
import { Header } from "./shared/Header";
import { Layout } from "./shared/Layout/Layout";
import { Content } from "./shared/Content";
import { CardLists } from "./shared/CardLists";
import { Action, applyMiddleware, createStore, Middleware } from "redux";
import { Provider } from "react-redux";
import { composeWithDevTools } from "redux-devtools-extension";
import { rootReducer, RootState } from "./store";
import thunk, { ThunkAction } from "redux-thunk";

//REDUX
//MIDLEWAR

//создаем СТОР
//createStore - содержит редюсер(ф-я)
//второй аргумент "composeWithDevTools" для отслеживания вredux devtools
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk)),
);

export const timeout =
  (ms: number): ThunkAction<void, RootState, unknown, Action<string>> =>
  (dispatch, _getState) => {
    dispatch({ type: "START" });
    setTimeout(() => {
      dispatch({ type: "FINISH" });
    }, ms);
  };

//\REDUX
function AppCoponent() {
  return (
    <Provider store={store}>
      <Layout>
        <Header />
        <Content>
          <CardLists />
        </Content>
      </Layout>
    </Provider>
  );
}

export const App = hot(() => <AppCoponent />); //2.3 доп подключение react-hot-loader

// export const App = AppCoponent;
