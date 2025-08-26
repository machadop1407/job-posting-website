import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const [applications, postedJobs] = await Promise.all([
    prisma.application.findMany({
      where: { userId: session.user.id },
      include: {
        job: { include: { postedBy: true } },
      },
      orderBy: { appliedAt: "desc" },
    }),
    prisma.job.findMany({
      where: { postedById: session.user.id },
      include: { _count: { select: { applications: true } } },
      orderBy: { postedAt: "desc" },
    }),
  ]);

  return (
    <div
      style={{
        maxWidth: "80rem",
        margin: "0 auto",
        padding: "2rem 1rem",
      }}
    >
      <h1
        style={{
          fontSize: "1.5rem", 
          fontWeight: "bold",
          color: "#111827",
          marginBottom: "2rem",
        }}
      >
        Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gap: "2rem",
          gridTemplateColumns: "1fr 1fr",
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <h2
              style={{
                fontSize: "1.25rem",
                fontWeight: 600,
                color: "#111827",
              }}
            >
              Posted Jobs
            </h2>
            <Link
              href="/jobs/post"
              style={{
                color: "#4338ca",
                fontWeight: 500,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              Post New Job
            </Link>
          </div>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "0.5rem",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            {postedJobs.length === 0 ? (
              <p
                style={{
                  padding: "1.5rem",
                  color: "#6b7280",
                  textAlign: "center",
                }}
              >
                You haven't posted any jobs yet.
              </p>
            ) : (
              postedJobs.map((job) => (
                <div
                  key={job.id}
                  style={{
                    padding: "1.5rem",
                    borderBottom: "1px solid #e5e7eb",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontSize: "1.125rem",
                          fontWeight: 500,
                          color: "#111827",
                          marginBottom: "0.25rem",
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
                        }}
                      >
                        <span>{job.location}</span>
                        <span style={{ margin: "0 0.5rem" }}>•</span>
                        <span>{job.type}</span>
                        <span style={{ margin: "0 0.5rem" }}>•</span>
                        <span>
                          {formatDistanceToNow(new Date(job.postedAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "0.125rem 0.625rem",
                          borderRadius: "9999px",
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          backgroundColor: "#e0e7ff",
                          color: "#3730a3",
                        }}
                      >
                        {job._count.applications} applications
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: "1rem",
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "1rem",
                    }}
                  >
                    <Link
                      href={`/jobs/${job.id}`}
                      style={{
                        color: "#4338ca",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        textDecoration: "none",
                        cursor: "pointer",
                      }}
                    >
                      View Job
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Applications Section */}
        <div>
          <h2
            style={{
              fontSize: "1.25rem",
              fontWeight: 600,
              color: "#111827",
              marginBottom: "1.5rem",
            }}
          >
            Your Applications
          </h2>

          <div
            style={{
              backgroundColor: "white",
              borderRadius: "0.5rem",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            {applications.length === 0 ? (
              <p
                style={{
                  padding: "1.5rem",
                  color: "#6b7280",
                  textAlign: "center",
                }}
              >
                You haven't applied to any jobs yet.
              </p>
            ) : (
              applications.map((application) => {
                const badgeStyles =
                  application.status === "PENDING"
                    ? { backgroundColor: "#fef3c7", color: "#92400e" }
                    : application.status === "ACCEPTED"
                    ? { backgroundColor: "#d1fae5", color: "#065f46" }
                    : { backgroundColor: "#fee2e2", color: "#991b1b" };

                return (
                  <div
                    key={application.id}
                    style={{
                      padding: "1.5rem",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontSize: "1.125rem",
                            fontWeight: 500,
                            color: "#111827",
                            marginBottom: "0.25rem",
                          }}
                        >
                          {application.job.title}
                        </h3>
                        <p
                          style={{
                            color: "#4b5563",
                            marginBottom: "0.5rem",
                          }}
                        >
                          {application.job.company}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            fontSize: "0.875rem",
                            color: "#6b7280",
                          }}
                        >
                          <span>{application.job.location}</span>
                          <span style={{ margin: "0 0.5rem" }}>•</span>
                          <span>{application.job.type}</span>
                          <span style={{ margin: "0 0.5rem" }}>•</span>
                          <span>
                            Applied{" "}
                            {formatDistanceToNow(
                              new Date(application.appliedAt),
                              { addSuffix: true }
                            )}
                          </span>
                        </div>
                      </div>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "0.125rem 0.625rem",
                          borderRadius: "9999px",
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          ...badgeStyles,
                        }}
                      >
                        {application.status}
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: "1rem",
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <Link
                        href={`/jobs/${application.job.id}`}
                        style={{
                          color: "#4338ca",
                          fontSize: "0.875rem",
                          fontWeight: 500,
                          textDecoration: "none",
                          cursor: "pointer",
                        }}
                      >
                        View Job
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}