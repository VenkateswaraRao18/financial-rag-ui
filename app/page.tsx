"use client";

import { useState } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await fetch("http://127.0.0.1:8000/upload", {
      method: "POST",
      body: formData,
    });

    alert("File uploaded and indexed!");
  };

  const askQuestion = async () => {
    setLoading(true);
    setAnswer("");

    const response = await fetch("https://financial-rag-system.onrender.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });

    const data = await response.json();
    setAnswer(data.answer);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <h1 className="text-3xl font-bold mb-6">
        📊 Financial RAG Assistant
      </h1>

      <div className="w-full max-w-2xl bg-white p-6 rounded-xl shadow-lg">

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4"
        />

        <button
          onClick={uploadFile}
          className="bg-green-600 text-white px-6 py-2 rounded-lg mb-6"
        >
          Upload PDF
        </button>

        <input
          className="w-full border p-3 rounded-lg mb-4"
          placeholder="Ask a question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          onClick={askQuestion}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Ask
        </button>

        {loading && <p className="mt-4">Thinking...</p>}

        {answer && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h2 className="font-semibold mb-2">Answer:</h2>
            <p>{answer}</p>
          </div>
        )}
      </div>
    </main>
  );
}
