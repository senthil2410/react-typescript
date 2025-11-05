import React, { useState } from "react";
import {  BankAccount } from "types/BankAccount";
import CommonInput from "@components/CommonInput";
import Button from "@components/Button";

interface BankAccountFormProps {
  onCreate: (accountData: Omit<BankAccount, "_id">) => void;
}

const BankAccountForm: React.FC<BankAccountFormProps> = ({ onCreate }) => {
  const [form, setForm] = useState<Omit<BankAccount, "_id">>({
    accountNumber: "",
    balance: 0,
    userId: {
      _id:""
    },
    accountType: "",
    bankName: "",
  });

  const inputFields = [
    {
      name: "accountNumber",
      label: "Account Number",
      type: "text",
      value: form.accountNumber,
      placeholder: "Enter account number",
    },
    {
      name: "balance",
      label: "Balance",
      type: "number",
      value: form.balance.toString(),
      placeholder: "Enter balance",
    },
    {
      name: "userId",
      label: "User ID",
      type: "text",
      value: form.userId._id,
      placeholder: "Enter user ID",
    },
    {
      name: "accountType",
      label: "Account Type",
      type: "text",
      value: form.accountType,
      placeholder: "Enter account type",
    },
    {
      name: "bankName",
      label: "Bank Name",
      type: "text",
      value: form.bankName,
      placeholder: "Enter bank name",
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = () => {
    onCreate(form);
    setForm({
      accountNumber: "",
      balance: 0,
      userId: {
      _id:""
    },
      accountType: "",
      bankName: "",
    });
  };

  return (
    <div>
      {inputFields.map((field) => (
        <CommonInput
          key={field.name}
          label={field.label}
          name={field.name}
          type={field.type}
          placeholder={field.placeholder}
          value={field.value}
          onChange={handleChange}
        />
      ))}
      <Button label="Create Account" onClick={handleSubmit} />
    </div>
  );
};

export default BankAccountForm;
