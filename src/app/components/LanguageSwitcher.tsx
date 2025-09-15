"use client";

import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    i18n.changeLanguage(newLang); 
    router.push(`/${newLang}`); 
  };

  return (
    <select value={i18n.language} onChange={handleChange} className="border rounded p-1">
      <option value="th">ไทย</option>
      <option value="en">English</option>
    </select>
  );
}
