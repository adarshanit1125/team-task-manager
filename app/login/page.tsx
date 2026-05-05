"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (data.token) {
                localStorage.setItem("token", data.token);
                router.push("/dashboard");
            } else {
                alert(data.error || "Login failed");
            }

        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-gray-900 to-black">

            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl shadow-lg w-80">

                <h1 className="text-2xl font-bold text-white text-center mb-6">
                    Welcome Back 👋
                </h1>

                <input
                    className="w-full p-2 mb-4 rounded bg-white/20 text-white placeholder-gray-300 outline-none"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full p-2 mb-4 rounded bg-white/20 text-white placeholder-gray-300 outline-none"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded transition"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="text-sm text-center text-gray-300 mt-4">
                    Don’t have an account?{" "}
                    <a href="/signup" className="text-blue-400 underline">
                        Signup
                    </a>
                </p>

            </div>
        </div>
    );
}