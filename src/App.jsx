import { useRef, useState } from "react";

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const userRef = useRef();
  const emailRef = useRef();
  const pasRef = useRef();

  function handelSubmit(e) {
    e.preventDefault();

    const email = emailRef.current.value.trim();
    const password = pasRef.current.value.trim();

    if (!email || !password) {
      setError("All fields are required!");
      setSuccess("");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters!");
      setSuccess("");
      return;
    }

    if (!email.includes("@")) {
      setError("Enter a valid email!");
      setSuccess("");
      return;
    }

    if (!isLogin) {
      const username = userRef.current.value.trim();
      if (!username) {
        setError("Username is required!");
        setSuccess("");
        return;
      }

      setSuccess(`Signup successful! Welcome ${username}`);
      console.log("Signup Data:", username, email, password);
    } else {
      setSuccess(`Login successful! Welcome ${email}`);
      console.log("Login Data:", email, password);
    }

    setError("");

    emailRef.current.value = "";
    pasRef.current.value = "";
    if (!isLogin) userRef.current.value = "";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-4">Login/Signup App</h1>

        <h2 className="text-xl font-semibold text-center mb-6">
          {isLogin ? "Login" : "Signup"}
        </h2>

        <form onSubmit={handelSubmit} className="space-y-4">
          {error && <p className="text-red-500 text-center">{error}</p>}
          {success && <p className="text-green-500 text-center">{success}</p>}

          {!isLogin && (
            <input
              type="text"
              placeholder="Enter username"
              ref={userRef}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          )}
          <input
            type="email"
            placeholder="Enter your email"
            ref={emailRef}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Enter your password"
            ref={pasRef}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
          >
            Submit
          </button>
        </form>

        <p className="text-center mt-4">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span
                className="text-blue-500 cursor-pointer hover:underline"
                onClick={() => setIsLogin(false)}
              >
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="text-blue-500 cursor-pointer hover:underline"
                onClick={() => setIsLogin(true)}
              >
                Login
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default App;