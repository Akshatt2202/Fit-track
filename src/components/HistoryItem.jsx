function HistoryItem({ item }) {
  const isMeal = item.type === 'meal';
  const icon = isMeal ? '🍔' : '🏃';
  const colorClass = isMeal ? 'text-orange-500' : 'text-green-500';
  const sign = isMeal ? '+' : '-';

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center border border-gray-100">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <p className="font-bold text-gray-800 capitalize">{item.name}</p>
          <p className="text-xs text-gray-400">{item.time}</p>
        </div>
      </div>
      <span className={`font-bold ${colorClass}`}>
        {sign}{item.value} cal
      </span>
    </div>
  );
}

export default HistoryItem;

