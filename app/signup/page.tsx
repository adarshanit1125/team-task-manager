"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        if (!name || !email || !password) {
            alert("All fields are required");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                alert("Signup successful ✅");
                router.push("/login");
            } else {
                alert(data.error || "Signup failed");
            }

        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="border p-6 rounded w-80 shadow">
                <h1 className="text-xl font-bold mb-4 text-center">Signup</h1>

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="border p-2 w-full mb-3"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleSignup}
                    disabled={loading}
                    className="bg-green-500 text-white w-full p-2"
                >
                    {loading ? "Creating..." : "Signup"}
                </button>

                <p className="mt-3 text-sm text-center">
                    Already have an account?{" "}
                    <a href="/login" className="text-blue-500 underline">
                        Login
                    </a>
                </p>
            </div>
        </div>
    );
}