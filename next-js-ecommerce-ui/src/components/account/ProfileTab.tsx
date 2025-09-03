"use client";
import Image from "next/image";
import { Pencil } from "lucide-react";

type ProfileTabProps = {
  user: any;
  formData: any;
  isEditing: boolean;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSave: () => void;
  setIsEditing: (val: boolean) => void;
};

const ProfileTab = ({
  user,
  formData,
  isEditing,
  handleInputChange,
  handleImageChange,
  handleSave,
  setIsEditing,
}: ProfileTabProps) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Personal details</h2>
      {isEditing ? (
        <div className="space-y-4 text-gray-700">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex flex-col items-center">
              <Image
                src={formData.imagePreview}
                alt="Profile Preview"
                width={140}
                height={140}
                className="rounded-full border-4 border-white shadow-md object-cover w-[140px] h-[140px]"
              />
              <label className="mt-3 flex items-center gap-2 text-green-600 cursor-pointer">
                <Pencil size={18} />
                <span>Edit Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
            <div className="space-y-2 w-full dark:text-gray-300">
              <div>
                <label className="font-semibold dark:text-white">User name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="ml-2 border dark:border-gray-300 rounded px-2 py-1 w-full sm:w-auto"
                />
              </div>
              <div>
                <label className="font-semibold dark:text-white">Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="ml-2 border dark:border-gray-300 rounded px-2 py-1 w-full sm:w-auto"
                />
              </div>
              <div>
  <label className="font-semibold dark:text-white">Phone:</label>
  <input
    type="text"
    name="phone"
    value={formData.phone || "N/A"}
    disabled
    className="ml-2 border dark:border-gray-300 rounded px-2 py-1 w-full sm:w-auto 
               bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 
               cursor-not-allowed"
  />
</div>

            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer"
            >
              Update Profile
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400 cursor-pointer dark:hover:text-red-500"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2 text-gray-700 dark:text-gray-400">
          <p>
            <span className="font-semibold dark:text-white">User name:</span>{" "}
            {user?.name || "N/A"}
          </p>
          <p>
            <span className="font-semibold dark:text-white">Email:</span>{" "}
            {user?.email || "N/A"}
          </p>
          <p>
            <span className="font-semibold dark:text-white">Phone:</span>{" "}
            {user?.phone || "N/A"}
          </p>
          <div className="flex sm:justify-end">
            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer"
            >
              Edit Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileTab;
