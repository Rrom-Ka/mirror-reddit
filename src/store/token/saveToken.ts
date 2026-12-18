import { ThunkAction } from "redux-thunk";
import { RootState, setToken } from "../reducer";
import { Action } from "redux";

export const saveToken =():ThunkAction<void, RootState, unknown, Action<string>>=>(dispatch)=>{
        const token = localStorage.getItem('token')===undefined ? window.__token__: localStorage.getItem('token')
        dispatch(setToken(token))
        if(token){
        localStorage.setItem('token', token)
        }
}