import { useState, useEffect } from "react";
import Header from "./components/Header";
import GenerateButton from "./components/GenerateButton";
import PaletteContainer from "./components/PaletteContainer";
import "./App.css";

export default function App() {
  const [colors, setColors] = useState([
    "#E1F5FE",
    "#B3E5FC",
    "#81D4FA",
    "#4FC3F7",
    "#E1F5FE",
  ]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    generatePalette();
  }, []);

  function generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  function generatePalette() {
    const newColors = [];
    for (let i = 0; i < 5; i++) {
      newColors.push(generateRandomColor());
    }
    setColors(newColors);
  }

  function copyToClipboard(hexValue, index) {
    navigator.clipboard
      .writeText(hexValue)
      .then(() => showCopySuccess(index))
      .catch((err) => alert("Clipboard error: " + err));
  }

  function showCopySuccess(index) {
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 1500);
  }

  return (
    <> 
    <div className="container">
      <Header />
      <GenerateButton onClick={generatePalette} />
      <PaletteContainer
        colors={colors}
        copiedIndex={copiedIndex}
        onCopy={copyToClipboard}
      />
    </div>
    </>
  );
}
