import React from "react";
import Mainlayout from "./Layouts/Mainlayout";

function About() {
  return (
    <Mainlayout>
      <div>
        <h1 className="text-7xl font-bold text-center my-10">About Us</h1>
        <div className="grid grid-cols-2 mx-10 my-10 border border-2 border-gray-500">
          <div className="">
            <img
              className="object-cover h-[540px] w-full"
              src="https://static.wixstatic.com/media/e4f166_08ade146d7964786862e92c5b72048bb~mv2.jpg/v1/fill/w_830,h_554,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e4f166_08ade146d7964786862e92c5b72048bb~mv2.jpg"
              alt="fruit"
            />
          </div>
          <div className="px-2 py-14">
            <h1 className="text-4xl font-bold text-center">Our Story</h1>
            <p className="text-lg py-10 px-10">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
              corrupti quod cum pariatur excepturi voluptatibus ratione hic
              magnam maxime aspernatur tempore sit aliquam fuga ut minus
              maiores, asperiores reprehenderit id blanditiis ab fugit, non
              voluptatem! Eveniet voluptatem ab accusantium consequuntur. Magni
              laudantium exercitationem cum. Nobis vitae eaque odio neque dicta
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
              corrupti quod cum pariatur excepturi voluptatibus ratione hic
              magnam maxime aspernatur tempore sit aliquam fuga ut minus
              maiores, asperiores reprehenderit id blanditiis ab fugit, non
              voluptatem! Eveniet voluptatem ab accusantium consequuntur. Magni
              laudantium exercitationem cum. Nobis vitae eaque odio neque dicta!
            </p>
          </div>
        </div>
        <div className="px-5 py-9 flex justify-center">
          <div className="h-[530px] w-96 bg-white border border-1 border-gray-500 px-5 py-24">
            <h1 className="text-black text-center text-3xl font-bold">
              Delivering Freshness <br /> Every Day at a Time
            </h1>
            <p className="text-black py-7 px-3 text-md">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam
              sapiente aspernatur laudantium perferendis obcaecati animi
              laboriosam minima itaque provident culpa! Assumenda laborum quam
              aut quis possimus. Voluptatibus quia ratione hic Lorem ipsum,
              dolor sit amet consectetur adipisicing elit. Totam sapiente
              aspernatur laudantium perferendis obcaecati animi laboriosam
              minima itaque provident culpa!
            </p>
          </div>
          <div className="h-[530px] w-96 bg-white border-t border-b border-1 border-gray-500 px-5 py-24">
            <h1 className="text-black text-center text-3xl font-bold">
              Delivering Freshness <br /> Every Day at a Time
            </h1>
            <p className="text-black py-7 px-3 text-md">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam
              sapiente aspernatur laudantium perferendis obcaecati animi
              laboriosam minima itaque provident culpa! Assumenda laborum quam
              aut quis possimus. Voluptatibus quia ratione hic Lorem ipsum,
              dolor sit amet consectetur adipisicing elit. Totam sapiente
              aspernatur laudantium perferendis obcaecati animi laboriosam
              minima itaque provident culpa!
            </p>
          </div>
          <div className="h-[530px] w-96 bg-white border border-1 border-gray-500 px-5 py-24">
            <h1 className="text-black text-center text-3xl font-bold">
              Delivering Freshness <br /> Every Day at a Time
            </h1>
            <p className="text-black py-7 px-3 text-md">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Totam
              sapiente aspernatur laudantium perferendis obcaecati animi
              laboriosam minima itaque provident culpa! Assumenda laborum quam
              aut quis possimus. Voluptatibus quia ratione hic Lorem ipsum,
              dolor sit amet consectetur adipisicing elit. Totam sapiente
              aspernatur laudantium perferendis obcaecati animi laboriosam
              minima itaque provident culpa!
            </p>
          </div>
        </div>
        <div className="relative px-16 py-5">
          {/* Background Image */}
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/002/160/722/small/abstract-minimal-scene-with-geometric-forms-cylinder-podium-in-blue-background-with-leaves-product-presentation-mock-up-show-cosmetic-product-podium-stage-pedestal-or-platform-3d-free-vector.jpg"
            alt="food"
            className="w-full h-[500px] object-cover"
          />

          {/* Overlay Text */}
          <div className="absolute inset-0 flex justify-center items-center px-32 py-5">
            <div className="max-w-xl space-y-10">
              <h1 className="text-7xl font-bold text-black leading-tight">
                Save every day!
              </h1>
              <p className="text-[30px] text-black font-semibold">
                Help lower the cost of your shopping cart with our daily
                specials
              </p>
              <button className="mt-4 bg-red-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-red-700 transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </Mainlayout>
  );
}

export default About;
