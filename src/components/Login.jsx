import { useOktaAuth } from "@okta/okta-react";

function Login() {
  const { oktaAuth } = useOktaAuth();

  const login = async () => {
    await oktaAuth.signInWithRedirect();
  };

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={login}>Login with Okta</button>
    </div>
  );
}

export default Login;