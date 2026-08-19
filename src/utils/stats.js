function getMonFirstDay(date) {
    return (date.getDay()+6)%7;
}

export function getLongestStreak(records, habit) {
    const completedDates =  records
        .filter(
            record => 
                record.habitId === habit.id &&
                record.value >= habit.target
        )
        .map(record => record.date)
        .sort();

    if(completedDates.length === 0) return 0;

    let longest = 1;
    let current = 1;

    for(let i=1;i<completedDates.length;i++) {
        const previous =  new Date(completedDates[i-1]);
        const currentDate =  new Date(completedDates[i]);

        const difference = 
            (currentDate - previous) / (1000*60*60*24);

        if(difference === 1) {
            current++;
            longest = Math.max(longest, current);
        }else{
            current = 1;
        }
    }
    return longest;
}

export function getCurrentStreak(records, habit) {
    const completedDates = records
        .filter(
            record => 
                record.habitId === habit.id &&
                record.value >= habit.target
        )
        .map(record => record.date)
        .sort();

    if(completedDates.length === 0) return 0;

    let streak = 1;

    for(let i = completedDates.length-1;i>0;i--) {
        const currentDate = new Date(`${completedDates[i]}T00:00:00Z`);
        const previousDate = new Date(`${completedDates[i-1]}T00:00:00Z`);

        const difference =
            (currentDate - previousDate) / (1000*60*60*24);
        if(difference === 1){
            streak++;
        } else {
            break;
        }
    }
    return streak;
}


export function getCompletedDays(records, habit) {
    return records.filter(
        record => 
            record.habitId === habit.id && record.value >= habit.target
    ).length;
}

export function getTrackedDays(records, habit) {
    return records.filter(
        record => record.habitId === habit.id
    ).length;
}

export function getCompletionRate(records, habit) {
    const scheduledDays = habit.days ?? [0,1,2,3,4,5,6];

    const today = new Date();
    today.setHours(0,0,0,0);

    const startDate = habit.createdAt ? new Date(`${habit.createdAt}T00:00:00`) : new Date(today.getFullYear(),0,1);

    let expectedDays = 0;

    const currentDate = new Date(startDate);

    while(currentDate <= today) {
        const dayIndex = getMonFirstDay(currentDate);

        if (scheduledDays.includes(dayIndex)) {
            expectedDays++;
        }

        currentDate.setDate(currentDate.getDate() + 1);
    }
    if(expectedDays === 0) return 0;

    const completedDates = records.filter(record => {
        if(
            record.habitId !== habit.id || record.value < habit.target
        ) {
            return false;
        }

        const recordDate = new Date(`${record.date}T00:00:00`);

        return recordDate <= today;
    }).length;

    return Math.round((completedDates/expectedDays) * 100);
}