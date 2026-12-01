import clsx from "clsx";
import Icon from "@/components/common/Icon/Icon";
import styles from "./Callout.module.scss";
import type { CalloutProps } from "./Callout.types";

export default function Callout({ title, children, className }: CalloutProps) {
  return (
    <div className={clsx(styles.callout, className)}>
      <Icon name="info-circle" size={20} color="gray-normal" className={styles.icon} />
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        <p className={styles.description}>{children}</p>
      </div>
    </div>
  );
}
