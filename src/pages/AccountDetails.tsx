import { useAxios } from "../hooks/useAxios";
import React, { useState, useEffect } from "react";
import { BankAccount } from "../types/BankAccount";
import CommonInput from "@components/CommonInput";
import Button from "@components/Button";
import axiosInstance from "@utils/axiosInstance";
import Pagination from "@components/Pagination";
import { useSearchParams } from "react-router-dom";

const AccountDetails = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [withdrawAmount, setWithdrawAmount] = useState<{
    [key: string]: number;
  }>({});
  const itemsperPage = 2;
  const [totalPages, setTotalPages] = useState<number>(1);
  const [searchParams, setSearchParams] = useSearchParams();
   const currentPage = Number(searchParams.get("page")) || 1;

  const { data, error, loading, refetch } = useAxios(
    `/bank/allaccounts?page=${currentPage}&pageSize=${itemsperPage}`
  );

  const { refetch: updateAccount } = useAxios("/bank/updatebynumber", {
    method: "PUT",
  });

  useEffect(() => {
    if (data && Array.isArray(data.result)) {
      setAccounts(data.result);
      setTotalPages(data.totalPages || 1);
    }
  }, [data]);

    const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() }); 
  };


  const handleChange = (accountNumber: string, value: string) => {
    setWithdrawAmount((prev) => ({
      ...prev,
      [accountNumber]: Number(value),
    }));
  };

  const handleUpdate = async (accountNumber: string) => {
    const withdraw = withdrawAmount[accountNumber] || 0;

    if (withdraw <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      const response = await updateAccount({
        data: {
          accNumber: accountNumber,
          withdraw,
        },
      });

      if (response && response.data) {
        console.log(response.data);
        alert(`New balance:${response.data.result.balance}`);
        refetch();
        setWithdrawAmount((prev) => ({
          ...prev,
          [accountNumber]: 0,
        }));
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update balance");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/bank/deletebyid/${id}`);
      alert("Account deleted successfully");
      refetch();
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to delete account");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  if (accounts.length === 0) {
    <h3>No Accound Found</h3>;
  }

  return (
    <div>
      <table border={1} cellSpacing={0} cellPadding={5}>
        <thead>
          <tr>
            <th>Bank Name</th>
            <th>Account Type</th>
            <th>Account Number</th>
            <th>Balance </th>
            <th>User ID</th>
            <th>User Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => (
            <tr key={account._id}>
              <td>{account.bankName}</td>
              <td>{account.accountType}</td>
              <td>{account.accountNumber}</td>
              <td>{account.balance}</td>
              <td>{account.userId._id}</td>
              <td>{account.userId.name}</td>
              <td>
                <CommonInput
                  name="Amount"
                  type="number"
                  value={withdrawAmount[account.accountNumber] || 0}
                  onChange={(e) =>
                    handleChange(account.accountNumber, e.target.value)
                  }
                  placeholder="Amount"
                />
                <Button
                  label="Withdraw"
                  onClick={() => handleUpdate(account.accountNumber)}
                />
                <Button
                  label="Delete"
                  onClick={() => handleDelete(account._id!)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default AccountDetails;
