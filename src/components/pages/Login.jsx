import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Modal from "../Modal";
import Register from "./Register";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showModal, setShowModal] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      if (res.status === 200) {
        alert("Login successful!");  // <-- Alert on successful login
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      }
    } catch (err) {
      const message = err.response?.data?.message;
      if (message === "Invalid credentials") {
        setShowModal(true);
      } else {
        alert(message || "Login failed");
      }
    }
  };

  const handleModalConfirm = () => {
    setShowModal(false);
    setShowRegistration(true);
  };

  const handleClickHere = () => {
    setShowRegistration(true);
  };

  const handleBackToLogin = () => {
    setShowRegistration(false);
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-yellow-50">
        <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
          {!showRegistration ? (
            <form onSubmit={handleSubmit}>
              <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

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

              <p className="text-sm mb-4 text-center">
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={handleClickHere}
                  className="text-blue-600 hover:underline"
                >
                  Click here
                </button>
              </p>

              <button
                type="submit"
                className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
              >
                Login
              </button>
            </form>
          ) : (
            <div>
              <Register />
              <p className="text-sm text-center mt-4">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="text-blue-600 hover:underline"
                >
                  Login
                </button>
              </p>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleModalConfirm}
        message="Invalid credentials. Would you like to create an account?"
      />
    </>
  );
}

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import Modal from "../Modal";
// import Register from "./Register";

// export default function Login() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ email: "", password: "" });
//   const [showModal, setShowModal] = useState(false);
//   const [showRegistration, setShowRegistration] = useState(false);

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", formData);
//       if (res.status === 200) {
//         localStorage.setItem("token", res.data.token);
//         navigate("/dashboard");
//       }
//     } catch (err) {
//       const message = err.response?.data?.message;
//       if (message === "Invalid credentials") {
//         setShowModal(true);
//       } else {
//         alert(message || "Login failed");
//       }
//     }
//   };

//   const handleModalConfirm = () => {
//     setShowModal(false);
//     setShowRegistration(true);
//   };

//   const handleClickHere = () => {
//     setShowRegistration(true);
//   };

//   const handleBackToLogin = () => {
//     setShowRegistration(false);
//   };

//   return (
//     <>
//       <div className="flex items-center justify-center min-h-screen bg-yellow-50">
//         <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
//           {!showRegistration ? (
//             <form onSubmit={handleSubmit}>
//               <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 className="w-full mb-4 p-2 border rounded"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//               />

//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 className="w-full mb-4 p-2 border rounded"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//               />

//               <p className="text-sm mb-4 text-center">
//                 Don’t have an account?{" "}
//                 <button
//                   type="button"
//                   onClick={handleClickHere}
//                   className="text-blue-600 hover:underline"
//                 >
//                   Click here
//                 </button>
//               </p>

//               <button
//                 type="submit"
//                 className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
//               >
//                 Login
//               </button>
//             </form>
//           ) : (
//             <div>
//               <Register />
//               <p className="text-sm text-center mt-4">
//                 Already have an account?{" "}
//                 <button
//                   type="button"
//                   onClick={handleBackToLogin}
//                   className="text-blue-600 hover:underline"
//                 >
//                   Login
//                 </button>
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       <Modal
//         isOpen={showModal}
//         onClose={() => setShowModal(false)}
//         onConfirm={handleModalConfirm}
//         message="Invalid credentials. Would you like to create an account?"
//       />
//     </>
//   );
// }


