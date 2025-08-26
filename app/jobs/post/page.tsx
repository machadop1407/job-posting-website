"use client";

import { FormEvent, useState } from "react";

export default function PostJobPage() {
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title"),
      company: formData.get("company"),
      location: formData.get("location"),
      type: formData.get("type"),
      description: formData.get("description"),
      salary: formData.get("salary"),
    };

    try {
      await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      window.location.href = "/jobs";
    } catch (err) {
      console.log(err);
    }
  };

  const [hover, setHover] = useState(false);

  return (
    <div style={{ maxWidth: "672px", margin: "0 auto", color: "black" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px" }}>
        Post a Job
      </h1>
      <form style={{ display: "flex", flexDirection: "column", gap: "24px" }} onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="title"
            style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}
          >
            Job Title
          </label>
          <input
            type="text"
            name="title"
            id="title"
            required
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              outline: "none",
            }}
          />
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="company"
            style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}
          >
            Company
          </label>
          <input
            type="text"
            name="company"
            id="company"
            required
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              outline: "none",
            }}
          />
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="location"
            style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}
          >
            Location
          </label>
          <input
            type="text"
            name="location"
            id="location"
            required
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              outline: "none",
            }}
          />
        </div>

        {/* Job Type */}
        <div>
          <label
            htmlFor="type"
            style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}
          >
            Job Type
          </label>
          <select
            name="type"
            id="type"
            required
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              outline: "none",
              backgroundColor: "white",
            }}
          >
            <option value="">Select a type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}
          >
            Description
          </label>
          <textarea
            name="description"
            id="description"
            rows={6}
            required
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              outline: "none",
            }}
          />
        </div>

        {/* Salary */}
        <div>
          <label
            htmlFor="salary"
            style={{ display: "block", fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}
          >
            Salary (optional)
          </label>
          <input
            type="text"
            name="salary"
            id="salary"
            placeholder="e.g., $80,000 - $100,000"
            style={{
              width: "100%",
              padding: "8px 16px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              outline: "none",
            }}
          />
        </div>

        {/* Button with hover */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: hover ? "#4338ca" : "#4f46e5", // hover effect
            color: "white",
            fontWeight: 500,
            cursor: "pointer",
            opacity: 1,
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Post Job
        </button>
      </form>
    </div>
  );
}