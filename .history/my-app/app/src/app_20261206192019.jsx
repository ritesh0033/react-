import { useState } from "react";
import "./app.css";


function App() {
    const [password, setPassword] = useState("");
    const [length, setLength] = useState(12);
    const [uppercase, setUppercase] = useState(true);
    const [lowercase, setLowercase] = useState(true);
    const [numbers, setNumbers] = useState(true);
    const [symbols, setSymbols] = useState(false);

    function generatePassword() {
        let characters = "";

        if (uppercase) {
            characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        }

        if (lowercase) {
            characters += "abcdefghijklmnopqrstuvwxyz";
        }

        if (numbers) {
            characters += "0123456789";
        }

        if (symbols) {
            characters += "!@#$%^&*()_+";
        }

        if (characters === "") {
            alert("Please select at least one option");
            return;
        }

        let newPassword = "";

        for (let i = 0; i < length; i++) {
            let randomIndex = Math.floor(Math.random() * characters.length);

            newPassword += characters[randomIndex];
        }

        setPassword(newPassword);
    }

    function copyPassword() {
        if (password === "") {
            alert("Please generate a password first");
            return;
        }

        navigator.clipboard.writeText(password);
        alert("Password copied successfully!");
    }

    return (
        <div className="container">
            <div className="password-card">
                <h1>Password Generator</h1>
                <p>Create a secure and random password</p>

                <div className="password-box">
                    <input
                        type="text"
                        value={password}
                        placeholder="Your password will appear here"
                        readOnly
                    />

                    <button onClick={copyPassword}>
                        Copy
                    </button>
                </div>

                <div className="length-section">
                    <label>Password Length: {length}</label>

                    <input
                        type="range"
                        min="6"
                        max="32"
                        value={length}
                        onChange={(e) => setLength(Number(e.target.value))}
                    />
                </div>

                <div className="options">
                    <label>
                        <input
                            type="checkbox"
                            checked={uppercase}
                            onChange={(e) => setUppercase(e.target.checked)}
                        />
                        Uppercase (A-Z)
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            checked={lowercase}
                            onChange={(e) => setLowercase(e.target.checked)}
                        />
                        Lowercase (a-z)
                    </label>

            <label>
                        <input
                            type="checkbox"
                            checked={numbers}
                            onChange={(e) => setNumbers(e.target.checked)}
                        />
                        Numbers (0-9)
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            checked={symbols}
                            onChange={(e) => setSymbols(e.target.checked)}
                        />
                        Symbols (!@#$)
                    </label>
                </div>

                <button className="generate-btn" onClick={generatePassword}>
                    Generate Password
                </button>
            </div>
        </div>
    );
}

export default App;