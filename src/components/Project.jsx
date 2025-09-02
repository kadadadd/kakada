import React from 'react';

const books = [
  {
    title: "DOG",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa66CA_R6a0uFTMx2Z22w0JRCfXJIBeoDu4A&s",
    price: "$200.00",
  },
  {
    title: "Cat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKh5Gbpo-MKCInw8yssYhpGxSa1tvQ-Kr4WQ&s",
    price: "$230.00",
  },
  {
    title: "PC",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJBdatWB_MTT7esBicRARirCe1A1ahIMyIPA&s",
    price: "$900.00",
  },
  {
    title: "Bag",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyXJaHvH9No6rDB1AiEXaNnB_Ms7plDEltug&s",
    price: "$85.00",
  },
];

const ProductCard = ({ title, image, price }) => (
  <div className="border border-gray-300 p-4 w-52 h-[300px] text-center shadow-md rounded-md bg-white">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <img src={image} alt={`Cover of ${title}`} className="w-full h-auto mb-2 rounded" />
    <p className="text-gray-700 font-medium">{price}</p>
    <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
      Buy Now
    </button>
  </div>
);

const BookStore = () => (
  <div className="flex flex-wrap justify-center gap-6 p-6 bg-gray-100 min-h-screen">
    {books.map((book, index) => (
      <ProductCard key={index} {...book} />
    ))}
  </div>
);

export default BookStore;
