import React from "react";
import styles from "./SearchBlock.css";
import { UserBlock } from "./UserBlock.tsx";
import { useUserData } from "../../../utils/hooks/useUserData";
import { useTokenDispatchLocalStorageAsinc } from "../../../utils/hooks/useToken";

export function SearchBlock() {
  const [loadingToken] = useTokenDispatchLocalStorageAsinc();
  const { data, loading } = useUserData();
  return (
    <>
      <div className={styles.searchBlock}>
        <UserBlock
          avatarSrc={data.iconImg}
          username={data.name}
          loading={loading}
        />
      </div>
      {loadingToken && <p className={styles.loaderTokin}>Loader tokin ...</p>}
    </>
  );
}
