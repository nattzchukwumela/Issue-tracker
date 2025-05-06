import { signUp } from "@/lib/action";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

const SignUpForm = async () => {
  const session = await auth();
  if (session) redirect("/");

  return (
    <form className="space-y-6" action={signUp}>
      {/* {errors.general && (
        <div className="bg-red-50 p-4 rounded-md">
          <p className="text-sm text-red-700">{errors.general}</p>
        </div>
      )} */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700"
        >
          Name
        </label>
        <div className="mt-1">
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={`appearance-none block w-full px-3 py-2 border
          rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
          />

          {/* ${ errors.email ? "border-red-300" : "border-gray-300"  } */}
          {/* {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email}</p>
          )} */}
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700"
        >
          Email address
        </label>
        <div className="mt-1">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={`appearance-none block w-full px-3 py-2 border
          rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
          />

          {/* ${ errors.email ? "border-red-300" : "border-gray-300"  } */}
          {/* {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email}</p>
          )} */}
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700"
        >
          Password
        </label>
        <div className="mt-1">
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            className={`appearance-none block w-full px-3 py-2 border
          rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
          />
          {/* ${ errors.password ? "border-red-300" : "border-gray-300" } */}
          {/* {errors.password && (
            <p className="mt-2 text-sm text-red-600">{errors.password}</p>
          )} */}
        </div>
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium text-gray-700"
        >
          Confirm Password
        </label>
        <div className="mt-1">
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
          />
          {/* ${ errors.confirmPassword ? "border-red-300" : "border-gray-300" }  */}
          {/* {errors.confirmPassword && (
            <p className="mt-2 text-sm text-red-600">
              {errors.confirmPassword}
            </p>
          )} */}
        </div>
      </div>

      <div>
        <button
          type="submit"
          className="group relative flex w-full justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-400 cursor-pointer"
        >
          Sign up
        </button>
      </div>

      <div className="text-sm text-center">
        <p className="mt-2">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Sign in
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignUpForm;
