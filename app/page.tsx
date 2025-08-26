import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const recentJobs = await prisma.job.findMany({
    take: 3,
    orderBy: { postedAt: "desc" },
    include: {
      postedBy: { select: { name: true } },
    },
  });


  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
      <section
        style={{
          textAlign: "center",
          padding: "5rem 1rem",
          backgroundColor: "white",
          borderRadius: "0.5rem",
          boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        }}
      >
        <h1
          style={{
            fontSize: "2.25rem",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "1rem",
          }}
        >
          Find Your Dream Job
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            color: "#4b5563",
            marginBottom: "2rem",
          }}
        >
          Discover thousands of job opportunities with top companies
        </p>
        <Link
          href="/jobs"
          style={{
            backgroundColor:"#4338ca",
            color: "white",
            padding: "0.75rem 1.5rem",
            borderRadius: "0.375rem",
            fontSize: "1.125rem",
            fontWeight: 500,
            textDecoration: "none",
            cursor: "pointer",
            display: "inline-block",
          }}
        >
          Browse Jobs
        </Link>
      </section>

      {/* Recent Jobs Section */}
      <section>
        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "1.5rem",
          }}
        >
          Recent Jobs
        </h2>

        <div
          style={{
            display: "grid",
            gap: "1.5rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          }}
        >
          {recentJobs.map((job) => (
            <div
              key={job.id}
              style={{
                backgroundColor: "white",
                padding: "1.5rem",
                borderRadius: "0.5rem",
                boxShadow:"0 4px 6px rgba(0,0,0,0.1)",
                transition: "box-shadow 0.2s",
                cursor: "pointer",
              }}
            >
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  color: "#111827",
                  marginBottom: "0.5rem",
                }}
              >
                {job.title}
              </h3>
              <p
                style={{
                  color: "#4b5563",
                  marginBottom: "0.5rem",
                }}
              >
                {job.company}
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  marginBottom: "1rem",
                }}
              >
                <span style={{ marginRight: "1rem" }}>{job.location}</span>
                <span>{job.type}</span>
              </div>
              <p
                style={{
                  color: "#4b5563",
                  marginBottom: "1rem",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {job.description}
              </p>
              <Link
                href={`/jobs/${job.id}`}
                style={{
                  color:"#4338ca",
                  fontWeight: 500,
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link
            href="/jobs"
            style={{
              color: "#4338ca",
              fontWeight: 500,
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            View All Jobs →
          </Link>
        </div>
      </section>
    </div>
  );
}