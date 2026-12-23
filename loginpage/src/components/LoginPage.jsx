import React, { useState } from "react";
import "../styles/LoginPage.css";
import { useNavigate } from "react-router-dom";
function LoginPage() {
  const navigate = useNavigate();
  const stored = JSON.parse(localStorage.getItem("userdata") || "[]");
  // console.log(stored);
  const [logindetails, setLoginDetails] = useState({
    loginusername: "",
    loginpassword: "",
  });
  return (
    <>
      <div className="box">
        <h1>Login</h1>
        <p>Username or Email. </p>
        <input
          type="text"
          className="user-pass"
          onChange={(e) => {
            setLoginDetails({ ...logindetails, loginusername: e.target.value });
          }}
        />
        <p>Password.</p>
        <input
          type="password"
          className="user-pass"
          id="password"
          onChange={(e) => {
            setLoginDetails({ ...logindetails, loginpassword: e.target.value });
          }}
        />
        <div className="cb-rm-fp">
          <p>
            <input type="checkbox" id="check" />
            Remember me.
          </p>
          <p>
            <a>Forgot Password ?</a>
          </p>
        </div>
        <button
          onClick={() => {
            if (
              logindetails.loginusername !== "" &&
              logindetails.loginpassword !== ""
            ) {
              if (
                stored.some(
                  (entry) =>
                    (entry.username ||
                      entry.email === logindetails.loginusername) &&
                    entry.password === logindetails.loginpassword,
                )
              ) {
                navigate("/success");
              } else {
                navigate("/error");
              }
            } else {
              navigate("/error");
            }
          }}
        >
          Login
        </button>
        <a href="/register">Don't have an account? Register here.</a>
      </div>
    </>
  );
}

export default LoginPage;
