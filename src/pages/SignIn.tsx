import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiAuthLayout } from "@/components/ui/ai-auth-layout";
import axios from "axios";

const SignIn = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const validatePassword = (value: string) => {
    return value.length >= 1; // Allow any password for login
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    let valid = true;

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      valid = false;
    } else {
      setEmailError("");
    }

    if (!validatePassword(password)) {
      setPasswordError("Password is required.");
      valid = false;
    } else {
      setPasswordError("");
    }

    if (!valid) return;

    setIsLoading(true);

    try {
      const response = await axios.post(
        "https://careapi-fgix.onrender.com/api/v1/auth/login",
        {
          email: email,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Store the token in localStorage
      localStorage.setItem("id_token", response.data.id_token);
      localStorage.setItem("user_id", response.data.user_id);
      
      navigate("/dashboard");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || "Login failed");
      } else {
        setError("An error occurred during login");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AiAuthLayout title="Welcome back" subtitle="Sign in to your account">
      {error && (
        <div className="w-full p-3 bg-destructive/10 text-destructive rounded-md text-sm mb-4">
          {error}
        </div>
      )}
      <form
        className="flex flex-col gap-4 bg-card text-card-foreground p-0"
        onSubmit={handleSubmit}
        noValidate
      >
        <div>
          <label htmlFor="email" className="block text-sm mb-2 text-primary">
            Your email
          </label>
          <input
            type="email"
            id="email"
            placeholder="you@example.com"
            className={`text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border ${
              emailError ? "border-destructive" : "border-border"
            }`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!emailError}
            aria-describedby="email-error"
          />
          {emailError && (
            <p id="email-error" className="text-destructive text-xs mt-1">
              {emailError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm mb-2 text-primary">
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            className={`text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border ${
              passwordError ? "border-destructive" : "border-border"
            }`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!passwordError}
            aria-describedby="password-error"
          />
          {passwordError && (
            <p id="password-error" className="text-destructive text-xs mt-1">
              {passwordError}
            </p>
          )}
          <div className="text-right mt-2">
            <Link to="/forgot-password" className="text-primary text-xs underline hover:text-primary/80">
              Forgot Password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </button>

        <div className="text-center text-muted-foreground text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-primary font-medium underline">
            Sign up
          </Link>
        </div>
      </form>
    </AiAuthLayout>
  );
};

export default SignIn; 