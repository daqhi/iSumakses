"use client";

import { useState } from "react";
import { createClient } from "@repo/supabase/client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import styles from "./styles.module.css";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const supabase = createClient();

    const login = async () => {
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            alert(error.message);
            setLoading(false);
        } else {
            router.push("/dashboard");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") login();
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                {/* Brand logo & icon */}
                <div className={styles.brandCol}>
                    <Image
                        src="/icon.svg"
                        alt="iSumakses Icon"
                        width={500}
                        height={500}
                        className={styles.iconImg}
                        priority
                    />

                    <Image
                        src="/logo.svg"
                        alt="iSumakses Logo"
                        width={193}
                        height={26}
                        className={styles.logoImg}
                        priority
                    />
                </div>



                <h1 className={styles.title}>
                    <span className={styles.textBlue}>Content Management System</span>
                </h1>

                <div className={styles.form}>
                    <div className={`${styles.fieldGroup} relative`}>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="20" height="16" x="2" y="4" rx="2" />
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                            </svg>
                        </div>
                        <input
                            id="cms-email"
                            className="w-full pl-12 pr-4 py-4 bg-white/95 border border-gray-200 rounded-xl text-base font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyDown={handleKeyDown}
                            autoComplete="email"
                        />
                    </div>

                    <div className={`${styles.fieldGroup} relative`}>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                        </div>
                        <input
                            id="cms-password"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-base font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={handleKeyDown}
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        id="cms-login-btn"
                        className={styles.button}
                        onClick={login}
                        disabled={loading}
                    >
                        {loading ? "Signing in…" : "Sign in"}
                    </button>
                </div>

                <p className={styles.muted}>Need an account? Contact your administrator.</p>
            </div>
        </div>
    );
}
