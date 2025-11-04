import React, { useState } from "react";
import BankAccountForm from "@components/BankAccountForm";
import { useAxios } from "../hooks/useAxios";
import { BankAccount } from "types/BankAccount";

const BankAccounts = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [error, setError] = useState("");

  const { refetch: createAccount } = useAxios("/bank/addaccount", {
    method: "POST",
  });

  const handleCreate = async (accountData: Omit<BankAccount, "_id">) => {
    try {
      const response = await createAccount({ data: accountData });
      if (response && response.data) {
        setAccounts((prev) => [...prev, response.data]);
        alert(`Account created  ${response.data._id}`);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Bank Accounts</h1>
      <BankAccountForm onCreate={handleCreate} />
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default BankAccounts;
