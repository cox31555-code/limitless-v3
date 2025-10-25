import React from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { API_BASE_URL } from "@/utils/config";
import { serverFetch } from "@/utils/serverFetch";
import DocumentsClient from "./_components/DocumentsClient";

export const metadata = {
  title: "Your Documentation | Limitless Cover",
};

const page = async () => {
  // COMMENTED OUT FOR DEVELOPMENT - Authentication disabled
  // const cookieStore = await cookies();
  // const token = cookieStore.get("jwt")?.value;

  // if (!token) {
  //   redirect("/login");
  // }

  let insurances = [];

  // COMMENTED OUT FOR DEVELOPMENT - Using mock data instead of API
  // try {
  //   const response = await serverFetch(
  //     `${API_BASE_URL}/api/insurance/user/my-insurances`,
  //     {
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       cache: "no-store",
  //     }
  //   );

  //   if (response.ok) {
  //     const result = await response.json();
  //     const allInsurances = result.data?.data || [];

  //     // Filter for paid insurances only
  //     // insurances = allInsurances.filter(
  //     //   (insurance) => insurance.quote?.paid === true
  //     // );
  //     insurances = allInsurances;
  //   }
  // } catch (error) {
  //   console.error("Error fetching insurance:", error);
  // }

  // MOCK DATA FOR DEVELOPMENT
  insurances = [
    {
      _id: "policy001",
      type: "Comprehensive",
      vehicleDetails: {
        registrationNumber: "ABC123",
        make: "Toyota",
        model: "Camry",
      },
      userDetails: {
        firstName: "John",
        surname: "Doe",
      },
      coverDetails: {
        startDate: "2024-01-15",
        type: "Months",
        period: 12,
      },
      quote: {
        paid: true,
        totalPrice: 1200,
      },
    },
    {
      _id: "policy002",
      type: "Third Party",
      vehicleDetails: {
        registrationNumber: "XYZ789",
        make: "Honda",
        model: "Civic",
      },
      userDetails: {
        firstName: "Jane",
        surname: "Smith",
      },
      coverDetails: {
        startDate: "2024-03-20",
        type: "Months",
        period: 6,
      },
      quote: {
        paid: true,
        totalPrice: 800,
      },
    },
  ];

  return <DocumentsClient insurances={insurances} />;
};

export default page;
