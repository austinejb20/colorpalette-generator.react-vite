export default function ColorBox({ color, index, isCopied, onCopy }) {
  function handleColorClick() {
    onCopy(color, index);
  }

  function handleCopyClick() {
    onCopy(color, index);
  }

  return (
    <> 
        <div className="color-box">
      <div
        className="color"
        style={{ backgroundColor: color }}
        onClick={handleColorClick}
      ></div>
      <div className="color-info">
        <span className="hex-value">{color}</span>
        <i
          className={isCopied ? "fas fa-check copy-btn" : "far fa-copy copy-btn"}
          title="copy to clipboard"
          onClick={handleCopyClick}
          style={isCopied ? { color: "#48bb78" } : {}}
        ></i>
      </div>
    </div>
    </>
  );
}