export type Language = 'en' | 'te';

export interface Translations {
  appName: string;
  appSubtitle: string;
  tagline: string;
  taglineSecondary: string;
  startButton: string;
  startOverButton: string;
  learnMoreButton: string;
  backButton: string;
  nextButton: string;
  submitButton: string;
  calculatingResults: string;
  resultsTitle: string;
  resultsSubtitle: string;
  totalImpactTitle: string;
  totalImpactSub: string;
  matchedSchemesCount: string;
  annualBenefitPrefix: string;
  oneTimeBenefitPrefix: string;
  requiredDocuments: string;
  howToApply: string;
  whyYouQualify: string;
  officialPortal: string;
  shareTitle: string;
  printTitle: string;
  copyLinkSuccess: string;
  stepIndicator: string;
  voiceGuide: string;
  stopVoice: string;
  
  // Step 1: District
  step1Title: string;
  step1Subtitle: string;
  selectDistrict: string;
  searchDistrict: string;
  allDistricts: string;
  telangana: string;
  andhraPradesh: string;

  // Step 2: Occupation
  step2Title: string;
  step2Subtitle: string;
  farmer: string;
  dailyWage: string;
  student: string;
  unemployed: string;
  smallBusiness: string;
  govEmployee: string;
  homemaker: string;
  otherOccupation: string;

  // Step 3: Income
  step3Title: string;
  step3Subtitle: string;
  incomeBelow10k: string;
  income10kTo25k: string;
  income25kTo50k: string;
  incomeAbove50k: string;

  // Step 4: Age
  step4Title: string;
  step4Subtitle: string;
  agePlaceholder: string;
  ageQuickPick: string;

  // Step 5: Special Category
  step5Title: string;
  step5Subtitle: string;
  catNone: string;
  catWidow: string;
  catSenior: string;
  catDisabled: string;
  catScSt: string;
  catMinority: string;
  catSingleWoman: string;

  // Step 6: Education
  step6Title: string;
  step6Subtitle: string;
  eduNone: string;
  eduSchool: string;
  eduInter: string;
  eduDegree: string;

  // Features banner
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
}

export const I18N: Record<Language, Translations> = {
  en: {
    appName: "Prajala Hakku",
    appSubtitle: "AI Welfare Scheme Navigator",
    tagline: "Know your rights. Claim what's yours.",
    taglineSecondary: "A dignified, 60-second gateway to government welfare schemes, subsidies, and pensions for Telangana & Andhra Pradesh.",
    startButton: "Find Your Eligible Schemes",
    startOverButton: "Start Over (New Search)",
    learnMoreButton: "How it works",
    backButton: "Back",
    nextButton: "Continue",
    submitButton: "Calculate My Rights & Benefits",
    calculatingResults: "Finding your entitled welfare benefits...",
    resultsTitle: "Potential Schemes to Explore",
    resultsSubtitle: "Preliminary matches based on your answers; confirm current eligibility and benefit amounts with the official scheme office.",
    totalImpactTitle: "Estimated Potential Annual Value",
    totalImpactSub: "Illustrative value if eligible; actual benefits depend on current official criteria.",
    matchedSchemesCount: "Potential Matches",
    annualBenefitPrefix: "Est. Benefit:",
    oneTimeBenefitPrefix: "One-Time Aid:",
    requiredDocuments: "Required Documents to Claim",
    howToApply: "Where & How to Apply",
    whyYouQualify: "Why This May Match",
    officialPortal: "Apply / Visit Office",
    shareTitle: "Share via WhatsApp",
    printTitle: "Download / Print Summary",
    copyLinkSuccess: "Summary copied to clipboard!",
    stepIndicator: "Step",
    voiceGuide: "Listen in Telugu / Voice Help",
    stopVoice: "Mute Audio",

    // Step 1
    step1Title: "Which district do you live in?",
    step1Subtitle: "Select your home district in Telangana or Andhra Pradesh.",
    selectDistrict: "Select district...",
    searchDistrict: "Search district name...",
    allDistricts: "All Districts",
    telangana: "Telangana State",
    andhraPradesh: "Andhra Pradesh State",

    // Step 2
    step2Title: "What is your primary occupation?",
    step2Subtitle: "This helps match agricultural support, artisan grants, and labor welfare.",
    farmer: "Farmer / Cultivator (రైతు)",
    dailyWage: "Daily-Wage Laborer / Artisan (కూలీ)",
    student: "Student / Youth (విద్యార్థి)",
    unemployed: "Unemployed / Job Seeker (నిరుద్యోగి)",
    smallBusiness: "Small Business / Vendor (చిరు వ్యాపారి)",
    govEmployee: "Government / Salaried Employee (ఉద్యోగి)",
    homemaker: "Homemaker / Caregiver (గృహిణి)",
    otherOccupation: "Other / Gig Worker (ఇతర)",

    // Step 3
    step3Title: "What is your monthly household income?",
    step3Subtitle: "Government schemes use income brackets to verify priority criteria.",
    incomeBelow10k: "Under ₹10,000 / month (Priority BPL / White Card)",
    income10kTo25k: "₹10,000 to ₹25,000 / month (Low Income)",
    income25kTo50k: "₹25,000 to ₹50,000 / month (Middle Income)",
    incomeAbove50k: "Above ₹50,000 / month",

    // Step 4
    step4Title: "How old are you?",
    step4Subtitle: "Age determines eligibility for youth scholarships, marriage aid, and senior pensions.",
    agePlaceholder: "Enter your age in years (e.g. 45)",
    ageQuickPick: "Or tap quick age bracket:",

    // Step 5
    step5Title: "Do any of these categories apply to you?",
    step5Subtitle: "Special categories qualify for higher monthly pensions and priority allocation.",
    catNone: "General / None of the below",
    catWidow: "Widow / Single Mother (వితంతువు)",
    catSenior: "Senior Citizen 57+ / 60+ (వయోవృద్ధులు)",
    catDisabled: "Person with Disability (దివ్యాంగులు)",
    catScSt: "SC / ST Community (ఎస్సీ / ఎస్టీ)",
    catMinority: "Minority Community (మైనారిటీ)",
    catSingleWoman: "Single Woman / Deserted (ఒంటరి మహిళ)",

    // Step 6
    step6Title: "What is your highest education level?",
    step6Subtitle: "Relevant for state & national scholarships and skill development stipends.",
    eduNone: "No formal schooling / Literate",
    eduSchool: "School (Up to 10th Class)",
    eduInter: "Intermediate / 12th / ITI / Diploma",
    eduDegree: "Graduate / Post Graduate & above",

    // Landing Features
    feature1Title: "100% Dignity-First",
    feature1Desc: "Welfare is a constitutional entitlement, not charity. Find what belongs to you.",
    feature2Title: "Bilingual & Audio-Friendly",
    feature2Desc: "Seamless switch between Telugu (తెలుగు) & English with voice prompts for low literacy.",
    feature3Title: "AI-Assisted Navigator",
    feature3Desc: "When available, AI helps explain possible matches in plain language. Rule-based matching still works when AI is unavailable."
  },

  te: {
    appName: "ప్రజల హక్కు",
    appSubtitle: "ప్రభుత్వ సంక్షేమ పథకాల మార్గదర్శి",
    tagline: "మీ హక్కులను తెలుసుకోండి. మీకు రావాల్సింది పొందండి.",
    taglineSecondary: "తెలంగాణ మరియు ఆంధ్రప్రదేశ్ పౌరుల కోసం 60 సెకన్లలో ప్రభుత్వ సంక్షేమ పథకాలు, పెన్షన్లు, సబ్సిడీలను సులభంగా తెలుసుకునే వేదిక.",
    startButton: "మీకు అర్హత ఉన్న పథకాలను కనుగొనండి",
    startOverButton: "మళ్లీ మొదటి నుండి వెతకండి",
    learnMoreButton: "ఇది ఎలా పనిచేస్తుంది",
    backButton: "వెనుకకు",
    nextButton: "తరువాత",
    submitButton: "నా హక్కులు & ప్రయోజనాలను లెక్కించండి",
    calculatingResults: "మీకు రావలసిన సంక్షేమ ఫలాలను లెక్కిస్తున్నాము...",
    resultsTitle: "పరిశీలించాల్సిన సంభావ్య పథకాలు",
    resultsSubtitle: "మీరు అందించిన వివరాల ఆధారంగా ప్రాథమిక సరిపోలికలు. ప్రస్తుత అర్హత మరియు ప్రయోజన మొత్తాలను అధికారిక పథక కార్యాలయంలో నిర్ధారించుకోండి.",
    totalImpactTitle: "సంభావ్య వార్షిక ప్రయోజన విలువ",
    totalImpactSub: "అర్హత ఉంటే లభించే అంచనా విలువ; వాస్తవ ప్రయోజనాలు ప్రస్తుత అధికారిక నిబంధనలపై ఆధారపడి ఉంటాయి.",
    matchedSchemesCount: "సంభావ్య సరిపోలికలు",
    annualBenefitPrefix: "వార్షిక ప్రయోజనం:",
    oneTimeBenefitPrefix: "ఏకమొత్తం సహాయం:",
    requiredDocuments: "దరఖాస్తుకు కావలసిన పత్రాలు",
    howToApply: "ఎక్కడ, ఎలా దరఖాస్తు చేసుకోవాలి?",
    whyYouQualify: "ఈ పథకం ఎందుకు సరిపోవచ్చు",
    officialPortal: "దరఖాస్తు / కార్యాలయం సమాచారం",
    shareTitle: "వాట్సాప్‌లో పంపండి",
    printTitle: "వివరాలను డౌన్‌లోడ్ / ప్రింట్ చేయండి",
    copyLinkSuccess: "వివరాలు కాపీ చేయబడ్డాయి!",
    stepIndicator: "దశ",
    voiceGuide: "తెలుగులో వినండి / వాయిస్ సాయం",
    stopVoice: "ఆడియో ఆపండి",

    // Step 1
    step1Title: "మీది ఏ జిల్లా?",
    step1Subtitle: "తెలంగాణ లేదా ఆంధ్రప్రదేశ్‌లోని మీ స్వంత జిల్లాను ఎంచుకోండి.",
    selectDistrict: "జిల్లాను ఎంచుకోండి...",
    searchDistrict: "జిల్లా పేరును వెతకండి...",
    allDistricts: "అన్ని జిల్లాలు",
    telangana: "తెలంగాణ రాష్ట్రం",
    andhraPradesh: "ఆంధ్రప్రదేశ్ రాష్ట్రం",

    // Step 2
    step2Title: "మీ ప్రధాన వృత్తి / జీవనాధారం ఏమిటి?",
    step2Subtitle: "వ్యవసాయ పెట్టుబడి, చేతివృత్తులు, కార్మిక సంక్షేమ పథకాల సరిపోలిక కోసం.",
    farmer: "రైతు / సాగుదారు (Farmer)",
    dailyWage: "దినసరి కూలీ / చేతివృత్తి (Laborer)",
    student: "విద్యార్థి / యువత (Student)",
    unemployed: "నిరుద్యోగి (Unemployed)",
    smallBusiness: "చిరు వ్యాపారి / స్వయం ఉపాధి (Vendor)",
    govEmployee: "ఉద్యోగి (Salaried / Govt)",
    homemaker: "గృహిణి (Homemaker)",
    otherOccupation: "ఇతర వృత్తి (Other)",

    // Step 3
    step3Title: "మీ కుటుంబ నెలసరి ఆదాయం ఎంత?",
    step3Subtitle: "ప్రభుత్వ నిబంధనల ప్రకారం అర్హతలను నిర్ధారించడానికి ఇది అవసరం.",
    incomeBelow10k: "నెలకు ₹10,000 లోపు (తెల్ల రేషన్ కార్డు / BPL)",
    income10kTo25k: "నెలకు ₹10,000 నుండి ₹25,000 వరకు",
    income25kTo50k: "నెలకు ₹25,000 నుండి ₹50,000 వరకు",
    incomeAbove50k: "నెలకు ₹50,000 పైబడి",

    // Step 4
    step4Title: "మీ వయస్సు ఎంత?",
    step4Subtitle: "వయస్సు ఆధారంగా స్కాలర్‌షిప్‌లు, వివాహ కానుకలు, వృద్ధాప్య పింఛన్లు నిర్ణయించబడతాయి.",
    agePlaceholder: "మీ వయస్సు నమోదు చేయండి (ఉదా: 45)",
    ageQuickPick: "లేదా నేరుగా వయస్సు వర్గాన్ని ఎంచుకోండి:",

    // Step 5
    step5Title: "ఈ క్రింది వర్గాలలో మీరు దేనికైనా చెందుతారా?",
    step5Subtitle: "ప్రత్యేక వర్గాలకు ప్రభుత్వం నుండి అధిక పింఛను మరియు ప్రాధాన్యత లభిస్తుంది.",
    catNone: "సాధారణ వర్గం / పైవేవీ కావు",
    catWidow: "వితంతువు / ఒంటరి తల్లి",
    catSenior: "వయోవృద్ధులు (57+ / 60+ ఏళ్లు)",
    catDisabled: "దివ్యాంగులు (సదరం సర్టిఫికేట్)",
    catScSt: "ఎస్సీ / ఎస్టీ వర్గాలు (SC / ST)",
    catMinority: "మైనారిటీ వర్గాలు (Minority)",
    catSingleWoman: "ఒంటరి మహిళ / నిరాశ్రయులు",

    // Step 6
    step6Title: "మీ అత్యున్నత చదువు ఎంతవరకు?",
    step6Subtitle: "రాష్ట్ర, జాతీయ స్కాలర్‌షిప్‌లు మరియు ఉపాధి నైపుణ్యాల కోసం.",
    eduNone: "బడికి వెళ్లలేదు / సంతకం మాత్రమే",
    eduSchool: "పాఠశాల చదువు (10వ తరగతి వరకు)",
    eduInter: "ఇంటర్మీడియట్ / 12వ తరగతి / ITI / డిప్లొమా",
    eduDegree: "డిగ్రీ / పోస్ట్ గ్రాడ్యుయేషన్ అంతకంటే ఎక్కువ",

    // Landing Features
    feature1Title: "100% ఆత్మగౌరవంతో కూడిన హక్కు",
    feature1Desc: "సంక్షేమం అనేది పౌరుల రాజ్యాంగబద్ధమైన హక్కు, దానం కాదు. మీకు రావాల్సింది పొందండి.",
    feature2Title: "తెలుగు & ఇంగ్లీష్ ద్విభాషా వేదిక",
    feature2Desc: "స్పష్టమైన తెలుగు లిపి, సులభమైన పదాలు మరియు చదవలేని వారికి వాయిస్ సదుపాయం.",
    feature3Title: "AI సహాయక నావిగేటర్",
    feature3Desc: "AI అందుబాటులో ఉన్నప్పుడు సంభావ్య సరిపోలికలను సులభమైన భాషలో వివరిస్తుంది. AI అందుబాటులో లేకపోయినా నియమాల ఆధారిత సరిపోలిక పనిచేస్తుంది."
  }
};
