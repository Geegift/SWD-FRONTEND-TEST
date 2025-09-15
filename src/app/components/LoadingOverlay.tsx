"use client";

import { Spin } from "antd";
import styles from "./LoadingOverlay.module.scss";

type LoadingOverlayProps = {
  tip?: string;
};

export default function LoadingOverlay({ tip = "Loading..." }: LoadingOverlayProps) {
  return (
    <div className={styles.overlay}>
      <Spin size="large" tip={tip} />
    </div>
  );
}
