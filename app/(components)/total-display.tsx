'use client';

interface TotalDisplayProps {
  total: number;
}

const TotalDisplay: React.FC<TotalDisplayProps> = ({ total }) => {
  return (
    <div className="p-4 mt-4 bg-gray-100 rounded-lg">
      <h2 className="text-2xl font-bold">Total: ${total.toFixed(2)}</h2>
    </div>
  );
};

export default TotalDisplay;
