export const CYCLE_SYNCING_DATA = {
    menstrual: {
        label: "Menstrual Phase",
        days: "Days 1-5",
        shortDesc: "Your period is here. Estrogen and progesterone are at their lowest.",
        longDesc: "This phase begins on the first day of your period. The lining of the uterus (endometrium) sheds when a pregnancy hasn't occurred. It's normally a time of lower energy as your hormones are at their baseline levels.",
        nutrition: "Iron-rich foods (spinach, lentils), warming soups, herbal teas.",
        exercise: "Gentle yoga, walking, stretching. Focus on restorative movements.",
        energy: "Low. Rest is productive right now.",
        hormones: { estrogen: "Lowest", progesterone: "Lowest", lh: "Low", fsh: "Mid-Range" },
        commonExperiences: [
            "Cramps or lower back pain",
            "Lower energy levels",
            "Tender breasts may improve",
            "Mood becomes more reflective"
        ]
    },
    follicular: {
        label: "Follicular Phase",
        days: "Days 6-12",
        shortDesc: "Energy rising. Estrogen is building up to thicken the uterine lining.",
        longDesc: "As your period ends, the follicular phase continues until ovulation. Pituitary glands release FSH, stimulating follicles to grow. The dominant follicle produces estrogen, which signals the uterus to build a new lining.",
        nutrition: "Fiber-rich vegetables, fermented foods (kimchi, yogurt), vitamin C.",
        exercise: "Cardio, dance, light resistance training. Your energy is rising.",
        energy: "Creative & Outgoing. Great for new projects.",
        hormones: { estrogen: "Rising", progesterone: "Low", lh: "Low/Rising", fsh: "High (early)" },
        commonExperiences: [
            "Increased energy and mental clarity",
            "Skin may look clearer",
            "Increased social desire",
            "Enhanced physical strength"
        ]
    },
    ovulatory: {
        label: "Ovulatory Phase",
        days: "Days 13-17",
        shortDesc: "Peak fertility. An egg is released from the ovary.",
        longDesc: "A surge in Luteinizing Hormone (LH) triggers the release of an egg from the dominant follicle. Estrogen peaks just before this surge. This is your fertile window, the time when conception is possible.",
        nutrition: "Light, raw foods, magnesium-rich berries, flax seeds.",
        exercise: "High-intensity Interval Training (HIIT), heavy lifting. Peak strength.",
        energy: "High & Social. Peak communication and confidence.",
        hormones: { estrogen: "Peak", progesterone: "Low/Rising", lh: "Peak", fsh: "Rising" },
        commonExperiences: [
            "Higher sex drive",
            "Changes in cervical fluid (clear and stretchy)",
            "Slight increase in body temperature",
            "Some experience 'mittelschmerz' (mid-cycle pain)"
        ]
    },
    luteal: {
        label: "Luteal Phase",
        days: "Days 18-28",
        shortDesc: "PMS window. Progesterone peaks to prepare for a possible pregnancy.",
        longDesc: "The ruptured follicle becomes the corpus luteum, producing progesterone. This hormone stabilizes the uterine lining. If no pregnancy occurs, hormone levels drop, signaling the start of a new cycle.",
        nutrition: "Complex carbs (sweet potatoes, oats), root vegetables, healthy fats.",
        exercise: "Pilates, strength training with lower reps, steady-state cardio.",
        energy: "Inward-focused. Good for finishing tasks and organization.",
        hormones: { estrogen: "Mid-High", progesterone: "Peak", lh: "Low", fsh: "Low" },
        commonExperiences: [
            "Increased appetite or cravings",
            "Mood shifts or irritability",
            "Breast tenderness",
            "Water retention or bloating"
        ]
    }
};

export const getPhaseData = (cycleDay, _cycleLength = 28, periodDuration = 5) => {
    if (cycleDay <= periodDuration) return CYCLE_SYNCING_DATA.menstrual;
    if (cycleDay <= 12) return CYCLE_SYNCING_DATA.follicular;
    if (cycleDay <= 17) return CYCLE_SYNCING_DATA.ovulatory;
    return CYCLE_SYNCING_DATA.luteal;
};
