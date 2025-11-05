import axios from "axios";

export const loginUser = async (email: string, password: string) => {
  try {
    const response = await axios.post("http://localhost:8000/puser/login", {
      email,
      password,
    });
    const data = response.data;

    if (!data.result) {
      throw new Error(data.error || "Invalid email or password");
    }
    return data;
  } catch (err: any) {
    console.error("Login failed:", err.message);
    throw new Error(err.message);
  }
};
