import { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import { useAuth, AuthProvider } from "./AuthContext";

function App() {
  const { user, login, logout } = useAuth();
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState("Food");

  const expensesCol = collection(db, "expenses");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(expensesCol, {
      amount: parseFloat(amount),
      notes,
      category,
      userId: user.uid,
      timestamp: new Date(),
    });
    setAmount("");
    setNotes("");
    setCategory("Food");
    alert("Expense added!");
  };

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Spend Wisely</h1>
        <button onClick={login} style={{ padding: "10px 20px", fontSize: "1rem" }}>
          Sign In with Google
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", padding: "20px" }}>
      <h2>Welcome, {user.displayName}</h2>
      <button onClick={logout} style={{ marginBottom: "20px" }}>Sign Out</button>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", width: "100%" }}
        />
        <input
          type="text"
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          required
          style={{ display: "block", marginBottom: "10px", width: "100%" }}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ display: "block", marginBottom: "10px", width: "100%" }}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Others">Others</option>
        </select>
        <button type="submit" style={{ padding: "10px 20px" }}>Add Expense</button>
      </form>
    </div>
  );
}

export default function RootApp() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
