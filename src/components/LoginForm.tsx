import React from "react";
import InputField from "./InputField";
import Checkbox from "./ui/Checkbox";

const LoginForm: React.FC = () => {
  return (
    <div className="w-full max-w-md space-y-8">
      <div>
        <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Login Portal
        </h2>
        <p className="mt-2 text-center text-md text-slate-600">
          Welcome back, please enter your details.
        </p>
      </div>

      <form className="mt-8 space-y-6">
        <div className="rounded-md shadow-sm -space-y-px">
          <InputField id="username" type="text" placeholder="Username" />
          <InputField
            id="password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
          />
        </div>

        <div className="flex items-center justify-between">
          <Checkbox id="remember-me" label="Remember me" />
          <div className="text-sm">
            <a href="#" className="font-medium text-[#4B74EB]">
              Forgot your password?
            </a>
          </div>
        </div>

        <div>
          <button
            type="submit"
            className="group relative w-full flex justify-center py-3 px-4 text-md text-white font-medium rounded-xl bg-[#4B74EB] hover:bg-[#1b53f0]"
          >
            Sign in
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
