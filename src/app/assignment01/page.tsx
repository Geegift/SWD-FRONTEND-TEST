"use client";

import { Col, Row } from "antd";
import { useTranslation } from "react-i18next";
import styles from "./Assignment01.module.scss";
import Card from "../components/Card";
import { useState } from "react";

// shape
const bottomShapes = [
    styles.square,
    styles.circle,
    styles.oval,
    styles.trapezium,
    styles.rectangle,
    styles.parallelogram,
];

export default function Assignment01() {
    const { t } = useTranslation("common");

    const [isEndFirstRow, setIsEndFirstRow] = useState(true);
    const [randomShapes, setRandomShapes] = useState(bottomShapes);

    const rotateLeft = () => {
        setRandomShapes((prev) => {
            const [first, ...rest] = prev;
            return [...rest, first];
        });
    };

    const rotateRight = () => {
        setRandomShapes((prev) => {
            const last = prev[prev.length - 1];
            return [last, ...prev.slice(0, prev.length - 1)];
        });
    };

    const handleClickMoveShape = (direction: "left" | "right") => {
        if (direction === "left") rotateLeft();
        if (direction === "right") rotateRight();
    };

    const handleClickMovePosition = () => {
        setIsEndFirstRow((prev) => !prev);
    };

    const handleClickRandomShape = () => {
        const shuffled = [...bottomShapes].sort(() => Math.random() - 0.5);
        setRandomShapes(shuffled);
    };

    return (
        <>
            <h1>
                {t("pages.test01_title")} : {t("pages.test01_desc")}
            </h1>
            <Row justify="center">
                <Col span={16}>
                    <Row gutter={18} justify="center">
                        <Card
                            shapeClass={styles.triangleleft}
                            onClick={() => handleClickMoveShape("left")}
                            showbadge
                            badgeText={t("shapes.move_shape")}
                        />

                        <Card
                            shapeClass={[styles.triangleup, styles.triangledown]}
                            onClick={handleClickMovePosition}
                            span={12}
                            showbadge
                            badgeText={t("shapes.move_position")}
                        />

                        <Card
                            shapeClass={styles.triangleright}
                            onClick={() => handleClickMoveShape("right")}
                            showbadge
                            badgeText={t("shapes.move_shape")}
                        />
                    </Row>
                    <div className="borderline"></div>

                    <Row
                        gutter={18}
                        justify={isEndFirstRow ? "end" : "center"}
                        align="middle"
                        style={{ marginTop: "16px" }}
                    >
                        {randomShapes.slice(0, 3).map((shape, idx) => (
                            <Card key={idx} shapeClass={shape} onClick={handleClickRandomShape} />
                        ))}
                    </Row>

                    <Row gutter={18} justify={isEndFirstRow ? "center" : "end"} style={{ marginTop: "16px" }}>
                        {randomShapes.slice(3).map((shape, idx) => (
                            <Card key={idx + 3} shapeClass={shape} onClick={handleClickRandomShape} />
                        ))}
                    </Row>
                </Col>
            </Row>
        </>
    );
}
