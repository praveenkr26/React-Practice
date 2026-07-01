import React, { useState } from "react";

const UserForm = () => {
  // Input States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Error State
  const [error, setError] = useState("");

  // Store All Submitted Users
  const [users, setUsers] = useState([]);

  // Submit Form
  function submitHandler(e) {
    e.preventDefault();

    // Validation
    if (!name) {
      setError("⚠️ Please enter your name.");
      return;
    }

    if (!email) {
      setError("⚠️ Please enter your email.");
      return;
    }

    if (!email.includes("@")) {
      setError("⚠️ Please enter a valid email.");
      return;
    }

    if (!password) {
      setError("⚠️ Please enter your password.");
      return;
    }

    if (password.length < 6) {
      setError("⚠️ Password must be at least 6 characters.");
      return;
    }

    // Clear Error
    setError("");

    // Create New User Object
    const newUser = {
      name: name,
      email: email,
      password: password,
    };

    // Save User
    setUsers([...users, newUser]);

    // Console
    console.log(newUser);

    // Reset Inputs
    setName("");
    setEmail("");
    setPassword("");
  }

  // Reset Button
  function resetHandler() {
    setName("");
    setEmail("");
    setPassword("");
    setError("");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start gap-10 p-10 flex-wrap">

      {/* Form */}
      <div className="bg-white shadow-lg rounded-lg p-8 w-[380px]">

        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          User Registration
        </h1>

        <form onSubmit={submitHandler}>

          {/* Name */}
          <label className="font-semibold">Username</label>

          <input
            type="text"
            placeholder="Enter Username"
            className="w-full border rounded-lg p-3 mt-2 mb-4 outline-none focus:border-blue-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Email */}
          <label className="font-semibold">Email</label>

          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full border rounded-lg p-3 mt-2 mb-4 outline-none focus:border-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <label className="font-semibold">Password</label>

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full border rounded-lg p-3 mt-2 mb-4 outline-none focus:border-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Error */}
          {error && (
            <p className="text-red-600 font-semibold mb-4">
              {error}
            </p>
          )}

          {/* Buttons */}
          <div className="flex gap-4">

            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg w-full"
            >
              Submit
            </button>

            <button
              type="button"
              onClick={resetHandler}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg w-full"
            >
              Reset
            </button>

          </div>

        </form>
      </div>

      {/* Submitted Users */}
      <div className="bg-white shadow-lg rounded-lg p-8 w-[450px]">

        <h2 className="text-3xl font-bold text-center mb-6 text-purple-600">
          Submitted Users
        </h2>

        {users.length === 0 ? (
          <p className="text-gray-500 text-center">
            No user submitted yet.
          </p>
        ) : (
          users.map((user, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 mb-4 bg-gray-50"
            >
              <h3 className="font-bold text-lg text-blue-600 mb-2">
                User {index + 1}
              </h3>

              <p>
                <span className="font-semibold">Name:</span> {user.name}
              </p>

              <p>
                <span className="font-semibold">Email:</span> {user.email}
              </p>

              <p>
                <span className="font-semibold">Password:</span> {user.password}
              </p>
            </div>
          ))
        )}

      </div>

    </div>
  );
};

export default UserForm;