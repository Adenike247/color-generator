'use client';
import React from 'react';

interface IAddColor {
  addColor: (color: string) => void; // function takes a color string and returns void
  currentColor:string;
 setCurrentColor: (color: string) => void; 
}

const Form: React.FC<IAddColor> = ({ addColor,currentColor,setCurrentColor }) => {

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addColor(currentColor);
  };

  return (
       <section className='container'>
      <h4>color generator</h4>
      <form className='color-form' onSubmit={handleSubmit}>
        <input
          type='color'
          value={currentColor}
          onChange={(e) => setCurrentColor(e.target.value)}
        />
        <input
          type='text'
          value={currentColor}
          onChange={(e) => setCurrentColor(e.target.value)}
          placeholder='#f15025'
        />
        <button className='btn' type='submit' style={{ background: currentColor }}>
          submit
        </button>
      </form>
    </section>
  );
};

export default Form;
