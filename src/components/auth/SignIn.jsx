import React from 'react';
import { useMsal } from '@azure/msal-react';
import { FaMicrosoft } from 'react-icons/fa';
import { loginRequest } from '../auth/msalConfig';

const SignIn = () => {
  const { instance } = useMsal();

  const handleSignIn = async () => {
    try {
      const response = await instance.loginPopup(loginRequest); // Added loginRequest
      console.log("✅ User signed in:", response.account);
    } catch (error) {
      if (error.errorCode === "interaction_in_progress") {
        console.warn("⚠️ Interaction already in progress. Please wait...");
      } else {
        console.error("Login failed:", error);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
      <div className="bg-white shadow-xl rounded-xl p-10 max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800">
            Sign in to <span className="text-blue-600">Claim CMS</span>
          </h2>
          <p className="text-sm text-gray-500 mt-2">Secure access via Microsoft Account</p>
        </div>

        <button
          onClick={handleSignIn}
          className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-md shadow-md transition duration-200"
        >
          <FaMicrosoft className="text-xl" />
          Sign in with Microsoft
        </button>

        <p className="mt-6 text-xs text-center text-gray-400">
          By signing in, you agree to our{" "}
          <span className="underline cursor-pointer text-blue-500">Terms</span> &{" "}
          <span className="underline cursor-pointer text-blue-500">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default SignIn;