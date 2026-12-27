import React, { useState } from "react";
import styles from "./Title.css";
import { PostContentNotHttp } from "../Post";
import { ITextContentProps } from "../TextContent";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";

export function Title(textContentData: ITextContentProps) {
  const [isModalOpened, setIsModalOpened] = useState(false);
  function handleModalControl() {
    setIsModalOpened(true);
  }
  return (
    <>
      {textContentData.modal ? (
        <h2 className={styles.title}>
          <a
            href="#posr-url"
            className={styles.postLink}
            onClick={preventAll(handleModalControl)}
          >
            {textContentData.title}
          </a>
          {isModalOpened && (
            <PostContentNotHttp
            // {...textContentData}
            // onClose={() => setIsModalOpened(false)}
            />
          )}
        </h2>
      ) : (
        <h2 className={styles.title}>{textContentData.title}</h2>
      )}
    </>
  );
}
