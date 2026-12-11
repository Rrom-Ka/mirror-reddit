import "./main.global.css";
import React from "react";
import { hot } from "react-hot-loader/root";
import { Header } from "./shared/Header";
import { Layout } from "./shared/Layout/Layout";
import { Content } from "./shared/Content";
import { CardLists } from "./shared/CardLists";
import { PostContextProvider } from "./context/postContext";
import { createStore } from "redux";
import { Provider } from "react-redux";
import { composeWithDevTools } from "redux-devtools-extension";
import { rootReducer } from "./store";

//REDUX

//создаем СТОР
//createStore - содержит редюсер(ф-я)
//второй аргумент "composeWithDevTools" для отслеживания вredux devtools
const store = createStore(rootReducer, composeWithDevTools());

//\REDUX
function AppCoponent() {
  return (
    <Provider store={store}>
      <PostContextProvider>
        <Layout>
          <Header />
          <Content>
            <CardLists />
          </Content>
        </Layout>
      </PostContextProvider>
    </Provider>
  );
}

export const App = hot(() => <AppCoponent />); //2.3 доп подключение react-hot-loader

// export const App = AppCoponent;
