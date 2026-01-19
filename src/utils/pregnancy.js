import { differenceInWeeks, addDays, format, differenceInDays } from 'date-fns';

export const PREGNANCY_MILESTONES = [
    { week: 4, size: "Poppy Seed", fact: "Your baby is currently a blastocyst settling into its new home." },
    { week: 8, size: "Raspberry", fact: "Webbed fingers and toes are forming. The heart is beating twice as fast as yours!" },
    { week: 12, size: "Lime", fact: "Baby can now make sucking motions and kidneys are starting to produce urine." },
    { week: 16, size: "Avocado", fact: "Baby's eyes are sensitive to light and their heart is pumping about 25 quarts of blood a day." },
    { week: 20, size: "Banana", fact: "Halfway there! Baby can now swallow and is covered in a protective coating called vernix." },
    { week: 24, size: "Corn", fact: "Lungs are starting to develop, and baby is respond to sounds with movement." },
    { week: 28, size: "Eggplant", fact: "Eyes are opening and closing, and baby is beginning to dream during sleep." },
    { week: 32, size: "Squash", fact: "Baby is practicing breathing and starting to head down for birth." },
    { week: 36, size: "Papaya", fact: "Baby is gaining about an ounce a day and getting ready for the big day." },
    { week: 40, size: "Watermelon", fact: "Full term! Your baby is ready to meet the world." }
];

export const getPregnancyInfo = (lastPeriodStart, today = new Date()) => {
    if (!lastPeriodStart) return null;

    const dueDate = addDays(new Date(lastPeriodStart), 280); // 40 weeks

    const currentWeek = differenceInWeeks(today, lastPeriodStart);
    const daysRemaining = differenceInDays(dueDate, today);

    const milestone = [...PREGNANCY_MILESTONES].reverse().find(m => m.week <= currentWeek) || PREGNANCY_MILESTONES[0];

    return {
        currentWeek,
        daysRemaining,
        dueDate: format(dueDate, 'MMMM do, yyyy'),
        babySize: milestone.size,
        fact: milestone.fact,
        progress: Math.min(Math.max(currentWeek / 40, 0), 1)
    };
};
