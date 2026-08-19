function Header({ habitCount }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#545889]/30">
      <div>
        <div className="flex items-center gap-3">
          <div className="h-3.5 w-3.5 rounded bg-[#A3A948]" />
          <h1 className="text-xl font-bold tracking-tight text-white m-0">
            Habit Tracker
          </h1>
        </div>
        <p className="text-xs text-[#B6E8EC]/70 mt-1 m-0">
          A GitHub Themed Habit Tracker
        </p>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto">
        <div className="text-xs text-slate-400 bg-[#212C37] px-3 py-1.5 rounded-md border border-[#545889]/40">
          <span className="text-white font-medium">{habitCount}</span> {habitCount === 1 ? 'Habit' : 'Habits'} Active
        </div>
      </div>
    </header>
  );
}

export default Header;
