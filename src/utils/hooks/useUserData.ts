import Axios from "axios";
import {  useEffect } from "react";
import { RootState, updateUserData } from "../../store";
import { useDispatch, useSelector } from "react-redux";
//хук для получения данных порльзователя используя токен

export interface IUUserData {
  name?: string;
  iconImg?: string;
}

export function useUserData(){
    //рлдучаем токен
     const token = useSelector<RootState, RootState["token"]>(
    (state: RootState) => state.token,
  );
  const dispatch = useDispatch();
       
    //Проверка наличия токена
  useEffect(() => {
if (!token) {
      return;
    }
    Axios
      .get("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((resp) => {
        const userData = resp.data;
       dispatch(updateUserData({
          name: userData.name || userData.login,
          iconImg: userData.avatar_url,
        }))
      })
      .catch(console.log);
  }, [token]);
}