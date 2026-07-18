export default function GenerateButton({ onClick }) {
  return (
    <> 
    <button id="generate-btn" onClick={onClick}>
      <i className="fas fa-sync-alt"></i>
      Generate Palette
    </button>
    </>
  );
}
