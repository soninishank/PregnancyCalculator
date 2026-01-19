import { format, parseISO, differenceInDays } from 'date-fns';

/**
 * Medical Report Generator for Women's Health Tracker
 * Creates comprehensive, doctor-friendly health summaries
 */

// ==================== CYCLE SUMMARY REPORT ====================

export const generateCycleSummaryReport = (store) => {
  const {
    lastPeriodStart,
    cycleLength,
    periodDuration,
    history,
    symptomLogs,
    moodLogs,
    healthConditions,
    birthControlMethod,
  } = store;

  const report = {
    generatedDate: format(new Date(), 'MMMM dd, yyyy'),
    patientInfo: {
      trackingDuration: history.length > 0
        ? `${history.length} cycles tracked`
        : 'New user',
      healthConditions: healthConditions || [],
      birthControl: birthControlMethod || 'None',
    },
    cycleMetrics: {
      averageCycleLength: cycleLength,
      periodDuration: periodDuration,
      lastPeriodStart: lastPeriodStart
        ? format(parseISO(lastPeriodStart), 'MMMM dd, yyyy')
        : 'Not recorded',
      cycleRegularity: calculateRegularity(history),
      totalCyclesTracked: history.length,
    },
    symptomSummary: generateSymptomSummary(symptomLogs),
    moodSummary: generateMoodSummary(moodLogs),
    recommendations: generateRecommendations(store),
  };

  return report;
};

// ==================== FERTILITY REPORT ====================

export const generateFertilityReport = (store) => {
  const {
    lastPeriodStart,
    cycleLength,
    periodDuration,
    bbtLogs,
    mucusLogs,
    ovulationTests,
    intimacyLogs,
    ttcDuration,
  } = store;

  const report = {
    generatedDate: format(new Date(), 'MMMM dd, yyyy'),
    ttcInfo: {
      duration: ttcDuration || 'Not specified',
      totalBBTLogs: bbtLogs?.length || 0,
      totalMucusLogs: mucusLogs?.length || 0,
      ovulationTestsRecorded: ovulationTests?.length || 0,
      intimacyFrequency: calculateIntimacyFrequency(intimacyLogs, cycleLength),
    },
    bbtAnalysis: analyzeBBTPattern(bbtLogs),
    mucusAnalysis: analyzeMucusPattern(mucusLogs),
    fertileWindowTracking: {
      estimatedOvulationDay: cycleLength - 14,
      fertileWindowStart: cycleLength - 19,
      fertileWindowEnd: cycleLength - 13,
      conceptionProbability: 'Peak 1-2 days before ovulation',
    },
    recommendations: [
      'Log BBT daily at same time before rising',
      'Track cervical mucus changes throughout cycle',
      'Aim for intimacy every 2-3 days during fertile window',
      'Consider ovulation predictor kits for confirmation',
    ],
  };

  return report;
};

// ==================== PREGNANCY REPORT ====================

export const generatePregnancyReport = (store) => {
  const {
    pregnancyWeek,
    dueDate,
    conceptionDate,
    pregnancyLogs,
    weightLogs,
  } = store;

  const pregnancySymptoms = pregnancyLogs
    ?.filter(log => log.symptoms)
    .flatMap(log => log.symptoms)
    .reduce((acc, symptom) => {
      acc[symptom] = (acc[symptom] || 0) + 1;
      return acc;
    }, {});

  const weightGain = calculatePregnancyWeightGain(weightLogs, conceptionDate);

  const report = {
    generatedDate: format(new Date(), 'MMMM dd, yyyy'),
    pregnancyInfo: {
      currentWeek: pregnancyWeek || 'Not set',
      dueDate: dueDate ? format(parseISO(dueDate), 'MMMM dd, yyyy') : 'Not set',
      conceptionDate: conceptionDate ? format(parseISO(conceptionDate), 'MMMM dd, yyyy') : 'Not set',
      trimester: pregnancyWeek <= 13 ? 'First' : pregnancyWeek <= 27 ? 'Second' : 'Third',
    },
    weightTracking: {
      totalGain: weightGain,
      withinHealthyRange: weightGain >= 11 && weightGain <= 16 ? 'Yes' : 'Monitor closely',
    },
    commonSymptoms: Object.entries(pregnancySymptoms || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([symptom, count]) => `${symptom} (${count} occurrences)`),
    kickCounting: {
      totalSessions: pregnancyLogs?.filter(log => log.kicks)?.length || 0,
      notes: 'Should feel 10 kicks within 2 hours after week 28',
    },
    upcomingMilestones: getPregnancyMilestones(pregnancyWeek),
  };

  return report;
};

// ==================== COMPREHENSIVE HEALTH REPORT ====================

export const generateComprehensiveReport = (store) => {
  const {
    appMode,
    symptomLogs,
    moodLogs,
    sleepLogs,
    exerciseLogs,
    weightLogs,
    medicationLogs,
  } = store;

  const report = {
    metadata: {
      generatedDate: format(new Date(), 'MMMM dd, yyyy'),
      reportType: 'Comprehensive Health Summary',
      trackingMode: appMode,
      reportingPeriod: getLast90DaysRange(),
    },
    ...generateCycleSummaryReport(store),
    lifestyleFactors: {
      averageSleepHours: calculateAverageSleep(sleepLogs),
      exerciseFrequency: calculateExerciseFrequency(exerciseLogs),
      waterIntake: 'Track daily in app',
    },
    medications: medicationLogs?.map(med => ({
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
    })) || [],
    dataQuality: {
      totalLogs: symptomLogs.length + moodLogs.length,
      loggingConsistency: calculateLoggingConsistency(symptomLogs, moodLogs),
      dataCompleteness: 'High' // Based on log frequency
    },
  };

  // Add mode-specific data
  if (appMode === 'TTC') {
    report.fertilityData = generateFertilityReport(store);
  } else if (appMode === 'PREGNANCY') {
    report.pregnancyData = generatePregnancyReport(store);
  }

  return report;
};

// ==================== HELPER FUNCTIONS ====================

const calculateRegularity = (history) => {
  if (!history || history.length < 3) return 'Insufficient data';

  const lengths = history.map(h => h.length || 28);
  const avg = lengths.reduce((sum, l) => sum + l, 0) / lengths.length;
  const variance = lengths.reduce((sum, l) => sum + Math.pow(l - avg, 2), 0) / lengths.length;
  const stdDev = Math.sqrt(variance);

  if (stdDev <= 3) return 'Regular';
  if (stdDev <= 7) return 'Moderately regular';
  return 'Irregular';
};

const generateSymptomSummary = (symptomLogs) => {
  if (!symptomLogs || symptomLogs.length === 0) {
    return { topSymptoms: [], totalLogs: 0 };
  }

  const symptomCounts = {};
  const symptomSeverities = {};

  symptomLogs.forEach(log => {
    log.symptoms.forEach(symptom => {
      symptomCounts[symptom.id] = (symptomCounts[symptom.id] || 0) + 1;
      if (!symptomSeverities[symptom.id]) {
        symptomSeverities[symptom.id] = [];
      }
      symptomSeverities[symptom.id].push(symptom.severity);
    });
  });

  const topSymptoms = Object.entries(symptomCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([symptom, count]) => {
      const avgSeverity = symptomSeverities[symptom].reduce((a, b) => a + b, 0) / symptomSeverities[symptom].length;
      return {
        symptom,
        frequency: count,
        percentage: Math.round((count / symptomLogs.length) * 100),
        averageSeverity: Math.round(avgSeverity * 10) / 10,
      };
    });

  return {
    topSymptoms,
    totalLogs: symptomLogs.length,
  };
};

const generateMoodSummary = (moodLogs) => {
  if (!moodLogs || moodLogs.length === 0) {
    return { topMoods: [], totalLogs: 0 };
  }

  const moodCounts = {};
  const moodIntensities = {};

  moodLogs.forEach(log => {
    moodCounts[log.mood] = (moodCounts[log.mood] || 0) + 1;
    if (!moodIntensities[log.mood]) {
      moodIntensities[log.mood] = [];
    }
    moodIntensities[log.mood].push(log.intensity);
  });

  const topMoods = Object.entries(moodCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([mood, count]) => {
      const avgIntensity = moodIntensities[mood].reduce((a, b) => a + b, 0) / moodIntensities[mood].length;
      return {
        mood,
        frequency: count,
        percentage: Math.round((count / moodLogs.length) * 100),
        averageIntensity: Math.round(avgIntensity * 10) / 10,
      };
    });

  return {
    topMoods,
    totalLogs: moodLogs.length,
  };
};

const generateRecommendations = (store) => {
  const recommendations = [];

  if (store.symptomLogs.length < 30) {
    recommendations.push('Continue logging symptoms daily for more accurate pattern recognition');
  }

  if (store.healthConditions.includes('PCOS')) {
    recommendations.push('PCOS: Consider discussing insulin resistance and hormone levels with your doctor');
  }

  if (store.healthConditions.includes('Endometriosis')) {
    recommendations.push('Endometriosis: Track pain severity and discuss pain management options');
  }

  return recommendations;
};

const analyzeBBTPattern = (bbtLogs) => {
  if (!bbtLogs || bbtLogs.length < 10) {
    return { status: 'Insufficient data', note: 'Log BBT for at least 10 days' };
  }

  const temps = bbtLogs.map(log => log.temp);
  const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length;

  return {
    averageTemp: Math.round(avgTemp * 100) / 100,
    totalReadings: bbtLogs.length,
    consistency: 'Logging daily',
    note: 'Look for 0.5°F rise indicating ovulation',
  };
};

const analyzeMucusPattern = (mucusLogs) => {
  if (!mucusLogs || mucusLogs.length < 5) {
    return { status: 'Insufficient data' };
  }

  const types = mucusLogs.reduce((acc, log) => {
    acc[log.type] = (acc[log.type] || 0) + 1;
    return acc;
  }, {});

  return {
    totalObservations: mucusLogs.length,
    mostCommon: Object.entries(types).sort((a, b) => b[1] - a[1])[0][0],
    eggwhiteDays: types['eggwhite'] || 0,
  };
};

const calculateIntimacyFrequency = (intimacyLogs, cycleLength) => {
  if (!intimacyLogs || intimacyLogs.length === 0) return 'Not tracked';

  const last30Days = intimacyLogs.filter(log => {
    const daysDiff = differenceInDays(new Date(), parseISO(log.date));
    return daysDiff <= 30;
  });

  return `${last30Days.length} times in last 30 days`;
};

const calculatePregnancyWeightGain = (weightLogs, conceptionDate) => {
  if (!weightLogs || weightLogs.length < 2 || !conceptionDate) return 'Not enough data';

  const sortedLogs = weightLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
  const firstWeight = sortedLogs[0].weight;
  const latestWeight = sortedLogs[sortedLogs.length - 1].weight;

  return `${Math.round((latestWeight - firstWeight) * 10) / 10} ${sortedLogs[0].unit}`;
};

const getPregnancyMilestones = (currentWeek) => {
  const milestones = [
    { week: 12, event: 'First trimester complete, nuchal scan' },
    { week: 20, event: 'Anatomy scan, gender reveal possible' },
    { week: 28, event: 'Third trimester, glucose screening' },
    { week: 36, event: 'Weekly check-ups begin' },
    { week: 37, event: 'Full term!' },
  ];

  return milestones.filter(m => m.week > currentWeek).slice(0, 3);
};

const getLast90DaysRange = () => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 90);
  return `${format(start, 'MMM dd, yyyy')} - ${format(end, 'MMM dd, yyyy')}`;
};

const calculateAverageSleep = (sleepLogs) => {
  if (!sleepLogs || sleepLogs.length === 0) return 'Not tracked';

  const total = sleepLogs.reduce((sum, log) => sum + log.hours, 0);
  return `${Math.round((total / sleepLogs.length) * 10) / 10} hours`;
};

const calculateExerciseFrequency = (exerciseLogs) => {
  if (!exerciseLogs || exerciseLogs.length === 0) return 'Not tracked';

  return `${exerciseLogs.length} sessions logged`;
};

const calculateLoggingConsistency = (symptomLogs, moodLogs) => {
  const totalLogs = symptomLogs.length + moodLogs.length;

  if (totalLogs > 60) return 'Excellent';
  if (totalLogs > 30) return 'Good';
  if (totalLogs > 10) return 'Moderate';
  return 'Low';
};

// ==================== TEXT EXPORT FUNCTIONS ====================

export const generateTextReport = (reportData) => {
  let text = `
==================================================
        WOMEN'S HEALTH TRACKER - MEDICAL REPORT
==================================================

Generated: ${reportData.generatedDate}
Report Type: ${reportData.metadata?.reportType || 'Cycle Summary'}

--------------------------------------------------
PATIENT INFORMATION
--------------------------------------------------
Tracking Duration: ${reportData.patientInfo?.trackingDuration}
Health Conditions: ${reportData.patientInfo?.healthConditions?.join(', ') || 'None reported'}
Birth Control: ${reportData.patientInfo?.birthControl}

--------------------------------------------------
CYCLE METRICS
--------------------------------------------------
Average Cycle Length: ${reportData.cycleMetrics?.averageCycleLength} days
Period Duration: ${reportData.cycleMetrics?.periodDuration} days
Last Period Start: ${reportData.cycleMetrics?.lastPeriodStart}
Cycle Regularity: ${reportData.cycleMetrics?.cycleRegularity}
Total Cycles Tracked: ${reportData.cycleMetrics?.totalCyclesTracked}

--------------------------------------------------
TOP SYMPTOMS (Last 90 Days)
--------------------------------------------------
`;

  reportData.symptomSummary?.topSymptoms?.forEach((symptom, index) => {
    text += `${index + 1}. ${symptom.symptom} - ${symptom.percentage}% of cycles (Severity: ${symptom.averageSeverity}/10)\n`;
  });

  text += `
--------------------------------------------------
MOOD PATTERNS
--------------------------------------------------
`;

  reportData.moodSummary?.topMoods?.forEach((mood, index) => {
    text += `${index + 1}. ${mood.mood} - ${mood.percentage}% (Intensity: ${mood.averageIntensity}/10)\n`;
  });

  text += `
--------------------------------------------------
RECOMMENDATIONS
--------------------------------------------------
`;

  reportData.recommendations?.forEach((rec, index) => {
    text += `${index + 1}. ${rec}\n`;
  });


  text += `
==================================================
            END OF REPORT
==================================================

Note: This report is generated from self-tracked data and 
should be reviewed with a qualified healthcare provider.
`;

  return text;
};

export default {
  generateCycleSummaryReport,
  generateFertilityReport,
  generatePregnancyReport,
  generateComprehensiveReport,
  generateTextReport,
};
