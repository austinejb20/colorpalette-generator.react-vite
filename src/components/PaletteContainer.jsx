import ColorBox from "./ColorBox";

export default function PaletteContainer({ colors, copiedIndex, onCopy }) {
  return (
    <> 
    <div className="palette-container">
      {colors.map((color, index) => (
        <ColorBox
          key={index}
          color={color}
          index={index}
          isCopied={copiedIndex === index}
          onCopy={onCopy}
        />
      ))}
    </div>
    </>
  );
}
