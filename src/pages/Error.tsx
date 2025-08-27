import React from "react"; 
import { useNavigate ,useRouteError , isRouteErrorResponse } from "react-router-dom";
const ErrorPage: React.FC = () => {
    const Navigate = useNavigate();
    const error = useRouteError();
    let errorStatus: number;
    let errorStatusText: string;

    if (isRouteErrorResponse(error)) {    
        errorStatus = error.status;
        errorStatusText = error.statusText;
    }else
    {
        errorStatus = 404;
        errorStatusText = "Not Found";
    }
      return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center p-8">
        <h1 className="text-9xl font-bold text-gray-800">{errorStatus}</h1>
        <p className="text-2xl md:text-3xl font-light text-gray-600 mt-4">
         {errorStatusText || "Something went wrong!"}
        </p>
        <p className="mt-2 text-gray-500">
          The page you&apos;re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-6">
          <button
          onClick={() => Navigate("/" ,{ replace: true })}    
            className="px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition"
          >
            Go Back Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
