import React from "react";

const ActivityFeed = ({ activities }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-4">📢 Recent Activity</h2>
      <ul className="space-y-2">
        {activities.map((activity, idx) => (
          <li
            key={idx}
            className="bg-white/10 text-white p-2 rounded-lg shadow"
          >
            {activity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityFeed;