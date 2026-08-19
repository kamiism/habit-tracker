export function generateGridYear(year) {
    const weeks = [];
    const firstWeek = [];
    let date = new Date(`${year}-01-01`);

    const pos = (date.getDate() + 6) % 7;

    for (let i = 0; i < pos; i++) {
        firstWeek.push(null);
    }
    for (let i = 0; i < 7 - pos; i++) {
        firstWeek.push(new Date(date));
        date.setDate(date.getDate() + 1);
    }

    weeks.push(firstWeek);
    while (date.getFullYear() === year) {
        const week = [];
        while (week.length < 7 && date.getFullYear() === year) {
            week.push(new Date(date));
            date.setDate(date.getDate() + 1);
        }
        weeks.push(week);
    }
    return weeks;
}