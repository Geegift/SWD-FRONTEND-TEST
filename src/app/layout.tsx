"use client";
import { Suspense, type ReactNode } from "react";
import Navbar from "./components/Navbar";
import "antd/dist/reset.css";
import "./globals.scss";
import styles from "./Layout.module.scss";
import LoadingOverlay from "./components/LoadingOverlay";
import { Provider } from "react-redux";
import { store } from "@/store/store";

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
    return (
        <html lang="en">
            <body>
                <Provider store={store}>
                    <Navbar />
                    <main className={styles.main}>
                        <Suspense fallback={<LoadingOverlay />}>{children}</Suspense>
                    </main>
                </Provider>
            </body>
        </html>
    );
}
