"use client";

import { Form, Input, Select, DatePicker, Radio, InputNumber, Button, Space } from "antd";
import { useDispatch } from "react-redux";
import { Item } from "../types";
import { v4 as uuidv4 } from "uuid";
import { addItem, updateItem } from "../../../store/itemsSlice";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import moment from "moment";

const { Option } = Select;

export default function FormComponent({
    editingItem,
    onFinishEdit,
}: {
    editingItem?: Item;
    onFinishEdit?: () => void;
}) {
    const { t } = useTranslation("common");
    const [form] = Form.useForm();
    const dispatch = useDispatch();
    const dateformat = "MM/DD/YY";

    useEffect(() => {
        if (editingItem) {
            const [cid1, cid2, cid3, cid4, cid5] = editingItem.citizenID.split("-");
            const [phoneCode, mobilephone] = editingItem.mobilephone.split(" ");
            form.setFieldsValue({
                ...editingItem,
                citizenID1: cid1,
                citizenID2: cid2,
                citizenID3: cid3,
                citizenID4: cid4,
                citizenID5: cid5,
                phoneCode,
                mobilephone,
                birthdate: moment(editingItem.birthdate, dateformat),
            });
        } else {
            form.resetFields();
        }
    }, [editingItem, form]);

    const handleSubmit = (values: any) => {
        const newItem: Item = {
            key: editingItem?.key || uuidv4(),
            title: values.title,
            firstname: values.firstname,
            lastname: values.lastname,
            birthdate: values.birthdate.format(dateformat),
            nationality: values.nationality,
            citizenID: `${values.citizenID1}-${values.citizenID2}-${values.citizenID3}-${values.citizenID4}-${values.citizenID5}`,
            gender: values.gender,
            mobilephone: `${values.phoneCode} ${values.mobilephone}`,
            passportID: values.passportID || "",
            expectedSalary: values.expectedSalary,
        };

        if (editingItem) {
            dispatch(updateItem(newItem));
            onFinishEdit?.();
            alert(`Edit Success`);
        } else {
            dispatch(addItem(newItem));
            alert(`Save Success`);
        }

        form.resetFields();
    };
    
    const handleReset = () => {
        form.resetFields();
    };

    return (
        <Form
            form={form}
            onFinish={handleSubmit}
            style={{ padding: 16, border: "1px solid #333", borderRadius: 8, width: 900 }}
        >
            {/* Row 1: title | firstname | lastname */}
            <Space style={{ marginBottom: 16 }}>
                <Form.Item
                    name="title"
                    label={t("form.title")}
                    rules={[{ required: true, message: "Please select title" }]}
                >
                    <Select placeholder="Title" style={{ width: 100 }}>
                        <Option value="mr">{t("title.mr")}</Option>
                        <Option value="mrs">{t("title.mrs")}</Option>
                        <Option value="ms">{t("title.ms")}</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    name="firstname"
                    label={t("form.firstname")}
                    rules={[{ required: true, message: t("errors.err_msg_firstname") }]}
                >
                    <Input placeholder={t("form.placeholder_firstname")} style={{ width: 250 }} />
                </Form.Item>

                <Form.Item
                    name="lastname"
                    label={t("form.lastname")}
                    rules={[{ required: true, message: t("errors.err_msg_lastname") }]}
                >
                    <Input placeholder={t("form.placeholder_lastname")} style={{ width: 250 }} />
                </Form.Item>
            </Space>

            {/* Row 2: birthdate | nationality */}
            <Space style={{ marginBottom: 16 }}>
                <Form.Item
                    name="birthdate"
                    label={t("form.birthdate")}
                    rules={[{ required: true, message: "Please select birthdate" }]}
                >
                    <DatePicker style={{ width: 200 }} placeholder="mm/dd/yy" format={dateformat} />
                </Form.Item>

                <Form.Item
                    name="nationality"
                    label={t("form.nationality")}
                    rules={[{ required: true, message: "Please select nationality" }]}
                >
                    <Select placeholder="- - Please Select - -" style={{ width: 200 }}>
                        <Option value="thai">{t("nationality.thai")}</Option>
                        <Option value="french">{t("nationality.french")}</Option>
                        <Option value="american">{t("nationality.american")}</Option>
                    </Select>
                </Form.Item>
            </Space>

            {/* Row 3: citizenID */}
            <Form.Item label={t("form.citizenID")} style={{ marginBottom: 16 }}>
                <Space>
                    <Form.Item name="citizenID1" rules={[{ required: true, message: "-" }]} noStyle>
                        <Input maxLength={1} style={{ width: 40 }} />
                    </Form.Item>
                    -
                    <Form.Item name="citizenID2" rules={[{ required: true, message: "-" }]} noStyle>
                        <Input maxLength={4} style={{ width: 60 }} />
                    </Form.Item>
                    -
                    <Form.Item name="citizenID3" rules={[{ required: true, message: "-" }]} noStyle>
                        <Input maxLength={5} style={{ width: 80 }} />
                    </Form.Item>
                    -
                    <Form.Item name="citizenID4" rules={[{ required: true, message: "-" }]} noStyle>
                        <Input maxLength={2} style={{ width: 40 }} />
                    </Form.Item>
                    -
                    <Form.Item name="citizenID5" rules={[{ required: true, message: "-" }]} noStyle>
                        <Input maxLength={1} style={{ width: 30 }} />
                    </Form.Item>
                </Space>
            </Form.Item>

            {/* Row 4: gender */}
            <Form.Item
                name="gender"
                label={t("form.gender")}
                rules={[{ required: true, message: "Please select gender" }]}
                style={{ marginBottom: 16 }}
            >
                <Radio.Group>
                    <Radio value="male">{t("gender.male")}</Radio>
                    <Radio value="female">{t("gender.female")}</Radio>
                    <Radio value="unsex">{t("gender.unsex")}</Radio>
                </Radio.Group>
            </Form.Item>

            {/* Row 5: mobilephone */}
            <Form.Item label={t("form.mobilephone")} style={{ marginBottom: 16 }}>
                <Space>
                    <Form.Item name="phoneCode" rules={[{ required: true, message: "Code" }]} noStyle>
                        <Select style={{ width: 100 }} defaultValue="+66">
                            <Option value="+66">🇹🇭 +66</Option>
                            <Option value="+1">🇺🇸 +1</Option>
                            <Option value="+33">🇫🇷 +33</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item
                        name="mobilephone"
                        rules={[{ required: true, message: "Mobile phone required" }]}
                        noStyle
                    >
                        <Input placeholder="Mobile number" maxLength={10} style={{ width: 200 }} />
                    </Form.Item>
                </Space>
            </Form.Item>

            {/* Row 6: passportID */}
            <Form.Item name="passportID" label={t("form.passportID")} style={{ marginBottom: 16 }}>
                <Input placeholder="Passport ID (optional)" style={{ width: 285 }} />
            </Form.Item>

            {/* Row 7: expectedSalary */}
            <Form.Item style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Form.Item
                        name="expectedSalary"
                        label={t("form.expectedSalary")}
                        rules={[{ required: true, message: "Please input expected salary" }]}
                        style={{ marginBottom: 0 }}
                    >
                        <InputNumber style={{ width: 250 }} min={0} />
                    </Form.Item>

                    <Space>
                        <Button onClick={handleReset}>{t("buttons.reset")}</Button>
                        <Button type="primary" htmlType="submit" style={{ marginLeft: 30, marginRight: 100 }}>
                            {t("buttons.submit")}
                        </Button>
                    </Space>
                </div>
            </Form.Item>
        </Form>
    );
}
