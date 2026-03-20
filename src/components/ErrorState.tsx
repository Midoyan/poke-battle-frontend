function ErrorState({ message }: { message: string }) {
  return (
    <div className="error-text">
      <strong>Something went wrong:</strong> {message}
    </div>
  );
}

export default ErrorState;
