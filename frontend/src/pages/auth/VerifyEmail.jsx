
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../services/api";

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();

    const [status, setStatus] = useState("loading");
    const [message, setMessage] = useState("Verifying your email...");

    const requestStarted = useRef(false);

    useEffect(() => {
        if (requestStarted.current) return;

        requestStarted.current = true;

        const verifyEmail = async () => {
            const token = searchParams.get("token");

            if (!token) {
                setStatus("error");
                setMessage("Verification token is missing.");
                return;
            }

            try {
                const response = await api.get(
                    `/auth/verify-email?token=${encodeURIComponent(token)}`
                );

                setStatus("success");
                setMessage(response.data.message);

            } catch (error) {
                setStatus("error");
                setMessage(
                    error.response?.data?.message ||
                    "Email verification failed. Please try again."
                );
            }
        };

        verifyEmail();
    }, [searchParams]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">

                {status === "loading" && (
                    <p className="text-slate-600">{message}</p>
                )}

                {status === "success" && (
                    <>
                        <h1 className="mb-3 text-2xl font-bold text-green-600">
                            Email Verified!
                        </h1>

                        <p className="mb-6 text-slate-600">{message}</p>

                        <Link
                            to="/login"
                            className="inline-block rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700"
                        >
                            Go to Login
                        </Link>
                    </>
                )}

                {status === "error" && (
                    <>
                        <h1 className="mb-3 text-2xl font-bold text-red-600">
                            Verification Failed
                        </h1>

                        <p className="mb-6 text-slate-600">{message}</p>

                        <Link
                            to="/login"
                            className="inline-block rounded-lg bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700"
                        >
                            Go to Login
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
};

export default VerifyEmail;
