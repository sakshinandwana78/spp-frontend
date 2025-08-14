// Modal.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Login from "./pages/Login";

export default function Modal({ isOpen, onClose, message }) {
  const navigate = useNavigate();

  // Function to handle "Yes" click
  const handleConfirm = () => {
    onClose();         // Close modal
    navigate("/login"); // Navigate to login page
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        {/* <p className="text-lg mb-4">{message}</p> */}
        {/* <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            No
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Yes
          </button>
        </div> */}
      <Login/>
      </div>
    </div>
  );
}


// export default function Modal({ isOpen, onClose, onConfirm, message }) {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
//       <div className="bg-white p-6 rounded shadow-lg w-96">
//         <p className="text-lg mb-4">{message}</p>
//         <div className="flex justify-end space-x-4">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
//           >
//             No
//           </button>
//           <button
//             onClick={onConfirm}
//             className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//           >
//             Yes
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
