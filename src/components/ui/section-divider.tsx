export default function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(63,63,70,0.6), transparent)",
        }}
      />
    </div>
  );
}
