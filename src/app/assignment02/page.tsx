"use client";

import { useTranslation } from "react-i18next";
import PersonTable from "./components/Table";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setItems } from "../../store/itemsSlice";

export default function ManagePage() {
    const { t } = useTranslation("common");
    const dispatch = useDispatch();

    useEffect(() => {
        const saved = localStorage.getItem("items");
        if (saved) {
            dispatch(setItems(JSON.parse(saved)));
        }
    }, [dispatch]);

    return (
        <div className="p-4">
            <h1>
                {t("pages.test02_title")} : {t("pages.test02_desc")}
            </h1>
            <PersonTable />
        </div>
    );
}
