import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import React from "react";


export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Header/>
      <main className="w-[100vw] mx-auto ">
        {children}
      </main>
      <Footer/>
    </div>
  );
}


