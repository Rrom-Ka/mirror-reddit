import "./main.global.css";
import React from "react";
import { hot } from "react-hot-loader/root";
import { Header } from "./shared/Header";
import { Layout } from "./shared/Layout/Layout";
import { Content } from "./shared/Content";
import { CardLists } from "./shared/CardLists";
import { applyMiddleware, createStore, Middleware } from "redux";
import { Provider } from "react-redux";
import { composeWithDevTools } from "redux-devtools-extension";
import { rootReducer } from "./store";

//REDUX
//MIDLEWAR
//ф-я 1арг store(api midlewar)/ возарщает ф-ию с методом next/возвращает ф-ю с аргументом action
const logger: Middleware = (store) => (next) => (action) => {
  console.log("disparching:", action);
  //для передачи экшена дальше вызвает ф-ю next()
  const returnValue = next(action);
  //модификация актшиан
  const returnValueupdate = next({ ...action, name: "vassa" });
  console.log("acrion after next:", returnValueupdate);
};
const ping: Middleware = (store) => (next) => (action) => {
  console.log("ping");
  //для передачи экшена дальше вызвает ф-ю next()
  next(action);
};
const pong: Middleware = (store) => (next) => (action) => {
  console.log("pong");
  //для передачи экшена дальше вызвает ф-ю next()
  next(action);
};
//создаем СТОР
//createStore - содержит редюсер(ф-я)
//второй аргумент "composeWithDevTools" для отслеживания вredux devtools
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(ping, pong)),
);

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
