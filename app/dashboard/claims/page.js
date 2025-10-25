import React from "react";
import Table from "./_components/table/Table";
import styles from "./page.module.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import CreateBtn from "@/ui/dashboard/createBtn/CreateBtn";
import { API_BASE_URL } from "@/utils/config";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { serverFetch } from "@/utils/serverFetch";

export const metadata = {
  title: "Your Claims | Limitless Cover",
};

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700"],
});

const Page = async () => {
  // COMMENTED OUT FOR DEVELOPMENT - Authentication disabled
  // const cookieStore = await cookies();
  // const token = cookieStore.get("jwt")?.value;

  // if (!token) {
  //   redirect("/login");
  // }

  let claims = [];
  let error = null;

  // COMMENTED OUT FOR DEVELOPMENT - Using mock data instead of API
  // try {
  //   const response = await serverFetch(`${API_BASE_URL}/api/claims`, {
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     cache: "no-store",
  //   });

  //   if (response.ok) {
  //     const data = await response.json();
  //     claims = data.data?.claims || [];
  //   } else {
  //     error = "Failed to fetch claims";
  //   }
  // } catch (err) {
  //   console.error("Error fetching claims:", err);
  //   error = err.message;
  // }

  // MOCK DATA FOR DEVELOPMENT
  claims = [
    {
      _id: "claim001",
      orderReference: "CLM-2024-001",
      estimatedResolutionDate: "2024-12-15T00:00:00.000Z",
      status: "Pending",
      claimDetails: {
        placeHolderFirstName: "John",
        placeHolderLastName: "Doe",
      },
      updatedAt: "2024-10-20T10:30:00.000Z",
      createdAt: "2024-10-15T09:00:00.000Z",
    },
    {
      _id: "claim002",
      orderReference: "CLM-2024-002",
      estimatedResolutionDate: "2024-11-30T00:00:00.000Z",
      status: "Approved",
      claimDetails: {
        placeHolderFirstName: "Jane",
        placeHolderLastName: "Smith",
      },
      updatedAt: "2024-10-18T14:20:00.000Z",
      createdAt: "2024-10-10T11:15:00.000Z",
    },
    {
      _id: "claim003",
      orderReference: "CLM-2024-003",
      estimatedResolutionDate: "2024-12-01T00:00:00.000Z",
      status: "Pending",
      claimDetails: {
        placeHolderFirstName: "Michael",
        placeHolderLastName: "Johnson",
      },
      updatedAt: "2024-10-22T16:45:00.000Z",
      createdAt: "2024-10-20T08:30:00.000Z",
    },
  ];
  // Transform claims data for table display
  const formatClaimsData = (claims) => {
    return claims.map((claim) => ({
      date: new Date(claim.estimatedResolutionDate).toLocaleDateString(),
      ref: `Claim Reference ${claim.orderReference}`,
      status: claim.status || "Pending",
      claimant: `${claim.claimDetails.placeHolderFirstName} ${claim.claimDetails.placeHolderLastName}`,
      pendingActions: new Date(claim.updatedAt).toLocaleDateString(),
      id: claim._id,
    }));
  };

  const formattedClaims = formatClaimsData(claims);
  const pendingClaims = formattedClaims.filter(
    (claim) => claim.status === "Pending"
  );
  const completedClaims = formattedClaims.filter(
    (claim) => claim.status !== "Pending"
  );

  return (
    <div>
      <div className={styles.page}>
        <div className={styles.header}>
        <h2 className={`${styles.title} ${plusJakartaSans.className}`}>
          Your Claims
        </h2>
        <CreateBtn title="Create a new claim" href="/dashboard/submit-claim" />
      </div>

      {error && (
        <div
          style={{
            backgroundColor: "#f8d7da",
            color: "#721c24",
            padding: "1rem",
            marginBottom: "1rem",
            borderRadius: "0.25rem",
            border: "1px solid #f5c6cb",
          }}
        >
          {error}
        </div>
      )}

      {claims.length === 0 && !error ? (
        <div className={styles.emptyState}>
          <h3 className={styles.emptyTitle}>No claims found</h3>
          <p className={styles.emptyDescription}>
            You haven&apos;t submitted any claims yet.
          </p>
        </div>
      ) : (
        <>
          {pendingClaims.length > 0 && (
            <Table
              title="Pending Claims"
              columns={[
                "Date of Claim",
                "Status",
                "Claimant",
                "Last Updated",
                "Actions",
              ]}
              data={pendingClaims}
            />
          )}

          {completedClaims.length > 0 && (
            <Table
              title="Claim History"
              columns={[
                "Date of Claim",
                "Status",
                "Claimant",
                "Last Updated",
                "Actions",
              ]}
              data={completedClaims}
            />
          )}
        </>
      )}
      </div>
    </div>
  );
};

export default Page;
