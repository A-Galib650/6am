"use client";
import { Home, Building2, Pencil } from "lucide-react";

type AddressTabProps = {
  addresses: { label: string; name: string; phone: string; address: string }[];
  newAddress: { label: string; name: string; phone: string; address: string };
  setNewAddress: React.Dispatch<
    React.SetStateAction<{
      label: string;
      name: string;
      phone: string;
      address: string;
    }>
  >;
  showAddressForm: boolean;
  setShowAddressForm: React.Dispatch<React.SetStateAction<boolean>>;
  handleAddAddress: () => void;
  handleDeleteAddress: (index: number) => void;
  handleEditAddress: (index: number) => void;
  editingIndex: number | null; 
};

const AddressTab = ({
  addresses,
  newAddress,
  setNewAddress,
  showAddressForm,
  setShowAddressForm,
  handleAddAddress,
  handleDeleteAddress,
  handleEditAddress,
  editingIndex,
}: AddressTabProps) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">My Address Book</h2>

      {addresses.length === 0 && (
        <p className="text-gray-500 mb-4">No addresses saved yet.</p>
      )}

      <div className="space-y-4">
        {addresses.map((addr, idx) => (
          <div
            key={idx}
            className="p-4 border rounded flex justify-between items-center dark:border-white"
          >
            <div>
              <p className="font-semibold">{addr.label}</p>
              <p>{addr.name}</p>
              <p>{addr.phone}</p>
              <p>{addr.address}</p>
            </div>
            <div className="flex gap-4">
              {/* 🔹 Edit Button */}
              <button
                onClick={() => handleEditAddress(idx)}
                className="flex items-center gap-1 text-green-600 hover:underline cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
                Edit
              </button>

              {/* Delete Button */}
              <button
                onClick={() => handleDeleteAddress(idx)}
                className="text-red-600 hover:underline cursor pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showAddressForm ? (
        <div className="mt-4 p-6 bg-white rounded-xl shadow-md space-y-4 border dark:bg-black dark:border-white">
          <p className="font-semibold text-gray-800 dark:text-white">
            Select a label for effective delivery
          </p>

          <div className="flex gap-4">
            {[
              { label: "Home", icon: <Home className="w-4 h-4" /> },
              { label: "Office", icon: <Building2 className="w-4 h-4" /> },
            ].map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() =>
                  setNewAddress({ ...newAddress, label: option.label })
                }
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition ${
                  newAddress.label === option.label
                    ? "bg-green-500 text-white border-green-600 "
                    : "bg-gray-50 text-gray-700 border-gray-300 hover:border-green-500 hover:text-green-600 cursor-pointer"
                }`}
              >
                {option.icon}
                {option.label}
              </button>
            ))}
          </div>

          <input
  type="text"
  placeholder="Full Name"
  value={newAddress.name}
  onChange={(e) =>
    setNewAddress({ ...newAddress, name: e.target.value })
  }
  className="border border-gray-300 dark:border-gray-600 
             bg-white dark:bg-gray-800 
             text-gray-900 dark:text-gray-100 
             placeholder-gray-500 dark:placeholder-gray-400 
             p-2 rounded w-full"
/>

<input
  type="text"
  placeholder="Phone Number"
  value={newAddress.phone}
  onChange={(e) =>
    setNewAddress({ ...newAddress, phone: e.target.value })
  }
  className="border border-gray-300 dark:border-gray-600 
             bg-white dark:bg-gray-800 
             text-gray-900 dark:text-gray-100 
             placeholder-gray-500 dark:placeholder-gray-400 
             p-2 rounded w-full"
/>

<textarea
  placeholder="Full Address"
  value={newAddress.address}
  onChange={(e) =>
    setNewAddress({ ...newAddress, address: e.target.value })
  }
  className="border border-gray-300 dark:border-gray-600 
             bg-white dark:bg-gray-800 
             text-gray-900 dark:text-gray-100 
             placeholder-gray-500 dark:placeholder-gray-400 
             p-2 rounded w-full"
/>


          <div className="flex gap-2">
            <button
              onClick={handleAddAddress}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer"
            >
              {editingIndex !== null ? "Update" : "Save"}
            </button>
            <button
              onClick={() => {
                setShowAddressForm(false);
                setNewAddress({ label: "", name: "", phone: "", address: "" });
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddressForm(true)}
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer"
        >
          + Add New Address
        </button>
      )}
    </div>
  );
};

export default AddressTab;
