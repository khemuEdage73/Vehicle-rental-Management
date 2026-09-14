import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { verifyEmail, resendVerificationOtp } from "../../api/authApi";

const VerifyEmail = () => {
  const [resendTimer, setResendTimer] = useState(60);
  const [resending, setResending] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp) {
      toast.error("Please enter the OTP");
      return;
    }

    if (otp.length !== 6) {
      toast.error("OTP must be 6 digits");
      return;
    }

    try {
      setLoading(true);

      const response = await verifyEmail({
        email,
        otp,
      });

      if (response.success) {
        toast.success("Email verified successfully");
        navigate("/login");
      }
    } catch (error) {
      console.error("Email verification failed:", error);
      toast.error("Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (resendTimer <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTimer]);

  const handleResendOtp = async () => {
    if (!email || resendTimer > 0 || resending) {
      return;
    }

    try {
      setResending(true);

      const response = await resendVerificationOtp(email);

      if (response.success) {
        toast.success("A new OTP has been sent to your email");
        setResendTimer(60);
        setOtp("");
      }
    } catch (error) {
      console.error("Resend OTP failed:", error);
      toast.error("Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-slate-900">Verify your email</h1>

        <p className="mt-2 text-sm text-slate-500">
          Enter the 6-digit OTP sent to
        </p>

        <p className="mt-1 font-medium text-slate-800">{email}</p>

        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          placeholder="Enter OTP"
          className="mt-6 w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-lg tracking-[0.5em] outline-none focus:border-blue-500"
        />

        <button
          type="button"
          onClick={handleVerify}
          disabled={loading || otp.length !== 6}
          className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {loading ? "Verifying..." : "Verify Email"}
        </button>
        <div className="mt-5 text-center">
          <p className="text-sm text-slate-500">Didn't receive the OTP?</p>

          {resendTimer > 0 ? (
            <p className="mt-2 text-sm text-slate-400">
              Resend OTP in{" "}
              <span className="font-semibold text-slate-600">
                {resendTimer}s
              </span>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => void handleResendOtp()}
              disabled={resending}
              className="mt-2 text-sm font-semibold text-blue-600 hover:text-blue-700 disabled:cursor-not-allowed disabled:text-blue-300"
            >
              {resending ? "Sending..." : "Resend OTP"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
