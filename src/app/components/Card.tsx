"use client";

import { Col, Row } from "antd";
import styles from "./Card.module.scss";
import { MouseEventHandler } from "react";

type CardProps = {
    shapeClass: string | string[];
    span?: number;
    onClick?: MouseEventHandler<HTMLDivElement>;
    showbadge?: boolean;
    badgeText?: string;
};

export default function Card({
    shapeClass,
    span = 6,
    onClick,
    showbadge = false,
    badgeText,
}: CardProps) {
    const isMultiple = Array.isArray(shapeClass);

    return (
        <Col span={span}>
            <div className={styles.card} onClick={onClick}>
                {isMultiple ? (
                    <Row>
                        {(shapeClass as string[]).map((cls, idx) => (
                            <Col key={idx} span={24 / (shapeClass as string[]).length}>
                                <div className="u-flex-center">
                                    <div className={cls}></div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                ) : (
                    <div className="u-flex-center">
                        <div className={shapeClass as string}></div>
                    </div>
                )}
            </div>

            {showbadge && (
                <div className={styles.badge}>
                    <div className={styles.subbadge}>{badgeText}</div>
                </div>
            )}
        </Col>
    );
}
