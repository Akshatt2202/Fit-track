function ActionButtons({ onAddMeal, onAddWorkout, onAddWater }) {
  return (
    <div className="px-6 -mt-6">
      <div className="bg-white rounded-2xl shadow-sm p-4 flex justify-between">
        <button 
          onClick={onAddMeal}
          className="flex flex-col items-center gap-1 w-1/3 border-r border-gray-100 hover:bg-gray-50"
        >
          <div className="text-2xl bg-orange-100 w-10 h-10 rounded-full flex items-center justify-center">🍔</div>
          <span className="text-xs font-bold text-gray-600">Add Meal</span>
        </button>

        <button 
          onClick={onAddWorkout}
          className="flex flex-col items-center gap-1 w-1/3 border-r border-gray-100 hover:bg-gray-50"
        >
          <div className="text-2xl bg-red-100 w-10 h-10 rounded-full flex items-center justify-center">🏃</div>
          <span className="text-xs font-bold text-gray-600">Add Workout</span>
        </button>

        <button 
          onClick={onAddWater}
          className="flex flex-col items-center gap-1 w-1/3 hover:bg-gray-50"
        >
          <div className="text-2xl bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center">💧</div>
          <span className="text-xs font-bold text-gray-600">Add Water</span>
        </button>
      </div>
    </div>
  );
}

export default ActionButtons;

