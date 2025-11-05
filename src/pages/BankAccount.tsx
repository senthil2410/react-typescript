import React, { useState } from "react";
import BankAccountForm from "@pages/BankAccountForm";
import { useAxios } from "../hooks/useAxios";
import { BankAccount } from "types/BankAccount";
import Button from "@components/Button";
import Modal from "@components/Modal";
import AccountDetails from "./AccountDetails";

const BankAccounts = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const { refetch: createAccount } = useAxios("/bank/addaccount", {
    method: "POST",
  });

  const handleCreate = async (accountData: Omit<BankAccount, "_id">) => {
    try {
      const response = await createAccount({ data: accountData });
      console.log(response?.data);
      if (response && response.data) {
        setAccounts((prev) => [...prev, response.data]);
        alert(`Account created  ${response.data.result.accountNumber}`);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Bank Accounts</h1>
      <Button label="Create Account" onClick={() => setShowModal(true)} />
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        {<BankAccountForm onCreate={handleCreate} />}
      </Modal>
      <AccountDetails />
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default BankAccounts;
