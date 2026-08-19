import { useEffect, useState } from 'react';
import Header from './components/Header';
import StatsGrid from './components/StatsGrid';
import HabitForm from './components/HabitForm';
import HabitSelector from './components/HabitSelector';
import HabitGrid from './components/HabitGrid';
import ProgressPanel from './components/ProgressPanel';
import EmptyState from './components/EmptyState';
import { habits as initialHabits, records as initialRecords } from "./data/habits";
import { getCompletedDays, getCompletionRate, getCurrentStreak, getLongestStreak, getTrackedDays } from './utils/stats';

function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

function App() {
  const [selectedHabitId, setSelectedHabitId] = useState(1);
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");
    return savedHabits ? JSON.parse(savedHabits) : initialHabits;
  });

  const [newHabitName, setNewHabitName] = useState("");
  const [habitTarget, setHabitTarget] = useState("");
  const [habitUnit, setHabitUnit] = useState("");
  const [habitDays, setHabitDays] = useState([0, 1, 2, 3, 4, 5, 6]);

  const selectedHabit = habits.find(
    habit => habit.id === selectedHabitId
  );

  const [selectedDate, setSelectedDate] = useState(() => getTodayString());

  const [records, setRecords] = useState(() => {
    const savedRecords = localStorage.getItem("records");
    return savedRecords ? JSON.parse(savedRecords) : initialRecords;
  });

  const [inputValue, setInputValue] = useState(() => {
    const today = getTodayString();
    const savedRecords = localStorage.getItem("records");
    const parsedRecords = savedRecords ? JSON.parse(savedRecords) : initialRecords;
    const existing = parsedRecords.find(
      r => r.date === today && r.habitId === 1
    );
    return existing ? String(existing.value) : "";
  });

  const completedDays = selectedHabit ? getCompletedDays(records, selectedHabit) : 0;
  const trackedDays = selectedHabit ? getTrackedDays(records, selectedHabit) : 0;
  const completionRate = selectedHabit ? getCompletionRate(records, selectedHabit) : 0;
  const currentStreak = selectedHabit ? getCurrentStreak(records, selectedHabit) : 0;
  const longestStreak = selectedHabit ? getLongestStreak(records, selectedHabit) : 0;

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("records", JSON.stringify(records));
  }, [records]);

  function addHabit() {
    if (
      newHabitName.trim() === "" || habitTarget === "" || habitUnit.trim() === ""
    ) {
      return;
    }

    const newId = Math.max(...habits.map(habit => habit.id), 0) + 1;

    const newHabit = {
      id: newId,
      name: newHabitName.trim(),
      target: Number(habitTarget),
      unit: habitUnit.trim(),
      days: habitDays,
      createdAt: getTodayString()
    };

    setHabits([...habits, newHabit]);

    setNewHabitName("");
    setHabitTarget("");
    setHabitUnit("");

    setSelectedHabitId(newId);
    syncInputValue(selectedDate, newId, records);
  }

  function syncInputValue(dateStr, habitId, currentRecords) {
    const existing = currentRecords.find(
      record => record.date === dateStr && record.habitId === habitId
    );
    setInputValue(existing ? String(existing.value) : "");
  }

  function saveHandle() {
    if (!selectedDate || inputValue === "" || !selectedHabit) return;

    const value = Number(inputValue);
    const existingRecord = records.find(
      record =>
        record.date === selectedDate &&
        record.habitId === selectedHabit.id
    );

    if (existingRecord) {
      const updateRecords = records.map(record =>
        record.date === selectedDate &&
        record.habitId === selectedHabit.id ? { ...record, value: value } : record
      );

      setRecords(updateRecords);
    } else {
      const newRecord = {
        date: selectedDate,
        value: value,
        habitId: selectedHabit.id
      };
      setRecords([...records, newRecord]);
    }
  }

  function deleteHabit() {
    if (!selectedHabit) return;

    const updatedHabits = habits.filter(
      habit => habit.id !== selectedHabit.id
    );

    const updatedRecords = records.filter(
      record => record.habitId !== selectedHabit.id
    );

    setHabits(updatedHabits);
    setRecords(updatedRecords);

    if (updatedHabits.length > 0) {
      const nextHabitId = updatedHabits[0].id;
      setSelectedHabitId(nextHabitId);
      syncInputValue(selectedDate, nextHabitId, updatedRecords);
    } else {
      setSelectedHabitId(null);
      setInputValue("");
    }
  }

  function toggleHabitDay(dayIndex) {
    setHabitDays(currentDays => 
      currentDays.includes(dayIndex) ? currentDays.filter(day => day !== dayIndex) : [...currentDays, dayIndex]
    );
  }

  function handleDateSelect(dateStr) {
    setSelectedDate(dateStr);
    if (selectedHabit) {
      syncInputValue(dateStr, selectedHabit.id, records);
    }
  }

  return (
    <main className="min-h-screen bg-[#0F141C] text-slate-200 py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <Header habitCount={habits.length} />

        <HabitForm
          newHabitName={newHabitName}
          setNewHabitName={setNewHabitName}
          habitTarget={habitTarget}
          setHabitTarget={setHabitTarget}
          habitUnit={habitUnit}
          setHabitUnit={setHabitUnit}
          habitDays={habitDays}
          toggleHabitDay={toggleHabitDay}
          onAdd={addHabit}
        />

        {habits.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* Habit Selection & Actions Bar */}
            <div className="rounded-lg border border-[#545889]/30 bg-[#212C37] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Select Habit:
                </span>
                <HabitSelector
                  habits={habits}
                  selectedHabitId={selectedHabitId}
                  onSelect={(id) => {
                    setSelectedHabitId(id);
                    syncInputValue(selectedDate, id, records);
                  }}
                />
              </div>

              {selectedHabit && (
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <div className="text-xs text-[#B6E8EC] bg-[#0F141C] px-3 py-1.5 rounded border border-[#545889]/40">
                    Target: <span className="font-semibold">{selectedHabit.target} {selectedHabit.unit}</span>
                  </div>
                  <button
                    type="button"
                    onClick={deleteHabit}
                    className="rounded-md bg-[#FC3A51]/10 text-[#FC3A51] border border-[#FC3A51]/30 px-3 py-1.5 text-xs font-medium hover:bg-[#FC3A51] hover:text-white transition-colors cursor-pointer"
                  >
                    Delete Habit
                  </button>
                </div>
              )}
            </div>

            {/* Performance Stats */}
            <StatsGrid
              completedDays={completedDays}
              trackedDays={trackedDays}
              completionRate={completionRate}
              currentStreak={currentStreak}
              longestStreak={longestStreak}
            />

            {/* Selected Date Progress Editor (Always available with date switcher & today shortcut) */}
            {selectedHabit && (
              <ProgressPanel
                selectedHabit={selectedHabit}
                selectedDate={selectedDate}
                onDateChange={handleDateSelect}
                inputValue={inputValue}
                setInputValue={setInputValue}
                onSave={saveHandle}
              />
            )}

            {/* Contribution Calendar Grid */}
            <HabitGrid
              habit={selectedHabit}
              records={records}
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
            />
          </>
        )}
      </div>
    </main>
  );
}

export default App;
