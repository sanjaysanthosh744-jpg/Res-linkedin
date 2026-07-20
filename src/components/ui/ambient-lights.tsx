export default function AmbientLights() {
  return (
    <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden">
      <div
        className="absolute top-1/4 left-1/3 w-[600px] h-[300px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(ellipse, rgba(99,102,241,0.4) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-[400px] h-[250px] rounded-full opacity-10"
        style={{
          background:
            "radial-gradient(ellipse, rgba(139,92,246,0.4) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
    </div>
  );
}
