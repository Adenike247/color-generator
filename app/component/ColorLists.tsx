import React from 'react';
import SingleColor from './SingleColor';
import { nanoid } from 'nanoid';

// Type for each color object (from values.js)
export interface IColor {
  rgb: number[];
  hex: string;
  weight: number;
  type?: string;
}

// Type for the component props
interface IColorList {
  colors: IColor[];
}

const ColorList: React.FC<IColorList> = ({ colors }) => {
  return (
    <div className=" colors mt-8">
      {colors.map((color, index) => (
        <SingleColor key={nanoid()} color={color} index={index} />
      ))}
    </div>
  );
};

export default ColorList;
