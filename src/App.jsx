import { useState } from 'react';
import './App.css';

function App() {
  // Goals for the day
  const GOAL_WATER = 10;

  // State - all the data we need to track
  const [goalCalories, setGoalCalories] = useState(2500); // Daily calorie goal
  const [startingCalories, setStartingCalories] = useState(0); // Starting calories for the day
  const [calories, setCalories] = useState(0); // Calories added/removed during the day
  const [water, setWater] = useState(0);
  const [history, setHistory] = useState([]);
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('meal'); // 'meal' or 'workout'
  const [inputName, setInputName] = useState('');
  const [inputCalories, setInputCalories] = useState('');
  
  // Reset modal state
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetCalorieGoal, setResetCalorieGoal] = useState('');
  const [resetStartingCalories, setResetStartingCalories] = useState('');
  
  // Quick starting calories input
  const [quickStartInput, setQuickStartInput] = useState('');

  // Functions
  const addWater = () => {
    if (water < GOAL_WATER) {
      setWater(water + 1);
    }
  };

  const resetDay = () => {
    setShowResetModal(true);
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    const newGoal = parseInt(resetCalorieGoal);
    const newStarting = parseInt(resetStartingCalories) || 0;
    if (!isNaN(newGoal) && newGoal > 0) {
      setGoalCalories(newGoal);
      setStartingCalories(newStarting);
      setCalories(0);
      setWater(0);
      setHistory([]);
      setShowResetModal(false);
      setResetCalorieGoal('');
      setResetStartingCalories('');
    }
  };

  const cancelReset = () => {
    setShowResetModal(false);
    setResetCalorieGoal('');
    setResetStartingCalories('');
  };

  const setQuickStart = () => {
    const startValue = parseInt(quickStartInput);
    if (!isNaN(startValue) && startValue >= 0) {
      setStartingCalories(startValue);
      setQuickStartInput('');
    }
  };

  const openMealModal = () => {
    setModalType('meal');
    setShowModal(true);
  };

  const openWorkoutModal = () => {
    setModalType('workout');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setInputName('');
    setInputCalories('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const caloriesNum = parseInt(inputCalories);
    if (isNaN(caloriesNum)) return;

    // Create new history item
    const newItem = {
      id: Date.now(),
      name: inputName,
      calories: caloriesNum,
      type: modalType,
      time: new Date().toLocaleTimeString()
    };

    // Update calories
    if (modalType === 'meal') {
      setCalories(calories + caloriesNum);
    } else {
      setCalories(calories - caloriesNum); // Workout burns calories
    }

    // Add to history
    setHistory([newItem, ...history]);
    
    // Close modal
    closeModal();
  };

  // Calculate total calories consumed (starting + added)
  const totalCalories = startingCalories + calories;
  
  // Calculate percentages for progress bars
  const caloriesPercent = Math.min((totalCalories / goalCalories) * 100, 100);
  const waterPercent = Math.min((water / GOAL_WATER) * 100, 100);
  const caloriesLeft = goalCalories - totalCalories;

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <h1>FitTrack 💪</h1>
          <button className="reset-btn" onClick={resetDay}>Reset Day</button>
        </div>

        {/* Quick Starting Calories Input */}
        <div className="quick-start-section">
          <label className="quick-start-label">Starting Calories:</label>
          <div className="quick-start-input-group">
            <input
              type="number"
              className="quick-start-input"
              placeholder="e.g., 500"
              value={quickStartInput}
              onChange={(e) => setQuickStartInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && setQuickStart()}
            />
            <button 
              type="button" 
              className="quick-start-btn"
              onClick={setQuickStart}
            >
              Set
            </button>
          </div>
          {startingCalories > 0 && (
            <span className="current-start">Current: {startingCalories} cal</span>
          )}
        </div>

        {/* Progress Cards */}
        <div className="cards">
          <div className="card">
            <div className="card-info">
              <p className="card-label">Calories</p>
              <h2 className="card-value">{caloriesLeft}</h2>
              <p className="card-subtext">left to eat</p>
            </div>
            <div className="progress-circle">
              <div 
                className="progress-fill" 
                style={{ 
                  background: `conic-gradient(#4CAF50 ${caloriesPercent}%, #e0e0e0 0)` 
                }}
              >
                <div className="progress-inner">🔥</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-info">
              <p className="card-label">Water</p>
              <h2 className="card-value">{water} / {GOAL_WATER}</h2>
              <p className="card-subtext">glasses</p>
            </div>
            <div className="progress-circle">
              <div 
                className="progress-fill" 
                style={{ 
                  background: `conic-gradient(#2196F3 ${waterPercent}%, #e0e0e0 0)` 
                }}
              >
                <div className="progress-inner">💧</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Action Buttons */}
      <div className="actions">
        <button className="action-btn" onClick={openMealModal}>
          <div className="action-icon meal-icon">🍔</div>
          <span>Add Meal</span>
        </button>
        <button className="action-btn" onClick={openWorkoutModal}>
          <div className="action-icon workout-icon">🏃</div>
          <span>Add Workout</span>
        </button>
        <button className="action-btn" onClick={addWater}>
          <div className="action-icon water-icon">💧</div>
          <span>Add Water</span>
        </button>
      </div>

      {/* History List */}
      <div className="history">
        <h3>Today's Logs</h3>
        {history.length === 0 ? (
          <p className="empty-message">No activity yet. Start tracking!</p>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-left">
                  <span className="history-icon">{item.type === 'meal' ? '🍔' : '🏃'}</span>
                  <div>
                    <p className="history-name">{item.name}</p>
                    <p className="history-time">{item.time}</p>
                  </div>
                </div>
                <span className={`history-calories ${item.type === 'meal' ? 'meal-cal' : 'workout-cal'}`}>
                  {item.type === 'meal' ? '+' : '-'}{item.calories} cal
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Meal/Workout Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add {modalType === 'meal' ? 'Meal 🍔' : 'Workout 🏃'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  placeholder={modalType === 'meal' ? 'e.g., Burger' : 'e.g., Running'}
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Calories</label>
                <input
                  type="number"
                  placeholder="e.g., 500"
                  value={inputCalories}
                  onChange={(e) => setInputCalories(e.target.value)}
                  required
                />
              </div>
              <div className="modal-buttons">
                <button type="button" className="btn-cancel" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Day Modal */}
      {showResetModal && (
        <div className="modal-overlay" onClick={cancelReset}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Reset Day 🔄</h2>
            <p style={{ marginBottom: '20px', color: '#666', fontSize: '14px' }}>
              Set your daily calorie goal and starting calories
            </p>
            <form onSubmit={handleResetSubmit}>
              <div className="form-group">
                <label>Daily Calorie Goal</label>
                <input
                  type="number"
                  placeholder="e.g., 2500"
                  value={resetCalorieGoal}
                  onChange={(e) => setResetCalorieGoal(e.target.value)}
                  required
                  min="1"
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label>Starting Calories (optional)</label>
                <input
                  type="number"
                  placeholder="e.g., 500 (calories already consumed)"
                  value={resetStartingCalories}
                  onChange={(e) => setResetStartingCalories(e.target.value)}
                  min="0"
                />
                <p style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                  If you've already eaten, enter those calories here
                </p>
              </div>
              <div className="modal-buttons">
                <button type="button" className="btn-cancel" onClick={cancelReset}>
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  Reset Day
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
