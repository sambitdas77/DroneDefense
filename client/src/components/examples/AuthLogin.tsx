import AuthLogin from '../AuthLogin';

export default function AuthLoginExample() {
  return (
    <AuthLogin 
      onLogin={(email, password) => {
        console.log("Login submitted:", { email, password });
        alert(`Login attempt for: ${email}`);
      }}
      onGoogleLogin={() => {
        console.log("Google login clicked");
        alert("Google OAuth would be triggered");
      }}
    />
  );
}