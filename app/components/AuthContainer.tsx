import React from "react";

interface AuthFormContainerProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const AuthFormContainer: React.FC<AuthFormContainerProps> = ({
  children,
  title,
  subtitle,
}) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            {title}
          </h2>
          {subtitle && <p className="mt-2 text-sm text-gray-600">{subtitle}</p>}
        </div>
        <div className="mt-8 bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthFormContainer;
