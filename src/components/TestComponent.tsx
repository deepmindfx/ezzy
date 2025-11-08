import React from 'react';

const TestComponent: React.FC = () => {
  return (
    <div className="bg-[#5FAE45] text-white p-4 rounded-lg shadow-lg m-4">
      <h2 className="text-xl font-bold mb-2">Tailwind CSS Test</h2>
      <p className="text-green-100">
        If you can see this styled component, Tailwind CSS is working properly!
      </p>
      <button className="bg-white text-[#5FAE45] px-4 py-2 rounded mt-2 hover:bg-gray-100 transition-colors">
        Test Button
      </button>
    </div>
  );
};

export default TestComponent;
