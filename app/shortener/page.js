"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiLink, FiCopy } from "react-icons/fi";

const Shortener = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [generated, setGenerated] = useState("");

  const generate = async () => {
    if (!url || !shortUrl) {
      toast.error("Please fill all the fields.");
      return;
    }

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url,
          shortUrl,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success(result.message);

        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shortUrl}`);
        setUrl("");
        setShortUrl("");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(generated);
    alert("Copied to clipboard!");
  };

  return (
    <main className="min-h-screen bg-purple-50 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border p-8 md:p-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center">
            <FiLink className="text-3xl text-purple-600" />
          </div>

          <h1 className="text-4xl font-bold mt-5">Create a Short URL</h1>

          <p className="text-gray-500 mt-3">
            Paste your long URL and create a clean, memorable link in seconds.
          </p>
        </div>

        <div className="space-y-5">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/very-long-url"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            type="text"
            value={shortUrl}
            onChange={(e) => setShortUrl(e.target.value)}
            placeholder="Custom short URL"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            onClick={generate}
            className="w-full bg-purple-600 hover:bg-purple-700 transition text-white font-semibold py-3 rounded-xl cursor-pointer"
          >
            Generate Short URL
          </button>
        </div>

        {generated && (
          <div className="mt-8 rounded-2xl bg-green-50 border border-green-200 p-5">
            <h2 className="font-semibold text-lg">🎉 Your Short URL</h2>

            <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <a
                href={generated}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 font-medium break-all hover:underline"
              >
                {generated}
              </a>

              <button
                onClick={copyLink}
                className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition cursor-pointer"
              >
                <FiCopy />
                Copy
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Shortener;
