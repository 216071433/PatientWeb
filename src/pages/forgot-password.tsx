import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiAuthLayout } from "@/components/ui/ai-auth-layout";
import axios from "axios";
import { baseUrl } from "@/utils/baseUrl";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    try {
      console.log('baseUrl:', baseUrl);
      const url = `${baseUrl}/auth/forgot-password`;
      console.log('Forgot password POST URL:', url);
      await axios.post(
        url,
        { email },
        { headers: { "Content-Type": "application/json" } }
      );
      setSuccess("If an account with that email exists, a password reset link has been sent.");
      setSubmitted(true);
      setTimeout(() => {
        navigate("/signin");
      }, 2000); // Redirect after 2 seconds
    } catch (err: any) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AiAuthLayout title="Forgot Password" subtitle="Enter your email to reset your password">
      {success && (
        <div className="w-full p-3 bg-success/10 text-success rounded-md text-sm mb-4">
          {success}
        </div>
      )}
      {error && (
        <div className="w-full p-3 bg-destructive/10 text-destructive rounded-md text-sm mb-4">
          {error}
        </div>
      )}
      {!submitted && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-card text-card-foreground p-0">
          <div>
            <label htmlFor="email" className="block text-sm mb-2 text-primary">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              className="text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors"
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Reset Link"}
          </button>
          <div className="text-center text-muted-foreground text-sm">
            Remembered your password?{' '}
            <Link to="/signin" className="text-primary font-medium underline">
              Sign in
            </Link>
          </div>
        </form>
      )}
    </AiAuthLayout>
  );
};

export default ForgotPassword; 