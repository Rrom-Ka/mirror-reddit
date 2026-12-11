import Axios from "axios";
import { useContext, useEffect, useState } from "react";
import { tokenContext } from "../../context/tokencontext";
import { RootState } from "../../store";
import { useSelector } from "react-redux";
//хук для получения данных порльзователя используя токен

export interface IUUserData {
  name?: string;
  iconImg?: string;
}

export function useUserData(){
    const [data, setData] = useState<IUUserData>({});
     const token = useSelector<RootState, RootState["token"]>(
    (state: RootState) => state.token,
  );
    // const token = useContext(tokenContext)
    //Проверка наличия токена
    console.log('token useUserData', token)
  useEffect(() => {
if (!token) {
      setData({});
      return;
    }


    Axios
      .get("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((resp) => {
        const userData = resp.data;
        // console.log("userData", userData);
        setData({
          name: userData.name || userData.login,
          iconImg: userData.avatar_url,
        });
      })
      .catch(console.log);
  }, [token]);

  return [data]
}