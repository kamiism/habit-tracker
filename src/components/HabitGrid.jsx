import { generateGridYear } from "../utils/calendar";
import { formatDate, getIntensity } from '../utils/habitUtils';
import HabitCell from './HabitCell';

function HabitGrid({ habit, records, selectedDate, onDateSelect }) {
  if (!habit) {
    return null;
  }

  const weeks = generateGridYear(2026);

  return (
    <div className="rounded-lg border border-[#545889]/30 bg-[#212C37] p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#545889]/20">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white m-0">
            2026 Activity
          </h2>
          <p className="text-xs text-slate-400 mt-0.5 m-0">
            Target: <span className="text-[#B6E8EC] font-medium">{habit.target} {habit.unit}</span> per scheduled day
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-400 self-end sm:self-auto">
          <span>Less</span>
          <div className="h-2.5 w-2.5 rounded-[2px] bg-[#212C37] border border-[#545889]/40" />
          <div className="h-2.5 w-2.5 rounded-[2px] bg-[#A3A948]/30 border border-[#A3A948]/20" />
          <div className="h-2.5 w-2.5 rounded-[2px] bg-[#A3A948]/55 border border-[#A3A948]/30" />
          <div className="h-2.5 w-2.5 rounded-[2px] bg-[#A3A948]/80 border border-[#A3A948]/40" />
          <div className="h-2.5 w-2.5 rounded-[2px] bg-[#A3A948]" />
          <span>More</span>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto custom-scrollbar pb-2">
        <div className="min-w-[760px]">
          {/* Month Labels */}
          <div className="flex gap-1 ml-7 mb-2">
            {weeks.map((week, weekIndex) => {
              const monthStart = week.find(
                (date) => date instanceof Date && date.getDate() === 1
              );

              const monthName = monthStart
                ? monthStart.toLocaleString("en-US", { month: "short" })
                : "";

              return (
                <div
                  key={weekIndex}
                  className="w-3 text-[10px] font-medium text-slate-400 overflow-visible whitespace-nowrap"
                >
                  {monthName}
                </div>
              );
            })}
          </div>

          {/* Days Grid with Weekday Labels */}
          <div className="flex gap-2">
            <div className="flex flex-col gap-1 text-[10px] font-medium text-slate-400 pr-1 select-none">
              {["Mon", "", "Wed", "", "Fri", "", ""].map((label, index) => (
                <div key={index} className="h-3 leading-3 flex items-center">
                  {label}
                </div>
              ))}
            </div>

            <div className="flex gap-1">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((date, dayIndex) => {
                    const dateString = date ? formatDate(date) : null;
                    const monFirstDay = date ? (date.getDate() + 6) % 7 : null;
                    const scheduledDays = habit.days ?? [0, 1, 2, 3, 4, 5, 6];
                    const isScheduled = date ? scheduledDays.includes(monFirstDay) : false;
                    const isSelected = dateString === selectedDate;
                    const record = date
                      ? records.find(
                          (record) =>
                            record.date === dateString &&
                            record.habitId === habit.id
                        )
                      : null;

                    const intensity = record
                      ? getIntensity(record.value, habit.target)
                      : 0;
                    const percentage = record
                      ? Math.min(
                          Math.round((record.value / habit.target) * 100),
                          100
                        )
                      : 0;
                    const tooltip = record
                      ? `${date.toDateString()} | ${record.value}/${habit.target} ${habit.unit} | ${percentage}% complete`
                      : date
                      ? `${date.toDateString()} | No Activity`
                      : "";

                    return (
                      <HabitCell
                        key={dayIndex}
                        date={date}
                        intensity={intensity}
                        tooltip={tooltip}
                        isSelected={isSelected}
                        isScheduled={isScheduled}
                        onClick={() => dateString && onDateSelect(dateString)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HabitGrid;