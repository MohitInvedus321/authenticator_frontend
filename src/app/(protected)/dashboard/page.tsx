"use client";
import { userDetails } from "@/lib/services/userServices";
import { toastifyError } from "@/utils/toast";
import { useEffect, useState } from "react";
import React from "react";

const Dashboard = () => {
  const [details, setDetails] = useState();
  useEffect(() => {
    getUserDetails();
  }, []);

  const getUserDetails = async () => {
    try {
      const user: any = await userDetails("6a8847ad0654439d9e52799c");
      if (user.code === 200) {
        setDetails(user?.data);
      }
    } catch (error: any) {
      toastifyError(error?.message);
    }
  };
  return <div>Dashboard</div>;
};

export default Dashboard;
