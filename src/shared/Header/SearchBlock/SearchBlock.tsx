import React, { useEffect } from "react";
import styles from "./SearchBlock.css";
import { UserBlock } from "./UserBlock.tsx";
import { useUserData } from "../../../utils/hooks/useUserData";
import { saveToken } from "../../../store/token/saveToken";
import { useDispatch } from "react-redux";

export function SearchBlock() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(saveToken());
  }, [dispatch]);
  const { data, loading } = useUserData();
  return (
    <div className={styles.searchBlock}>
      <UserBlock
        avatarSrc={data.iconImg}
        username={data.name}
        loading={loading}
      />
    </div>
  );
}
