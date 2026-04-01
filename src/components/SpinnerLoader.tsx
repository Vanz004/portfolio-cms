export function SpinnerLoader() {
  return (
    <div className="spinner-wrapper">
      <div className="spinner">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} />
        ))}
      </div>
    </div>
  );
}
