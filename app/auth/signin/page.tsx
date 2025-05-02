import AuthFormContainer from "@/app/components/AuthContainer";
import SignInForm from "@/app/components/SignInForm";

export default function SignInPage() {
  return (
    <AuthFormContainer title="Welcome back" subtitle="Sign in to your account">
      <SignInForm />
    </AuthFormContainer>
  );
}
