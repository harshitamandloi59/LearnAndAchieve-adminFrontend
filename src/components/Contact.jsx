import React from "react";
import Mainlayout from "./Layouts/Mainlayout";

function Contact() {
  return (
    <Mainlayout>
      <div className="py-10">
        <h1 className="text-4xl md:text-6xl font-bold text-center">
          Customer Support
        </h1>
        <p className="text-center py-8 px-4">
          I'm a paragraph. Click here to add your own text and edit me. I’m a
          great place <br className="hidden md:block" /> for you to tell a story
          and let your users know a little more about you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 mx-4 my-4 md:mx-32 border border-gray-300 shadow-md rounded-lg overflow-hidden">
        <div>
          <img
            src="https://static.wixstatic.com/media/e4f166_1c41bce1eeb44eeb830c8326fd055bcf~mv2.jpg/v1/fill/w_830,h_554,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e4f166_1c41bce1eeb44eeb830c8326fd055bcf~mv2.jpg"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="px-20 py-20 bg-white">
          <h1 className="text-4xl font-bold">We're Here to Help!</h1>
          <p className="text-xl font-semibold py-6">
            Fill out the form with any quarry on <br /> your mind and we'll get
            back to you as <br /> soon as possible
          </p>

          <form className="space-y-6 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  First Name *
                </label>
                
                <input
                  type="text"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Last Name *
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email *
                </label>
                <input
                  type="email"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone
                </label>
                <input
                  type="email"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Leave us a message...
              </label>
              <textarea
                rows="4"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-full shadow-md"
              >
                Submit
              </button>
            </div>
          </form>
          {/* Support Message Section */}
          <div className="mt-20">
            <h2 className="text-xl font-semibold mb-2">
              Chat with Our Support Team
            </h2>
            <p className="text-gray-700 mb-4">
              I'm a paragraph. Click here to add your own text and edit me.
            </p>
            <button className="bg-black text-white font-semibold py-2 px-6 rounded-full shadow hover:bg-gray-900 transition">
              Message Us
            </button>
          </div>
        </div>
      </div>
    </Mainlayout>
  );
}

export default Contact;
