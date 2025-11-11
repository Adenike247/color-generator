'use client';
import Form from './component/Form';
import ColorLists from './component/ColorLists';
import Values from 'values.js';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';

interface IColor {
  hex: string;
  weight: number;
  rgb: number[];
  type?: string;
}

export default function Home() {
  const [colors, setColors] = useState<IColor[]>(new Values('#f15025').all(10)); // initial color shades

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

  return (
    <div className="p-6">
      <Form addColor={addColor} />
      <ColorLists colors={colors} />
      <ToastContainer position="top-right" />
    </div>
  );
}
