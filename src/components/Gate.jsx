import { useState } from "react";

export default function Gate({ onUnlock }) {
  const [pass, setPass] = useState("");

  function handleEnter() {
    if (pass === "bacha") {
      onUnlock(true);
    } else {
      alert("That’s not it 💔");
    }
  }

  return (
    <div className="gate">
      <h1>For Bacha ❤️</h1>
      <p>Enter the word only you know</p>

      <input
        type="password"
        placeholder="hint: bacha"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />

      <button onClick={handleEnter}>Enter</button>
    </div>
  );
}
