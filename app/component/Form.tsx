'use client';
import React, { useState } from 'react';

interface IAddColor {
  addColor: (color: string) => void; // function takes a color string and returns void
}

const Form: React.FC<IAddColor> = ({ addColor }) => {
  const [color, setColor] = useState<string>(''); // base color as string

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addColor(color);
  };

  return (
       <section className='container'>
      <h4>color generator</h4>
      <form className='color-form' onSubmit={handleSubmit}>
        <input
          type='color'
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <input
          type='text'
          value={color}
          onChange={(e) => setColor(e.target.value)}
          placeholder='#f15025'
        />
        <button className='btn' type='submit' style={{ background: color }}>
          submit
        </button>
      </form>
    </section>
  );
};

export default Form;
