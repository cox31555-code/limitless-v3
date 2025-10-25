import React from "react";
import axios from "axios";
import { API_BASE_URL } from "@/utils/config";
import { redirect } from "next/navigation";
import PaymentConfirmationClient from "./_components/PaymentConfirmationClient";

const page = async ({ searchParams }) => {
  const { id } = await searchParams;
  let insuranceData = null;
  let error = null;

  try {
    // ============ BACKEND REQUEST COMMENTED OUT - USING DUMMY DATA ============
    // const response = await axios.get(`${API_BASE_URL}/api/insurance/${id}`);

    // if (response.status === 200 && response.data.data) {
    //   insuranceData = response.data.data.data || response.data.data;
    // } else {
    //   error = "Insurance not found";
    // }
    // ============ END OF COMMENTED BACKEND REQUEST ============

    // Dummy insurance data for payment confirmation page
    insuranceData = {
      _id: id,
      type: "Temp",
      vehicleDetails: {
        registrationNumber: "ABC123",
        type: "Car",
        make: "Toyota",
        model: "Corolla",
        year: "2022",
        fuel: "Petrol",
        transmission: "Automatic",
        doors: "4",
        colour: "Silver",
        worth: "£10,000 - £20,000",
        apiData: {
          registrationNumber: "ABC123",
          make: "Toyota",
          model: "Corolla",
          yearOfManufacture: "2022",
          fuelType: "Petrol",
          transmission: "Automatic",
          colour: "Silver",
          cylinderCapacity: "1800cc",
        },
      },
      coverDetails: {
        type: "Days",
        period: 7,
        startDate: new Date().toISOString().split('T')[0],
        startTime: "10:00",
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      },
      userDetails: {
        firstName: "John",
        surname: "Doe",
        email: "john.doe@example.com",
        phone: "07123456789",
        dateOfBirth: "1990-01-01",
        postCode: "SW1A 1AA",
        address: "123 Test Street, London",
        employmentStatus: "Employed",
        occupation: "Software Developer",
        industry: "Technology",
      },
      carUsage: {
        industry: "Technology",
        keepingCarDuringDay: "Private Driveway",
        keepingCarDuringNight: "Garage",
        usageType: "Social, Domestic & Pleasure",
        licenseType: "Full UK",
        licenseHeld: "5+ years",
        licenseNumber: "DOE123456789",
        NCB: "3 years",
        voluntaryExcess: "£250",
        criminalConvictions: false,
        medicalConditions: false,
        insuranceCancelledOrClaimRefusedOrPolicyVoided: false,
      },
      quote: {
        premium: 89.99,
        ipt: 10.80,
        total: 100.79,
        coverType: "Comprehensive",
        paid: true,
        sumupData: {
          transactionId: "txn_" + Math.random().toString(36).substring(2, 15),
          status: "SUCCESSFUL",
          amount: 100.79,
          currency: "GBP",
          timestamp: new Date().toISOString(),
        },
      },
      terms: {
        acceptTerms: true,
        acceptMarketing: false,
      },
      paid: true,
      paidAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      policyNumber: "LIM-" + Math.random().toString(36).substring(2, 10).toUpperCase(),
    };
  } catch (err) {
    console.error("Error fetching insurance:", err);
    error =
      err.response?.status === 404
        ? "Insurance not found"
        : "Failed to load insurance details";
  }

  // Redirect if no insurance found or error
  if (!insuranceData || error) {
    redirect("/error");
  }

  return <PaymentConfirmationClient insuranceData={insuranceData} />;
};

export default page;
