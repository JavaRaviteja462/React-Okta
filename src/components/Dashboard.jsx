import { useOktaAuth } from "@okta/okta-react";

function Dashboard() {
  const { oktaAuth, authState } = useOktaAuth();

  const logout = async () => {
    oktaAuth.signOut();
  };

  if (!authState || !authState.isAuthenticated) {
    return <div>Please login</div>;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <p>User Logged In</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;