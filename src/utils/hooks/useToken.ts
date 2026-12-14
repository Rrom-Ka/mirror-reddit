import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setToken } from "../../store";
import { timeout } from "../../App";
export function useToken(){
    const [token, setToken] = useState("");
      useEffect(() => {
        if (window.__token__) {
          setToken(window.__token__);
        }
      }, []);
      return [token]
}

export function useTokenDispatch(){
  const dispatch=useDispatch()
   useEffect(()=>{
    if(window.__token__){
      dispatch({type: 'SET_TOKEN', token:window.__token__})
      dispatch(setToken(window.__token__))
      dispatch(timeout(1000))
    }
  }, [dispatch])
}