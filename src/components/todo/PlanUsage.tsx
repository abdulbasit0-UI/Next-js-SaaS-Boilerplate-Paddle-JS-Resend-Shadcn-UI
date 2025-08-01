// src/components/todo/PlanUsage.tsx
export default function PlanUsage({ current, max }: { current: number; max: number }) {
    const percent = (current / max) * 100;
  
    return (
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Usage: {current} / {max} todos</span>
          <span>{percent.toFixed(0)}%</span>
        </div>
        <div className="h-2 w-full bg-gray-200 rounded-full mt-1">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              percent > 90 ? 'bg-red-500' :
              percent > 70 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  }