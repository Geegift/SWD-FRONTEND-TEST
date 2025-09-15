"use client";

import { useTranslation } from "react-i18next";
import i18n from "@/i18n";
import { Select, Switch } from "antd";
import Link from "next/link";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.scss";

export default function Navbar() {
    const { t } = useTranslation("common");
    const [theme, setTheme] = useState<"light" | "dark">("light");

    const handleChange = (value: string) => {
        i18n.changeLanguage(value);
    };

    const toggleTheme = (checked: boolean) => {
        const newTheme = checked ? "dark" : "light";
        setTheme(newTheme);
        document.documentElement.className = newTheme;
    };

    useEffect(() => {
        document.documentElement.className = theme;
    }, []);

    return (
        <div className={styles.navbar}>
            <div className={styles.controls}>
                <Link href="/">{t("home")}</Link>
                {/* Theme Toggle */}
                <Switch
                    checkedChildren={<MoonOutlined />}
                    unCheckedChildren={<SunOutlined />}
                    onChange={toggleTheme}
                    checked={theme === "dark"}
                />
            </div>
            <Select
                defaultValue={i18n.language}
                style={{ width: 120 }}
                onChange={handleChange}
                options={[
                    { value: "en", label: "English" },
                    { value: "th", label: "ไทย" },
                ]}
            />
        </div>
    );
}
