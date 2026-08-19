function StatsGrid({ completedDays, trackedDays, completionRate, currentStreak, longestStreak }) {
  const stats = [
    {
      label: "Current Streak",
      value: `${currentStreak}`,
      unit: currentStreak === 1 ? "day" : "days",
      highlight: currentStreak > 0,
    },
    {
      label: "Longest Streak",
      value: `${longestStreak}`,
      unit: longestStreak === 1 ? "day" : "days",
      highlight: false,
    },
    {
      label: "Completion Rate",
      value: `${completionRate}%`,
      unit: "of scheduled",
      highlight: completionRate >= 70,
    },
    {
      label: "Completed Days",
      value: `${completedDays}`,
      unit: "goals met",
      highlight: false,
    },
    {
      label: "Tracked Days",
      value: `${trackedDays}`,
      unit: "total entries",
      highlight: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="rounded-lg border border-[#545889]/30 bg-[#212C37] p-3.5 flex flex-col justify-between transition-colors hover:border-[#545889]/60"
        >
          <p className="text-xs text-slate-400 font-medium tracking-wide">
            {stat.label}
          </p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span
              className={`text-2xl font-bold tracking-tight ${
                stat.highlight ? "text-[#A3A948]" : "text-white"
              }`}
            >
              {stat.value}
            </span>
            <span className="text-xs text-slate-400">
              {stat.unit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsGrid;
