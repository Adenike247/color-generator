'use client';
import Form from './component/Form';
import ColorLists from './component/ColorLists';
import Values from 'values.js';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import SingleColor from './component/SingleColor';

interface IColor {
  hex: string;
  weight: number;
  rgb: number[];
  type?: string;
}

export default function Home() {
   const [colors, setColors] = useState<IColor[]>(new Values('#f15025').all(10));
  const [currentColor, setCurrentColor] = useState<string>('#f15025'); // Add this state
  // ✅ Accept new color from form
  const addColor = (color: string) => {
    try {
      const newColors = new Values(color).all(10); // create shades/tints
      setColors(newColors);
      toast.success('Colors generated!');
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Something went wrong');
      }
    }
  };
  const handleColorSelect = (hexColor: string) => {
    setCurrentColor(`#${hexColor}`);
  };
  return (
 // In your Home component's return statement, if you're mapping directly:
<div className="p-6">
  <Form addColor={addColor} currentColor={currentColor} setCurrentColor={setCurrentColor} />
  <div className="colors">
    {colors.map((color, index) => (
      <SingleColor
        key={index} 
        index={index} 
        color={color} 
        onColorSelect={handleColorSelect}
      />
    ))}
  </div>
  <ToastContainer position="top-center" />
</div>
  );
}
