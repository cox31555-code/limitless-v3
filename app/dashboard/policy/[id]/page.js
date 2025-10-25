import React from "react";
import PolicyDetails from "../_components/policyDetails/PolicyDetails";
import styles from "./page.module.css";
import CoverDetails from "../_components/coverDetails/CoverDetails";
import { API_BASE_URL } from "@/utils/config";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { serverFetch } from "@/utils/serverFetch";

const page = async ({ params }) => {
  // COMMENTED OUT FOR DEVELOPMENT - Authentication disabled
  // const cookieStore = await cookies();
  // const token = cookieStore.get("jwt")?.value;

  // if (!token) {
  //   redirect("/login");
  // }

  const { id } = await params;
  let insurance = null;

  // COMMENTED OUT FOR DEVELOPMENT - Using mock data instead of API
  // try {
  //   const response = await serverFetch(`${API_BASE_URL}/api/insurance/${id}`, {
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //     cache: "no-store",
  //   });

  //   if (response.ok) {
  //     const result = await response.json();
  //     insurance = result.data?.data || null;
  //   }
  // } catch (error) {
  //   console.error("Error fetching insurance:", error);
  // }

  // MOCK DATA FOR DEVELOPMENT
  insurance = {
    _id: id || "policy001",
    type: "Comprehensive",
    vehicleDetails: {
      registrationNumber: "ABC123",
      make: "Toyota",
      model: "Camry",
      year: 2020,
      color: "Silver",
      engineSize: "2.5L",
    },
    userDetails: {
      firstName: "John",
      surname: "Doe",
      email: "john.doe@example.com",
      phoneNumber: "+1234567890",
      address: "123 Main St, City, Country",
    },
    coverDetails: {
      startDate: "2024-01-15",
      startTime: "09:00",
      type: "Months",
      period: 12,
      coverType: "Comprehensive",
    },
    quote: {
      paid: true,
      totalPrice: 1200,
      premium: 1000,
      tax: 200,
    },
    createdAt: "2024-01-10T10:00:00.000Z",
    updatedAt: "2024-01-15T09:00:00.000Z",
  };

  // Generate policy number
  const policyNumber = `${insurance.type
    .substring(0, 2)
    .toUpperCase()}-${insurance._id.substring(insurance._id.length - 6)}`;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{policyNumber}</h1>
      </div>
      <PolicyDetails insurance={insurance} />
      <CoverDetails insurance={insurance} policyNumber={policyNumber} />
    </div>
  );
};

export default page;
