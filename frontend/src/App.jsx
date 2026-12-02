
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { testConnection } from "./services/testApi";
import toast from "react-hot-toast";

function Home() {
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const data = await testConnection();

        setMessage(data.message);
        toast.success("Backend connected!");
      } catch (error) {
        console.error("API Error:", error);
        setMessage("Cannot connect to Backend");
        toast.error("Backend connection failed!");
      }
    };

    checkConnection();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold text-blue-600">
        My Website
      </h1>

      <p className="text-lg">{message}</p>
    </div>
  );
}

function About() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold text-green-600">
        About Page
      </h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
