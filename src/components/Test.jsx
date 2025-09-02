import React, { useState } from 'react';

function Test3() {
  const [inputValue, setInputValue] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setName(inputValue);
    setInputValue(""); // Optional: Clear input after submit
    alert("Save success");
  };

  return (
    <div className='container'>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name" className='form-label'>Name :</label>
        <input
          id="name"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder='Enter your name...!'
          className='form-control'
        />
        <button type="submit" className='btn btn-success'>Save</button>
      </form>
      <h1>{name}</h1>
    </div>
  );
}

export default Test3;