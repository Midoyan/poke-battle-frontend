function LoadingState({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="centered-state">
      <div>
        <h2>{message}</h2>
        <p className="muted">Please wait a moment.</p>
      </div>
    </div>
  );
}

export default LoadingState;
