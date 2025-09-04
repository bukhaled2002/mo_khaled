import React, { ReactNode } from "react";
import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <div className="flex justify-center items-center">
        <p className="text-muted-foreground text-[15px] mt-4 border-t w-[90%] text-center border-t-slate-600 py-5">
          © 2025 Mohamed Khaled. All rights reserved.
        </p>
      </div>
    </div>
  );
}
