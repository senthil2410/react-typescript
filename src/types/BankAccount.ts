export interface User{
  _id:string,
  name?:string,
  email?:string
}
export interface BankAccount {
  _id?: string;
  accountNumber: string;
  balance: number;
  userId: User
  accountType: string;
  bankName: string;
}
