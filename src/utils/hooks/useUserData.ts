import Axios from "axios";
import {  useEffect } from "react";
import { RootState, updateUserData } from "../../store/reducer";
import { useDispatch, useSelector } from "react-redux";
import { meRequest, meRequestError, meRequestSuccess } from "../../store/me/actions";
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
        dispatch(meRequest());
    Axios
      .get("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((resp) => {
        const userData = resp.data;
        const myUserData={
          name: userData.name || userData.login,
          iconImg: userData.avatar_url,
        }
      //  dispatch(updateUserData(myUserData))
        dispatch(meRequestSuccess(myUserData))
      })
      .catch((error)=>{
        console.log('ERR useUserData',error)
        dispatch(meRequestError(String(error)))
      });
  }, [token]);
  return [data]
}