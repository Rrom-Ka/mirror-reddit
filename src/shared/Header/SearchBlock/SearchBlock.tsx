import React, { useContext } from "react";
import style from "./SearchBlock.css";
import { UserBlock } from "./UserBlock.tsx";
import { useUserData } from "../../../utils/hooks/useUserData";
import { userContext } from "../../../context/userContext";
import { useDispatch, useSelector, useStore } from "react-redux";
import { RootState } from "../../../store";
import { useTokenDispatch } from "../../../utils/hooks/useToken";

export function SearchBlock() {
  useTokenDispatch();
  //REDUX
  // const store = useStore<RootState>();
  // const userData = store.getState().token;

  // const userData = useSelector<RootState, RootState["token"]>(
  //   (state: RootState) => state.token,
  // );
  // const dispatch = useDispatch();

  //конетекст
  // const userData2 = useContext(userContext);
  const [userData] = useUserData();
  return (
    <div className={style.searchBlock}>
      <UserBlock avatarSrc={userData.iconImg} username={userData.name} />
    </div>
  );
}
