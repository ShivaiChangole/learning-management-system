import { useState } from "react";
import axios from "axios";
import "../components/Chatbot.css";




const Chatbot = () => {
    const [message, setMessage] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false); // Added loading state

    const handleSend = async () => {
        if (!message.trim()) return;

        setLoading(true); // Set loading state
        setResponse(""); // Clear previous response

        try {
            const res = await axios.post("", { message });
            setResponse(res.data.reply || "No response from chatbot.");
        } catch (error) {
            console.error("Error:", error);
            setResponse("Error fetching response. Please try again.");
        } finally {
            setLoading(false); // Reset loading state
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
                <button onClick={handleSend} disabled={loading}>
                    {loading ? "Sending..." : "Send"}
                </button>
            </div>
            {loading && <p className="chat-response">Fetching response...</p>}
            {response && !loading && <p className="chat-response">{response}</p>}
        </div>
    );
};

export default Chatbot;
