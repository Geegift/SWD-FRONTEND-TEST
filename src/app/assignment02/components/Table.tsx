"use client";

import { Table, Space, Button, Checkbox, Pagination, PaginationProps } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store/store";
import { useState } from "react";
import { Item } from "../types";
import { deleteItem, deleteSelected } from "../../../store/itemsSlice";
import { useTranslation } from "react-i18next";
import FormComponent from "./Form";

export default function TableComponent() {
    const { t } = useTranslation("common");
    const dispatch = useDispatch();
    const data = useSelector((state: RootState) => state.items);
    const [editingItem, setEditingItem] = useState<Item | undefined>(undefined);

    const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;
    // Pagination slice
    const pagedData = data.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const handleSelectAll = (checked?: boolean) => {
        const pageKeys = pagedData.map((item) => item.key);

        const isChecked = checked !== undefined ? checked : !pageKeys.every((k) => selectedKeys.includes(k));

        if (isChecked) {
            // เลือกเฉพาะหน้าปัจจุบัน + เก็บของหน้าก่อนหน้าไว้
            setSelectedKeys((prev) => Array.from(new Set([...prev, ...pageKeys])));
        } else {
            // ยกเลิกเฉพาะ key ของหน้าปัจจุบัน
            setSelectedKeys((prev) => prev.filter((k) => !pageKeys.includes(k)));
        }
    };

    const handleSelectRow = (key: string, checked: boolean) => {
        setSelectedKeys((prev) => (checked ? [...prev, key] : prev.filter((k) => k !== key)));
    };

    const handleDeleteSelected = () => {
        if (selectedKeys.length === 0) return;

        const confirmDelete = window.confirm(`Are you sure you want to delete ${selectedKeys.length} item(s)?`);
        if (confirmDelete) {
            dispatch(deleteSelected(selectedKeys));
            setSelectedKeys([]);
            alert(`Delete Success`);
        }
    };

    const handleDelete = (key: string) => {
        const item = data.find((i) => i.key === key);
        if (!item) return;

        const confirmDelete = window.confirm(`Are you sure you want to delete ${item.firstname} ${item.lastname}?`);
        if (confirmDelete) {
            dispatch(deleteItem(key));
            setSelectedKeys((prev) => prev.filter((k) => k !== key));
            alert(`Delete Success`);
        }
    };

    const handleEdit = (item: Item) => {
        setEditingItem(item);
    };

    const handleFinishEdit = () => {
        setEditingItem(undefined);
    };

    const columns = [
        {
            title: (
                <Checkbox
                    checked={pagedData.length > 0 && pagedData.every((item) => selectedKeys.includes(item.key))}
                    indeterminate={
                        pagedData.some((item) => selectedKeys.includes(item.key)) &&
                        !pagedData.every((item) => selectedKeys.includes(item.key))
                    }
                    onChange={(e) => handleSelectAll(e.target.checked)}
                />
            ),
            dataIndex: "checkbox",
            render: (_: any, record: Item) => (
                <Checkbox
                    checked={selectedKeys.includes(record.key)}
                    onChange={(e) => handleSelectRow(record.key, e.target.checked)}
                />
            ),
            width: 50,
        },
        {
            title: t("table.name"),
            dataIndex: "name",
            sorter: (a: Item, b: Item) =>
                (a.firstname + " " + a.lastname).localeCompare(b.firstname + " " + b.lastname),
            render: (_: any, record: Item) => `${record.firstname} ${record.lastname}`,
        },
        {
            title: t("form.gender"),
            dataIndex: "gender",
            sorter: (a: Item, b: Item) => a.gender.localeCompare(b.gender),
            render: (_: any, record: Item) => {
                return t(`gender.${record.gender}`);
            },
        },
        {
            title: t("form.mobilephone"),
            dataIndex: "mobilephone",
            sorter: (a: Item, b: Item) => a.mobilephone.localeCompare(b.mobilephone),
        },
        {
            title: t("form.nationality"),
            dataIndex: "nationality",
            sorter: (a: Item, b: Item) => a.nationality.localeCompare(b.nationality),
            render: (_: any, record: Item) => {
                return t(`nationality.${record.nationality}`);
            },
        },
        {
            title: t("table.manage"),
            dataIndex: "manage",
            render: (_: any, record: Item) => (
                <Space>
                    <Button onClick={() => handleEdit(record)}> {t("buttons.edit")}</Button>
                    <Button danger onClick={() => handleDelete(record.key)}>
                        {t("buttons.delete")}
                    </Button>
                </Space>
            ),
        },
    ];

    const itemRender: PaginationProps["itemRender"] = (_, type, originalElement) => {
        if (type === "prev") {
            return <a> {t("table.prev")}</a>;
        }
        if (type === "next") {
            return <a> {t("table.next")}</a>;
        }
        return originalElement;
    };

    return (
        <div>
            <div className="u-flex-center" style={{ marginBottom: 20 }}>
                <FormComponent editingItem={editingItem} onFinishEdit={handleFinishEdit} />
            </div>
            <Space style={{ marginBottom: 16, width: "100%", justifyContent: "space-between" }}>
                <div>
                    <Button onClick={() => handleSelectAll()}>{t("table.select_all")}</Button>
                    <Button danger onClick={handleDeleteSelected} style={{ marginLeft: 8 }}>
                        {t("buttons.delete")}
                    </Button>
                </div>

                <Pagination
                    current={currentPage}
                    pageSize={pageSize}
                    total={data.length}
                    onChange={(page) => setCurrentPage(page)}
                    showSizeChanger={false}
                    itemRender={itemRender}
                />
            </Space>

            <Table columns={columns} dataSource={pagedData} rowKey="key" pagination={false} />
        </div>
    );
}
