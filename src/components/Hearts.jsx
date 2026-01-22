export default function Hearts() {
  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="heart"
          style={{
            left: Math.random() * 100 + "vw",
            animationDelay: Math.random() * 6 + "s",
          }}
        >
          ❤️
        </div>
      ))}
    </>
  );
}
