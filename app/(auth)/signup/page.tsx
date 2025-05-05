import AuthFormContainer from "@/app/components/AuthContainer";
import SignUpForm from "@/app/components/SignUpForm";

export default function SignUpPage() {
  return (
    <AuthFormContainer
      title="Create an account"
      subtitle="Sign up to get started"
    >
      <SignUpForm />
    </AuthFormContainer>
  );
}
