import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";
import ApplyButton from "./ApplyButton";

export default async function JobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const jobId = (await params).id;

  const job = await prisma.job.findUnique({
    where: { id: jobId },
    include: { postedBy: true },
  });

  if (!job) {
    notFound();
  }

  return (
    <div
      style={{
        maxWidth: "64rem",
        margin: "0 auto",
        color: "black",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "0.5rem",
          boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
          padding: "2rem",
        }}
      >
        <div style={{ marginBottom: "2rem" }}>
          <Link
            href="/jobs"
            style={{
              color: "#4338ca",
              fontWeight: 500,
              marginBottom: "1rem",
              display: "inline-block",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            ← Back to Jobs
          </Link>

          <h1
            style={{
              fontSize: "1.875rem",
              fontWeight: "bold",
              color: "#111827",
              marginBottom: "0.5rem",
            }}
          >
            {job.title}
          </h1>

          <p
            style={{
              fontSize: "1.25rem",
              color: "#4b5563", 
              marginBottom: "1rem",
            }}
          >
            {job.company}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              color: "#6b7280", 
              marginBottom: "1.5rem",
            }}
          >
            <span>{job.location}</span>
            <span>•</span>
            <span>{job.type}</span>
            {job.salary && (
              <>
                <span>•</span>
                <span
                  style={{
                    color: "#111827",
                    fontWeight: 500,
                  }}
                >
                  {job.salary}
                </span>
              </>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "0.875rem", 
              color: "#6b7280",
            }}
          >
            <span>Posted by {job.postedBy.name}</span>
            <span style={{ margin: "0 0.5rem" }}>•</span>
            <span>
              {formatDistanceToNow(new Date(job.postedAt), { addSuffix: true })}
            </span>
          </div>
        </div>

        <div>
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: 600,
              color: "#111827",
              marginBottom: "1rem",
            }}
          >
            Job Description
          </h2>
          <div
            style={{
              color: "#4b5563",
              whiteSpace: "pre-wrap",
            }}
          >
            {job.description}
          </div>
        </div>

        <div
          style={{
            marginTop: "2rem",
            paddingTop: "2rem",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <ApplyButton jobId={job.id} />
        </div>
      </div>
    </div>
  );
}