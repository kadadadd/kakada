import React from 'react';

const books = [
  {
    title: "GOG ",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa66CA_R6a0uFTMx2Z22w0JRCfXJIBeoDu4A&s", // Replace with actual URL or import
    price: "$200.00",
  },
  {
    title: "Cat",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKh5Gbpo-MKCInw8yssYhpGxSa1tvQ-Kr4WQ&s", // Replace with actual URL or import
    price: "$230.00",
  },
  {
    title: "PC ",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJBdatWB_MTT7esBicRARirCe1A1ahIMyIPA&s", // Replace with actual URL or import
    price: "$900.00",
  },
  {
    title: "Bag",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyXJaHvH9No6rDB1AiEXaNnB_Ms7plDEltug&s", // Replace with actual URL or import
    price: "$85.00",
  },
];

const BookCard = ({ title, image, price }) => (
  <div style={styles.card}>
    <h3>{title}</h3>
    <img src={image} alt={title} style={styles.image} />
    <p>{price}</p>
    <button style={styles.button}>Buy Now</button>
  </div>
);

const BookStore = () => (
  <div style={styles.container}>
    {books.map((book, index) => (
      <BookCard key={index} {...book} />
    ))}
  </div>
);

const styles = {
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
  },
  card: {
    border: '1px solid #ccc',
    padding: '15px',
    width: '200px',
    textAlign: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  image: {
    width: '100%',
    height: 'auto',
  },
  button: {
    marginTop: '10px',
    backgroundColor: 'green',
    color: 'white',
    border: 'none',
    padding: '10px',
    cursor: 'pointer',
  },
};

export default BookStore;
