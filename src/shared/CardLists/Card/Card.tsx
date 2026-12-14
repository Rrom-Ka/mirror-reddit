import React, { useState } from "react";
import styles from "./Card.css";
import { TextContent } from "./TextContent";
import { Preview } from "./Preview";
import { Menu } from "./Menu";
import { Controls } from "./Controls";
import { PostContextListProvider } from "../../../context/postContextList";
import { IPostContextData } from "../../../store/reducer";

export function Card(postData: IPostContextData) {
  const [isOpen, setIsOpen] = useState(false);
  const hadnleClick = () => {};

  return (
    <PostContextListProvider postData={postData}>
      <li className={styles.card}>
        <TextContent {...postData} modal={true} />
        <Preview {...postData} />
        <Menu />
        <Controls />
      </li>
    </PostContextListProvider>
  );
}
