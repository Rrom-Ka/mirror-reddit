import React, { useContext, useState } from "react";
import styles from "./Card.css";
import { TextContent } from "./TextContent";
import { Preview } from "./Preview";
import { Menu } from "./Menu";
import { Controls } from "./Controls";
import { Dropdown } from "../../Dropdown";
import { IPostContextData } from "../../../context/postContext";
import {
  postContextList,
  PostContextListProvider,
} from "../../../context/postContextList";

export function Card(postData: IPostContextData) {
  //  const postData = useContext(postContextList);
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
