"use client";

import { useTranslation } from "react-i18next";
import { Card, Row, Col } from "antd";
import Link from "next/link";

export default function HomePage() {
    const { t } = useTranslation("common");

    return (
        <div>
            <h1 style={{ marginBottom: "24px" }}>{t("pages.welcome")}</h1>
            <Row gutter={16}>
                <Col span={12}>
                    <Link href="/assignment01">
                        <Card hoverable title={t("pages.test01_title")}>
                            {t("pages.test01_desc")}
                        </Card>
                    </Link>
                </Col>
                <Col span={12}>
                    <Link href="/assignment02">
                        <Card hoverable title={t("pages.test02_title")}>
                            {t("pages.test02_desc")}
                        </Card>
                    </Link>
                </Col>
            </Row>
        </div>
    );
}
