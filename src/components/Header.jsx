import ProgressCard from './ProgressCard';
import { GOAL_CALORIES, GOAL_WATER } from '../constants';

function Header({ calories, water, onReset }) {
  const caloriesLeft = GOAL_CALORIES - calories;
  const waterPercent = Math.min((water / GOAL_WATER) * 100, 100);
  const caloriePercent = Math.min((calories / GOAL_CALORIES) * 100, 100);

  return (
    <header className="bg-blue-600 text-white p-6 rounded-b-3xl shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">FitTrack 💪</h1>
        <button 
          onClick={onReset} 
          className="text-xs bg-blue-800 px-3 py-1 rounded-full hover:bg-blue-900"
        >
          Reset Day
        </button>
      </div>

      <div className="flex gap-4">
        <ProgressCard
          label="Calories"
          value={caloriesLeft}
          subtext="left to eat"
          percent={caloriePercent}
          icon="🔥"
        />
        <ProgressCard
          label="Water"
          value={`${water} / ${GOAL_WATER}`}
          subtext="glasses"
          percent={waterPercent}
          icon="💧"
        />
      </div>
    </header>
  );
}

export default Header;

