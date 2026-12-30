import "./main.global.css"; // глобальные стили для всего приложения
import React, { useEffect, useState } from "react"; // основа React (необходим для работы JSX в React 16)
import { hot } from "react-hot-loader/root"; // обновление компонентов без перезагрузки страницы и потери стейта при разработке

//  локальные UI-компоненты интерфейса
import { Header } from "./shared/Header";
import { Layout } from "./shared/Layout/Layout";
import { Content } from "./shared/Content";
import { CardLists } from "./shared/CardLists";

import { applyMiddleware, createStore } from "redux"; // создание глобального хранилища (store) и подключение к нему прослоек (middleware)
import { Provider } from "react-redux"; // компонент-обёртка, передающий store во все вложенные компоненты React
import { composeWithDevTools } from "redux-devtools-extension"; // связка store с расширением Redux DevTools в браузере для отладки
import { rootReducer } from "./store/reducer"; // корневой редюсер, описывающий, как меняется состояние
import thunk from "redux-thunk"; // middleware для поддержки асинхронных экшенов (запросов на сервер внутри Redux)
import {
  BrowserRouter, // корневая обёртка для клиентской навигации через History API браузера
  Link, // аналог тега <a> для перехода между страницами без перезагрузки браузера
  Switch, // контейнер, который рендерит только первый подходящий под текущий URL <Route>
  Route,
  Redirect, // связывает конкретный URL-путь (path) с компонентом, который нужно отобразить
} from "react-router-dom";
import { PostContentNotHttp } from "./shared/CardLists/Card/TextContent/Post";
//REDUX
//MIDLEWAR

//создаем СТОР
//createStore - содержит редюсер(ф-я)
//второй аргумент "composeWithDevTools" для отслеживания вredux devtools
const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk)),
);

//\REDUX
function AppCoponent() {
  //решение проблемы Browser history needs a DOM
  // Флаг, определяющий, что компонент уже смонтирован в браузере (DOM доступен)
  const [mounted, setMounted] = useState(false);
  // useEffect выполняется только на клиенте (в браузере), игнорируется при рендере на сервере (SSR)
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Provider store={store}>
      {/* Рендерим BrowserRouter только когда mounted === true, чтобы избежать ошибки "Browser history needs a DOM" на сервере */}
      {mounted && (
        <BrowserRouter>
          <Layout>
            <Header />
            <Content>
              <Switch>
                {/* 1. Редирект с главной "/" (обязательно exact, иначе перехватит все пути) */}
                <Route exact path="/">
                  <Redirect to="/posts" />
                </Route>
                {/* 2. Редирект после авторизации "/auth" */}
                <Route path="/auth">
                  <Redirect to="/posts" />
                </Route>
                <Route path="/posts">
                  <CardLists />
                  <Route path="/posts/:id">
                    <PostContentNotHttp />
                  </Route>
                </Route>
                {/* 4. Страница 404 для всех остальных несуществующих адресов */}
                <Route path="*">
                  <div style={{ textAlign: "center", padding: "40px" }}>
                    404 — страница не найдена
                  </div>
                </Route>
              </Switch>
            </Content>
          </Layout>
        </BrowserRouter>
      )}
    </Provider>
  );
}

export const App = hot(() => <AppCoponent />); //2.3 доп подключение react-hot-loader

// export const App = AppCoponent;
