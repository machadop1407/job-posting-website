"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ApplyButton({ jobId }: { jobId: string }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [applicationStatus, setApplicationStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [hover, setHover] = useState(false);

  const handleApply = async () => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    setErrorMessage("");
    setApplicationStatus("idle");

    try {
      await fetch(`/api/jobs/${jobId}/apply`, {
        method: "POST",
      });
      setApplicationStatus("success");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to apply for the job");
      }
      setApplicationStatus("error");
    }
  };

  // Loading state
  if (status === "loading") {
    return (
      <button
        disabled
        style={{
          width: "100%",
          backgroundColor: "#4f46e5",
          color: "white",
          padding: "12px 24px",
          borderRadius: "6px",
          opacity: 0.5,
          cursor: "not-allowed",
          border: "none",
        }}
      >
        Loading...
      </button>
    );
  }

  // Success state
  if (applicationStatus === "success") {
    return (
      <div style={{ textAlign: "center" }}>
        <p
          style={{
            color: "#16a34a",
            fontWeight: 500,
            marginBottom: "16px",
          }}
        >
          Application submitted successfully!
        </p>
        <Link
          href="/dashboard"
          style={{
            color: hover ? "#4338ca" : "#4f46e5",
            fontWeight: 500,
            textDecoration: "none",
            cursor: "pointer",
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          View your applications →
        </Link>
      </div>
    );
  }

  // Default state
  return (
    <>
      <button
        onClick={handleApply}
        disabled={applicationStatus === "idle" ? false : false}
        style={{
          width: "100%",
          backgroundColor: hover ? "#4338ca" : "#4f46e5",
          color: "white",
          padding: "12px 24px",
          borderRadius: "6px",
          fontWeight: 500,
          border: "none",
          cursor: applicationStatus === "idle" ? "pointer" : "not-allowed",
          opacity: applicationStatus === "idle" ? 1 : 0.5,
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        Apply for this position
      </button>

      {applicationStatus === "error" && (
        <p style={{ marginTop: "8px", color: "#dc2626", textAlign: "center" }}>
          {errorMessage}
        </p>
      )}
    </>
  );
}