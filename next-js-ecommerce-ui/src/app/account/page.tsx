"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useUser } from "@/context/UserContext";
import ProfileTab from "@/components/account/ProfileTab";
import AddressTab from "@/components/account/AddressTab";
import OrdersTab from "@/components/account/OrdersTab";
import WalletTab from "@/components/account/WalletTab";
import CouponsTab from "@/components/account/CouponsTab";
import SettingsTab from "@/components/account/SettingsTab";




const AccountPage = () => {
  const { user: contextUser, setUser: setContextUser } = useUser();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("profile");
  const [user, setUser] = useState(contextUser || null);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    phone: string;
    image: File | null;
    imagePreview: string;
  }>({
    name: "",
    email: "",
    phone: "",
    image: null,
    imagePreview: "",
  });

  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
 
  const [addresses, setAddresses] = useState<
    { label: string; name: string; phone: string; address: string }[]
  >([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: "",
    name: "",
    phone: "",
    address: "",
  });
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  useEffect(() => {
    setUser(contextUser);

    const handleStorageChange = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setContextUser(parsedUser);
      } else {
        setUser(null);
        setContextUser(null);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [contextUser, setContextUser]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        image: null,
        imagePreview: user.image || "/images/profile.jpg",
      });
    }
  }, [user]);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

 
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file),
      }));
    }
  };

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      image: formData.imagePreview,
    };
    setUser(updatedUser);
    setContextUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setIsEditing(false);
  };

 
  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.phone || !newAddress.address) return;

    if (editingIndex !== null) {
      
      setAddresses((prev) =>
        prev.map((addr, idx) => (idx === editingIndex ? newAddress : addr))
      );
      setEditingIndex(null);
    } else {
      
      setAddresses((prev) => [...prev, newAddress]);
    }

    setNewAddress({ label: "", name: "", phone: "", address: "" });
    setShowAddressForm(false);
  };

  const handleDeleteAddress = (index: number) => {
    setAddresses((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEditAddress = (index: number) => {
    setNewAddress(addresses[index]);
    setShowAddressForm(true);
    setEditingIndex(index);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <ProfileTab
            user={user}
            formData={formData}
            isEditing={isEditing}
            handleInputChange={handleInputChange}
            handleImageChange={handleImageChange}
            handleSave={handleSave}
            setIsEditing={setIsEditing}
          />
        );
     case "address":
  return (
    <AddressTab
      addresses={addresses}
      newAddress={newAddress}
      setNewAddress={setNewAddress}
      showAddressForm={showAddressForm}
      setShowAddressForm={setShowAddressForm}
      handleAddAddress={handleAddAddress}
      handleDeleteAddress={handleDeleteAddress}
      handleEditAddress={handleEditAddress}
      editingIndex={editingIndex}   
    />
  );

      case "orders":
        return <OrdersTab />;
      case "wallet":
        return <WalletTab />;
      case "coupons":
        return <CouponsTab />;
     case "settings":
  return (
    <>
     <button onClick={() => setIsChangePasswordOpen(true)}
      className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
  Change Password
</button>
<SettingsTab
  open={isChangePasswordOpen}
  onClose={() => setIsChangePasswordOpen(false)}
/>

    </>
  );

      default:
        return <p>Select a tab.</p>;
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-green-200 min-h-[200px] md:min-h-[250px] flex items-center px-4 ">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 w-full mt-5 md:mt-0">
          <Image
            src={user?.image || "/images/profile.jpg"}
            alt={user?.name ? `${user.name}'s profile picture` : "Profile"}
            width={140}
            height={140}
            className="rounded-full border-4 border-white shadow-md object-cover w-[140px] h-[140px]"
          />
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mt-3 sm:mt-8 uppercase">
              {user?.name || "Guest User"}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">{today}</p>
          </div>
        </div>
      </div>

      {/* Tabs + Content */}
      <div className="max-w-5xl mx-auto p-4 sm:p-6">
        <div className="flex gap-6 sm:gap-12 md:gap-20 border-b dark:border-gray-600 mb-6 overflow-x-auto scrollbar-hide ">
          {[
            { tab: "profile", label: "Profile Settings" },
            { tab: "address", label: "Address Book" },
            { tab: "orders", label: "My Orders" },
            { tab: "wallet", label: "Wallet" },
            { tab: "coupons", label: "Coupons" },
            { tab: "settings", label: "Settings" },
          ].map(({ tab, label }) => (
            <Link
              key={tab}
              href={`/account?tab=${tab}`}
              className={`pb-2 whitespace-nowrap ${
                activeTab === tab
                  ? "border-b-2 border-green-600 text-green-600 font-semibold"
                  : "text-gray-600 dark:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="text-sm sm:text-base">{renderContent()}</div>
      </div>
    </div>
  );
};

export default AccountPage;
