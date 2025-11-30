import HistoryItem from './HistoryItem';

function HistoryList({ history }) {
  if (history.length === 0) {
    return (
      <div className="px-6 mt-6">
        <h3 className="font-bold text-gray-700 mb-4">Today's Logs</h3>
        <p className="text-center text-gray-400 py-4 bg-white rounded-xl">
          No activity yet. Start tracking!
        </p>
      </div>
    );
  }

  return (
    <div className="px-6 mt-6">
      <h3 className="font-bold text-gray-700 mb-4">Today's Logs</h3>
      <div className="space-y-3">
        {history.map((item) => (
          <HistoryItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default HistoryList;

