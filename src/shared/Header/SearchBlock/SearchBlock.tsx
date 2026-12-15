import React from "react";
import style from "./SearchBlock.css";
import { UserBlock } from "./UserBlock.tsx";
import { useUserData } from "../../../utils/hooks/useUserData";
import {
  useTokenDispatch,
  useTokenDispatchLocalStorage,
} from "../../../utils/hooks/useToken";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../store/reducer";

export function SearchBlock() {
  // useTokenDispatch();
  useTokenDispatchLocalStorage();
  // useUserData();
  const { data, loading } = useUserData();
  // const dispatch = useDispatch();
  // dispatch({ type: "USER_DATA", userData: useUserData() });
  const userData = useSelector<RootState, RootState["userData"]>(
    (state) => state.userData,
  );
  console.log("userData1", userData);
  return (
    <div className={style.searchBlock}>
      <UserBlock
        avatarSrc={data.iconImg}
        username={data.name}
        loading={loading}
      />
      {/* <UserBlock avatarSrc={userData.iconImg} username={userData.name} /> */}
    </div>
  );
}
