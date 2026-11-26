import React from "react";
import Link from "next/link";

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="border-b pb-4 mb-6">
      <h1 className="text-4xl font-bold text-white text-center p-6">Users </h1>
      
      {children}
    </div>
  );
};

export default UserLayout;
