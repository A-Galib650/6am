"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useState } from "react";
import { FaCheckCircle, FaTimesCircle, FaExclamationTriangle } from "react-icons/fa";

interface SettingsTabProps {
  open: boolean;
  onClose: () => void;
}

const SettingsTab = ({ open, onClose }: SettingsTabProps) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "warning" | "">("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setMessage("New password and confirmation do not match");
      setMessageType("warning");
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setMessageType("");

      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;

      const res = await fetch(
        `http://172.168.21.30:8001/api/web-user/${user?.id}/change-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            current_password: currentPassword,
            new_password: newPassword,
            new_password_confirmation: confirmPassword,
          }),
        }
      );

      if (res.ok) {
        setMessage("Password updated successfully!");
        setMessageType("success");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else if (res.status === 403) {
        setMessage("Old password is incorrect");
        setMessageType("error");
      } else if (res.status === 404) {
        setMessage("User not found");
        setMessageType("error");
      } else if (res.status === 422) {
        const data = await res.json();
        setMessage(`Validation error: ${JSON.stringify(data)}`);
        setMessageType("warning");
      } else {
        setMessage("Something went wrong");
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Network error");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = () => {
  if (!message) return null;

  let icon = null;
  let text = "";

  if (messageType === "success") {
    icon = <FaCheckCircle className="text-green-600 text-lg" />;
    text = "text-green-700";
  } else if (messageType === "error") {
    icon = <FaTimesCircle className="text-red-600 text-lg" />;
    text = "text-red-700";
  } else if (messageType === "warning") {
    icon = <FaExclamationTriangle className="text-yellow-600 text-lg" />;
    text = "text-yellow-700";
  }

  return (
    <div className={`mt-4 flex items-center justify-center gap-2 text-sm ${text}`}>
      {icon}
      <span className="font-medium dark:text-green-200">{message}</span>
    </div>
  );
};


  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-md rounded-xl px-6 py-8">
        <h2 className="text-xl font-bold mb-4 text-center text-green-600">Change Password</h2>

        <form onSubmit={handleChangePassword} className="space-y-4">
          {/* Current Password */}
          <div className="relative">
            <input
              type={showCurrent ? "text" : "password"}
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full h-11 pl-3 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-2.5 text-gray-500"
            >
              {showCurrent ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
            </button>
          </div>

          {/* New Password */}
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full h-11 pl-3 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-2.5 text-gray-500"
            >
              {showNew ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full h-11 pl-3 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-2.5 text-gray-500"
            >
              {showConfirm ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
            </button>
          </div>

          <Button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white w-full text-sm h-11"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Password"}
          </Button>
        </form>

        {/* Styled Message */}
        {renderMessage()}
      </DialogContent>
    </Dialog>
  );
};

export default SettingsTab;
