import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const StatCard = ({ label, value, icon: Icon, trend, color = "blue" }) => {
  const colorMap = {
    blue: "bg-blue-50 text-blue-600 border-blue-200",
    green: "bg-green-50 text-green-600 border-green-200",
    purple: "bg-purple-50 text-purple-600 border-purple-200",
    orange: "bg-orange-50 text-orange-600 border-orange-200",
  };

  return (
    <div className={`${colorMap[color]} border rounded-lg p-6`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <h3 className="text-3xl font-bold">{value}</h3>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2 text-xs">
              {trend > 0 ? (
                <>
                  <ArrowUpRight size={14} className="text-green-600" />
                  <span className="text-green-600">+{trend}%</span>
                </>
              ) : (
                <>
                  <ArrowDownRight size={14} className="text-red-600" />
                  <span className="text-red-600">{trend}%</span>
                </>
              )}
            </div>
          )}
        </div>
        <Icon size={32} className="opacity-40" />
      </div>
    </div>
  );
};

export default StatCard;
