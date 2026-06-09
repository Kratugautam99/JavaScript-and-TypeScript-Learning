import React from "react";
import PaymentPage from "@/components/PaymentPage";
import { notFound } from "next/navigation";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

const Username = async (props) => {
  const params = await props.params; // ✅ unwrap the Promise
  const username = params.username;

  await connectDb();
  const user = await User.findOne({ username });

  if (!user) {
    notFound();
  }

  return <PaymentPage username={username} />;
};

export default Username;

export async function generateMetadata(props) {
  const params = await props.params; // ✅ unwrap here too
  return {
    title: `Support ${params.username} - Get Me A Protein Shake`,
  };
}
