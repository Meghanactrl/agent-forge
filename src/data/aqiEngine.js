export const AQI_CATEGORIES = [
  {
    id: 'good',
    label: 'Good',
    min: 0,
    max: 50,
    color: '#10b981',
    bg: '#ecfdf5',
    border: '#a7f3d0',
    textColor: '#047857',
    shortDesc: 'Clean air with minimal health risk.',
  },
  {
    id: 'moderate',
    label: 'Moderate',
    min: 51,
    max: 100,
    color: '#eab308',
    bg: '#fefce8',
    border: '#fde68a',
    textColor: '#a16207',
    shortDesc: 'Acceptable air; minor concern for very sensitive people.',
  },
  {
    id: 'sensitive',
    label: 'Unhealthy for Sensitive Groups',
    min: 101,
    max: 150,
    color: '#f97316',
    bg: '#fff7ed',
    border: '#fed7aa',
    textColor: '#c2410c',
    shortDesc: 'Sensitive groups may experience breathing discomfort.',
  },
  {
    id: 'unhealthy',
    label: 'Unhealthy',
    min: 151,
    max: 200,
    color: '#ef4444',
    bg: '#fef2f2',
    border: '#fecaca',
    textColor: '#b91c1c',
    shortDesc: 'Everyone may begin to experience adverse health effects.',
  },
  {
    id: 'very-unhealthy',
    label: 'Very Unhealthy',
    min: 201,
    max: 300,
    color: '#9333ea',
    bg: '#faf5ff',
    border: '#e9d5ff',
    textColor: '#7e22ce',
    shortDesc: 'Health alert: significant risk for all individuals.',
  },
  {
    id: 'hazardous',
    label: 'Hazardous',
    min: 301,
    max: 500,
    color: '#9f1239',
    bg: '#fff1f2',
    border: '#fecdd3',
    textColor: '#881337',
    shortDesc: 'Emergency conditions; avoid outdoor exposure.',
  },
];

export const OUTDOOR_ACTIVITIES = [
  { value: 'Walking', intensity: 'light', label: 'Casual Walking' },
  { value: 'Jogging / Running', intensity: 'high', label: 'Jogging / Running' },
  { value: 'Cycling', intensity: 'high', label: 'Cycling' },
  { value: 'Commuting', intensity: 'moderate', label: 'Daily Commuting' },
  { value: 'Outdoor Sports', intensity: 'high', label: 'Outdoor Sports' },
  { value: 'Gardening / Light Work', intensity: 'light', label: 'Gardening / Light Work' },
  { value: 'Staying Indoors', intensity: 'none', label: 'Staying Indoors Mostly' },
];

// Clearly marked realistic sample profiles for demonstration only (not live data)
export const SAMPLE_PRESETS = [
  {
    label: 'Clean Morning (AQI 38)',
    city: 'Bengaluru (Sample)',
    aqi: 38,
    activity: 'Jogging / Running',
    duration: 45,
    hasPurifier: false,
    isSample: true,
  },
  {
    label: 'Urban Moderate (AQI 86)',
    city: 'Pune (Sample)',
    aqi: 86,
    activity: 'Commuting',
    duration: 60,
    hasPurifier: true,
    isSample: true,
  },
  {
    label: 'Smoggy Day (AQI 172)',
    city: 'Mumbai (Sample)',
    aqi: 172,
    activity: 'Walking',
    duration: 40,
    hasPurifier: true,
    isSample: true,
  },
  {
    label: 'Severe Smog (AQI 335)',
    city: 'New Delhi (Sample)',
    aqi: 335,
    activity: 'Commuting',
    duration: 50,
    hasPurifier: false,
    isSample: true,
  },
];

export function getAqiCategory(aqiValue) {
  const num = Number(aqiValue);
  if (Number.isNaN(num)) return AQI_CATEGORIES[0];
  const clamped = Math.max(0, Math.min(500, Math.round(num)));
  return (
    AQI_CATEGORIES.find((cat) => clamped >= cat.min && clamped <= cat.max) ||
    AQI_CATEGORIES[AQI_CATEGORIES.length - 1]
  );
}

export function validateAqiForm(form) {
  const errors = {};

  if (!form.city || form.city.trim().length < 2) {
    errors.city = 'Please enter a valid city name (at least 2 characters).';
  }

  if (form.aqi === '' || form.aqi === null || form.aqi === undefined) {
    errors.aqi = 'Please enter an AQI value between 0 and 500.';
  } else {
    const aqiNum = Number(form.aqi);
    if (Number.isNaN(aqiNum) || !Number.isInteger(aqiNum) || aqiNum < 0 || aqiNum > 500) {
      errors.aqi = 'AQI must be a whole number between 0 and 500.';
    }
  }

  if (!form.activity) {
    errors.activity = 'Please choose your planned activity.';
  }

  const durNum = Number(form.duration);
  if (form.activity === 'Staying Indoors') {
    if (form.duration === '' || Number.isNaN(durNum) || durNum < 0 || durNum > 1440) {
      errors.duration = 'Duration must be between 0 and 1440 minutes.';
    }
  } else {
    if (form.duration === '' || Number.isNaN(durNum) || durNum < 5 || durNum > 720) {
      errors.duration = 'Enter outdoor duration between 5 and 720 minutes.';
    }
  }

  return errors;
}

export function calculateSafetyScore(profile) {
  const aqi = Math.max(0, Math.min(500, Number(profile.aqi) || 0));
  const duration = Math.max(0, Number(profile.duration) || 0);
  const activityObj = OUTDOOR_ACTIVITIES.find((a) => a.value === profile.activity) || {
    intensity: 'moderate',
  };

  // Base score curve from AQI
  let baseScore = 100;
  if (aqi <= 50) {
    baseScore = 100 - aqi * 0.24; // 100 -> 88
  } else if (aqi <= 100) {
    baseScore = 88 - (aqi - 50) * 0.34; // 88 -> 71
  } else if (aqi <= 150) {
    baseScore = 71 - (aqi - 100) * 0.36; // 71 -> 53
  } else if (aqi <= 200) {
    baseScore = 53 - (aqi - 150) * 0.34; // 53 -> 36
  } else if (aqi <= 300) {
    baseScore = 36 - (aqi - 200) * 0.18; // 36 -> 18
  } else {
    baseScore = 18 - (aqi - 300) * 0.065; // 18 -> 5
  }

  // Exposure penalty based on activity breathing rate and duration
  const intensityWeight =
    activityObj.intensity === 'none'
      ? 0
      : activityObj.intensity === 'light'
        ? 0.55
        : activityObj.intensity === 'moderate'
          ? 0.85
          : 1.25;

  const aqiRiskFactor = aqi > 50 ? (aqi - 50) / 120 : 0;
  const durationFactor = Math.min(duration / 60, 4);
  const exposurePenalty = aqiRiskFactor * intensityWeight * durationFactor * 4.5;

  // Air purifier indoor recovery bonus
  const purifierBonus = profile.hasPurifier ? (aqi > 100 ? 7 : 3) : 0;

  const finalScore = Math.round(Math.max(4, Math.min(100, baseScore - exposurePenalty + purifierBonus)));

  let rating = 'High Safety';
  if (finalScore < 35) rating = 'Critical Risk';
  else if (finalScore < 55) rating = 'Low Safety';
  else if (finalScore < 75) rating = 'Moderate Safety';

  return {
    score: finalScore,
    rating,
    exposurePenalty: Math.round(exposurePenalty),
    purifierBonus,
  };
}

export function generateHealthAnalysis(profile) {
  const aqi = Number(profile.aqi);
  const category = getAqiCategory(aqi);
  const safety = calculateSafetyScore(profile);
  const activityObj = OUTDOOR_ACTIVITIES.find((a) => a.value === profile.activity) || {
    intensity: 'moderate',
  };
  const isVigorous = activityObj.intensity === 'high';
  const duration = Number(profile.duration);

  let pollutionExplanation = '';
  let outdoorDecision = '';
  let shouldAvoidOutdoor = false;
  let maskAdvice = '';
  let precautions = [];
  let sensitiveAdvice = [];

  if (aqi <= 50) {
    pollutionExplanation = `At AQI ${aqi} (${category.label}), particulate matter (PM2.5/PM10) and ground-level gases are well within safe guidelines. The air feels fresh and puts minimal strain on your lungs.`;
    outdoorDecision =
      profile.activity === 'Staying Indoors'
        ? 'Air quality is ideal—feel free to step outside or open windows for fresh ventilation.'
        : `Safe to proceed with ${profile.activity} for ${duration} minutes.`;
    maskAdvice = 'No mask needed for healthy individuals in clean air.';
    precautions = [
      'Stay hydrated during outdoor exercise.',
      'Enjoy natural cross-ventilation by opening windows at home.',
      'Keep checking local updates before traveling to high-traffic zones.',
    ];
    sensitiveAdvice = [
      'Most people with asthma or allergies can enjoy normal outdoor routines.',
      'Still carry quick-relief medication if triggered by pollen or cold air.',
    ];
  } else if (aqi <= 100) {
    pollutionExplanation = `At AQI ${aqi} (${category.label}), airborne particles are moderately elevated. Most healthy adults tolerate this well, though prolonged heavy exertion increases inhaled particle load.`;
    outdoorDecision =
      isVigorous && duration > 60
        ? `Safe with adjustments: consider shortening ${profile.activity} (${duration} mins) or pacing intensity.`
        : `Generally safe for ${profile.activity}, especially if you avoid busy highways.`;
    maskAdvice =
      'Optional for healthy adults; sensitive individuals or roadside commuters may wear a KN95/N95 mask.';
    precautions = [
      'Choose parks or tree-lined lanes away from heavy vehicle exhaust.',
      'Take brief rest breaks if doing intense cardio.',
      'Wash your face and rinse nasal passages after long commutes.',
    ];
    sensitiveAdvice = [
      'People with asthma, COPD, children, and older adults should reduce prolonged vigorous exertion.',
      'Watch for mild throat irritation or coughing and move indoors if symptoms start.',
    ];
  } else if (aqi <= 150) {
    pollutionExplanation = `At AQI ${aqi} (${category.label}), fine particulate pollution (PM2.5) is high enough to irritate airways. Vigorous breathing draws pollutants deeper into lung tissue.`;
    shouldAvoidOutdoor = isVigorous;
    outdoorDecision = isVigorous
      ? `Avoid or replace vigorous ${profile.activity}. Switch to low-intensity indoor movement instead.`
      : `Limit ${profile.activity} to short essential trips (${Math.min(duration, 30)} mins max).`;
    maskAdvice =
      'Recommended: Wear a snug-fitting N95 or KN95 mask outdoors, especially for commutes over 15 minutes.';
    precautions = [
      'Keep outdoor duration short and switch intense workouts indoors.',
      'Avoid exercising near traffic junctions or construction dust.',
      profile.hasPurifier
        ? 'Run your HEPA air purifier in the bedroom/living area with windows closed.'
        : 'Keep windows closed during peak traffic hours and wet-mop indoor dust.',
    ];
    sensitiveAdvice = [
      'Sensitive groups (children, seniors, asthma, heart disease, pregnant individuals) should stay indoors.',
      'Keep inhalers or prescribed respiratory medications close at hand.',
    ];
  } else if (aqi <= 200) {
    pollutionExplanation = `At AQI ${aqi} (${category.label}), pollution levels are unhealthy for everyone. Elevated fine particulates can trigger airway inflammation and fatigue even in healthy individuals.`;
    shouldAvoidOutdoor = profile.activity !== 'Staying Indoors';
    outdoorDecision =
      profile.activity === 'Staying Indoors'
        ? 'Good decision staying indoors. Keep indoor air sealed and filtered.'
        : `Strongly advised to cancel or move ${profile.activity} indoors today.`;
    maskAdvice = 'Essential: Wear a well-sealed N95/FFP2 respirator whenever stepping outside.';
    precautions = [
      'Postpone outdoor cardio, jogging, and sports completely.',
      'Keep car cabin air on "Recirculate" mode while commuting.',
      'Stay well hydrated and avoid smoky cooking or incense indoors.',
      profile.hasPurifier
        ? 'Run your air purifier continuously on Medium/Auto mode.'
        : 'Seal window gaps and create a clean-air room using wet mopping and closed doors.',
    ];
    sensitiveAdvice = [
      'High risk for sensitive groups: stay strictly indoors with minimal physical exertion.',
      'Monitor symptoms like wheezing, chest tightness, or unusual fatigue and consult a doctor if persistent.',
    ];
  } else if (aqi <= 300) {
    pollutionExplanation = `At AQI ${aqi} (${category.label}), air quality triggers a formal health alert. Pollutant concentration is severe and poses acute respiratory and cardiovascular stress.`;
    shouldAvoidOutdoor = true;
    outdoorDecision = `Avoid outdoor ${profile.activity}. Stay indoors and limit outdoor exposure to urgent necessities only.`;
    maskAdvice =
      'Mandatory outdoors: Fit-tested N95/N99 respirator (cloth and surgical masks do not filter fine smog particles).';
    precautions = [
      'Cancel all non-essential outdoor travel and exercise.',
      'Seal window/door gaps with draft stoppers or damp towels if smog seeps inside.',
      'Avoid frying, burning candles, agarbatti, or vacuuming without a HEPA filter.',
      profile.hasPurifier
        ? 'Run your air purifier on High/Turbo in the room where you spend the most time.'
        : 'Consider using a certified HEPA air purifier for your sleeping room if possible.',
    ];
    sensitiveAdvice = [
      'Children, older adults, and respiratory/cardiac patients must remain indoors in filtered air.',
      'Seek prompt medical attention for shortness of breath, dizziness, or chest discomfort.',
    ];
  } else {
    pollutionExplanation = `At AQI ${aqi} (${category.label}), urban smog has reached emergency levels. Even brief unprotected outdoor exposure irritates eyes, throat, and lungs significantly.`;
    shouldAvoidOutdoor = true;
    outdoorDecision = `Hazardous Alert: Do NOT perform ${profile.activity} outside. Remain indoors.`;
    maskAdvice =
      'Critical: Wear a tight-seal N95 or N99 respirator even for 5-minute outdoor errands, plus protective eyewear if eyes burn.';
    precautions = [
      'Stay indoors with all exterior windows and doors tightly shut.',
      'Do not exercise even indoors if air feels hazy or unfiltered; stick to gentle stretching.',
      'Keep indoor air free from smoke, sprays, and dust.',
      profile.hasPurifier
        ? 'Keep your HEPA air purifier running 24/7 in your primary living/sleeping room.'
        : 'Stay in an inner room with closed doors and wet-wipe surfaces twice daily.',
    ];
    sensitiveAdvice = [
      'Medical vigilance required for seniors, infants, asthma/COPD, and heart patients.',
      'Follow your doctor’s action plan immediately if breathing difficulty worsens.',
    ];
  }

  const dailySummary = `Based on your manually entered AQI of ${aqi} (${category.label}) for ${profile.city}, your SmogSafe Safety Score is ${safety.score}/100 (${safety.rating}). ${
    shouldAvoidOutdoor
      ? 'Outdoor activity should be avoided or moved indoors today.'
      : 'Moderate outdoor precautions are recommended based on your planned duration.'
  }`;

  return {
    category,
    safety,
    pollutionExplanation,
    outdoorDecision,
    shouldAvoidOutdoor,
    maskAdvice,
    precautions,
    sensitiveAdvice,
    dailySummary,
  };
}

export function generateDailyRoutine(profile) {
  const aqi = Number(profile.aqi);
  const purifierNote = profile.hasPurifier
    ? 'Keep your HEPA purifier running on Auto/Medium'
    : 'Keep windows closed and wet-wipe dusty surfaces';

  if (aqi <= 50) {
    return {
      morning: [
        {
          id: 'm1',
          time: '6:30 AM – 8:30 AM',
          title: `Enjoy outdoor ${profile.activity === 'Staying Indoors' ? 'walk or stretch' : profile.activity}`,
          detail: 'Fresh morning air is ideal for aerobic activity and deep breathing.',
        },
        {
          id: 'm2',
          time: '8:30 AM – 9:30 AM',
          title: 'Natural home ventilation',
          detail: 'Open opposite windows for 30 minutes to flush out stale overnight indoor air.',
        },
      ],
      afternoon: [
        {
          id: 'a1',
          time: '12:30 PM – 2:30 PM',
          title: 'Hydration & light outdoor break',
          detail: 'Short walk after lunch is safe; wear sun protection if sunny.',
        },
        {
          id: 'a2',
          time: '3:00 PM – 5:00 PM',
          title: 'Routine commute or errands',
          detail: 'Minimal smog risk; keep indoor workspace airy.',
        },
      ],
      evening: [
        {
          id: 'e1',
          time: '6:00 PM – 7:30 PM',
          title: 'Evening relaxation or stroll',
          detail: 'Great conditions for outdoor socializing or cycling.',
        },
        {
          id: 'e2',
          time: '9:30 PM – 10:30 PM',
          title: 'Wind-down & air check',
          detail: 'Close street-facing windows before sleep if traffic noise or dust rises overnight.',
        },
      ],
    };
  }

  if (aqi <= 150) {
    return {
      morning: [
        {
          id: 'm1',
          time: '7:00 AM – 8:30 AM',
          title: aqi > 100 ? 'Indoor stretching & mobility' : 'Brief low-intensity outdoor walk',
          detail:
            aqi > 100
              ? 'Avoid heavy early-morning smog trapping; exercise indoors instead.'
              : 'Keep outdoor sessions under 30–40 minutes away from busy roads.',
        },
        {
          id: 'm2',
          time: '9:00 AM – 10:00 AM',
          title: 'Commute protection',
          detail: 'Use an N95/KN95 mask if commuting via two-wheeler, walking, or open transit.',
        },
      ],
      afternoon: [
        {
          id: 'a1',
          time: '1:00 PM – 2:30 PM',
          title: 'Brief midday ventilation check',
          detail:
            aqi <= 100
              ? 'Midday air often disperses slightly—ventilate briefly for 15 mins if air looks clear.'
              : `Keep windows shut and ${purifierNote.toLowerCase()}.`,
        },
        {
          id: 'a2',
          time: '4:00 PM – 5:30 PM',
          title: 'Anti-inflammatory hydration & snack',
          detail: 'Drink warm water/herbal tea and eat vitamin C-rich fruits to support airway health.',
        },
      ],
      evening: [
        {
          id: 'e1',
          time: '6:30 PM – 8:00 PM',
          title: 'Indoor cardio or yoga',
          detail: 'Avoid evening rush-hour pollution spikes outdoors.',
        },
        {
          id: 'e2',
          time: '9:30 PM – 10:30 PM',
          title: 'Post-commute hygiene & clean sleep room',
          detail: `Wash face, change outdoor clothes, and ${profile.hasPurifier ? 'set bedroom purifier to Sleep/Medium mode' : 'close bedroom windows tightly'}.`,
        },
      ],
    };
  }

  // AQI > 150 (Unhealthy to Hazardous)
  return {
    morning: [
      {
        id: 'm1',
        time: '7:00 AM – 8:30 AM',
        title: 'Stay indoors — gentle breathing & mobility',
        detail: 'Morning temperature inversions trap heavy smog near ground level. Skip outdoor workouts.',
      },
      {
        id: 'm2',
        time: '8:30 AM – 10:00 AM',
        title: 'Seal indoor living space',
        detail: `Keep exterior doors/windows shut. ${purifierNote}. Avoid burning incense or candles.`,
      },
    ],
    afternoon: [
      {
        id: 'a1',
        time: '12:30 PM – 2:00 PM',
        title: 'Essential errands only with N95 mask',
        detail: 'If you must step out, wear a tight-fitting N95/N99 mask and keep trips brief.',
      },
      {
        id: 'a2',
        time: '3:00 PM – 5:00 PM',
        title: 'Wet-mop dust control & kitchen exhaust',
        detail: 'Wet-wipe floors instead of dry sweeping and always run the chimney/exhaust when cooking.',
      },
    ],
    evening: [
      {
        id: 'e1',
        time: '6:30 PM – 8:00 PM',
        title: 'Indoor recovery & steam/hydration',
        detail: 'Stay hydrated, rinse nasal passages with saline if irritated, and rest indoors.',
      },
      {
        id: 'e2',
        time: '9:30 PM – 10:30 PM',
        title: 'Create a Clean-Air Sleep Sanctuary',
        detail: profile.hasPurifier
          ? 'Keep bedroom doors shut and run HEPA purifier continuously overnight.'
          : 'Keep bedroom sealed from outdoor smog and avoid fans blowing settled dust directly at your face.',
      },
    ],
  };
}

export function getIndoorAirTips(profile) {
  const aqi = Number(profile.aqi);

  return [
    {
      id: 'ventilation',
      title: 'Smart Ventilation',
      badge: aqi <= 50 ? 'Open Windows Safe' : aqi <= 100 ? 'Timed Ventilation' : 'Keep Sealed',
      summary:
        aqi <= 50
          ? 'Current AQI is clean—open opposite windows for 20–30 minutes morning and evening for fresh cross-ventilation.'
          : aqi <= 100
            ? 'Ventilate briefly during early afternoon when traffic is lower, and close windows during peak rush hours.'
            : 'Keep exterior windows and balcony doors closed to block PM2.5 smog. Use exhaust fans briefly only while cooking.',
      tips: [
        'Use weatherstripping or door draft stoppers on gaps facing busy streets.',
        'Switch AC to "Recirculate" mode rather than drawing polluted outside air.',
      ],
    },
    {
      id: 'purifier',
      title: 'Air Purifier Guidance',
      badge: profile.hasPurifier ? 'Purifier Active' : 'No Purifier Setup',
      summary: profile.hasPurifier
        ? 'Since you have an air purifier, place it in the room where you sleep or work most (with doors closed) for maximum PM2.5 reduction.'
        : 'Without a purifier, focus on sealing one clean-air bedroom, wet-mopping dust, and running kitchen/bath exhausts sparingly.',
      tips: [
        'Choose True HEPA (H13/H14) purifiers—avoid ozone-generating ionizers.',
        'Match CADR (Clean Air Delivery Rate) to your room size and clean pre-filters every 2–3 weeks.',
      ],
    },
    {
      id: 'dust',
      title: 'Dust Prevention',
      badge: 'Daily Habit',
      summary: 'Settled outdoor smog particles cling to indoor dust and get kicked back into the air when swept.',
      tips: [
        'Wet-mop floors and damp-wipe shelves instead of dry broom sweeping or feather dusting.',
        'Leave shoes at the doorway and change outdoor clothes after commuting in high AQI.',
        'Wash bedsheets and pillowcases weekly in warm water.',
      ],
    },
    {
      id: 'plants',
      title: 'Indoor Plants Info',
      badge: 'Supportive Care',
      summary:
        'Low-maintenance indoor plants improve humidity and comfort, though they cannot replace a HEPA filter against fine PM2.5 smog.',
      tips: [
        'Top hardy choices: Snake Plant, Areca Palm, Peace Lily, and Spider Plant.',
        'Wipe plant leaves gently with a damp cloth weekly so dust doesn’t block leaf pores.',
        'Avoid overwatering soil to prevent indoor mold spores.',
      ],
    },
    {
      id: 'smoke',
      title: 'Avoid Indoor Smoke',
      badge: 'Critical Rule',
      summary:
        'Indoor combustion spikes indoor AQI far above outdoor levels—even brief smoke lingers for hours in closed rooms.',
      tips: [
        'Avoid cigarettes, vaping, scented candles, mosquito coils, and incense (agarbatti) on high-AQI days.',
        'Always turn on your kitchen chimney/exhaust fan and cover pans while frying or tempering spices.',
        'Avoid aerosol sprays and harsh chemical air fresheners.',
      ],
    },
  ];
}

export function generateChatbotReply(userMessage, profile) {
  const q = userMessage.toLowerCase().trim();
  const aqi = Number(profile.aqi);
  const category = getAqiCategory(aqi);
  const analysis = generateHealthAnalysis(profile);

  // Greeting
  if (/^(hi|hello|hey|namaste|good morning|good evening)\b/.test(q)) {
    return `Hello! I'm SmogSafe AI Assistant. Based on your current manual entry for ${profile.city} (AQI ${aqi} – ${category.label}), your Safety Score is ${analysis.safety.score}/100.\n\nAsk me anything about outdoor exercise, masks, air purifiers, indoor air, or sensitive group precautions!`;
  }

  // Current status / summary
  if (q.includes('current') || q.includes('my aqi') || q.includes('summary') || q.includes('safe today') || q.includes('score')) {
    return `Here is your current assessment for ${profile.city} (Manual AQI: ${aqi} – ${category.label}):\n• Safety Score: ${analysis.safety.score}/100 (${analysis.safety.rating})\n• Activity Plan (${profile.activity}, ${profile.duration} mins): ${analysis.outdoorDecision}\n• Mask Guidance: ${analysis.maskAdvice}`;
  }

  // Mask questions
  if (q.includes('mask') || q.includes('n95') || q.includes('kn95') || q.includes('surgical') || q.includes('cloth')) {
    return `Mask Advice (Current AQI: ${aqi}):\n• Best Choice: N95, KN95, or FFP2 respirators filter >=95% of tiny PM2.5 particles when sealed snugly over your nose and chin.\n• Why avoid cloth/surgical masks? Loose surgical or cloth masks allow fine smog particles to leak around the edges.\n• For your current AQI (${aqi}): ${analysis.maskAdvice}`;
  }

  // Exercise / running / walking / kids / outdoor
  if (q.includes('run') || q.includes('jog') || q.includes('walk') || q.includes('exercise') || q.includes('gym') || q.includes('outdoor') || q.includes('sport')) {
    return `Outdoor Activity Guidance at AQI ${aqi} (${category.label}):\nWhen exercising outdoors, you inhale 5–10x more air per minute, pulling pollutants deeper into your lungs.\n\nRecommendation for "${profile.activity}": ${analysis.outdoorDecision}\n\nTip: If AQI is over 150, move workouts indoors—or stick to light stretching if indoor air isn’t filtered.`;
  }

  // Sensitive groups / asthma / kids / elderly
  if (q.includes('asthma') || q.includes('child') || q.includes('kid') || q.includes('elder') || q.includes('parent') || q.includes('pregnant') || q.includes('heart') || q.includes('sensitive')) {
    return `Sensitive Groups Protection (AQI ${aqi}):\nChildren, seniors, pregnant individuals, and people with asthma, COPD, or heart conditions are affected at lower AQI levels.\n\n• ${analysis.sensitiveAdvice.join('\n• ')}\n• Keep prescribed inhalers nearby and prioritize a sealed clean-air room indoors.`;
  }

  // Air purifier / indoor / windows / plants
  if (q.includes('purifier') || q.includes('hepa') || q.includes('window') || q.includes('indoor') || q.includes('plant') || q.includes('ventilation')) {
    return `Indoor Air & Purifier Guidance (Current Purifier: ${profile.hasPurifier ? 'Yes' : 'No'}):\n• Windows: ${aqi <= 50 ? 'Safe to open for cross-ventilation.' : aqi <= 100 ? 'Open briefly midday, keep closed during rush hour.' : 'Keep closed and seal gaps to block smog.'}\n• Purifier: Use a True HEPA (H13) filter sized for your room, keep doors shut, and avoid ionizers/ozone models.\n• Cleaning & Smoke: Wet-mop floors instead of dry sweeping, and avoid incense, candles, and smoky frying without an exhaust fan.\n• Plants: Hardy plants (Snake Plant, Areca Palm) help comfort, though they don’t replace HEPA filtration for PM2.5.`;
  }

  // What is AQI / PM2.5 / categories
  if (q.includes('what is aqi') || q.includes('pm2.5') || q.includes('pm10') || q.includes('scale') || q.includes('category') || q.includes('mean')) {
    return `Understanding AQI (Air Quality Index):\nAQI translates pollutant levels (like tiny PM2.5 particles, PM10 dust, NO2, and ozone) into a 0–500 health scale:\n• 0–50: Good (Green)\n• 51–100: Moderate (Yellow)\n• 101–150: Unhealthy for Sensitive Groups (Orange)\n• 151–200: Unhealthy (Red)\n• 201–300: Very Unhealthy (Purple)\n• 301–500: Hazardous (Maroon)\n\nYour current manual entry is ${aqi} (${category.label}).`;
  }

  // Diet / symptoms / cough / throat
  if (q.includes('cough') || q.includes('throat') || q.includes('eye') || q.includes('headache') || q.includes('food') || q.includes('water')) {
    return `Managing Smog Irritation:\n• Drink plenty of water to keep throat membranes moist.\n• Rinse eyes with clean water or preservative-free lubricating drops if smog causes burning.\n• Use saline nasal spray after commuting in AQI > 150.\n• Eat antioxidant-rich foods (citrus, berries, nuts, leafy greens).\n• Note: If you experience chest pain, wheezing, or persistent shortness of breath, seek medical care.`;
  }

  // Fallback intelligent contextual reply
  return `Thanks for asking! Looking at your current manual profile (${profile.city}, AQI ${aqi} – ${category.label}, ${profile.activity}):\n\n• Key Advice: ${analysis.outdoorDecision}\n• Top Precaution: ${analysis.precautions[0]}\n\nYou can also ask me specifically about "N95 masks", "indoor air purifiers", "running at this AQI", "asthma/kids safety", or "what AQI categories mean".`;
}
