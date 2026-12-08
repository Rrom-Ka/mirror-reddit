import React, { useRef, useState } from "react";
import styles from "./CommentListControl.css";
import { Ecolors, EcolorsVar } from "../../../../../types/Ecolors";
import { EIcons, Icon } from "../../../../HOC/Icon";
import { Break } from "../../../../HOC/Break";
import { Text } from "../../../../HOC/Text";
import { preventAll } from "../../../../../utils/react/5_1_25m_preventAll";
import { CommentForm } from "../CommentForm";
import ReactDOM from "react-dom";
import { useModalClose } from "../../../../../utils/hooks/useModalClose";
import { CommentFormUnControled } from "../CommentForm/CommentFormUnControled";
import { CommentFormContainer } from "../CommentFormContainer";

export function CommentListControl() {
  const [isModalOpened, setIsModalOpened] = useState(false);
  function handleModalControl(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    event.nativeEvent.stopImmediatePropagation(); // Не даём useModalClose сработать на этот же клик!
    setIsModalOpened(true);
  }
  // Закрытие при клике вне модалки
  const ref = useRef<HTMLDivElement>(null);
  useModalClose(ref, () => setIsModalOpened(false));
  //проверка наличия соттвествующего текга для загузки модального окна

  return (
    <>
      <div className={styles.controlComment}>
        <ul className={styles.menuItemsList}>
          <li className={styles.menuItem} onClick={handleModalControl}>
            {/* <MenuHideIconComponent /> */}
            <Icon name={EIcons.Comments} size={15} color={EcolorsVar.gray99} />
            <Break size={12} />
            <Text size={12} color={Ecolors.gray99}>
              Ответить
            </Text>
          </li>

          <li
            className={styles.menuItem}
            onClick={() => console.log("CommentListControl")}
          >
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
          <li
            className={styles.menuItem}
            onClick={() => console.log("CommentListControl")}
          >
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
      {isModalOpened && (
        <div className={styles.modalForm} ref={ref}>
          <CommentFormContainer
            onTextareaMount={(textarea) => textarea?.focus()}
          />
          {/* <CommentFormUnControled /> */}
        </div>
      )}
    </>
  );
}
