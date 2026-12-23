import React, { useState } from "react";
import "../styles/LoginPage.css";
import { useNavigate } from "react-router-dom";
function RegisterPage() {
  const navigate = useNavigate();
  const getValue = JSON.parse(localStorage.getItem("userdata") || "[]");
  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const userdetails = [...getValue, data];
  return (
    <>
      <div className="box">
        <h1>Register</h1>
        <p>Username.</p>
        <input
          type="text"
          className="user-pass"
          id="usename"
          onChange={(e) => setData({ ...data, username: e.target.value })}
        />
        <p>Email.</p>
        <input
          type="email"
          className="user-pass"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <p>Password.</p>
        <input
          type="password"
          className="user-pass"
          id="password"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />
        <p>Confirm Password.</p>
        <input
          type="password"
          className="user-pass"
          id="confirmpassword"
          onChange={(e) => {
            setData({ ...data, confirmpassword: e.target.value });
          }}
        />
        <button
          id="register"
          onClick={() => {
            if (
              data.username !== "" &&
              data.email !== "" &&
              data.password !== "" &&
              data.confirmpassword !== ""
            ) {
              if (
                getValue.some(
                  (user) =>
                    user.username === data.username &&
                    user.email === data.email &&
                    user.password === data.password,
                )
              ) {
                alert("you already have an account");
                navigate("/");
              } else {
                if (data.password === data.confirmpassword) {
                  localStorage.setItem("userdata", JSON.stringify(userdetails));
                  alert("Registered Successfully");
                  console.log(getValue);
                } else {
                  alert("invalid confirm password");
                }
              }
            } else alert("fill your details");
          }}
        >
          Register
        </button>
        <a href="/">You already have an account? Login here.</a>
      </div>
    </>
  );
}

export default RegisterPage;
