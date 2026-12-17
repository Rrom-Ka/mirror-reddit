import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, Token } from "../../store/reducer";
import { tokenRequestAsync } from "../../store/token/tokenActions";

//
// export function useToken(){
//     const [token, setToken] = useState("");
//       useEffect(() => {
//         if (window.__token__) {
//           setToken(window.__token__);
//         }
//       }, []);
//       return [token]
// }
// //через редюсер
// export function useTokenDispatch(){
//   const dispatch=useDispatch()
//    useEffect(()=>{
//     if(window.__token__){
//       dispatch({type: 'SET_TOKEN', token:window.__token__})
//       dispatch(setToken(window.__token__))
//     }
//   }, [dispatch])
// }

// //через редюсер  сохранением в локальное хранилище
// export function useTokenDispatchLocalStorage(){
//   const dispatch=useDispatch()
//    useEffect(()=>{
//     const token =localStorage.getItem('token') ||window.__token__;
//     dispatch(setToken(token))
//     if(token){
//     localStorage.setItem('token', token)
//     }
//   }, [dispatch])
// }


//через редюсер  сохранением в локальное хранилище
export function useTokenDispatchLocalStorageAsinc(){
  // const token =useSelector<RootState, Token>(state=>state.token.token)
  // console.log('token', token)
  const loading =useSelector<RootState, boolean>(state=>state.token.loading)
  const dispatch=useDispatch()
   useEffect(()=>{
    // if(!token) return
    dispatch(tokenRequestAsync())
   
  }, [dispatch])
  return [loading]
}