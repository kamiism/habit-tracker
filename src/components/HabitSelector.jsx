function HabitSelector({ habits, selectedHabitId, onSelect }) {
  return (
    <div className="relative inline-block">
      <select
        value={selectedHabitId || ""}
        onChange={(event) => onSelect(Number(event.target.value))}
        className="appearance-none rounded-md bg-[#212C37] border border-[#545889]/50 pl-3 pr-8 py-1.5 text-sm font-medium text-white outline-none hover:border-[#B6E8EC]/70 focus:border-[#B6E8EC] focus:ring-1 focus:ring-[#B6E8EC]/40 transition-colors cursor-pointer"
      >
        {habits.map((habit) => (
          <option key={habit.id} value={habit.id} className="bg-[#212C37] text-white py-1">
            {habit.name}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
        </svg>
      </div>
    </div>
  );
}

export default HabitSelector;