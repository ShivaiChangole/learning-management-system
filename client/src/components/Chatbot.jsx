import { useState } from "react";
import axios from "axios";
import "./Chatbot.css";


const Chatbot = () => {
    const [message, setMessage] = useState("");
    const [response, setResponse] = useState("");

    const handleSend = async () => {
        if (!message.trim()) return;
        
        try {
            const res = await axios.post("/api/chatbot/ask", { message });
            setResponse(res.data.reply);
        } catch (error) {
            console.error("Error:", error);
            setResponse("Error fetching response. Please try again.");
        }
    };

    return (
        <div className="chat-container">
            <h2>AI Chatbot</h2>
            <div className="chat-box">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask a question..."
                />
                <button onClick={handleSend}>Send</button>
            </div>
            {response && <p className="chat-response">{response}</p>}
        </div>
    );
};

export default Chatbot;
