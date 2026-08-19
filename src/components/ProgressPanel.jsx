function ProgressPanel({
  selectedHabit,
  selectedDate,
  onDateChange,
  inputValue,
  setInputValue,
  onSave,
}) {
  if (!selectedHabit) return null;

  const todayStr = new Date().toISOString().split("T")[0];
  const isToday = selectedDate === todayStr;

  return (
    <div className="rounded-lg border border-[#545889]/30 bg-[#212C37] p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#545889]/20">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white m-0">
            Log Progress
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 m-0">
            Habit: <span className="text-[#B6E8EC] font-medium">{selectedHabit.name}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="date"
            value={selectedDate || todayStr}
            onChange={(e) => onDateChange(e.target.value)}
            className="rounded-md bg-[#f33] border border-[#545889]/40 px-2.5 py-1 text-xs text-white outline-none focus:border-[#B6E8EC] transition-colors cursor-pointer"
          />

          {!isToday && (
            <button
              type="button"
              onClick={() => onDateChange(todayStr)}
              className="rounded-md bg-[#0F141C] text-[#B6E8EC] border border-[#545889]/40 px-2.5 py-1 text-xs font-medium hover:border-[#B6E8EC] transition-colors cursor-pointer"
            >
              Today
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={inputValue}
            onChange={(event) => {
              const value = event.target.value;
              if (value === "" || /^\d*\.?\d*$/.test(value)) {
                setInputValue(value);
              }
            }}
            placeholder={`Enter ${selectedHabit.unit}`}
            className="w-36 rounded-md bg-[#0F141C] border border-[#545889]/40 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-[#B6E8EC] focus:ring-1 focus:ring-[#B6E8EC]/40 transition-colors"
          />

          <span className="text-xs text-slate-400 font-medium">
            / {selectedHabit.target} {selectedHabit.unit}
          </span>
        </div>

        <button
          type="button"
          onClick={onSave}
          disabled={inputValue === ""}
          className={`rounded-md px-4 py-2 text-sm font-medium transition-all cursor-pointer ${inputValue !== ""
            ? "bg-[#A3A948] text-[#0F141C] hover:bg-[#b8be52] font-semibold"
            : "bg-[#545889]/30 text-slate-500 cursor-not-allowed"
            }`}
        >
          Save Progress
        </button>
      </div>
    </div>
  );
}

export default ProgressPanel;
