import MainDashboard from '../MainDashboard';

export default function MainDashboardExample() {
  return (
    <MainDashboard 
      user={{
        name: "Commander Sarah Chen",
        email: "s.chen@defense.mil", 
        rank: "LT COL"
      }}
      onLogout={() => {
        console.log("Logout from dashboard");
        alert("Secure logout would be initiated");
      }}
    />
  );
}