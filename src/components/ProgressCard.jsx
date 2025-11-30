function ProgressCard({ label, value, subtext, percent, icon }) {
  return (
    <div className="flex-1 bg-white/20 backdrop-blur rounded-2xl p-4 flex items-center justify-between">
      <div>
        <p className="text-blue-100 text-xs font-bold uppercase">{label}</p>
        <h2 className="text-3xl font-bold">{value}</h2>
        <p className="text-xs text-blue-100">{subtext}</p>
      </div>
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center border-4 border-blue-400"
        style={{ background: `conic-gradient(white ${percent}%, transparent 0)` }}
      >
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
          <span className="text-lg">{icon}</span>
        </div>
      </div>
    </div>
  );
}

export default ProgressCard;

