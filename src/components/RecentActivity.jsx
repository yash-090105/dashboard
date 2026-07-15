function RecentActivity() {
  const activities = [
   "🟠 Rahul completed IT Training",
   "🟠 Priya submitted HR Profile",
   "🟠 Amit completed Security Training",
   "🟠 Sneha started onboarding",
   "🟠 Karan received laptop credentials",
  ];

  return (
    <div className="activity">
      <h2>Recent Onboarding Activity</h2>

      <ul>
        {activities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default RecentActivity;