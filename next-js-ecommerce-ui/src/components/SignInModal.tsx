'use client';

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { FaApple, FaGoogle, FaLock } from "react-icons/fa";
import { useState, useEffect } from "react";
import { BsApple } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import axios from "axios";

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  onSignUpClick: () => void;
  onLoginSuccess?: (user: { name?: string; email?: string; phone?: string }) => void;
}

export default function SignInModal({ open, onClose, onSignUpClick, onLoginSuccess }: SignInModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name?: string; email?: string; phone?: string } | null>(null);
  const [showWelcome, setShowWelcome] = useState(false); // <-- new state for welcome message

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (token && storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsLoggedIn(true);
      setShowWelcome(true); // <-- show welcome message when logged in
      onLoginSuccess?.(parsedUser);
    }
  }, [onLoginSuccess]);

  const handleLogin = async () => {
    setError("");
    if (!emailOrPhone || !password) {
      setError("Please enter both email/phone and password.");
      return;
    }
    setLoading(true);

    try {
      const res = await axios.post("http://172.168.21.30:8001/api/web-user-login", {
        email: emailOrPhone,
        password: password,
      });

      localStorage.setItem("token", res.data.access_token || res.data.token);

      const userData = {
        id: res.data?.user?.id || "",
        name: res.data?.user?.name || "",
        email: res.data?.user?.email || "",
        phone: res.data?.user?.phone || emailOrPhone,
      };
      localStorage.setItem("user", JSON.stringify(userData));

      setUser(userData);
      setIsLoggedIn(true);
      setShowWelcome(true); // <-- show welcome message on login

      window.dispatchEvent(new Event("storage")); 
      onLoginSuccess?.(userData);

      setEmailOrPhone("");
      setPassword("");
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        const backendMessage =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Login failed. Please try again.";
        setError(backendMessage);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setIsLoggedIn(false);
    setShowWelcome(false);
    window.dispatchEvent(new Event("storage"));
  };

  // If logged in, show welcome message
  if (isLoggedIn && user && showWelcome) {
    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="w-full max-w-md rounded-xl px-6 py-8">
          <div className="text-center space-y-4">
            <h2 className="text-lg font-semibold">Welcome, {user.name || user.email}</h2>
            <p className="text-muted-foreground text-sm">You are already logged in.</p>
            <Button
              onClick={() => { setShowWelcome(false); onClose(); }}
              className="bg-red-600 hover:bg-red-700 text-white w-full text-sm h-11 cursor-pointer"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-md rounded-xl px-6 py-8">
        <div className="flex justify-center mb-4">
          <div className="flex items-center gap-2 w-40">
            <img src="/images/logo.png" alt="logo image" />
          </div>
        </div>

        <div className="space-y-4">
          {/* Email/Phone */}
          <div className="relative">
            <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs text-muted-foreground z-10">
              Email/Phone *
            </label>
            <span className="absolute left-3 top-3.5 text-muted-foreground">
              <MdEmail className="dark:text-white"/>
            </span>
            <input
              type="text"
              placeholder="Email/Phone"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="w-full h-11 pl-10 pr-3 rounded-md border border-gray-300 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 dark:text-white"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs text-muted-foreground z-10">
              Password *
            </label>
            <span className="absolute left-3 top-3.5 text-muted-foreground">
              <FaLock size={14} className="dark:text-white"/>
            </span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 pl-10 pr-10 rounded-md border border-gray-300 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 dark:text-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-muted-foreground"
            >
              {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
            </button>
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <Checkbox id="remember" className="dark:border-white cursor-pointer"/>
              <span className="text-muted-foreground dark:text-white">Remember me</span>
            </label>
            <a href="#" className="text-green-600 hover:underline text-sm">
              Forgot password?
            </a>
          </div>

          <Button
            onClick={handleLogin}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white w-full text-sm h-11 cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>

          <p className="text-xs text-center text-muted-foreground leading-4">
            * By login I Agree with all the Terms & Conditions
          </p>

          <div className="text-center">
            <span className="text-sm text-muted-foreground">Or</span><br />
            <a href="#" className="text-green-600 font-semibold text-sm hover:underline">
              Sign in with OTP
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 mt-3">
            <Button variant="outline" className="text-lg h-11 flex gap-2 items-center justify-center cursor-pointer dark:border-white">
              <FaGoogle /> Google
            </Button>
            <Button variant="outline" className="text-sm  h-11 flex gap-2 items-center justify-center cursor-pointer dark:border-white">
              <BsApple className="text-lg" /> Apple
            </Button>
          </div>

          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <button
              className="text-green-600 font-semibold hover:underline cursor-pointer"
              onClick={onSignUpClick}
            >
              Sign Up
            </button>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
