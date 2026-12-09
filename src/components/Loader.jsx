/**
 * Displays a centered spinner with an optional loading label.
 */
function Loader({ text = 'Loading...' }) {
  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="loader-spinner" />
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
}

export default Loader;
