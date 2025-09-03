'use client';
import React from "react";
import InputField from "./InputField";
import TextareaField from "./TextareaField";

interface ShippingFormProps {
  shipName: string;
  shipPhone: string;
  shipAddress: string;
  shipCity: string;
  shipPostcode: string;
  sameAsBilling: boolean;
  setSameAsBilling: (v: boolean) => void;
  errors: Record<string, string>;
  handleInputChange: (key: string, value: string) => void;
}

const ShippingForm: React.FC<ShippingFormProps> = ({
  shipName,
  shipPhone,
  shipAddress,
  shipCity,
  shipPostcode,
  sameAsBilling,
  setSameAsBilling,
  errors,
  handleInputChange
}) => {
  const fields = [
    { label: "Full Name", value: shipName, key: "shipName" },
    { label: "Phone", value: shipPhone, key: "shipPhone" },
    { label: "Address", value: shipAddress, key: "shipAddress", type: "textarea" },
    { label: "City", value: shipCity, key: "shipCity" },
    { label: "Postcode (Optional)", value: shipPostcode, key: "shipPostcode" },
  ];

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow border dark:border-gray-700 space-y-4">
      <h2 className="text-lg font-semibold mb-4 dark:text-gray-200">Shipping Address *</h2>
      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          id="sameAsBilling"
          checked={sameAsBilling}
          onChange={(e) => setSameAsBilling(e.target.checked)}
          className="mr-2 accent-green-600"
        />
        <label htmlFor="sameAsBilling" className="text-sm font-medium cursor-pointer dark:text-gray-300">
          Same as Billing Address
        </label>
      </div>

      {fields.map(field => {
        const disabled = sameAsBilling && field.key !== "shipPostcode";
        if (field.type === "textarea") {
          return (
            <TextareaField
              key={field.key}
              label={field.label}
              value={field.value}
              onChange={(v) => handleInputChange(field.key, v)}
              error={errors[field.key]}
              disabled={disabled}
              rows={4}
            />
          );
        }
        return (
          <InputField
            key={field.key}
            label={field.label}
            value={field.value}
            onChange={(v) => handleInputChange(field.key, v)}
            error={errors[field.key]}
            disabled={disabled}
          />
        );
      })}
    </div>
  );
};

export default ShippingForm;
