import React from "react";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="bg-white rounded-lg shadow-lg max-w-6xl w-full flex flex-col md:flex-row">
        {/* Left Contact Info Panel */}
        <div className="md:w-1/2 p-10 bg-blue-30 rounded-t-lg md:rounded-t-none md:rounded-l-lg flex flex-col justify-center space-y-6 text-gray-800">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="mb-6 text-lg">
            Have questions? We're here to help. Reach out using the details below.
          </p>

          <div className="space-y-2">
            <h3 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <span role="img" aria-label="head office">📍</span> Head Office
            </h3>
            <p className="ml-6">Urban Square Mall,</p>
            <p className="ml-6">Udaipur – 313324, Rajasthan, India</p>
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <span role="img" aria-label="phone">📞</span> Phone
            </h3>
            <p className="ml-6">+91 78780 42673</p>
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <span role="img" aria-label="email">📧</span> Email
            </h3>
            <p className="ml-6">sakshinandwana093@gmail.com</p>
            <p className="ml-6">support@autosocial.com</p>
          </div>

          <div className="space-y-1">
            <h3 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <span role="img" aria-label="business hours">⏰</span> Business Hours
            </h3>
            <p className="ml-6">Mon – Fri: 9:00 AM – 6:00 PM</p>
            <p className="ml-6">Sat – Sun: Closed</p>
          </div>
        </div>

        {/* Right About / FAQ Panel */}
        <div className="md:w-1/2 p-10 bg-yellow-100 rounded-b-lg md:rounded-b-none md:rounded-r-lg text-gray-900 flex flex-col justify-center space-y-6">
          <h2 className="text-3xl font-bold mb-4">About Our Support</h2>
          <p>
            At SocialPro, we’re committed to providing you with the best service possible.
            Whether you have a question about features, pricing, or anything else,
            our team is ready to answer all your inquiries promptly.
          </p>

          <p>
            Feel free to reach out during our business hours and we will ensure that
            your concerns are addressed quickly and effectively. Our support team
            is dedicated to making your experience smooth and enjoyable.
          </p>

          <h3 className="text-2xl font-semibold mt-6 mb-2">Frequently Asked Questions</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>How quickly can I expect a response?</strong> We usually reply within 24 hours during business days.
            </li>
            <li>
              <strong>Can I request a demo?</strong> Yes! Contact us and we’ll be happy to schedule one.
            </li>
            <li>
              <strong>Where can I find more resources?</strong> Visit our Help Center and Blog for tutorials and tips.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
