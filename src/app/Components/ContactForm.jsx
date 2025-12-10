"use client";

import { useEffect, useState } from "react";

export default function ContactForm() {
  const [subject, setSubject] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefill = params.get("subject");
    if (prefill) setSubject(prefill);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Skickar...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("Meddelandet skickat! 🎉");
        setName("");
        setEmail("");
        setMessage("");
        setSubject("");
      } else {
        setStatus(data.error || "Något gick fel.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Något gick fel.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6"
    >
      <h3 className="text-2xl font-bold font-serif bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent mb-6 text-center md:text-left">
        Skicka ett meddelande
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Namn</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ditt namn"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-black placeholder-gray-600 focus:ring-2 focus:ring-orange-500 outline-none transition"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="din@email.com"
            className="w-full px-4 py-3 rounded-xl bg-white/10  text-black placeholder-gray-600  focus:ring-2 focus:ring-orange-500 outline-none transition"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Ämne</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Ämne"
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-black placeholder-gray-600  focus:ring-2 focus:ring-orange-500 outline-none transition"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Meddelande</label>
          <textarea
            required
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Skriv ditt meddelande här..."
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-black placeholder-gray-600  focus:ring-2 focus:ring-orange-500 outline-none transition resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full md:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl text-lg font-medium transition shadow-lg hover:shadow-2xl"
      >
        Skicka Meddelande
      </button>

      {status && (
        <p className="mt-2 text-center text-white font-medium">{status}</p>
      )}
    </form>
  );
}
