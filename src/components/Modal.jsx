import { useState, useEffect } from 'react';

function Modal({ isOpen, type, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setName('');
      setCalories('');
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(name, parseInt(calories));
    onClose();
  };

  if (!isOpen) return null;

  const isMeal = type === 'meal';
  const title = isMeal ? 'Add Meal 🍔' : 'Add Workout 🏃';
  const placeholder = isMeal ? 'e.g., Burger' : 'e.g., Running';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-500 mb-1">Name</label>
            <input 
              type="text" 
              placeholder={placeholder}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-blue-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Calories</label>
            <input 
              type="number" 
              placeholder="e.g., 500"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-blue-500"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-3 mt-6">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;

