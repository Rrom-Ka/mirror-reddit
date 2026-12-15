import Axios from "axios";
import {  useEffect } from "react";
import { RootState } from "../../store/reducer";
import { useDispatch, useSelector } from "react-redux";
import { meRequestAsync } from "../../store/me/actions";
//хук для получения данных порльзователя используя токен

export interface IUUserData {
  name?: string;
  iconImg?: string; 
}

export function useUserData(){
  //получаем данные из стейта
  const data =useSelector<RootState, IUUserData>(state=>state.me.data)
    //рлдучаем токен
     const token = useSelector<RootState, RootState["token"]>(
    (state: RootState) => state.token,
  );
  const dispatch = useDispatch();
       
    //Проверка наличия токена
  useEffect(() => {
if (!token) return;
    dispatch(meRequestAsync())
  }, [token]);
  return [data]
}