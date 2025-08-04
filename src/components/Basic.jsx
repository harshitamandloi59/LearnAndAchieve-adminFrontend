// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Mainlayout from "./Layouts/Mainlayout";

// function Basic() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://dummyjson.com/products?limit=5")
//       .then((res) => setProducts(res.data.products))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <Mainlayout>
//       <div className="relative w-full">
//         <img
//           src="https://static.vecteezy.com/system/resources/thumbnails/051/700/136/small/heart-shaped-pizza-topped-with-fresh-tomatoes-and-basil-on-a-orange-background-free-photo.jpeg"
//           alt="food"
//           className="w-full h-auto object-cover"
//         />
//         <div className="absolute inset-0 flex items-center px-32">
//           <div className="max-w-xl space-y-4">
//             <p className="text-[45px] text-black font-normal">
//               Easy, Fresh & Convenient
//             </p>
//             <h1 className="text-7xl font-bold text-black leading-tight">
//               Stock Up on <br /> Daily Essentials
//             </h1>
//             <p className="text-[43px] text-black font-semibold">
//               Save Big on Your <br /> Favorite Brands
//             </p>
//             <button className="mt-4 bg-red-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-red-700 transition">
//               Shop Now
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="text-4xl font-bold px-32 py-10">Best Deals</div>

//       <div className="px-28 flex flex-wrap gap-6">
//         {products.map((product) => (
//           <div
//             key={product.id}
//             className="w-60 h-[470px] bg-white border border-gray-300 flex flex-col"
//           >
//             <img
//               src={product.thumbnail}
//               alt={product.title}
//               className="w-full h-60 object-contain p-4"
//             />
//             <div className="flex flex-col justify-between flex-grow px-4 pb-4">
//               <div>
//                 <div className="font-medium text-base mb-1 min-h-[48px]">
//                   {product.title}
//                 </div>
//                 <div className="text-red-600 font-bold text-xl mb-3">
//                   ${product.price}
//                 </div>
//                 <div className="flex items-center justify-between border border-gray-400 rounded px-3 py-1 mb-4 h-10">
//                   <button className="text-gray-500 text-xl hover:text-gray-700">
//                     −
//                   </button>
//                   <span className="text-base font-medium">1</span>
//                   <button className="text-black text-xl hover:text-gray-700">
//                     +
//                   </button>
//                 </div>
//               </div>
//               <button className="bg-black text-white h-11 rounded-full w-full">
//                 Add to cart
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="flex items-center justify-center py-11">
//         <button className="w-48 h-10 bg-red-600 rounded-full text-white">
//           Shop Best Deals
//         </button>
//       </div>

//       <div className="relative mx-28">
//         <img
//           src="https://static.wixstatic.com/media/c837a6_6128c886f6c04d76b67065dee91cd206~mv2.jpg/v1/fill/w_988,h_646,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_6128c886f6c04d76b67065dee91cd206~mv2.jpg"
//           alt="food"
//           className="w-full h-[500px] object-cover"
//         />
//         <div className="absolute inset-0 flex items-center px-32">
//           <div className="max-w-xl space-y-4">
//             <p className="text-[45px] text-black font-normal">
//               It’s Wine O'Clock!
//             </p>
//             <h1 className="text-7xl font-bold text-black leading-tight">
//               Great Deals on <br /> Daily Essentials
//             </h1>
//             <p className="text-[43px] text-black font-semibold">
//               Save Big on Your <br /> Favorite Brands
//             </p>
//             <button className="mt-4 bg-red-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-red-700 transition">
//               Shop Now
//             </button>
//           </div>
//         </div>
//       </div>
//       <div className="px-28 flex flex-wrap gap-6">
//         {products.map((product) => (
//           <div
//             key={product.id}
//             className="w-60 h-[470px] bg-white border border-gray-300 flex flex-col"
//           >
//             <img
//               src={product.thumbnail}
//               alt={product.title}
//               className="w-full h-60 object-contain p-4"
//             />
//             <div className="flex flex-col justify-between flex-grow px-4 pb-4">
//               <div>
//                 <div className="font-medium text-base mb-1 min-h-[48px]">
//                   {product.title}
//                 </div>
//                 <div className="text-red-600 font-bold text-xl mb-3">
//                   ${product.price}
//                 </div>
//                 <div className="flex items-center justify-between border border-gray-400 rounded px-3 py-1 mb-4 h-10">
//                   <button className="text-gray-500 text-xl hover:text-gray-700">
//                     −
//                   </button>
//                   <span className="text-base font-medium">1</span>
//                   <button className="text-black text-xl hover:text-gray-700">
//                     +
//                   </button>
//                 </div>
//               </div>
//               <button className="bg-black text-white h-11 rounded-full w-full">
//                 Add to cart
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </Mainlayout>
//   );
// }

// export default Basic;

import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import Mainlayout from "./Layouts/Mainlayout";
import SessionManager from "./Utils/Session";

function Basic() {
  const [products, setProducts] = useState([]);
  const [moreProducts, setMoreProducts] = useState([]);
  useEffect(() => {
    // First 5 products
    axios
      .get("https://dummyjson.com/products?limit=5")
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.error(err));

    // Next 5 products
    axios
      .get("https://dummyjson.com/products?limit=5&skip=5")
      .then((res) => setMoreProducts(res.data.products))
      .catch((err) => console.error(err));
  }, []);
  // useEffect(() => {
  //   SessionManager.shared.getSessionToken();
  //   SessionManager.shared.getData();
  // });
  return (
    <Mainlayout>
      <div className="relative w-full">
        <img
          src="https://static.wixstatic.com/media/e4f166_485b2452762a4cfcb87dd8bf7e6d9d9a~mv2.jpg/v1/fill/w_1901,h_1015,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e4f166_485b2452762a4cfcb87dd8bf7e6d9d9a~mv2.jpg"
          alt="cosmetic"
          className="w-full h-auto object-cover"
        />
        <div className="absolute inset-0 flex items-center px-32">
          <div className="max-w-xl space-y-4">
            <p className="text-[45px] text-black font-normal">
              Easy, Fresh & Convenient
            </p>
            <h1 className="text-7xl font-bold text-black leading-tight">
              Stock Up on <br /> Daily Essentials
            </h1>
            <p className="text-[43px] text-black font-semibold">
              Save Big on Your <br /> Favorite Brands
            </p>
            <button className="mt-4 bg-red-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-red-700 transition">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <div className="text-4xl font-bold px-32 py-10">Best Deals</div>

      <div className="px-28 flex flex-wrap gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-60 h-[470px] bg-white border border-gray-300 flex flex-col"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-60 object-contain p-4"
            />
            <div className="flex flex-col justify-between flex-grow px-4 pb-4">
              <div>
                <div className="font-medium text-base mb-1 min-h-[48px]">
                  {product.title}
                </div>
                <div className="text-red-600 font-bold text-xl mb-3">
                  ${product.price}
                </div>
                <div className="flex items-center justify-between border border-gray-400 rounded px-3 py-1 mb-4 h-10">
                  <button className="text-gray-500 text-xl hover:text-gray-700">
                    −
                  </button>
                  <span className="text-base font-medium">1</span>
                  <button className="text-black text-xl hover:text-gray-700">
                    +
                  </button>
                </div>
              </div>
              <button className="bg-black text-white h-11 rounded-full w-full">
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center py-11">
        <button className="w-48 h-10 bg-red-600 rounded-full text-white">
          Shop Best Deals
        </button>
      </div>

      <div className="relative mx-28">
        <img
          src="https://img.freepik.com/free-photo/top-view-beauty-products-with-copy-space_23-2149446515.jpg?semt=ais_hybrid&w=740"
          alt="food"
          className="w-full h-[500px] object-cover"
        />
        <div className="absolute inset-0 flex items-center px-64">
          <div className="max-w-xl space-y-4">
            <p className="text-[45px] text-black font-normal">
              It’s Wine O'Clock!
            </p>
            <h1 className="text-7xl font-bold text-black leading-tight">
              Great Deals on <br /> Daily Essentials
            </h1>
            <p className="text-[43px] text-black font-semibold">
              Save Big on Your <br /> Favorite Brands
            </p>
            <button className="mt-4 bg-red-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-red-700 transition">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <div className="px-28 py-5 flex flex-wrap gap-6">
        {moreProducts.map((product) => (
          <div
            key={product.id}
            className="w-60 h-[470px] bg-white border border-gray-300 flex flex-col"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-60 object-contain p-4"
            />
            <div className="flex flex-col justify-between flex-grow px-4 pb-4">
              <div>
                <div className="font-medium text-base mb-1 min-h-[48px]">
                  {product.title}
                </div>
                <div className="text-red-600 font-bold text-xl mb-3">
                  ${product.price}
                </div>
                <div className="flex items-center justify-between border border-gray-400 rounded px-3 py-1 mb-4 h-10">
                  <button className="text-gray-500 text-xl hover:text-gray-700">
                    −
                  </button>
                  <span className="text-base font-medium">1</span>
                  <button className="text-black text-xl hover:text-gray-700">
                    +
                  </button>
                </div>
              </div>
              <button className="bg-black text-white h-11 rounded-full w-full">
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </Mainlayout>
  );
}

export default Basic;
