import { Check, Palette } from "lucide-react";
import React, { useState } from "react";

const ColorPicker = ({ selectedColor, OnChange }) => {
  //colors
  const colors = [
    { name: "Blue", hex: "#3b82f6" },
    { name: "Red", hex: "#ef4444" },
    { name: "Green", hex: "#10b981" },
    { name: "Purple", hex: "#8b5cf6" },
    { name: "Orange", hex: "#f59e0b" },
    { name: "Gray", hex: "#6b7280" },
    { name: "Teal", hex: "#14b8a6" },
    { name: "Pink", hex: "#ec4899" },
    { name: "Indigo", hex: "#6366f1" },
    { name: "Yellow", hex: "#eab308" },
    { name: "Black", hex: "#000000" },
    { name: "Lilac", hex: "#c084fc" },
    { name: "Coral", hex: "#fb7185" },
    { name: "Sage", hex: "#84cc16" },
    { name: "Slate", hex: "#475569" },
    { name: "Electric Blue", hex: "#22d3ee" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm font-medium text-purple-600 bg-gradient-to-br from-purple-50 to-purple-100 ring-1 ring-purple-200 hover:ring-purple-300 transition-all px-3 py-2 rounded-lg shadow-sm"
      >
        <Palette size={16} />
        <span className="max-sm:hidden">Accent</span>
      </button>
      {isOpen && (
        <div className="grid grid-cols-4 w-60 gap-2 absolute top-full left-0 right-0 p-3 mt-2 z-10 bg-white rounded-md border border-grey-200 shadow-sm">
          {colors.map((color) => (
            <div
              className="relative cursor-pointer group flex flex-col"
              onClick={() => {
                OnChange(color.hex);
                setIsOpen(false);
              }}
              key={color.hex}
            >
              <div
                className="w-12 h-12 rounded-full border-2 border-transparent group-hover:border-black/25 transition-colors"
                style={{ backgroundColor: color.hex }}
              ></div>
              {selectedColor === color.hex && (
                <div className="absolute top-0 left-0 right-0 bottom-4.5 flex items-center justify-center">
                  <Check className="size-5 text-white" />
                </div>
              )}
              <p className="text-xs text-center mt-1 text-gray-600">
                {color.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
