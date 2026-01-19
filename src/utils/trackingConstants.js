// Comprehensive symptom, mood, and tracking constants for the app

// ==================== SYMPTOMS ====================
export const SYMPTOMS = {
    // Pain Symptoms
    pain: [
        { id: 'cramps', label: 'Cramps', icon: '😫', category: 'pain' },
        { id: 'headache', label: 'Headache', icon: '🤕', category: 'pain' },
        { id: 'migraine', label: 'Migraine', icon: '💥', category: 'pain' },
        { id: 'backache', label: 'Backache', icon: '🦴', category: 'pain' },
        { id: 'tender_breasts', label: 'Tender Breasts', icon: '💔', category: 'pain' },
        { id: 'ovulation_pain', label: 'Ovulation Pain', icon: '⚡', category: 'pain' },
        { id: 'joint_pain', label: 'Joint Pain', icon: '🦵', category: 'pain' },
        { id: 'muscle_pain', label: 'Muscle Pain', icon: '💪', category: 'pain' },
    ],

    // Digestive Symptoms
    digestive: [
        { id: 'bloating', label: 'Bloating', icon: '🎈', category: 'digestive' },
        { id: 'nausea', label: 'Nausea', icon: '🤢', category: 'digestive' },
        { id: 'vomiting', label: 'Vomiting', icon: '🤮', category: 'digestive' },
        { id: 'diarrhea', label: 'Diarrhea', icon: '💩', category: 'digestive' },
        { id: 'constipation', label: 'Constipation', icon: '🚫', category: 'digestive' },
        { id: 'gas', label: 'Gas', icon: '💨', category: 'digestive' },
        { id: 'heartburn', label: 'Heartburn', icon: '🔥', category: 'digestive' },
        { id: 'appetite_changes', label: 'Appetite Changes', icon: '🍽️', category: 'digestive' },
    ],

    // Skin Symptoms
    skin: [
        { id: 'acne', label: 'Acne', icon: '🔴', category: 'skin' },
        { id: 'oily_skin', label: 'Oily Skin', icon: '✨', category: 'skin' },
        { id: 'dry_skin', label: 'Dry Skin', icon: '🏜️', category: 'skin' },
        { id: 'rashes', label: 'Rashes', icon: '🔺', category: 'skin' },
        { id: 'itching', label: 'Itching', icon: '👐', category: 'skin' },
    ],

    // Mental/Emotional Symptoms
    mental: [
        { id: 'anxiety', label: 'Anxiety', icon: '😰', category: 'mental' },
        { id: 'irritability', label: 'Irritability', icon: '😤', category: 'mental' },
        { id: 'mood_swings', label: 'Mood Swings', icon: '🎭', category: 'mental' },
        { id: 'brain_fog', label: 'Brain Fog', icon: '🌫️', category: 'mental' },
        { id: 'concentration', label: 'Poor Concentration', icon: '🤔', category: 'mental' },
        { id: 'crying', label: 'Crying Spells', icon: '😭', category: 'mental' },
        { id: 'depression', label: 'Depressed Mood', icon: '😔', category: 'mental' },
    ],

    // Physical Symptoms
    physical: [
        { id: 'fatigue', label: 'Fatigue', icon: '😴', category: 'physical' },
        { id: 'insomnia', label: 'Insomnia', icon: '🌙', category: 'physical' },
        { id: 'dizziness', label: 'Dizziness', icon: '💫', category: 'physical' },
        { id: 'hot_flashes', label: 'Hot Flashes', icon: '🔥', category: 'physical' },
        { id: 'night_sweats', label: 'Night Sweats', icon: '💦', category: 'physical' },
        { id: 'chills', label: 'Chills', icon: '🥶', category: 'physical' },
        { id: 'swelling', label: 'Swelling', icon: '🫧', category: 'physical' },
        { id: 'water_retention', label: 'Water Retention', icon: '💧', category: 'physical' },
    ],

    // Other Symptoms
    other: [
        { id: 'low_libido', label: 'Low Libido', icon: '💔', category: 'other' },
        { id: 'high_libido', label: 'High Libido', icon: '❤️‍🔥', category: 'other' },
        { id: 'food_cravings', label: 'Food Cravings', icon: '🍫', category: 'other' },
        { id: 'increased_thirst', label: 'Increased Thirst', icon: '💧', category: 'other' },
        { id: 'frequent_urination', label: 'Frequent Urination', icon: '🚽', category: 'other' },
    ],
};

// Flatten all symptoms into a single array
export const ALL_SYMPTOMS = Object.values(SYMPTOMS).flat();

// ==================== MOODS ====================
export const MOODS = [
    { id: 'happy', label: 'Happy', icon: '😊', color: '#FFD700' },
    { id: 'calm', label: 'Calm', icon: '😌', color: '#87CEEB' },
    { id: 'energetic', label: 'Energetic', icon: '⚡', color: '#FF6B35' },
    { id: 'confident', label: 'Confident', icon: '😎', color: '#6A0DAD' },
    { id: 'loving', label: 'Loving', icon: '🥰', color: '#FF69B4' },
    { id: 'excited', label: 'Excited', icon: '🤩', color: '#FFA500' },

    { id: 'neutral', label: 'Neutral', icon: '😐', color: '#808080' },
    { id: 'tired', label: 'Tired', icon: '😴', color: '#4682B4' },
    { id: 'bored', label: 'Bored', icon: '😑', color: '#A9A9A9' },

    { id: 'sensitive', label: 'Sensitive', icon: '🥺', color: '#FFB6C1' },
    { id: 'sad', label: 'Sad', icon: '😢', color: '#4169E1' },
    { id: 'anxious', label: 'Anxious', icon: '😰', color: '#9370DB' },
    { id: 'irritable', label: 'Irritable', icon: '😠', color: '#DC143C' },
    { id: 'angry', label: 'Angry', icon: '😡', color: '#8B0000' },
    { id: 'frustrated', label: 'Frustrated', icon: '😤', color: '#B22222' },
    { id: 'overwhelmed', label: 'Overwhelmed', icon: '😵', color: '#800080' },
    { id: 'lonely', label: 'Lonely', icon: '🙁', color: '#2F4F4F' },
    { id: 'guilty', label: 'Guilty', icon: '😞', color: '#556B2F' },
];

// ==================== FLOW INTENSITY ====================
export const FLOW_INTENSITY = [
    { id: 'spotting', label: 'Spotting', icon: '·', color: '#FFB6C1', description: 'Very light spotting' },
    { id: 'light', label: 'Light', icon: '··', color: '#FF8E9E', description: 'Light flow' },
    { id: 'medium', label: 'Medium', icon: '···', color: '#FF6B7A', description: 'Medium flow' },
    { id: 'heavy', label: 'Heavy', icon: '····', color: '#FF4757', description: 'Heavy flow' },
    { id: 'very_heavy', label: 'Very Heavy', icon: '·····', color: '#DC143C', description: 'Very heavy flow' },
];

// ==================== CERVICAL MUCUS ====================
export const MUCUS_TYPES = [
    { id: 'none', label: 'None/Dry', description: 'No mucus present', fertility: 'low', icon: '🏜️' },
    { id: 'sticky', label: 'Sticky', description: 'Thick, tacky, not stretchy', fertility: 'low', icon: '🍯' },
    { id: 'creamy', label: 'Creamy', description: 'Lotion-like, white/yellow', fertility: 'medium', icon: '🥛' },
    { id: 'watery', label: 'Watery', description: 'Clear and watery', fertility: 'high', icon: '💧' },
    { id: 'eggwhite', label: 'Egg White', description: 'Clear, stretchy, slippery', fertility: 'peak', icon: '🥚' },
];

// ==================== EXERCISE TYPES ====================
export const EXERCISE_TYPES = [
    { id: 'yoga', label: 'Yoga', icon: '🧘' },
    { id: 'walking', label: 'Walking', icon: '🚶' },
    { id: 'running', label: 'Running', icon: '🏃' },
    { id: 'cycling', label: 'Cycling', icon: '🚴' },
    { id: 'swimming', label: 'Swimming', icon: '🏊' },
    { id: 'hiit', label: 'HIIT', icon: '💪' },
    { id: 'strength', label: 'Strength Training', icon: '🏋️' },
    { id: 'pilates', label: 'Pilates', icon: '🤸' },
    { id: 'dance', label: 'Dance', icon: '💃' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'stretching', label: 'Stretching', icon: '🤲' },
    { id: 'other', label: 'Other', icon: '🎯' },
];

// ==================== SLEEP DISTURBANCES ====================
export const SLEEP_DISTURBANCES = [
    { id: 'insomnia', label: 'Insomnia' },
    { id: 'frequent_waking', label: 'Frequent Waking' },
    { id: 'night_sweats', label: 'Night Sweats' },
    { id: 'nightmares', label: 'Nightmares' },
    { id: 'snoring', label: 'Snoring' },
    { id: 'restless', label: 'Restless Sleep' },
];

// ==================== CRAVINGS ====================
export const COMMON_CRAVINGS = [
    { id: 'chocolate', label: 'Chocolate', icon: '🍫' },
    { id: 'sweets', label: 'Sweets', icon: '🍰' },
    { id: 'salty', label: 'Salty Foods', icon: '🧂' },
    { id: 'carbs', label: 'Carbs', icon: '🍞' },
    { id: 'ice_cream', label: 'Ice Cream', icon: '🍦' },
    { id: 'spicy', label: 'Spicy Food', icon: '🌶️' },
    { id: 'meat', label: 'Meat', icon: '🥩' },
    { id: 'fruit', label: 'Fruit', icon: '🍓' },
    { id: 'dairy', label: 'Dairy', icon: '🥛' },
];

// ==================== HEALTH CONDITIONS ====================
export const HEALTH_CONDITIONS = [
    { id: 'pcos', label: 'PCOS (Polycystic Ovary Syndrome)' },
    { id: 'endometriosis', label: 'Endometriosis' },
    { id: 'fibroids', label: 'Uterine Fibroids' },
    { id: 'thyroid', label: 'Thyroid Issues' },
    { id: 'diabetes', label: 'Diabetes' },
    { id: 'hypertension', label: 'High Blood Pressure' },
    { id: 'anemia', label: 'Anemia' },
    { id: 'migraines', label: 'Chronic Migraines' },
    { id: 'ibs', label: 'Irritable Bowel Syndrome (IBS)' },
    { id: 'anxiety_disorder', label: 'Anxiety Disorder' },
    { id: 'depression', label: 'Depression' },
    { id: 'pmdd', label: 'PMDD (Premenstrual Dysphoric Disorder)' },
];

// ==================== BIRTH CONTROL METHODS ====================
export const BIRTH_CONTROL_METHODS = [
    { id: 'none', label: 'None' },
    { id: 'pill', label: 'Birth Control Pill' },
    { id: 'iud_hormonal', label: 'Hormonal IUD' },
    { id: 'iud_copper', label: 'Copper IUD' },
    { id: 'implant', label: 'Implant' },
    { id: 'patch', label: 'Patch' },
    { id: 'ring', label: 'Vaginal Ring' },
    { id: 'injection', label: 'Injection/Shot' },
    { id: 'condoms', label: 'Condoms' },
    { id: 'diaphragm', label: 'Diaphragm' },
    { id: 'natural', label: 'Natural Family Planning' },
    { id: 'withdrawal', label: 'Withdrawal Method' },
    { id: 'sterilization', label: 'Sterilization' },
];

// ==================== PROTECTION METHODS ====================
export const PROTECTION_METHODS = [
    { id: 'none', label: 'None' },
    { id: 'condom', label: 'Condom' },
    { id: 'birth_control', label: 'On Birth Control' },
    { id: 'withdrawal', label: 'Withdrawal' },
    { id: 'other', label: 'Other' },
];

// ==================== PREGNANCY SYMPTOMS ====================
export const PREGNANCY_SYMPTOMS = [
    { id: 'morning_sickness', label: 'Morning Sickness', icon: '🤢' },
    { id: 'heartburn', label: 'Heartburn', icon: '🔥' },
    { id: 'back_pain', label: 'Back Pain', icon: '🦴' },
    { id: 'swelling', label: 'Swelling', icon: '🫧' },
    { id: 'contractions', label: 'Braxton Hicks', icon: '⚡' },
    { id: 'frequent_urination', label: 'Frequent Urination', icon: '🚽' },
    { id: 'constipation', label: 'Constipation', icon: '🚫' },
    { id: 'fatigue', label: 'Fatigue', icon: '😴' },
    { id: 'food_aversion', label: 'Food Aversions', icon: '🤮' },
    { id: 'breast_changes', label: 'Breast Changes', icon: '💔' },
];

// ==================== CONDITION-SPECIFIC SYMPTOMS ====================
export const PCOS_SYMPTOMS = [
    { id: 'hirsutism', label: 'Excess Hair Growth', severity: true },
    { id: 'hair_thinning', label: 'Hair Thinning/Loss', severity: true },
    { id: 'acne_severe', label: 'Severe Acne', severity: true },
    { id: 'weight_gain', label: 'Difficulty Losing Weight', severity: true },
    { id: 'skin_darkening', label: 'Skin Darkening', severity: true },
    { id: 'skin_tags', label: 'Skin Tags', severity: false },
];

export const ENDO_SYMPTOMS = [
    { id: 'pelvic_pain', label: 'Chronic Pelvic Pain', severity: true },
    { id: 'painful_periods', label: 'Extremely Painful Periods', severity: true },
    { id: 'painful_intercourse', label: 'Painful Intercourse', severity: true },
    { id: 'painful_urination', label: 'Painful Urination', severity: true },
    { id: 'painful_bowel', label: 'Painful Bowel Movements', severity: true },
    { id: 'heavy_bleeding', label: 'Heavy Bleeding', severity: true },
];

export const MENOPAUSE_SYMPTOMS = [
    { id: 'hot_flashes', label: 'Hot Flashes', severity: true },
    { id: 'night_sweats', label: 'Night Sweats', severity: true },
    { id: 'vaginal_dryness', label: 'Vaginal Dryness', severity: true },
    { id: 'mood_changes', label: 'Mood Changes', severity: true },
    { id: 'sleep_problems', label: 'Sleep Problems', severity: true },
    { id: 'memory_issues', label: 'Memory/Concentration Issues', severity: true },
    { id: 'joint_pain', label: 'Joint Pain', severity: true },
];

// ==================== APPOINTMENT TYPES ====================
export const APPOINTMENT_TYPES = [
    { id: 'obgyn', label: 'OB/GYN' },
    { id: 'primary', label: 'Primary Care' },
    { id: 'specialist', label: 'Specialist' },
    { id: 'ultrasound', label: 'Ultrasound' },
    { id: 'blood_work', label: 'Blood Work' },
    { id: 'prenatal', label: 'Prenatal Checkup' },
    { id: 'fertility', label: 'Fertility Specialist' },
    { id: 'therapy', label: 'Therapy/Counseling' },
    { id: 'other', label: 'Other' },
];

// ==================== HELPER FUNCTIONS ====================
export const getSymptomById = (id) => {
    return ALL_SYMPTOMS.find(s => s.id === id);
};

export const getMoodById = (id) => {
    return MOODS.find(m => m.id === id);
};

export const getSymptomsByCategory = (category) => {
    return SYMPTOMS[category] || [];
};

export const getMucusFertilityLevel = (type) => {
    const mucus = MUCUS_TYPES.find(m => m.id === type);
    return mucus?.fertility || 'unknown';
};
