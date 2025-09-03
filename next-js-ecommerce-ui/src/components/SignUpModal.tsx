'use client';

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { EyeIcon, EyeOffIcon, LucideClipboardPaste } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaKey, FaEnvelope, FaLock } from "react-icons/fa";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { useUser } from "@/context/UserContext"; 


interface SignUpModalProps {
  open: boolean;
  onClose: () => void;
  onSignInClick: () => void;
}

export default function SignUpModal({ open, onClose, onSignInClick }: SignUpModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [phone, setPhone] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    referCode: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const { setUser } = useUser(); 

  const validate = (field: string, value: string) => {
    let message = "";

    switch (field) {
      case "email":
        if (!value) message = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email";
        break;
      case "phone":
        if (!value) message = "Phone is required";
        else if (value.length < 10) message = "Enter a valid phone number";
        break;
      case "password":
        if (!value) message = "Password is required";
        else if (value.length < 6) message = "Password must be at least 6 characters";
        break;
      case "confirmPassword":
        if (!value) message = "Confirm Password is required";
        else if (value !== formData.password) message = "Passwords do not match";
        break;
      case "name":
        if (!value) message = "Username is required";
        break;
    }

    setErrors((prev) => ({ ...prev, [field]: message }));
    return message === "";
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    validate(field, value);
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    setFormData((prev) => ({ ...prev, phone: value }));
    validate("phone", value);
  };

  const handleSignUp = async () => {
  const fieldsToValidate = ["name", "email", "phone", "password", "confirmPassword"];
  let allValid = true;
  fieldsToValidate.forEach((f) => {
    const val = f === "phone" ? phone : (formData as any)[f];
    if (!validate(f, val)) allValid = false;
  });

  if (!allValid) return;

  setLoading(true);
  try {
    const res = await fetch("http://172.168.21.30:8001/api/web-user-register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        referCode: formData.referCode,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      if (data.errors) {
        const fieldErrors: { [key: string]: string } = {};
        for (const key in data.errors) {
          fieldErrors[key] = data.errors[key][0];
        }
        setErrors(fieldErrors);
      } else {
        setErrors({ submit: data.message || "Signup failed" });
      }
      return;
    }

    
    const newUser = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone || phone,
    };

    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));

    
    setFormData({
      name: "",
      email: "",
      phone: "",
      referCode: "",
      password: "",
      confirmPassword: "",
    });
    setPhone("");
    setErrors({});
    setSuccessMessage("Signup successful! Please login.");
  } catch (err: any) {
    setErrors((prev) => ({ ...prev, submit: err.message }));
  } finally {
    setLoading(false);
  }
};


  const getInputClasses = (field: string) => {
    if (errors[field]) return "border-red-500 text-red-600 focus:ring-red-500";
    if ((formData as any)[field] && !errors[field]) return "border-green-500 text-green-600 focus:ring-green-500";
    return "border-gray-300 focus:ring-green-500";
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[95%] sm:w-[500px] md:w-[600px] rounded-xl px-4 sm:px-8 py-8">
        <div className="flex justify-center mb-4">
          <img src="/images/logo.png" alt="logo" className="w-50 object-contain" />
        </div>

        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-6 text-green-600 font-medium"
          >
            {successMessage}
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Username */}
        <div className="relative">
  <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs z-10">
    User Name *
  </label>
  <span
    className={`absolute left-3 top-3.5 ${
      formData.name && !errors.name ? "text-green-500" : "text-gray-400"
    }`}
  >
    <FaUser size={14} />
  </span>
  <input
    type="text"
    placeholder="Enter user name"
    value={formData.name}
    onChange={(e) => handleChange("name", e.target.value)}
    className={`
      w-full h-11 pl-10 pr-3 border rounded-md text-sm 
      placeholder-gray-400 focus:outline-none focus:ring-2 
      !text-black dark:!text-gray-200
      ${getInputClasses("name")}
    `}
  />
  {errors.name && (
    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
  )}
</div>



         
          <div className="relative">
  <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs z-10">
    Refer Code
  </label>
  <span
    className={`absolute left-3 top-4 ${
      formData.referCode ? "text-green-500" : "text-gray-400"
    }`}
  >
    <LucideClipboardPaste size={14} />
  </span>
  <input
    type="text"
    placeholder="Refer Code"
    value={formData.referCode}
    onChange={(e) => handleChange("referCode", e.target.value)}
    className="w-full h-11 pl-10 pr-3 rounded-md border border-gray-300 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 !text-black focus:ring-green-500 dark:!text-gray-200"
  />
</div>


         
         <div className="relative">
  <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs z-10">
    Email *
  </label>
  <span
    className={`absolute left-3 top-4 ${
      formData.email && !errors.email ? "text-green-500" : "text-gray-400"
    }`}
  >
    <FaEnvelope size={14} />
  </span>
  <input
    type="email"
    placeholder="Email"
    value={formData.email}
    onChange={(e) => handleChange("email", e.target.value)}
    className={`w-full h-11 pl-10 pr-3 border rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 !text-black dark:!text-gray-200 ${getInputClasses("email")}`}
  />
  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
</div>


         
          <div className="relative">
  <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs z-10">
    Phone *
  </label>
  
   <PhoneInput
  country="bd"
  value={phone}
  onChange={handlePhoneChange}
  inputStyle={{
    width: "100%",
    height: "44px",
    fontSize: "14px",
    paddingLeft: "50px",
    borderRadius: "0.375rem",
    backgroundColor: "transparent", 
  }}
  inputClass={`
    w-full h-11 pl-12 pr-3 rounded-md text-sm
    placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-green-500
    ${errors.phone ? "border border-red-500 text-red-600" : phone ? "border border-green-500 text-green-700" : "border border-gray-300 text-gray-900"}
    dark:!text-gray-200 dark:bg-gray-900 dark:border-gray-700 !text-black
  `}
  buttonStyle={{ border: "none", background: "transparent" }}
  containerStyle={{ width: "100%" }}
  dropdownStyle={{ zIndex: 99999, position: "absolute" }}
  dropdownClass="phone-dropdown"
  enableSearch={false}
/>


  {errors.phone && <p className="text-red-500 text-xs mt-1 ">{errors.phone}</p>}
</div>


         
          <div className="relative">
  <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs z-0">
    Password *
  </label>
  <span
    className={`absolute left-3 top-4 ${
      formData.password && !errors.password ? "text-green-500" : "text-gray-400"
    }`}
  >
    <FaLock size={14} />
  </span>
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={formData.password}
    onChange={(e) => handleChange("password", e.target.value)}
    className={`w-full h-11 pl-10 pr-10 border rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 dark:!text-gray-200 !text-black ${getInputClasses("password")}`}
  />
  <button
    type="button"
    className="absolute top-2.5 right-3 text-gray-400"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
  </button>
  {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
</div>


          
          <div className="relative">
  <label className="absolute -top-2.5 left-3 px-1 bg-white dark:bg-black dark:text-gray-200 text-xs z-0">
    Confirm Password *
  </label>
  <span
    className={`absolute left-3 top-4 ${
      formData.confirmPassword && !errors.confirmPassword ? "text-green-500" : "text-gray-400"
    }`}
  >
    <FaKey size={14} />
  </span>
  <input
    type={showConfirm ? "text" : "password"}
    placeholder="Confirm Password"
    value={formData.confirmPassword}
    onChange={(e) => handleChange("confirmPassword", e.target.value)}
    className={`w-full h-11 pl-10 pr-10 border rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 dark:!text-gray-200 !text-black ${getInputClasses("confirmPassword")}`}
  />
  <button
    type="button"
    className="absolute top-2.5 right-3 text-gray-400"
    onClick={() => setShowConfirm(!showConfirm)}
  >
    {showConfirm ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
  </button>
  {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
</div>

        </div>

        
        <div className="flex items-start mt-5 text-sm">
          <Checkbox id="terms" onCheckedChange={(checked) => setAgreed(!!checked)} className="dark:border-white cursor-pointer" />
          <label htmlFor="terms" className="ml-2 text-gray-600 dark:text-white">
            You must accept the{" "}
            <a href="#" className="text-green-600 underline">
              terms and conditions
            </a>
          </label>
        </div>

        
        {errors.submit && <p className="text-red-500 text-sm mt-2">{errors.submit}</p>}

        
        <Button
          disabled={!agreed || loading}
          onClick={handleSignUp}
          className={`w-full mt-4 h-11 text-xl ${
            agreed
              ? "bg-green-600 hover:bg-green-700 text-white cursor-pointer"
              : "bg-gray-300 text-gray-500 cursor-not-allowed "
          }`}
        >
          {loading ? "Signing up..." : "Sign Up"}
        </Button>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <button
            className="text-green-600 hover:underline font-medium cursor-pointer"
            onClick={onSignInClick}
          >
            Sign In
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}
