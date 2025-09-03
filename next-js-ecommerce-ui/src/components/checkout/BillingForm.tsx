'use client';
import React from "react";
import InputField from "./InputField";
import TextareaField from "./TextareaField";

interface BillingFormProps {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  errors: Record<string, string>;
  handleInputChange: (key: string, value: string) => void;
}

const BillingForm: React.FC<BillingFormProps> = ({
  customerName,
  customerEmail,
  customerPhone,
  customerAddress,
  customerCity,
  errors,
  handleInputChange
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow border dark:border-gray-700 space-y-4">
      <h2 className="text-lg font-semibold mt-6 mb-4 dark:text-gray-200">Billing Address *</h2>
      <InputField
        label="Full Name *"
        value={customerName}
        onChange={(v) => handleInputChange("customerName", v)}
        error={errors.customerName}
      />
      <InputField
        label="Email *"
        value={customerEmail}
        onChange={(v) => handleInputChange("customerEmail", v)}
        error={errors.customerEmail}
      />
      <InputField
        label="Phone *"
        value={customerPhone}
        onChange={(v) => handleInputChange("customerPhone", v)}
        error={errors.customerPhone}
      />
      <TextareaField
        label="Address *"
        value={customerAddress}
        onChange={(v) => handleInputChange("customerAddress", v)}
        error={errors.customerAddress}
        rows={4}
      />
      <InputField
        label="City *"
        value={customerCity}
        onChange={(v) => handleInputChange("customerCity", v)}
        error={errors.customerCity}
      />
    </div>
  );
};

export default BillingForm;
