export function formatDate(date) {
    return date.toISOString().split("T")[0];
}

export function getIntensity(value, target) {
    const progress = Math.min(value / target, 1);

    if (progress === 0) {
        return 0;
    } else if (progress <= 0.25) {
        return 0.25;
    } else if (progress <= 0.50) {
        return 0.50;
    } else if (progress <= 0.75) {
        return 0.75;
    } else {
        return 1;
    }
}

export function getIntensityClass(intensity) {
    if (intensity === 0) {
        return "bg-[#212C37] border border-[#545889]/30";
    } else if (intensity === 0.25) {
        return "bg-[#A3A948]/30 border border-[#A3A948]/20";
    } else if (intensity === 0.5) {
        return "bg-[#A3A948]/55 border border-[#A3A948]/30";
    } else if (intensity === 0.75) {
        return "bg-[#A3A948]/80 border border-[#A3A948]/40";
    } else {
        return "bg-[#A3A948] border border-[#A3A948]";
    }
}