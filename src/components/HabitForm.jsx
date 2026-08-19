const DAYS_OF_WEEK = [
  { label: "Mon", index: 0 },
  { label: "Tue", index: 1 },
  { label: "Wed", index: 2 },
  { label: "Thu", index: 3 },
  { label: "Fri", index: 4 },
  { label: "Sat", index: 5 },
  { label: "Sun", index: 6 },
];

function HabitForm({
  newHabitName,
  setNewHabitName,
  habitTarget,
  setHabitTarget,
  habitUnit,
  setHabitUnit,
  habitDays,
  toggleHabitDay,
  onAdd,
}) {
  const isFormValid =
    newHabitName.trim() !== "" &&
    habitTarget !== "" &&
    habitUnit.trim() !== "" &&
    habitDays.length > 0;

  return (
    <div className="rounded-lg border border-[#545889]/30 bg-[#212C37] p-4 sm:p-5">
      <div className="flex items-center justify-between pb-3 border-b border-[#545889]/20">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white m-0">
            Create New Habit
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 m-0">
            Define your daily or weekly target and schedule
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-6 flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-300">
            Habit Name
          </label>
          <input
            type="text"
            value={newHabitName}
            onChange={(event) => setNewHabitName(event.target.value)}
            placeholder="e.g. Morning Run, Reading, Deep Work"
            className="w-full rounded-md bg-[#0F141C] border border-[#545889]/40 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-[#B6E8EC] focus:ring-1 focus:ring-[#B6E8EC]/40 transition-colors"
          />
        </div>

        <div className="sm:col-span-3 flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-300">
            Target
          </label>
          <input
            type="text"
            inputMode="decimal"
            value={habitTarget}
            onChange={(event) => {
              const value = event.target.value;
              if (value === "" || /^\d*\.?\d*$/.test(value)) {
                setHabitTarget(value);
              }
            }}
            placeholder="e.g. 30"
            className="w-full rounded-md bg-[#0F141C] border border-[#545889]/40 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-[#B6E8EC] focus:ring-1 focus:ring-[#B6E8EC]/40 transition-colors"
          />
        </div>

        <div className="sm:col-span-3 flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-300">
            Unit
          </label>
          <input
            type="text"
            value={habitUnit}
            onChange={(event) => setHabitUnit(event.target.value)}
            placeholder="e.g. mins, pages"
            className="w-full rounded-md bg-[#0F141C] border border-[#545889]/40 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-[#B6E8EC] focus:ring-1 focus:ring-[#B6E8EC]/40 transition-colors"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#545889]/20">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-slate-300">
            Active Schedule
          </span>
          <div className="flex flex-wrap gap-1.5">
            {DAYS_OF_WEEK.map(({ label, index }) => {
              const isSelected = habitDays.includes(index);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => toggleHabitDay(index)}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#A3A948] text-[#0F141C] shadow-sm font-semibold"
                      : "bg-[#0F141C] text-slate-400 border border-[#545889]/40 hover:text-slate-200"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="self-end sm:self-end">
          <button
            type="button"
            onClick={onAdd}
            disabled={!isFormValid}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
              isFormValid
                ? "bg-[#A3A948] text-[#0F141C] hover:bg-[#b8be52] font-semibold"
                : "bg-[#545889]/30 text-slate-500 cursor-not-allowed"
            }`}
          >
            Add Habit
          </button>
        </div>
      </div>
    </div>
  );
}

export default HabitForm;
