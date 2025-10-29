import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiAuthLayout } from "@/components/ui/ai-auth-layout";
import axios from "axios";

interface FormDataType {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  confirmPassword: string;
  phone: string;
}

const SignUp = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormDataType>({
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "https://careapi-fgix.onrender.com/api/v1/auth/signup",
        {
          email: formData.email,
          password: formData.password,
          first_name: formData.first_name,
          last_name: formData.last_name,
          phone: formData.phone.toString(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // After successful signup, navigate to sign-in page
      navigate("/signin");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const errorMessage = err.response?.data?.message || err.response?.data?.error || "Signup failed";
        const errorDetails = err.response?.data?.details || "";
        setError(`${errorMessage}${errorDetails ? `: ${errorDetails}` : ""}`);
      } else {
        setError("An error occurred during signup");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AiAuthLayout title="Create an account" subtitle="Join our community of healthcare professionals and patients">
      {error && (
        <div className="w-full p-3 bg-destructive/10 text-destructive rounded-md text-sm mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="w-full space-y-4 bg-card text-card-foreground p-0">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="first_name" className="block text-sm mb-2 text-primary">First Name</label>
            <input
              id="first_name"
              name="first_name"
              placeholder="Enter your first name"
              value={formData.first_name}
              onChange={handleChange}
              required
              className="text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="last_name" className="block text-sm mb-2 text-primary">Last Name</label>
            <input
              id="last_name"
              name="last_name"
              placeholder="Enter your last name"
              value={formData.last_name}
              onChange={handleChange}
              required
              className="text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm mb-2 text-primary">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            className="text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm mb-2 text-primary">Phone Number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+27 (555) 555-5555"
            value={formData.phone}
            onChange={handleChange}
            required
            className="text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm mb-2 text-primary">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            required
            className="text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="block text-sm mb-2 text-primary">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="text-sm w-full py-2 px-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground border-border"
          />
        </div>
        <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50" disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Create Account"}
        </button>
        <div className="text-center text-muted-foreground text-sm">
          Already have an account?{" "}
          <Link to="/signin" className="text-primary font-medium underline">
            Sign in
          </Link>
        </div>
      </form>
    </AiAuthLayout>
  );
};

export default SignUp; 