import React from "react";
import Updates from "../_components/updates/Updates";
import PolicyDetails from "../_components/policyDetails/PolicyDetails";
import ThirdPartyDetails from "../_components/thirdPartyDetails/ThirdPartyDetails";
import styles from "./page.module.css";
import Buttons from "../_components/buttons/Buttons";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { API_BASE_URL } from "@/utils/config";
import { serverFetch } from "@/utils/serverFetch";

const page = async ({ params }) => {
  const { id } = await params;
  // COMMENTED OUT FOR DEVELOPMENT - Authentication disabled
  // const cookieStore = await cookies();
  // const token = cookieStore.get("jwt")?.value;

  // if (!token) {
  //   redirect("/login");
  // }

  let claim = null;
  let error = null;

  // COMMENTED OUT FOR DEVELOPMENT - Using mock data instead of API
  // try {
  //   const response = await serverFetch(`${API_BASE_URL}/api/claims/${id}`, {
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     cache: "no-store",
  //   });

  //   if (response.ok) {
  //     const data = await response.json();
  //     // Handle nested data structure: data.data.data
  //     claim = data.data?.data || data.data;
  //   } else if (response.status === 404) {
  //     error = "Claim not found";
  //   } else {
  //     error = "Failed to load claim details";
  //   }
  // } catch (err) {
  //   console.error("Error fetching claim:", err);
  //   error = "Failed to load claim details";
  // }

  // MOCK DATA FOR DEVELOPMENT
  claim = {
    _id: id || "claim001",
    orderReference: "CLM-2024-001",
    status: "Pending",
    estimatedResolutionDate: "2024-12-15T00:00:00.000Z",
    claimDetails: {
      placeHolderFirstName: "John",
      placeHolderLastName: "Doe",
      phoneNumber: "+1234567890",
      email: "john.doe@example.com",
      incidentDate: "2024-10-10",
      incidentTime: "14:30",
      incidentLocation: "Main Street, City Center",
      description: "Collision with another vehicle at intersection",
      damageDescription: "Front bumper and headlight damaged",
      witnesses: "Yes",
      policeReport: "Yes",
      policeReportNumber: "PR-2024-12345",
    },
    thirdPartyDetails: {
      involved: true,
      firstName: "Jane",
      lastName: "Smith",
      phoneNumber: "+0987654321",
      email: "jane.smith@example.com",
      insuranceCompany: "ABC Insurance",
      policyNumber: "ABC-123456",
      vehicleRegistration: "XYZ789",
      vehicleMake: "Honda",
      vehicleModel: "Civic",
    },
    vehicleDetails: {
      registrationNumber: "ABC123",
      make: "Toyota",
      model: "Camry",
    },
    createdAt: "2024-10-15T09:00:00.000Z",
    updatedAt: "2024-10-20T10:30:00.000Z",
  };

  // COMMENTED OUT FOR DEVELOPMENT - Redirect disabled
  // // Redirect if no claim found or error
  // if (!claim || error) {
  //   redirect("/dashboard/claims");
  // }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Claim - {claim.orderReference}</h1>
      </div>

      {error && (
        <div className={styles.error}>
          <p>Error: {error}</p>
        </div>
      )}

      <div className={styles.container}>
        <PolicyDetails claimData={claim} />
        <ThirdPartyDetails claimData={claim.thirdPartyDetails} />
        <Updates
          columns={["Description", "Date", "Time"]}
          data={[
            {
              description: "Claim submitted",
              date: claim.createdAt,
              time: new Date(claim.createdAt).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
            {
              description: `Status: ${claim.status}`,
              date: claim.updatedAt,
              time: new Date(claim.updatedAt).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ]}
        />
        <Buttons />
      </div>
    </div>
  );
};

export default page;
