import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { q, type, location } = await searchParams;

  const query = q as string | undefined;
  const searchType = type as string | undefined;
  const searchLocation = location as string | undefined;

  const jobs = await prisma.job.findMany({
    where: {
      AND: [
        query
          ? {
              OR: [
                { title: { contains: query, mode: "insensitive" } },
                { company: { contains: query, mode: "insensitive" } },
                { description: { contains: query, mode: "insensitive" } },
              ],
            }
          : {},
        type ? { type: searchType } : {},
        searchLocation
          ? { location: { contains: searchLocation, mode: "insensitive" } }
          : {},
      ],
    },
    orderBy: { postedAt: "desc" },
    include: { postedBy: true },
  });


  return (
    <div style={{ color: "black", display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Search Box */}
      <div
        style={{
          backgroundColor: "white",
          padding: "24px",
          borderRadius: "8px",
          boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        }}
      >
        <h1 style={{ fontSize: "24px", fontWeight: "bold", color: "#111827", marginBottom: "24px" }}>
          Find Jobs
        </h1>
        <form
          style={{
            display: "grid",
            gap: "16px",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          }}
        >
          <input
            type="text"
            name="q"
            placeholder="Search jobs..."
            style={{
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "8px 16px",
              outline: "none",
              color: "#111827",
            }}
          />
          <select
            name="type"
            style={{
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "8px 16px",
              outline: "none",
              color: "#111827",
              backgroundColor: "white",
            }}
          >
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
          <input
            type="text"
            name="location"
            placeholder="Location"
            style={{
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "8px 16px",
              outline: "none",
              color: "#111827",
            }}
          />
          <button
            type="submit"
            style={{
              gridColumn: "1 / -1",
              backgroundColor: "#4338ca",
              color: "white",
              padding: "10px 16px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Search
          </button>
        </form>
      </div>

      {/* Job List */}
      <div style={{ display: "grid", gap: "24px" }}>
        {jobs.map((job) => (
          <div
            key={job.id}
            style={{
              backgroundColor: "white",
              padding: "24px",
              borderRadius: "8px",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              transition: "box-shadow 0.2s",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h2 style={{ fontSize: "20px", fontWeight: 600, color: "#111827", marginBottom: "8px" }}>
                  {job.title}
                </h2>
                <p style={{ color: "#4b5563", marginBottom: "8px" }}>{job.company}</p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: "14px",
                    color: "#6b7280",
                    marginBottom: "16px",
                  }}
                >
                  <span style={{ marginRight: "16px" }}>{job.location}</span>
                  <span>{job.type}</span>
                </div>
                <p style={{ color: "#4b5563", marginBottom: "16px", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {job.description}
                </p>
              </div>
              {job.salary && (
                <span style={{ fontSize: "18px", fontWeight: 600, color: "#111827" }}>
                  {job.salary}
                </span>
              )}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "14px", color: "#6b7280" }}>
                Posted by {job.postedBy.name}
              </span>
              <Link
                href={`/jobs/${job.id}`}
                style={{
                  color: "#4338ca",
                  fontWeight: 500,
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}