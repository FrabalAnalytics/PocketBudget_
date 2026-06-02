"use client";

import { useState } from "react";
import { supabase } from "../SupabaseClient";

export default function SupabaseConnectionTest() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function testConnection() {
    setStatus("loading");
    setMessage("Checking Supabase connection...");

    const { data, error } = await supabase
      .from("connection_test")
      .select("message")
      .limit(1)
      .maybeSingle();

    if (error) {
      setStatus("error");
      setMessage(`Connection failed: ${error.message}`);
      return;
    }

    setStatus("success");
    setMessage(data?.message || "Connected to Supabase successfully.");
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3 sm:items-start">
      <button
        className="flex h-12 w-full items-center justify-center rounded-full border border-zinc-900 px-5 text-base font-medium text-zinc-950 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-70 dark:border-zinc-100 dark:text-zinc-50 dark:hover:bg-zinc-900 sm:w-auto"
        type="button"
        onClick={testConnection}
        disabled={status === "loading"}
      >
        {status === "loading" ? "Testing..." : "Test Supabase Connection"}
      </button>
      {message ? (
        <p
          className={`text-sm leading-6 ${
            status === "error"
              ? "text-red-600 dark:text-red-400"
              : "text-zinc-600 dark:text-zinc-400"
          }`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
