import { useState } from 'react';
import { Plus, User, Shield } from 'lucide-react';

const AddButtonDropdown = ({ onAddAdmin, onAddPractitioner }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-primary flex items-center space-x-2 px-4 py-2"
      >
        <Plus className="h-4 w-4" />
        <span>Add</span>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
            <button
              onClick={() => {
                onAddAdmin();
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors"
            >
              <Shield className="h-4 w-4 text-red-600" />
              <span className="text-gray-700">Add Admin</span>
            </button>
            <button
              onClick={() => {
                onAddPractitioner();
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors"
            >
              <User className="h-4 w-4 text-blue-600" />
              <span className="text-gray-700">Add Practitioner</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AddButtonDropdown;
