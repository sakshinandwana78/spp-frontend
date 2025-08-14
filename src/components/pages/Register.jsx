import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", formData);

      if (res.status === 201) {
        setMessage("Registration successful! Please login.");
        setFormData({ username: "", email: "", password: "" });
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

      <input
        type="text"
        name="username"
        placeholder="Username"
        className="w-full mb-4 p-2 border rounded"
        value={formData.username}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        className="w-full mb-4 p-2 border rounded"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        className="w-full mb-4 p-2 border rounded"
        value={formData.password}
        onChange={handleChange}
        required
      />

      {message && (
        <p
          className={`mb-4 text-center ${
            message.includes("successful") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      <button
        type="submit"
        className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
      >
        Register
      </button>
    </form>
  );
}


// import { useState } from "react";
// import axios from "axios";

// export default function Register() {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });

//   const [message, setMessage] = useState(null);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/register", formData);
//       setMessage("Registration successful! Please login.");
//       setFormData({ username: "", email: "", password: "" });
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Registration failed.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

//       <input
//         type="text"
//         name="username"
//         placeholder="Username"
//         className="w-full mb-4 p-2 border rounded"
//         value={formData.username}
//         onChange={handleChange}
//         required
//       />

//       <input
//         type="email"
//         name="email"
//         placeholder="Email"
//         className="w-full mb-4 p-2 border rounded"
//         value={formData.email}
//         onChange={handleChange}
//         required
//       />

//       <input
//         type="password"
//         name="password"
//         placeholder="Password"
//         className="w-full mb-4 p-2 border rounded"
//         value={formData.password}
//         onChange={handleChange}
//         required
//       />

//       {message && (
//         <p className="mb-4 text-center text-red-600">{message}</p>
//       )}

//       <button
//         type="submit"
//         className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
//       >
//         Register
//       </button>
//     </form>
//   );
// }

