import React, { useContext } from "react";
import styles from "./CommentList.css";
import { userContext } from "../../../../../context/userContext";
import { TextContent } from "../TextContent";
import { EIcons, Icon } from "../../../../HOC/Icon";
import { Ecolors, EcolorsVar } from "../../../../../types/Ecolors";
import { Break } from "../../../../HOC/Break";
import { Text } from "../../../../HOC/Text";
import { postContextList } from "../../../../../context/postContextList";
import { MetaData } from "../MetaData";
export interface CommentListProps {
  comentList: string;
}

export function CommentList({ comentList }: CommentListProps) {
  const postData = useContext(postContextList);
  console.log(postData, "comentList");
  const userData = useContext(userContext);
  return (
    <div className={styles.commentlist}>
      <div className={styles.headerComment}>
        <MetaData
          icon_img={postData.icon_img}
          created_utc={postData.created_utc}
          author={postData.author}
          modal={false}
          revers={true}
        />
        <span className={styles.liga}>Лига юристов</span>
      </div>
      <div className={styles.descrComment}>{comentList}</div>

      <div className={styles.controlComment}>
        <ul className={styles.menuItemsList}>
          <li className={styles.menuItem} onClick={() => console.log("postId")}>
            {/* <MenuHideIconComponent /> */}
            <Icon name={EIcons.Comments} size={15} color={EcolorsVar.gray99} />
            <Break size={12} />
            <Text size={12} color={Ecolors.gray99}>
              Ответить
            </Text>
          </li>

          <li className={styles.menuItem} onClick={() => console.log("postId")}>
            {/* <MenuHideIconComponent /> */}
            <Icon
              name={EIcons.Share}
              size={14}
              width={12}
              color={EcolorsVar.gray99}
            />
            <Break size={12} />
            <Text size={12} color={Ecolors.gray99}>
              Поделиться
            </Text>
          </li>
          <li className={styles.menuItem} onClick={() => console.log("postId")}>
            <Icon
              name={EIcons.Report}
              size={14}
              width={16}
              color={EcolorsVar.gray99}
            />
            {/* <MenuReportIconComponent /> */}
            <Break size={12} />
            <Text size={12} color={Ecolors.gray99}>
              Пожаловаться
            </Text>
          </li>
        </ul>
      </div>
    </div>
  );
}
