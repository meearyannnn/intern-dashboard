import React, { useState } from "react";
import { toast } from "react-toastify";

const Profile = ({ user }) => {
  const [name, setName] = useState(user.name);
  const [contact, setContact] = useState(user.contact);

  const copyCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    toast.success("Referral code copied!");
  };

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">🙋‍♂️ Profile</h2>
      <div className="space-y-4">
        <input
          className="bg-white/10 backdrop-blur-md p-2 rounded w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="bg-white/10 backdrop-blur-md p-2 rounded w-full"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
        <div className="flex items-center gap-2">
          <span className="text-lg">Referral Code: {user.referralCode}</span>
          <button
            onClick={copyCode}
            className="bg-blue-500 px-2 py-1 rounded hover:bg-blue-600"
          >
            Copy
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
