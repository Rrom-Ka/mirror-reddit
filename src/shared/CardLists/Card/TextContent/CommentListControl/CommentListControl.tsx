import React from "react";
import styles from "./CommentListControl.css";
import { Ecolors, EcolorsVar } from "../../../../../types/Ecolors";
import { EIcons, Icon } from "../../../../HOC/Icon";
import { Break } from "../../../../HOC/Break";
import { Text } from "../../../../HOC/Text";

export function CommentListControl() {
  return (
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
  );
}
