import Axios from "axios";
import {  useEffect } from "react";
import { RootState, Token } from "../../store/reducer";
import { useDispatch, useSelector } from "react-redux";
import { meRequestAsync } from "../../store/me/meActions";
//хук для получения данных порльзователя используя токен

export interface IUUserData {
  name?: string;
  iconImg?: string; 
}

export function useUserData(){
  //получаем данные из стейта
  const data =useSelector<RootState, IUUserData>(state=>state.me.data)
  //получаем лоадинг
  const loading =useSelector<RootState, boolean>(state=>state.me.loading)
    //получаем токен
     const token = useSelector<RootState, Token>(
    (state) => state.token.token,
  );

  console.log('useUserData-token', token)
  console.log('useUserData-data', data)
  const dispatch = useDispatch();
       
    //Проверка наличия токена
  useEffect(() => {
if (!token) return;
    dispatch(meRequestAsync())
  }, [token]);
  return {
    data, loading
  }
}