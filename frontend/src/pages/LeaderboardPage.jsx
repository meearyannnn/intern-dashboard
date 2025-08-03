import React from 'react';

const LeaderboardPage = () => {
  const topInterns = [
    { name: "Aryan Singh", donations: 1500 },
    { name: "Isha Sharma", donations: 900 },
    { name: "Rahul Verma", donations: 400 },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-arcade p-10">
      <h1 className="text-4xl text-center text-[var(--accent)] mb-8">🏆 Leaderboard</h1>
      <div className="max-w-xl mx-auto space-y-4">
        {topInterns.map((intern, idx) => (
          <div key={idx} className="bg-gray-900 p-4 rounded-lg flex justify-between items-center">
            <span>{idx + 1}. {intern.name}</span>
            <span>₹{intern.donations}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaderboardPage;
