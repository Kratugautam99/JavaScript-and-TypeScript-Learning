import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionWrapper from "@/components/SessionWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Get Me A Protein Shake - Fuel Your Creative Journey",
  description: "A crowdfunding platform where fans can buy creators protein shakes to fuel their projects and bring ideas to life.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] bg-[radial-gradient(#ffffff33_1px,#000000_1px)] bg-[size:20px_20px] text-white">
        <SessionWrapper> 
          <Navbar />
          <div className="min-h-screen">
            {children}
          </div>
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}