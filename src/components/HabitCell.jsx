import { getIntensityClass } from "../utils/habitUtils";

function HabitCell({ date, intensity, tooltip, isSelected, onClick, isScheduled }) {
  if (date === null) {
    return <div className="h-3 w-3" />;
  }

  return (
    <div
      className={`
        h-3 w-3 rounded-[2px] transition-all cursor-pointer
        ${getIntensityClass(intensity)}
        ${!isScheduled ? "opacity-30" : "hover:scale-110"}
        ${isSelected ? "ring-2 ring-[#B6E8EC] ring-offset-1 ring-offset-[#212C37] z-10" : ""}
      `}
      title={tooltip}
      onClick={onClick}
    />
  );
}

export default HabitCell;