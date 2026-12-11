import React from "react";
import style from "./SearchBlock.css";
import { UserBlock } from "./UserBlock.tsx";
import { useUserData } from "../../../utils/hooks/useUserData";
import { useTokenDispatch } from "../../../utils/hooks/useToken";

export function SearchBlock() {
  useTokenDispatch();
  const [userData] = useUserData();
  return (
    <div className={style.searchBlock}>
      <UserBlock avatarSrc={userData.iconImg} username={userData.name} />
    </div>
  );
}
