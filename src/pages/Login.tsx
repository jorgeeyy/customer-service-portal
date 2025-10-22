import React from "react";
import Header from "../components/ui/Header";
import LoginForm from "../components/LoginForm";

const AgentLogin: React.FC = () => {
  return (
    <div className="font-display bg-background-light text-slate-800 flex flex-col min-h-screen overflow-hidden">
      <Header />
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <LoginForm />
      </main>
    </div>
  );
};

export default AgentLogin;