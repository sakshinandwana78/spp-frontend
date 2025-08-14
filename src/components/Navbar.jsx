import React, { useState } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal"; // Correct import

const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLoginClick = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleConfirmLogin = () => {
    // TODO: Add login logic here
    setIsModalOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50 py-4 px-6 flex justify-between items-center">
      {/* Left: Logo + Login button */}
      <div className="flex items-center space-x-4">
        <Link to="/" className="font-bold text-xl text-yellow-600">
          SocialPro
        </Link>
        <button
          onClick={handleLoginClick}
          className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600"
        >
          Login
        </button>
      </div>

      {/* Right: Nav links */}
      <div className="space-x-6 hidden md:flex">
        {["home", "features", "contact", "create-post"].map((sec) => (
          <Link
            key={sec}
            to={sec === "home" ? "/" : `/${sec}`}
            className="capitalize hover:text-yellow-500 text-gray-700"
          >
            {sec === "create-post" ? "Create Post" : sec}
          </Link>
        ))}
      </div>

      {/* Modal for Login */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmLogin}
        message="Login to your account?"
      />
    </nav>
  );
};

export default Navbar;


