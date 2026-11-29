import React, { useState } from "react";
import styles from "./Title.css";
import { PostContentNotHttp } from "../Post";
import { ITextContentProps } from "../TextContent";

export function Title(textContentData: ITextContentProps) {
  const [isModalOpened, setIsModalOpened] = useState(false);
  return (
    <>
      {textContentData.modal ? (
        <h2 className={styles.title}>
          <a
            href="#posr-url"
            className={styles.postLink}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log("Title clik");
              setIsModalOpened(true);
            }}
          >
            {textContentData.title}
          </a>
          {isModalOpened && (
            <PostContentNotHttp
              {...textContentData}
              onClose={() => setIsModalOpened(false)}
            />
          )}
        </h2>
      ) : (
        <h2 className={styles.title}>{textContentData.title}</h2>
      )}
    </>
  );
}
