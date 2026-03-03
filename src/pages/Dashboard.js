import "./Dashboard.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [amount, setAmount] = useState("");
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      navigate("/login");
    } else {
      setUser(storedUser);
      fetchTransactions(storedUser.id);
    }
  }, [navigate]);

  // Refresh user balance
  const refreshUser = async (id) => {
    const response = await axios.get(
      `http://localhost:8080/api/bank/customer/${id}`
    );

    setUser(response.data);
    localStorage.setItem("user", JSON.stringify(response.data));
  };

  // Fetch transactions
  const fetchTransactions = async (id) => {
    const response = await axios.get(
      `http://localhost:8080/api/bank/transactions/${id}`
    );

    setTransactions(response.data);
  };

  // Deposit
  const depositMoney = async () => {
    if (!amount) return alert("Enter amount");

    try {
      await axios.put(
        `http://localhost:8080/api/bank/deposit/${user.id}/${amount}`
      );

      await refreshUser(user.id);
      await fetchTransactions(user.id);
      setAmount("");
      alert("Amount Deposited Successfully");
    } catch {
      alert("Error in Deposit");
    }
  };

  // Withdraw
  const withdrawMoney = async () => {
    if (!amount) return alert("Enter amount");

    try {
      await axios.put(
        `http://localhost:8080/api/bank/withdraw/${user.id}/${amount}`
      );

      await refreshUser(user.id);
      await fetchTransactions(user.id);
      setAmount("");
      alert("Amount Withdrawn Successfully");
    } catch {
      alert("Error in Withdraw");
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user.name}</h2>

      <div className="balance-box">
        Current Balance: ₹ {user.balance}
      </div>

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <div className="button-group">
        <button className="deposit-btn" onClick={depositMoney}>
          Deposit
        </button>

        <button className="withdraw-btn" onClick={withdrawMoney}>
          Withdraw
        </button>
      </div>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

      <h3>Transaction History</h3>

      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Date & Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length > 0 ? (
            transactions.map((t, index) => (
              <tr key={index}>
                <td className={t.type === "DEPOSIT" ? "deposit-text" : "withdraw-text"}>
                  {t.type}
                </td>
                <td>₹ {t.amount}</td>
                <td>
                  {t.transactionDate
                    ? new Date(t.transactionDate).toLocaleString("en-IN")
                    : "No Date"}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No Transactions Yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;