import Link from "next/link";
import { auth, signIn } from "@/lib/auth";
import { redirect } from "next/navigation";
import { executeAction } from "@/lib/execAction";

const SignInForm = async () => {
  const session = await auth();
  if (session) redirect("/");

  return (
    <form
      className="space-y-6"
      action={async (formData: FormData) => {
        "use server";
        await executeAction({
          actionFn: async () => {
            await signIn("credentials", formData);
            console.log(formData);
          },
        });
      }}
    >
      {/* {successMessage && (
        <div className="bg-green-50 p-4 rounded-md">
          <p className="text-sm text-green-700">{successMessage}</p>
        </div>
      )} */}

      {/* {errors.general && (
        <div className="bg-red-50 p-4 rounded-md">
          <p className="text-sm text-red-700">{errors.general}</p>
        </div>
      )} */}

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
            placeholder="Email"
            type="email"
            required
            autoComplete="email"
            className={`appearance-none block w-full px-3 py-2 border
             rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
          />
          {/* ${ errors.email ? "border-red-300" : "border-gray-300" */}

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
            autoComplete="current-password"
            required
            className={`appearance-none block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm`}
          />
          {/* ${ errors.password ? "border-red-300" : "border-gray-300" }  */}
          {/* {errors.password && (
            <p className="mt-2 text-sm text-red-600">{errors.password}</p>
          )} */}
        </div>
      </div>

      <div className="flex items-center justify-between">
        {/* <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label
            htmlFor="remember-me"
            className="ml-2 block text-sm text-gray-900"
          >
            Remember me
          </label>
        </div> */}

        <div className="text-sm">
          <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
            Forgot your password?
          </a>
        </div>
      </div>

      <div>
        <button
          type="submit"
          // disabled={isLoading}
          className="group relative flex w-full justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-400  cursor-pointer"
        >
          Sign in
        </button>
      </div>

      <div className="text-sm text-center">
        <p className="mt-2">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            Sign up
          </Link>
        </p>
      </div>
    </form>
  );
};

export default SignInForm;
