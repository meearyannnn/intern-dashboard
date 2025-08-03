app.get("/api/intern", (req, res) => {
  res.json({
    name: "Aryan Singh",
    referralCode: "ARYAN2025",
    totalDonations: 15000,
  });
});

app.get("/api/leaderboard", (req, res) => {
  res.json([
    { name: "Aryan", donations: 15000 },
    { name: "Riya", donations: 12000 },
    { name: "Karan", donations: 11000 },
  ]);
});
