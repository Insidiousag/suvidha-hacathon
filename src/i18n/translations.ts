export type Language = 'en' | 'hi' | 'ta' | 'te' | 'mr' | 'as' | 'gu' | 'pa';

export const languageNames: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी',
  ta: 'தமிழ்',
  te: 'తెలుగు',
  mr: 'मराठी',
  as: 'অসমীয়া',
  gu: 'ગુજરાતી',
  pa: 'ਪੰਜਾਬੀ',
};

export const languageScripts: Record<Language, string> = {
  en: 'A',
  hi: 'अ',
  ta: 'அ',
  te: 'అ',
  mr: 'अ',
  as: 'অ',
  gu: 'અ',
  pa: 'ਅ',
};

// BCP-47 lang codes for SpeechSynthesis
export const languageVoiceCodes: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  mr: 'mr-IN',
  as: 'as-IN',
  gu: 'gu-IN',
  pa: 'pa-IN',
};

type TranslationStrings = {
  welcome: {
    title: string;
    subtitle: string;
    selectLanguage: string;
    continue: string;
    govtTag: string;
  };
  auth: {
    title: string;
    subtitle: string;
    aadhaarTab: string;
    mobileTab: string;
    accountTab: string;
    aadhaarPlaceholder: string;
    mobilePlaceholder: string;
    accountPlaceholder: string;
    sendOtp: string;
    enterOtp: string;
    verifyOtp: string;
    resendOtp: string;
    login: string;
    verifying: string;
    sessionTimeout: string;
    logout: string;
  };
  dashboard: {
    title: string;
    welcome: string;
    electricity: string;
    gas: string;
    municipal: string;
    lastBill: string;
    dueDate: string;
    pendingComplaints: string;
    payNow: string;
    viewDetails: string;
    notifications: string;
    quickActions: string;
    payBill: string;
    newConnection: string;
    fileComplaint: string;
    trackStatus: string;
    documents: string;
    departments: string;
    propertyTax: string;
  };
  bill: {
    title: string;
    consumption: string;
    breakdown: string;
    total: string;
    pay: string;
    paymentMethod: string;
    upi: string;
    card: string;
    netBanking: string;
    processing: string;
    success: string;
    receipt: string;
    print: string;
    download: string;
    transactionId: string;
    razorpaySecure: string;
    poweredBy: string;
  };
  service: {
    title: string;
    newConnection: string;
    meterReading: string;
    nameChange: string;
    step: string;
    next: string;
    previous: string;
    submit: string;
    requestId: string;
    submitted: string;
    personalDetails: string;
    address: string;
    documents: string;
    review: string;
    fullName: string;
    phone: string;
    email: string;
    addressLine: string;
    city: string;
    pincode: string;
    uploadDoc: string;
  };
  grievance: {
    title: string;
    category: string;
    description: string;
    uploadPhoto: string;
    submit: string;
    complaintId: string;
    estimatedResolution: string;
    billingDispute: string;
    supplyIssue: string;
    qualityComplaint: string;
    meterIssue: string;
    other: string;
    priority: string;
    high: string;
    medium: string;
    low: string;
  };
  tracking: {
    title: string;
    pending: string;
    inProgress: string;
    resolved: string;
    paymentHistory: string;
    consumptionTrends: string;
    filterByDate: string;
    filterByUtility: string;
    all: string;
    requestId: string;
    status: string;
    date: string;
    type: string;
    amount: string;
  };
  departments: {
    birthDeath: string;
    birthDeathDesc: string;
    tradeLicense: string;
    tradeLicenseDesc: string;
    pension: string;
    pensionDesc: string;
    transportPass: string;
    transportPassDesc: string;
    propertyTax: string;
    propertyTaxDesc: string;
    applyNow: string;
    trackApplication: string;
    downloadCertificate: string;
    renewLicense: string;
    checkEligibility: string;
    applyPass: string;
    renewPass: string;
    payTax: string;
    assessmentNo: string;
    ownerName: string;
    propertyType: string;
    residential: string;
    commercial: string;
    taxAmount: string;
    applicationId: string;
    certificateType: string;
    birthCertificate: string;
    deathCertificate: string;
    licenseNo: string;
    businessName: string;
    businessType: string;
    pensionId: string;
    pensionType: string;
    oldAge: string;
    widow: string;
    disability: string;
    passType: string;
    busPass: string;
    metroPass: string;
    monthlyPass: string;
  };
  notifications: {
    powerOutage: string;
    gasMaintenance: string;
    waterPayment: string;
    waterTankCleaning: string;
    propertyTaxDue: string;
    pensionCredit: string;
  };
  voice: {
    start: string;
    stop: string;
    listening: string;
    readPage: string;
  };
  accessibility: {
    elderMode: string;
    highContrast: string;
    largeText: string;
    voiceNav: string;
  };
  chatbot: {
    title: string;
    placeholder: string;
    send: string;
    greeting: string;
  };
  receipt: {
    govtOfIndia: string;
    department: string;
    officialReceipt: string;
    receiptNo: string;
    dateTime: string;
    consumerName: string;
    accountNo: string;
    serviceType: string;
    amountPaid: string;
    paymentMode: string;
    digitalSignature: string;
    disclaimer: string;
  };
  common: {
    back: string;
    home: string;
    cancel: string;
    confirm: string;
    loading: string;
    error: string;
    success: string;
    changeLanguage: string;
    admin: string;
    units: string;
    rupees: string;
  };
};

const en: TranslationStrings = {
  welcome: {
    title: 'Smart City Civic Services',
    subtitle: 'Self-Service Kiosk for Electricity, Gas & Municipal Services',
    selectLanguage: 'Select Your Language',
    continue: 'Continue',
    govtTag: 'Government of India • Ministry of Housing & Urban Affairs',
  },
  auth: {
    title: 'Citizen Login',
    subtitle: 'Verify your identity to access services',
    aadhaarTab: 'Aadhaar',
    mobileTab: 'Mobile OTP',
    accountTab: 'Account ID',
    aadhaarPlaceholder: 'Enter 12-digit Aadhaar number',
    mobilePlaceholder: 'Enter 10-digit mobile number',
    accountPlaceholder: 'Enter your Account ID',
    sendOtp: 'Send OTP',
    enterOtp: 'Enter OTP',
    verifyOtp: 'Verify OTP',
    resendOtp: 'Resend OTP',
    login: 'Login',
    verifying: 'Verifying...',
    sessionTimeout: 'Session active',
    logout: 'Logout',
  },
  dashboard: {
    title: 'Service Dashboard',
    welcome: 'Welcome',
    electricity: 'Electricity',
    gas: 'Gas',
    municipal: 'Municipal (Water & Waste)',
    lastBill: 'Last Bill',
    dueDate: 'Due Date',
    pendingComplaints: 'Pending Complaints',
    payNow: 'Pay Now',
    viewDetails: 'View Details',
    notifications: 'Notifications & Alerts',
    quickActions: 'Quick Actions',
    payBill: 'Pay Bill',
    newConnection: 'New Connection',
    fileComplaint: 'File Complaint',
    trackStatus: 'Track Status',
    documents: 'Documents',
    departments: 'Department Services',
    propertyTax: 'Property Tax',
  },
  bill: {
    title: 'Bill Details',
    consumption: 'Consumption',
    breakdown: 'Charge Breakdown',
    total: 'Total Amount',
    pay: 'Pay Now',
    paymentMethod: 'Select Payment Method',
    upi: 'UPI (GPay / PhonePe / Paytm)',
    card: 'Debit/Credit Card',
    netBanking: 'Net Banking',
    processing: 'Processing Payment...',
    success: 'Payment Successful!',
    receipt: 'Payment Receipt',
    print: 'Print Receipt',
    download: 'Download',
    transactionId: 'Transaction ID',
    razorpaySecure: 'Secured by Razorpay',
    poweredBy: 'Powered by',
  },
  service: {
    title: 'Service Requests',
    newConnection: 'New Connection',
    meterReading: 'Meter Reading',
    nameChange: 'Name/Address Change',
    step: 'Step',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    requestId: 'Request ID',
    submitted: 'Request Submitted Successfully!',
    personalDetails: 'Personal Details',
    address: 'Address',
    documents: 'Documents',
    review: 'Review & Submit',
    fullName: 'Full Name',
    phone: 'Phone Number',
    email: 'Email',
    addressLine: 'Address Line',
    city: 'City',
    pincode: 'PIN Code',
    uploadDoc: 'Upload Document',
  },
  grievance: {
    title: 'Register Complaint',
    category: 'Complaint Category',
    description: 'Describe Your Issue',
    uploadPhoto: 'Upload Photo (Optional)',
    submit: 'Submit Complaint',
    complaintId: 'Complaint ID',
    estimatedResolution: 'Estimated Resolution',
    billingDispute: 'Billing Dispute',
    supplyIssue: 'Supply Disruption',
    qualityComplaint: 'Quality Issue',
    meterIssue: 'Meter Problem',
    other: 'Other',
    priority: 'Priority',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  },
  tracking: {
    title: 'Track Status & History',
    pending: 'Pending',
    inProgress: 'In Progress',
    resolved: 'Resolved',
    paymentHistory: 'Payment History',
    consumptionTrends: 'Consumption Trends',
    filterByDate: 'Filter by Date',
    filterByUtility: 'Filter by Utility',
    all: 'All',
    requestId: 'Request ID',
    status: 'Status',
    date: 'Date',
    type: 'Type',
    amount: 'Amount',
  },
  departments: {
    birthDeath: 'Birth / Death Certificate',
    birthDeathDesc: 'Apply for birth or death certificates, upload documents, track status',
    tradeLicense: 'Trade License',
    tradeLicenseDesc: 'New license applications, renewals, and document submission',
    pension: 'Pension Services',
    pensionDesc: 'Check eligibility, payment status, and update details',
    transportPass: 'Urban Transport Pass',
    transportPassDesc: 'Apply or renew bus/metro passes with digital verification',
    propertyTax: 'Property Tax',
    propertyTaxDesc: 'Pay property tax, view assessment details, download receipts',
    applyNow: 'Apply Now',
    trackApplication: 'Track Application',
    downloadCertificate: 'Download Certificate',
    renewLicense: 'Renew License',
    checkEligibility: 'Check Eligibility',
    applyPass: 'Apply for Pass',
    renewPass: 'Renew Pass',
    payTax: 'Pay Tax',
    assessmentNo: 'Assessment Number',
    ownerName: 'Owner Name',
    propertyType: 'Property Type',
    residential: 'Residential',
    commercial: 'Commercial',
    taxAmount: 'Tax Amount',
    applicationId: 'Application ID',
    certificateType: 'Certificate Type',
    birthCertificate: 'Birth Certificate',
    deathCertificate: 'Death Certificate',
    licenseNo: 'License Number',
    businessName: 'Business Name',
    businessType: 'Business Type',
    pensionId: 'Pension ID',
    pensionType: 'Pension Type',
    oldAge: 'Old Age Pension',
    widow: 'Widow Pension',
    disability: 'Disability Pension',
    passType: 'Pass Type',
    busPass: 'Bus Pass',
    metroPass: 'Metro Pass',
    monthlyPass: 'Monthly Pass',
  },
  notifications: {
    powerOutage: 'Scheduled power outage on Mar 5, 10AM-2PM in Sector 15',
    gasMaintenance: 'Gas pipeline maintenance in Zone B on Mar 8',
    waterPayment: 'Water bill payment of ₹625 received successfully',
    waterTankCleaning: 'Water tank cleaning scheduled for Mar 12',
    propertyTaxDue: 'Property tax payment due by Mar 31, 2026',
    pensionCredit: 'Pension amount ₹3,000 credited for February 2026',
  },
  voice: {
    start: 'Start Voice Guide',
    stop: 'Stop Voice',
    listening: 'Reading...',
    readPage: 'Read This Page',
  },
  accessibility: {
    elderMode: 'Elder-Friendly Mode',
    highContrast: 'High Contrast',
    largeText: 'Large Text',
    voiceNav: 'Voice Navigation',
  },
  chatbot: {
    title: 'Civic Services Assistant',
    placeholder: 'Ask about any service...',
    send: 'Send',
    greeting: 'Hello! I\'m your Smart City assistant. How can I help you today? You can ask about bill payments, certificates, complaints, or any civic service.',
  },
  receipt: {
    govtOfIndia: 'Government of India',
    department: 'Department of Urban Services',
    officialReceipt: 'Official Payment Receipt',
    receiptNo: 'Receipt No.',
    dateTime: 'Date & Time',
    consumerName: 'Consumer Name',
    accountNo: 'Account Number',
    serviceType: 'Service Type',
    amountPaid: 'Amount Paid',
    paymentMode: 'Payment Mode',
    digitalSignature: 'Digitally Verified',
    disclaimer: 'This is a computer generated receipt. No signature required.',
  },
  common: {
    back: 'Back',
    home: 'Home',
    cancel: 'Cancel',
    confirm: 'Confirm',
    loading: 'Loading...',
    error: 'Something went wrong',
    success: 'Success',
    changeLanguage: 'Change Language',
    admin: 'Admin',
    units: 'Units',
    rupees: '₹',
  },
};

const hi: TranslationStrings = {
  welcome: { title: 'स्मार्ट सिटी नागरिक सेवाएं', subtitle: 'बिजली, गैस और नगरपालिका सेवाओं के लिए स्वयं-सेवा कियोस्क', selectLanguage: 'अपनी भाषा चुनें', continue: 'आगे बढ़ें', govtTag: 'भारत सरकार • आवास एवं शहरी कार्य मंत्रालय' },
  auth: { title: 'नागरिक लॉगिन', subtitle: 'सेवाओं तक पहुंचने के लिए अपनी पहचान सत्यापित करें', aadhaarTab: 'आधार', mobileTab: 'मोबाइल OTP', accountTab: 'खाता ID', aadhaarPlaceholder: '12 अंकों का आधार नंबर दर्ज करें', mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें', accountPlaceholder: 'अपना खाता ID दर्ज करें', sendOtp: 'OTP भेजें', enterOtp: 'OTP दर्ज करें', verifyOtp: 'OTP सत्यापित करें', resendOtp: 'OTP पुनः भेजें', login: 'लॉगिन', verifying: 'सत्यापन हो रहा है...', sessionTimeout: 'सत्र सक्रिय', logout: 'लॉगआउट' },
  dashboard: { title: 'सेवा डैशबोर्ड', welcome: 'स्वागत है', electricity: 'बिजली', gas: 'गैस', municipal: 'नगरपालिका (जल और कचरा)', lastBill: 'अंतिम बिल', dueDate: 'देय तिथि', pendingComplaints: 'लंबित शिकायतें', payNow: 'अभी भुगतान करें', viewDetails: 'विवरण देखें', notifications: 'सूचनाएं और अलर्ट', quickActions: 'त्वरित कार्य', payBill: 'बिल भुगतान', newConnection: 'नया कनेक्शन', fileComplaint: 'शिकायत दर्ज करें', trackStatus: 'स्थिति ट्रैक करें', documents: 'दस्तावेज़', departments: 'विभाग सेवाएं', propertyTax: 'संपत्ति कर' },
  bill: { title: 'बिल विवरण', consumption: 'खपत', breakdown: 'शुल्क विवरण', total: 'कुल राशि', pay: 'अभी भुगतान करें', paymentMethod: 'भुगतान विधि चुनें', upi: 'UPI (GPay / PhonePe / Paytm)', card: 'डेबिट/क्रेडिट कार्ड', netBanking: 'नेट बैंकिंग', processing: 'भुगतान प्रक्रिया में...', success: 'भुगतान सफल!', receipt: 'भुगतान रसीद', print: 'रसीद प्रिंट करें', download: 'डाउनलोड', transactionId: 'लेनदेन ID', razorpaySecure: 'रेज़रपे द्वारा सुरक्षित', poweredBy: 'संचालित' },
  service: { title: 'सेवा अनुरोध', newConnection: 'नया कनेक्शन', meterReading: 'मीटर रीडिंग', nameChange: 'नाम/पता परिवर्तन', step: 'चरण', next: 'अगला', previous: 'पिछला', submit: 'जमा करें', requestId: 'अनुरोध ID', submitted: 'अनुरोध सफलतापूर्वक जमा!', personalDetails: 'व्यक्तिगत विवरण', address: 'पता', documents: 'दस्तावेज़', review: 'समीक्षा और जमा', fullName: 'पूरा नाम', phone: 'फोन नंबर', email: 'ईमेल', addressLine: 'पता', city: 'शहर', pincode: 'पिन कोड', uploadDoc: 'दस्तावेज़ अपलोड करें' },
  grievance: { title: 'शिकायत दर्ज करें', category: 'शिकायत श्रेणी', description: 'अपनी समस्या बताएं', uploadPhoto: 'फोटो अपलोड करें (वैकल्पिक)', submit: 'शिकायत जमा करें', complaintId: 'शिकायत ID', estimatedResolution: 'अनुमानित समाधान', billingDispute: 'बिलिंग विवाद', supplyIssue: 'आपूर्ति बाधा', qualityComplaint: 'गुणवत्ता शिकायत', meterIssue: 'मीटर समस्या', other: 'अन्य', priority: 'प्राथमिकता', high: 'उच्च', medium: 'मध्यम', low: 'निम्न' },
  tracking: { title: 'स्थिति ट्रैक करें और इतिहास', pending: 'लंबित', inProgress: 'प्रगति में', resolved: 'समाधान', paymentHistory: 'भुगतान इतिहास', consumptionTrends: 'खपत रुझान', filterByDate: 'तिथि द्वारा फ़िल्टर', filterByUtility: 'उपयोगिता द्वारा फ़िल्टर', all: 'सभी', requestId: 'अनुरोध ID', status: 'स्थिति', date: 'तिथि', type: 'प्रकार', amount: 'राशि' },
  departments: { birthDeath: 'जन्म / मृत्यु प्रमाण पत्र', birthDeathDesc: 'जन्म या मृत्यु प्रमाण पत्र के लिए आवेदन करें, दस्तावेज़ अपलोड करें', tradeLicense: 'व्यापार लाइसेंस', tradeLicenseDesc: 'नया लाइसेंस, नवीनीकरण और दस्तावेज़ जमा', pension: 'पेंशन सेवाएं', pensionDesc: 'पात्रता जांचें, भुगतान स्थिति और विवरण अपडेट करें', transportPass: 'शहरी परिवहन पास', transportPassDesc: 'बस/मेट्रो पास के लिए आवेदन या नवीनीकरण करें', propertyTax: 'संपत्ति कर', propertyTaxDesc: 'संपत्ति कर भुगतान करें, मूल्यांकन देखें, रसीद डाउनलोड करें', applyNow: 'अभी आवेदन करें', trackApplication: 'आवेदन ट्रैक करें', downloadCertificate: 'प्रमाण पत्र डाउनलोड करें', renewLicense: 'लाइसेंस नवीनीकरण', checkEligibility: 'पात्रता जांचें', applyPass: 'पास के लिए आवेदन', renewPass: 'पास नवीनीकरण', payTax: 'कर भुगतान', assessmentNo: 'मूल्यांकन संख्या', ownerName: 'मालिक का नाम', propertyType: 'संपत्ति प्रकार', residential: 'आवासीय', commercial: 'वाणिज्यिक', taxAmount: 'कर राशि', applicationId: 'आवेदन ID', certificateType: 'प्रमाण पत्र प्रकार', birthCertificate: 'जन्म प्रमाण पत्र', deathCertificate: 'मृत्यु प्रमाण पत्र', licenseNo: 'लाइसेंस संख्या', businessName: 'व्यापार का नाम', businessType: 'व्यापार प्रकार', pensionId: 'पेंशन ID', pensionType: 'पेंशन प्रकार', oldAge: 'वृद्धावस्था पेंशन', widow: 'विधवा पेंशन', disability: 'दिव्यांग पेंशन', passType: 'पास प्रकार', busPass: 'बस पास', metroPass: 'मेट्रो पास', monthlyPass: 'मासिक पास' },
  notifications: { powerOutage: '5 मार्च को सेक्टर 15 में 10AM-2PM तक बिजली कटौती निर्धारित', gasMaintenance: '8 मार्च को ज़ोन B में गैस पाइपलाइन रखरखाव', waterPayment: '₹625 का जल बिल भुगतान सफलतापूर्वक प्राप्त', waterTankCleaning: '12 मार्च को पानी की टंकी सफाई निर्धारित', propertyTaxDue: '31 मार्च 2026 तक संपत्ति कर भुगतान देय', pensionCredit: 'फरवरी 2026 के लिए ₹3,000 पेंशन राशि जमा' },
  voice: { start: 'वॉयस गाइड शुरू करें', stop: 'आवाज़ रोकें', listening: 'पढ़ रहा है...', readPage: 'यह पृष्ठ पढ़ें' },
  accessibility: { elderMode: 'बुज़ुर्ग-अनुकूल मोड', highContrast: 'उच्च कंट्रास्ट', largeText: 'बड़ा टेक्स्ट', voiceNav: 'वॉयस नेविगेशन' },
  chatbot: { title: 'नागरिक सेवा सहायक', placeholder: 'किसी भी सेवा के बारे में पूछें...', send: 'भेजें', greeting: 'नमस्ते! मैं आपका स्मार्ट सिटी सहायक हूं। मैं आपकी कैसे मदद कर सकता हूं? बिल भुगतान, प्रमाण पत्र, शिकायत या किसी भी सेवा के बारे में पूछें।' },
  receipt: { govtOfIndia: 'भारत सरकार', department: 'शहरी सेवा विभाग', officialReceipt: 'आधिकारिक भुगतान रसीद', receiptNo: 'रसीद क्र.', dateTime: 'दिनांक एवं समय', consumerName: 'उपभोक्ता नाम', accountNo: 'खाता संख्या', serviceType: 'सेवा प्रकार', amountPaid: 'भुगतान राशि', paymentMode: 'भुगतान माध्यम', digitalSignature: 'डिजिटल रूप से सत्यापित', disclaimer: 'यह कंप्यूटर जनित रसीद है। हस्ताक्षर आवश्यक नहीं।' },
  common: { back: 'वापस', home: 'होम', cancel: 'रद्द करें', confirm: 'पुष्टि करें', loading: 'लोड हो रहा है...', error: 'कुछ गलत हुआ', success: 'सफल', changeLanguage: 'भाषा बदलें', admin: 'व्यवस्थापक', units: 'इकाइयाँ', rupees: '₹' },
};

const ta: TranslationStrings = {
  welcome: { title: 'ஸ்மார்ட் சிட்டி குடிமக்கள் சேவைகள்', subtitle: 'மின்சாரம், எரிவாயு மற்றும் நகராட்சி சேவைகளுக்கான சுய-சேவை கியோஸ்க்', selectLanguage: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்', continue: 'தொடரவும்', govtTag: 'இந்திய அரசு • வீட்டுவசதி மற்றும் நகர்ப்புற விவகாரங்கள் அமைச்சகம்' },
  auth: { title: 'குடிமகன் உள்நுழைவு', subtitle: 'சேவைகளை அணுக உங்கள் அடையாளத்தை சரிபார்க்கவும்', aadhaarTab: 'ஆதார்', mobileTab: 'மொபைல் OTP', accountTab: 'கணக்கு ID', aadhaarPlaceholder: '12 இலக்க ஆதார் எண்ணை உள்ளிடவும்', mobilePlaceholder: '10 இலக்க மொபைல் எண்ணை உள்ளிடவும்', accountPlaceholder: 'உங்கள் கணக்கு ID-ஐ உள்ளிடவும்', sendOtp: 'OTP அனுப்பு', enterOtp: 'OTP உள்ளிடவும்', verifyOtp: 'OTP சரிபார்', resendOtp: 'OTP மீண்டும் அனுப்பு', login: 'உள்நுழை', verifying: 'சரிபார்க்கிறது...', sessionTimeout: 'அமர்வு செயலில்', logout: 'வெளியேறு' },
  dashboard: { title: 'சேவை டாஷ்போர்டு', welcome: 'வரவேற்கிறோம்', electricity: 'மின்சாரம்', gas: 'எரிவாயு', municipal: 'நகராட்சி (நீர் & கழிவு)', lastBill: 'கடைசி பில்', dueDate: 'நிலுவை தேதி', pendingComplaints: 'நிலுவையில் உள்ள புகார்கள்', payNow: 'இப்போது செலுத்து', viewDetails: 'விவரங்களைக் காண்க', notifications: 'அறிவிப்புகள் & எச்சரிக்கைகள்', quickActions: 'விரைவு செயல்கள்', payBill: 'பில் செலுத்து', newConnection: 'புதிய இணைப்பு', fileComplaint: 'புகார் பதிவு', trackStatus: 'நிலை கண்காணி', documents: 'ஆவணங்கள்', departments: 'துறை சேவைகள்', propertyTax: 'சொத்து வரி' },
  bill: { title: 'பில் விவரங்கள்', consumption: 'நுகர்வு', breakdown: 'கட்டண விவரம்', total: 'மொத்த தொகை', pay: 'இப்போது செலுத்து', paymentMethod: 'செலுத்தும் முறையைத் தேர்ந்தெடுக்கவும்', upi: 'UPI (GPay / PhonePe / Paytm)', card: 'டெபிட்/கிரெடிட் கார்டு', netBanking: 'நெட் பேங்கிங்', processing: 'செலுத்துதல் நடைபெறுகிறது...', success: 'செலுத்தல் வெற்றி!', receipt: 'செலுத்தல் ரசீது', print: 'ரசீது அச்சிடு', download: 'பதிவிறக்கம்', transactionId: 'பரிவர்த்தனை ID', razorpaySecure: 'ரேசர்பே மூலம் பாதுகாக்கப்பட்டது', poweredBy: 'இயக்குவது' },
  service: { title: 'சேவை கோரிக்கைகள்', newConnection: 'புதிய இணைப்பு', meterReading: 'மீட்டர் வாசிப்பு', nameChange: 'பெயர்/முகவரி மாற்றம்', step: 'படி', next: 'அடுத்து', previous: 'முந்தைய', submit: 'சமர்ப்பி', requestId: 'கோரிக்கை ID', submitted: 'கோரிக்கை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!', personalDetails: 'தனிப்பட்ட விவரங்கள்', address: 'முகவரி', documents: 'ஆவணங்கள்', review: 'மதிப்பாய்வு & சமர்ப்பி', fullName: 'முழு பெயர்', phone: 'தொலைபேசி எண்', email: 'மின்னஞ்சல்', addressLine: 'முகவரி', city: 'நகரம்', pincode: 'பின் குறியீடு', uploadDoc: 'ஆவணத்தை பதிவேற்றவும்' },
  grievance: { title: 'புகார் பதிவு', category: 'புகார் வகை', description: 'உங்கள் சிக்கலை விவரிக்கவும்', uploadPhoto: 'புகைப்படம் பதிவேற்று (விருப்பத்திற்கு)', submit: 'புகார் சமர்ப்பி', complaintId: 'புகார் ID', estimatedResolution: 'மதிப்பிடப்பட்ட தீர்வு', billingDispute: 'பில்லிங் தகராறு', supplyIssue: 'விநியோக தடை', qualityComplaint: 'தரச் சிக்கல்', meterIssue: 'மீட்டர் பிரச்சனை', other: 'மற்றவை', priority: 'முன்னுரிமை', high: 'உயர்', medium: 'நடுத்தர', low: 'குறைவு' },
  tracking: { title: 'நிலை கண்காணி & வரலாறு', pending: 'நிலுவை', inProgress: 'நடைபெறுகிறது', resolved: 'தீர்வு', paymentHistory: 'செலுத்தல் வரலாறு', consumptionTrends: 'நுகர்வு போக்குகள்', filterByDate: 'தேதி வாரியாக வடிகட்டு', filterByUtility: 'சேவை வாரியாக வடிகட்டு', all: 'அனைத்தும்', requestId: 'கோரிக்கை ID', status: 'நிலை', date: 'தேதி', type: 'வகை', amount: 'தொகை' },
  departments: { birthDeath: 'பிறப்பு / இறப்பு சான்றிதழ்', birthDeathDesc: 'பிறப்பு அல்லது இறப்பு சான்றிதழுக்கு விண்ணப்பிக்கவும்', tradeLicense: 'வர்த்தக உரிமம்', tradeLicenseDesc: 'புதிய உரிமம், புதுப்பித்தல் மற்றும் ஆவண சமர்ப்பணம்', pension: 'ஓய்வூதிய சேவைகள்', pensionDesc: 'தகுதியை சரிபார்க்கவும், கொடுப்பனவு நிலை பார்க்கவும்', transportPass: 'நகர்ப்புற போக்குவரத்து பாஸ்', transportPassDesc: 'பேருந்து/மெட்ரோ பாஸ் விண்ணப்பம் அல்லது புதுப்பித்தல்', propertyTax: 'சொத்து வரி', propertyTaxDesc: 'சொத்து வரி செலுத்து, மதிப்பீடு பார்', applyNow: 'இப்போது விண்ணப்பி', trackApplication: 'விண்ணப்பம் கண்காணி', downloadCertificate: 'சான்றிதழ் பதிவிறக்கம்', renewLicense: 'உரிமம் புதுப்பி', checkEligibility: 'தகுதி சரிபார்', applyPass: 'பாஸ் விண்ணப்பம்', renewPass: 'பாஸ் புதுப்பி', payTax: 'வரி செலுத்து', assessmentNo: 'மதிப்பீட்டு எண்', ownerName: 'உரிமையாளர் பெயர்', propertyType: 'சொத்து வகை', residential: 'குடியிருப்பு', commercial: 'வணிக', taxAmount: 'வரி தொகை', applicationId: 'விண்ணப்ப ID', certificateType: 'சான்றிதழ் வகை', birthCertificate: 'பிறப்பு சான்றிதழ்', deathCertificate: 'இறப்பு சான்றிதழ்', licenseNo: 'உரிம எண்', businessName: 'வணிகப் பெயர்', businessType: 'வணிக வகை', pensionId: 'ஓய்வூதிய ID', pensionType: 'ஓய்வூதிய வகை', oldAge: 'முதியோர் ஓய்வூதியம்', widow: 'விதவை ஓய்வூதியம்', disability: 'மாற்றுத்திறன் ஓய்வூதியம்', passType: 'பாஸ் வகை', busPass: 'பேருந்து பாஸ்', metroPass: 'மெட்ரோ பாஸ்', monthlyPass: 'மாதாந்திர பாஸ்' },
  notifications: { powerOutage: 'மார்ச் 5 அன்று செக்டர் 15-ல் 10AM-2PM மின்தடை', gasMaintenance: 'மார்ச் 8 அன்று ஜோன் B-ல் எரிவாயு குழாய் பராமரிப்பு', waterPayment: '₹625 நீர் கட்டணம் வெற்றிகரமாக பெறப்பட்டது', waterTankCleaning: 'மார்ச் 12 அன்று நீர் தொட்டி சுத்தம்', propertyTaxDue: 'மார்ச் 31, 2026 க்குள் சொத்து வரி செலுத்தவும்', pensionCredit: 'பிப்ரவரி 2026 க்கான ₹3,000 ஓய்வூதியம் வரவு' },
  voice: { start: 'குரல் வழிகாட்டி தொடங்கு', stop: 'குரல் நிறுத்து', listening: 'படிக்கிறது...', readPage: 'இந்த பக்கத்தை படிக்கவும்' },
  accessibility: { elderMode: 'முதியோர்-நட்பு பயன்முறை', highContrast: 'உயர் மாறுபாடு', largeText: 'பெரிய எழுத்து', voiceNav: 'குரல் வழிசெலுத்தல்' },
  chatbot: { title: 'குடிமக்கள் சேவை உதவியாளர்', placeholder: 'எந்த சேவையைப் பற்றியும் கேளுங்கள்...', send: 'அனுப்பு', greeting: 'வணக்கம்! நான் உங்கள் ஸ்மார்ட் சிட்டி உதவியாளர். உங்களுக்கு எப்படி உதவ முடியும்?' },
  receipt: { govtOfIndia: 'இந்திய அரசு', department: 'நகர்ப்புற சேவைகள் துறை', officialReceipt: 'அதிகாரப்பூர்வ செலுத்தல் ரசீது', receiptNo: 'ரசீது எண்.', dateTime: 'தேதி & நேரம்', consumerName: 'நுகர்வோர் பெயர்', accountNo: 'கணக்கு எண்', serviceType: 'சேவை வகை', amountPaid: 'செலுத்திய தொகை', paymentMode: 'செலுத்தல் முறை', digitalSignature: 'டிஜிட்டல் சரிபார்ப்பு', disclaimer: 'இது கணினி உருவாக்கிய ரசீது. கையொப்பம் தேவையில்லை.' },
  common: { back: 'பின்செல்', home: 'முகப்பு', cancel: 'ரத்து', confirm: 'உறுதிப்படுத்து', loading: 'ஏற்றுகிறது...', error: 'ஏதோ தவறு நடந்தது', success: 'வெற்றி', changeLanguage: 'மொழி மாற்று', admin: 'நிர்வாகி', units: 'அலகுகள்', rupees: '₹' },
};

const te: TranslationStrings = {
  welcome: { title: 'స్మార్ట్ సిటీ పౌర సేవలు', subtitle: 'విద్యుత్, గ్యాస్ మరియు మున్సిపల్ సేవలకు స్వయం-సేవ కియోస్క్', selectLanguage: 'మీ భాషను ఎంచుకోండి', continue: 'కొనసాగించు', govtTag: 'భారత ప్రభుత్వం • గృహనిర్మాణ మరియు పట్టణ వ్యవహారాల మంత్రిత్వ శాఖ' },
  auth: { title: 'పౌరుడి లాగిన్', subtitle: 'సేవలను యాక్సెస్ చేయడానికి మీ గుర్తింపును ధృవీకరించండి', aadhaarTab: 'ఆధార్', mobileTab: 'మొబైల్ OTP', accountTab: 'ఖాతా ID', aadhaarPlaceholder: '12 అంకెల ఆధార్ నంబర్ నమోదు చేయండి', mobilePlaceholder: '10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి', accountPlaceholder: 'మీ ఖాతా ID నమోదు చేయండి', sendOtp: 'OTP పంపు', enterOtp: 'OTP నమోదు చేయండి', verifyOtp: 'OTP ధృవీకరించు', resendOtp: 'OTP మళ్ళీ పంపు', login: 'లాగిన్', verifying: 'ధృవీకరిస్తోంది...', sessionTimeout: 'సెషన్ యాక్టివ్', logout: 'లాగ్ అవుట్' },
  dashboard: { title: 'సేవ డాష్‌బోర్డ్', welcome: 'స్వాగతం', electricity: 'విద్యుత్', gas: 'గ్యాస్', municipal: 'మున్సిపల్ (నీరు & వ్యర్థం)', lastBill: 'చివరి బిల్లు', dueDate: 'చెల్లింపు తేదీ', pendingComplaints: 'పెండింగ్ ఫిర్యాదులు', payNow: 'ఇప్పుడు చెల్లించు', viewDetails: 'వివరాలు చూడండి', notifications: 'నోటిఫికేషన్లు & అలెర్ట్‌లు', quickActions: 'శీఘ్ర చర్యలు', payBill: 'బిల్లు చెల్లించు', newConnection: 'కొత్త కనెక్షన్', fileComplaint: 'ఫిర్యాదు నమోదు', trackStatus: 'స్థితి ట్రాక్', documents: 'పత్రాలు', departments: 'శాఖ సేవలు', propertyTax: 'ఆస్తి పన్ను' },
  bill: { title: 'బిల్లు వివరాలు', consumption: 'వినియోగం', breakdown: 'ఛార్జ్ వివరణ', total: 'మొత్తం', pay: 'ఇప్పుడు చెల్లించు', paymentMethod: 'చెల్లింపు విధానం ఎంచుకోండి', upi: 'UPI (GPay / PhonePe / Paytm)', card: 'డెబిట్/క్రెడిట్ కార్డ్', netBanking: 'నెట్ బ్యాంకింగ్', processing: 'చెల్లింపు ప్రాసెస్ అవుతోంది...', success: 'చెల్లింపు విజయవంతం!', receipt: 'చెల్లింపు రసీదు', print: 'రసీదు ప్రింట్', download: 'డౌన్‌లోడ్', transactionId: 'లావాదేవీ ID', razorpaySecure: 'రేజర్‌పే ద్వారా సురక్షితం', poweredBy: 'ఆధారం' },
  service: { title: 'సేవ అభ్యర్థనలు', newConnection: 'కొత్త కనెక్షన్', meterReading: 'మీటర్ రీడింగ్', nameChange: 'పేరు/చిరునామా మార్పు', step: 'దశ', next: 'తదుపరి', previous: 'మునుపటి', submit: 'సమర్పించు', requestId: 'అభ్యర్థన ID', submitted: 'అభ్యర్థన విజయవంతంగా సమర్పించబడింది!', personalDetails: 'వ్యక్తిగత వివరాలు', address: 'చిరునామా', documents: 'పత్రాలు', review: 'సమీక్ష & సమర్పించు', fullName: 'పూర్తి పేరు', phone: 'ఫోన్ నంబర్', email: 'ఇమెయిల్', addressLine: 'చిరునామా', city: 'నగరం', pincode: 'పిన్ కోడ్', uploadDoc: 'పత్రం అప్‌లోడ్ చేయండి' },
  grievance: { title: 'ఫిర్యాదు నమోదు', category: 'ఫిర్యాదు వర్గం', description: 'మీ సమస్యను వివరించండి', uploadPhoto: 'ఫోటో అప్‌లోడ్ (ఐచ్ఛికం)', submit: 'ఫిర్యాదు సమర్పించు', complaintId: 'ఫిర్యాదు ID', estimatedResolution: 'అంచనా పరిష్కారం', billingDispute: 'బిల్లింగ్ వివాదం', supplyIssue: 'సరఫరా అంతరాయం', qualityComplaint: 'నాణ్యత సమస్య', meterIssue: 'మీటర్ సమస్య', other: 'ఇతరం', priority: 'ప్రాధాన్యత', high: 'అధిక', medium: 'మధ్యస్థ', low: 'తక్కువ' },
  tracking: { title: 'స్థితి ట్రాక్ & చరిత్ర', pending: 'పెండింగ్', inProgress: 'ప్రగతిలో', resolved: 'పరిష్కరించబడింది', paymentHistory: 'చెల్లింపు చరిత్ర', consumptionTrends: 'వినియోగ ధోరణులు', filterByDate: 'తేదీ ద్వారా ఫిల్టర్', filterByUtility: 'యుటిలిటీ ద్వారా ఫిల్టర్', all: 'అన్నీ', requestId: 'అభ్యర్థన ID', status: 'స్థితి', date: 'తేదీ', type: 'రకం', amount: 'మొత్తం' },
  departments: { birthDeath: 'జనన / మరణ ధృవీకరణ పత్రం', birthDeathDesc: 'జనన లేదా మరణ ధృవీకరణ పత్రానికి దరఖాస్తు చేయండి', tradeLicense: 'వ్యాపార లైసెన్స్', tradeLicenseDesc: 'కొత్త లైసెన్స్, పునరుద్ధరణ మరియు పత్రాల సమర్పణ', pension: 'పింఛను సేవలు', pensionDesc: 'అర్హత తనిఖీ, చెల్లింపు స్థితి చూడండి', transportPass: 'పట్టణ రవాణా పాస్', transportPassDesc: 'బస్/మెట్రో పాస్ కోసం దరఖాస్తు లేదా పునరుద్ధరణ', propertyTax: 'ఆస్తి పన్ను', propertyTaxDesc: 'ఆస్తి పన్ను చెల్లించండి, అంచనా వివరాలు చూడండి', applyNow: 'ఇప్పుడు దరఖాస్తు చేయండి', trackApplication: 'దరఖాస్తు ట్రాక్ చేయండి', downloadCertificate: 'ధృవీకరణ పత్రం డౌన్‌లోడ్', renewLicense: 'లైసెన్స్ పునరుద్ధరణ', checkEligibility: 'అర్హత తనిఖీ', applyPass: 'పాస్ దరఖాస్తు', renewPass: 'పాస్ పునరుద్ధరణ', payTax: 'పన్ను చెల్లించు', assessmentNo: 'అంచనా సంఖ్య', ownerName: 'యజమాని పేరు', propertyType: 'ఆస్తి రకం', residential: 'నివాసం', commercial: 'వాణిజ్యం', taxAmount: 'పన్ను మొత్తం', applicationId: 'దరఖాస్తు ID', certificateType: 'ధృవీకరణ పత్రం రకం', birthCertificate: 'జనన ధృవీకరణ పత్రం', deathCertificate: 'మరణ ధృవీకరణ పత్రం', licenseNo: 'లైసెన్స్ నంబర్', businessName: 'వ్యాపార పేరు', businessType: 'వ్యాపార రకం', pensionId: 'పింఛను ID', pensionType: 'పింఛను రకం', oldAge: 'వృద్ధాప్య పింఛను', widow: 'వితంతు పింఛను', disability: 'వికలాంగ పింఛను', passType: 'పాస్ రకం', busPass: 'బస్ పాస్', metroPass: 'మెట్రో పాస్', monthlyPass: 'నెలవారీ పాస్' },
  notifications: { powerOutage: 'మార్చి 5న సెక్టర్ 15లో 10AM-2PM విద్యుత్ అంతరాయం', gasMaintenance: 'మార్చి 8న జోన్ Bలో గ్యాస్ పైప్‌లైన్ నిర్వహణ', waterPayment: '₹625 నీటి బిల్లు చెల్లింపు విజయవంతం', waterTankCleaning: 'మార్చి 12న నీటి ట్యాంక్ శుభ్రం', propertyTaxDue: 'మార్చి 31, 2026 లోగా ఆస్తి పన్ను చెల్లించండి', pensionCredit: 'ఫిబ్రవరి 2026 కోసం ₹3,000 పింఛను జమ' },
  voice: { start: 'వాయిస్ గైడ్ ప్రారంభించు', stop: 'వాయిస్ ఆపు', listening: 'చదువుతోంది...', readPage: 'ఈ పేజీ చదవండి' },
  accessibility: { elderMode: 'పెద్దవారికి అనుకూల మోడ్', highContrast: 'అధిక కాంట్రాస్ట్', largeText: 'పెద్ద అక్షరాలు', voiceNav: 'వాయిస్ నావిగేషన్' },
  chatbot: { title: 'పౌర సేవల సహాయకుడు', placeholder: 'ఏదైనా సేవ గురించి అడగండి...', send: 'పంపు', greeting: 'నమస్కారం! నేను మీ స్మార్ట్ సిటీ సహాయకుడిని. మీకు ఎలా సహాయం చేయగలను?' },
  receipt: { govtOfIndia: 'భారత ప్రభుత్వం', department: 'పట్టణ సేవల శాఖ', officialReceipt: 'అధికారిక చెల్లింపు రసీదు', receiptNo: 'రసీదు నం.', dateTime: 'తేదీ & సమయం', consumerName: 'వినియోగదారు పేరు', accountNo: 'ఖాతా నంబర్', serviceType: 'సేవ రకం', amountPaid: 'చెల్లించిన మొత్తం', paymentMode: 'చెల్లింపు విధానం', digitalSignature: 'డిజిటల్ ధృవీకరణ', disclaimer: 'ఇది కంప్యూటర్ ద్వారా రూపొందించబడిన రసీదు. సంతకం అవసరం లేదు.' },
  common: { back: 'వెనుకకు', home: 'హోమ్', cancel: 'రద్దు', confirm: 'నిర్ధారించు', loading: 'లోడ్ అవుతోంది...', error: 'ఏదో తప్పు జరిగింది', success: 'విజయం', changeLanguage: 'భాష మార్చు', admin: 'అడ్మిన్', units: 'యూనిట్లు', rupees: '₹' },
};

const mr: TranslationStrings = {
  welcome: { title: 'स्मार्ट सिटी नागरी सेवा', subtitle: 'वीज, गॅस आणि महानगरपालिका सेवांसाठी स्वयं-सेवा कियोस्क', selectLanguage: 'आपली भाषा निवडा', continue: 'पुढे जा', govtTag: 'भारत सरकार • गृहनिर्माण व शहरी व्यवहार मंत्रालय' },
  auth: { title: 'नागरिक लॉगिन', subtitle: 'सेवांमध्ये प्रवेश करण्यासाठी आपली ओळख सत्यापित करा', aadhaarTab: 'आधार', mobileTab: 'मोबाइल OTP', accountTab: 'खाते ID', aadhaarPlaceholder: '12 अंकी आधार क्रमांक प्रविष्ट करा', mobilePlaceholder: '10 अंकी मोबाइल क्रमांक प्रविष्ट करा', accountPlaceholder: 'आपला खाते ID प्रविष्ट करा', sendOtp: 'OTP पाठवा', enterOtp: 'OTP प्रविष्ट करा', verifyOtp: 'OTP सत्यापित करा', resendOtp: 'OTP पुन्हा पाठवा', login: 'लॉगिन', verifying: 'सत्यापन होत आहे...', sessionTimeout: 'सत्र सक्रिय', logout: 'लॉगआउट' },
  dashboard: { title: 'सेवा डॅशबोर्ड', welcome: 'स्वागत', electricity: 'वीज', gas: 'गॅस', municipal: 'महानगरपालिका (पाणी आणि कचरा)', lastBill: 'शेवटचे बिल', dueDate: 'देय तारीख', pendingComplaints: 'प्रलंबित तक्रारी', payNow: 'आता भरा', viewDetails: 'तपशील पहा', notifications: 'सूचना आणि अलर्ट', quickActions: 'जलद कृती', payBill: 'बिल भरा', newConnection: 'नवीन जोडणी', fileComplaint: 'तक्रार नोंदवा', trackStatus: 'स्थिती ट्रॅक करा', documents: 'कागदपत्रे', departments: 'विभाग सेवा', propertyTax: 'मालमत्ता कर' },
  bill: { title: 'बिल तपशील', consumption: 'वापर', breakdown: 'शुल्क तपशील', total: 'एकूण रक्कम', pay: 'आता भरा', paymentMethod: 'भरणा पद्धत निवडा', upi: 'UPI (GPay / PhonePe / Paytm)', card: 'डेबिट/क्रेडिट कार्ड', netBanking: 'नेट बँकिंग', processing: 'भरणा प्रक्रिया सुरू...', success: 'भरणा यशस्वी!', receipt: 'भरणा पावती', print: 'पावती छापा', download: 'डाउनलोड', transactionId: 'व्यवहार ID', razorpaySecure: 'रेझरपे द्वारे सुरक्षित', poweredBy: 'संचालक' },
  service: { title: 'सेवा विनंती', newConnection: 'नवीन जोडणी', meterReading: 'मीटर रीडिंग', nameChange: 'नाव/पत्ता बदल', step: 'चरण', next: 'पुढे', previous: 'मागे', submit: 'सादर करा', requestId: 'विनंती ID', submitted: 'विनंती यशस्वीरीत्या सादर!', personalDetails: 'वैयक्तिक माहिती', address: 'पत्ता', documents: 'कागदपत्रे', review: 'पुनरावलोकन आणि सादर', fullName: 'पूर्ण नाव', phone: 'फोन नंबर', email: 'ईमेल', addressLine: 'पत्ता', city: 'शहर', pincode: 'पिन कोड', uploadDoc: 'कागदपत्र अपलोड करा' },
  grievance: { title: 'तक्रार नोंदणी', category: 'तक्रार श्रेणी', description: 'आपली समस्या सांगा', uploadPhoto: 'फोटो अपलोड (पर्यायी)', submit: 'तक्रार सादर करा', complaintId: 'तक्रार ID', estimatedResolution: 'अंदाजित निराकरण', billingDispute: 'बिलिंग वाद', supplyIssue: 'पुरवठा खंडन', qualityComplaint: 'दर्जा तक्रार', meterIssue: 'मीटर समस्या', other: 'इतर', priority: 'प्राधान्य', high: 'उच्च', medium: 'मध्यम', low: 'कमी' },
  tracking: { title: 'स्थिती ट्रॅक आणि इतिहास', pending: 'प्रलंबित', inProgress: 'प्रगतीपथावर', resolved: 'निराकरण', paymentHistory: 'भरणा इतिहास', consumptionTrends: 'वापर ट्रेंड', filterByDate: 'तारखेनुसार फिल्टर', filterByUtility: 'सेवेनुसार फिल्टर', all: 'सर्व', requestId: 'विनंती ID', status: 'स्थिती', date: 'तारीख', type: 'प्रकार', amount: 'रक्कम' },
  departments: { birthDeath: 'जन्म / मृत्यू प्रमाणपत्र', birthDeathDesc: 'जन्म किंवा मृत्यू प्रमाणपत्रासाठी अर्ज करा', tradeLicense: 'व्यापार परवाना', tradeLicenseDesc: 'नवीन परवाना, नूतनीकरण आणि कागदपत्रे जमा', pension: 'निवृत्तिवेतन सेवा', pensionDesc: 'पात्रता तपासा, भरणा स्थिती पहा', transportPass: 'शहरी वाहतूक पास', transportPassDesc: 'बस/मेट्रो पास अर्ज किंवा नूतनीकरण', propertyTax: 'मालमत्ता कर', propertyTaxDesc: 'मालमत्ता कर भरा, मूल्यांकन पहा', applyNow: 'आता अर्ज करा', trackApplication: 'अर्ज ट्रॅक करा', downloadCertificate: 'प्रमाणपत्र डाउनलोड', renewLicense: 'परवाना नूतनीकरण', checkEligibility: 'पात्रता तपासा', applyPass: 'पास अर्ज', renewPass: 'पास नूतनीकरण', payTax: 'कर भरा', assessmentNo: 'मूल्यांकन क्रमांक', ownerName: 'मालकाचे नाव', propertyType: 'मालमत्ता प्रकार', residential: 'निवासी', commercial: 'व्यावसायिक', taxAmount: 'कर रक्कम', applicationId: 'अर्ज ID', certificateType: 'प्रमाणपत्र प्रकार', birthCertificate: 'जन्म प्रमाणपत्र', deathCertificate: 'मृत्यू प्रमाणपत्र', licenseNo: 'परवाना क्रमांक', businessName: 'व्यापाराचे नाव', businessType: 'व्यापार प्रकार', pensionId: 'निवृत्तिवेतन ID', pensionType: 'निवृत्तिवेतन प्रकार', oldAge: 'वृद्धापकाळ निवृत्तिवेतन', widow: 'विधवा निवृत्तिवेतन', disability: 'दिव्यांग निवृत्तिवेतन', passType: 'पास प्रकार', busPass: 'बस पास', metroPass: 'मेट्रो पास', monthlyPass: 'मासिक पास' },
  notifications: { powerOutage: '5 मार्चला सेक्टर 15 मध्ये 10AM-2PM वीज खंडित', gasMaintenance: '8 मार्चला झोन B मध्ये गॅस पाइपलाइन देखभाल', waterPayment: '₹625 पाणी बिल भरणा यशस्वी', waterTankCleaning: '12 मार्चला पाण्याची टाकी स्वच्छता नियोजित', propertyTaxDue: '31 मार्च 2026 पर्यंत मालमत्ता कर भरा', pensionCredit: 'फेब्रुवारी 2026 साठी ₹3,000 निवृत्तिवेतन जमा' },
  voice: { start: 'व्हॉइस गाइड सुरू करा', stop: 'आवाज थांबवा', listening: 'वाचत आहे...', readPage: 'हे पृष्ठ वाचा' },
  accessibility: { elderMode: 'ज्येष्ठ-अनुकूल मोड', highContrast: 'उच्च कॉन्ट्रास्ट', largeText: 'मोठा मजकूर', voiceNav: 'व्हॉइस नेव्हिगेशन' },
  chatbot: { title: 'नागरी सेवा सहाय्यक', placeholder: 'कोणत्याही सेवेबद्दल विचारा...', send: 'पाठवा', greeting: 'नमस्कार! मी तुमचा स्मार्ट सिटी सहाय्यक आहे. मी तुम्हाला कशी मदत करू शकतो?' },
  receipt: { govtOfIndia: 'भारत सरकार', department: 'शहरी सेवा विभाग', officialReceipt: 'अधिकृत भरणा पावती', receiptNo: 'पावती क्र.', dateTime: 'दिनांक व वेळ', consumerName: 'ग्राहकाचे नाव', accountNo: 'खाते क्रमांक', serviceType: 'सेवा प्रकार', amountPaid: 'भरणा रक्कम', paymentMode: 'भरणा माध्यम', digitalSignature: 'डिजिटल सत्यापित', disclaimer: 'ही संगणक निर्मित पावती आहे. स्वाक्षरी आवश्यक नाही.' },
  common: { back: 'मागे', home: 'मुख्यपृष्ठ', cancel: 'रद्द करा', confirm: 'पुष्टी करा', loading: 'लोड होत आहे...', error: 'काहीतरी चूक झाली', success: 'यशस्वी', changeLanguage: 'भाषा बदला', admin: 'प्रशासक', units: 'युनिट्स', rupees: '₹' },
};

// Assamese
const as: TranslationStrings = {
  welcome: { title: 'স্মাৰ্ট চিটি নাগৰিক সেৱা', subtitle: 'বিদ্যুৎ, গেছ আৰু পৌৰ সেৱাৰ বাবে স্ব-সেৱা কিয়স্ক', selectLanguage: 'আপোনাৰ ভাষা বাছনি কৰক', continue: 'আগবাঢ়ক', govtTag: 'ভাৰত চৰকাৰ • গৃহ নিৰ্মাণ আৰু নগৰ পৰিক্ৰমা মন্ত্ৰালয়' },
  auth: { title: 'নাগৰিক লগইন', subtitle: 'সেৱাসমূহ ব্যৱহাৰ কৰিবলৈ আপোনাৰ পৰিচয় প্ৰমাণ কৰক', aadhaarTab: 'আধাৰ', mobileTab: 'ম\'বাইল OTP', accountTab: 'একাউণ্ট ID', aadhaarPlaceholder: '12 সংখ্যাৰ আধাৰ নম্বৰ দিয়ক', mobilePlaceholder: '10 সংখ্যাৰ ম\'বাইল নম্বৰ দিয়ক', accountPlaceholder: 'আপোনাৰ একাউণ্ট ID দিয়ক', sendOtp: 'OTP পঠিয়াওক', enterOtp: 'OTP দিয়ক', verifyOtp: 'OTP প্ৰমাণ কৰক', resendOtp: 'OTP পুনৰ পঠিয়াওক', login: 'লগইন', verifying: 'প্ৰমাণ হৈ আছে...', sessionTimeout: 'চেচন সক্ৰিয়', logout: 'লগআউট' },
  dashboard: { title: 'সেৱা ডেচব\'ৰ্ড', welcome: 'স্বাগতম', electricity: 'বিদ্যুৎ', gas: 'গেছ', municipal: 'পৌৰ (পানী আৰু আৱৰ্জনা)', lastBill: 'শেষ বিল', dueDate: 'দেয় তাৰিখ', pendingComplaints: 'অমীমাংসিত অভিযোগ', payNow: 'এতিয়া পৰিশোধ কৰক', viewDetails: 'বিৱৰণ চাওক', notifications: 'জাননী আৰু সতৰ্কতা', quickActions: 'দ্ৰুত কাৰ্য', payBill: 'বিল পৰিশোধ', newConnection: 'নতুন সংযোগ', fileComplaint: 'অভিযোগ দাখিল', trackStatus: 'স্থিতি অনুসৰণ', documents: 'নথিপত্ৰ', departments: 'বিভাগীয় সেৱা', propertyTax: 'সম্পত্তি কৰ' },
  bill: { title: 'বিল বিৱৰণ', consumption: 'খৰচ', breakdown: 'মূল্য বিভাজন', total: 'মুঠ ৰাশি', pay: 'এতিয়া পৰিশোধ কৰক', paymentMethod: 'পৰিশোধ পদ্ধতি বাছনি কৰক', upi: 'UPI (GPay / PhonePe / Paytm)', card: 'ডেবিট/ক্ৰেডিট কাৰ্ড', netBanking: 'নেট বেংকিং', processing: 'পৰিশোধ প্ৰক্ৰিয়াকৰণ...', success: 'পৰিশোধ সফল!', receipt: 'পৰিশোধ ৰচিদ', print: 'ৰচিদ প্ৰিণ্ট কৰক', download: 'ডাউনল\'ড', transactionId: 'লেনদেন ID', razorpaySecure: 'ৰেজৰপে দ্বাৰা সুৰক্ষিত', poweredBy: 'চালিত' },
  service: { title: 'সেৱা অনুৰোধ', newConnection: 'নতুন সংযোগ', meterReading: 'মিটাৰ ৰিডিং', nameChange: 'নাম/ঠিকনা সলনি', step: 'স্তৰ', next: 'পৰৱৰ্তী', previous: 'পূৰ্বৱৰ্তী', submit: 'দাখিল কৰক', requestId: 'অনুৰোধ ID', submitted: 'অনুৰোধ সফলভাৱে দাখিল!', personalDetails: 'ব্যক্তিগত বিৱৰণ', address: 'ঠিকনা', documents: 'নথিপত্ৰ', review: 'পৰ্যালোচনা আৰু দাখিল', fullName: 'সম্পূৰ্ণ নাম', phone: 'ফোন নম্বৰ', email: 'ইমেইল', addressLine: 'ঠিকনা', city: 'চহৰ', pincode: 'পিন কোড', uploadDoc: 'নথিপত্ৰ আপল\'ড কৰক' },
  grievance: { title: 'অভিযোগ পঞ্জীয়ন', category: 'অভিযোগ শ্ৰেণী', description: 'আপোনাৰ সমস্যা বৰ্ণনা কৰক', uploadPhoto: 'ফটো আপল\'ড (ঐচ্ছিক)', submit: 'অভিযোগ দাখিল কৰক', complaintId: 'অভিযোগ ID', estimatedResolution: 'আনুমানিক সমাধান', billingDispute: 'বিলিং বিবাদ', supplyIssue: 'যোগান বাধা', qualityComplaint: 'গুণগত সমস্যা', meterIssue: 'মিটাৰ সমস্যা', other: 'অন্যান্য', priority: 'অগ্ৰাধিকাৰ', high: 'উচ্চ', medium: 'মধ্যম', low: 'নিম্ন' },
  tracking: { title: 'স্থিতি অনুসৰণ আৰু ইতিহাস', pending: 'অমীমাংসিত', inProgress: 'প্ৰগতিত', resolved: 'সমাধান', paymentHistory: 'পৰিশোধ ইতিহাস', consumptionTrends: 'খৰচ প্ৰৱণতা', filterByDate: 'তাৰিখ অনুসাৰে', filterByUtility: 'সেৱা অনুসাৰে', all: 'সকলো', requestId: 'অনুৰোধ ID', status: 'স্থিতি', date: 'তাৰিখ', type: 'প্ৰকাৰ', amount: 'ৰাশি' },
  departments: { birthDeath: 'জন্ম / মৃত্যু প্ৰমাণপত্ৰ', birthDeathDesc: 'জন্ম বা মৃত্যু প্ৰমাণপত্ৰৰ বাবে আবেদন কৰক', tradeLicense: 'বাণিজ্য অনুজ্ঞাপত্ৰ', tradeLicenseDesc: 'নতুন অনুজ্ঞাপত্ৰ, নবীকৰণ আৰু নথি দাখিল', pension: 'পেঞ্চন সেৱা', pensionDesc: 'যোগ্যতা পৰীক্ষা, পৰিশোধ স্থিতি চাওক', transportPass: 'নগৰ পৰিবহন পাছ', transportPassDesc: 'বাছ/মেট্ৰো পাছৰ বাবে আবেদন বা নবীকৰণ', propertyTax: 'সম্পত্তি কৰ', propertyTaxDesc: 'সম্পত্তি কৰ পৰিশোধ কৰক, মূল্যায়ন চাওক', applyNow: 'এতিয়া আবেদন কৰক', trackApplication: 'আবেদন অনুসৰণ', downloadCertificate: 'প্ৰমাণপত্ৰ ডাউনল\'ড', renewLicense: 'অনুজ্ঞাপত্ৰ নবীকৰণ', checkEligibility: 'যোগ্যতা পৰীক্ষা', applyPass: 'পাছ আবেদন', renewPass: 'পাছ নবীকৰণ', payTax: 'কৰ পৰিশোধ', assessmentNo: 'মূল্যায়ন নম্বৰ', ownerName: 'মালিকৰ নাম', propertyType: 'সম্পত্তিৰ প্ৰকাৰ', residential: 'আৱাসিক', commercial: 'বাণিজ্যিক', taxAmount: 'কৰ ৰাশি', applicationId: 'আবেদন ID', certificateType: 'প্ৰমাণপত্ৰ প্ৰকাৰ', birthCertificate: 'জন্ম প্ৰমাণপত্ৰ', deathCertificate: 'মৃত্যু প্ৰমাণপত্ৰ', licenseNo: 'অনুজ্ঞাপত্ৰ নম্বৰ', businessName: 'ব্যৱসায়ৰ নাম', businessType: 'ব্যৱসায়ৰ প্ৰকাৰ', pensionId: 'পেঞ্চন ID', pensionType: 'পেঞ্চন প্ৰকাৰ', oldAge: 'বৃদ্ধ বয়সৰ পেঞ্চন', widow: 'বিধৱা পেঞ্চন', disability: 'বিকলাংগ পেঞ্চন', passType: 'পাছ প্ৰকাৰ', busPass: 'বাছ পাছ', metroPass: 'মেট্ৰো পাছ', monthlyPass: 'মাহেকীয়া পাছ' },
  notifications: { powerOutage: '৫ মাৰ্চত ছেক্টৰ ১৫ত ১০AM-২PM বিদ্যুৎ বিচ্ছিন্ন', gasMaintenance: '৮ মাৰ্চত জ\'ন Bত গেছ পাইপলাইন ৰক্ষণাবেক্ষণ', waterPayment: '₹৬২৫ পানী বিল পৰিশোধ সফল', waterTankCleaning: '১২ মাৰ্চত পানীৰ টেংক চাফাই নিৰ্ধাৰিত', propertyTaxDue: '৩১ মাৰ্চ ২০২৬ৰ ভিতৰত সম্পত্তি কৰ পৰিশোধ কৰক', pensionCredit: 'ফেব্ৰুৱাৰী ২০২৬ৰ বাবে ₹৩,০০০ পেঞ্চন জমা' },
  voice: { start: 'ভইচ গাইড আৰম্ভ কৰক', stop: 'ভইচ বন্ধ কৰক', listening: 'পঢ়ি আছে...', readPage: 'এই পৃষ্ঠা পঢ়ক' },
  accessibility: { elderMode: 'জ্যেষ্ঠ-অনুকূল ম\'ড', highContrast: 'উচ্চ কণ্ট্ৰাষ্ট', largeText: 'ডাঙৰ আখৰ', voiceNav: 'ভইচ নেভিগেচন' },
  chatbot: { title: 'নাগৰিক সেৱা সহায়ক', placeholder: 'যিকোনো সেৱাৰ বিষয়ে সুধিব...', send: 'পঠিয়াওক', greeting: 'নমস্কাৰ! মই আপোনাৰ স্মাৰ্ট চিটি সহায়ক। মই আপোনাক কেনেকৈ সহায় কৰিব পাৰোঁ?' },
  receipt: { govtOfIndia: 'ভাৰত চৰকাৰ', department: 'নগৰ সেৱা বিভাগ', officialReceipt: 'আধিকাৰিক পৰিশোধ ৰচিদ', receiptNo: 'ৰচিদ নং', dateTime: 'তাৰিখ আৰু সময়', consumerName: 'গ্ৰাহকৰ নাম', accountNo: 'একাউণ্ট নম্বৰ', serviceType: 'সেৱা প্ৰকাৰ', amountPaid: 'পৰিশোধ ৰাশি', paymentMode: 'পৰিশোধ মাধ্যম', digitalSignature: 'ডিজিটেল প্ৰমাণিত', disclaimer: 'এইটো কম্পিউটাৰ নিৰ্মিত ৰচিদ। স্বাক্ষৰৰ প্ৰয়োজন নাই।' },
  common: { back: 'পিছলৈ', home: 'মূলপৃষ্ঠা', cancel: 'বাতিল', confirm: 'নিশ্চিত কৰক', loading: 'ল\'ড হৈ আছে...', error: 'কিবা ভুল হ\'ল', success: 'সফল', changeLanguage: 'ভাষা সলনি কৰক', admin: 'প্ৰশাসক', units: 'একক', rupees: '₹' },
};

// Gujarati
const gu: TranslationStrings = {
  welcome: { title: 'સ્માર્ટ સિટી નાગરિક સેવાઓ', subtitle: 'વીજળી, ગેસ અને મ્યુનિસિપલ સેવાઓ માટે સ્વ-સેવા કિઓસ્ક', selectLanguage: 'તમારી ભાષા પસંદ કરો', continue: 'આગળ વધો', govtTag: 'ભારત સરકાર • આવાસ અને શહેરી બાબતોનું મંત્રાલય' },
  auth: { title: 'નાગરિક લૉગિન', subtitle: 'સેવાઓ ઍક્સેસ કરવા માટે તમારી ઓળખ ચકાસો', aadhaarTab: 'આધાર', mobileTab: 'મોબાઈલ OTP', accountTab: 'એકાઉન્ટ ID', aadhaarPlaceholder: '12 અંકનો આધાર નંબર દાખલ કરો', mobilePlaceholder: '10 અંકનો મોબાઈલ નંબર દાખલ કરો', accountPlaceholder: 'તમારો એકાઉન્ટ ID દાખલ કરો', sendOtp: 'OTP મોકલો', enterOtp: 'OTP દાખલ કરો', verifyOtp: 'OTP ચકાસો', resendOtp: 'OTP ફરી મોકલો', login: 'લૉગિન', verifying: 'ચકાસણી થઈ રહી છે...', sessionTimeout: 'સત્ર સક્રિય', logout: 'લૉગઆઉટ' },
  dashboard: { title: 'સેવા ડેશબોર્ડ', welcome: 'સ્વાગત', electricity: 'વીજળી', gas: 'ગેસ', municipal: 'મ્યુનિસિપલ (પાણી અને કચરો)', lastBill: 'છેલ્લું બિલ', dueDate: 'ચુકવણી તારીખ', pendingComplaints: 'બાકી ફરિયાદો', payNow: 'હમણાં ચૂકવો', viewDetails: 'વિગતો જુઓ', notifications: 'સૂચનાઓ અને ચેતવણીઓ', quickActions: 'ઝડપી ક્રિયાઓ', payBill: 'બિલ ચૂકવો', newConnection: 'નવું જોડાણ', fileComplaint: 'ફરિયાદ નોંધો', trackStatus: 'સ્થિતિ ટ્રેક કરો', documents: 'દસ્તાવેજો', departments: 'વિભાગ સેવાઓ', propertyTax: 'મિલકત વેરો' },
  bill: { title: 'બિલ વિગતો', consumption: 'વપરાશ', breakdown: 'ચાર્જ વિગત', total: 'કુલ રકમ', pay: 'હમણાં ચૂકવો', paymentMethod: 'ચુકવણી પદ્ધતિ પસંદ કરો', upi: 'UPI (GPay / PhonePe / Paytm)', card: 'ડેબિટ/ક્રેડિટ કાર્ડ', netBanking: 'નેટ બેંકિંગ', processing: 'ચુકવણી પ્રક્રિયા ચાલુ...', success: 'ચુકવણી સફળ!', receipt: 'ચુકવણી રસીદ', print: 'રસીદ છાપો', download: 'ડાઉનલોડ', transactionId: 'વ્યવહાર ID', razorpaySecure: 'રેઝરપે દ્વારા સુરક્ષિત', poweredBy: 'સંચાલિત' },
  service: { title: 'સેવા વિનંતીઓ', newConnection: 'નવું જોડાણ', meterReading: 'મીટર રીડિંગ', nameChange: 'નામ/સરનામું બદલો', step: 'પગલું', next: 'આગળ', previous: 'પાછળ', submit: 'સબમિટ કરો', requestId: 'વિનંતી ID', submitted: 'વિનંતી સફળતાપૂર્વક સબમિટ!', personalDetails: 'વ્યક્તિગત વિગતો', address: 'સરનામું', documents: 'દસ્તાવેજો', review: 'સમીક્ષા અને સબમિટ', fullName: 'પૂરું નામ', phone: 'ફોન નંબર', email: 'ઈમેલ', addressLine: 'સરનામું', city: 'શહેર', pincode: 'પિન કોડ', uploadDoc: 'દસ્તાવેજ અપલોડ કરો' },
  grievance: { title: 'ફરિયાદ નોંધણી', category: 'ફરિયાદ શ્રેણી', description: 'તમારી સમસ્યા જણાવો', uploadPhoto: 'ફોટો અપલોડ (વૈકલ્પિક)', submit: 'ફરિયાદ સબમિટ કરો', complaintId: 'ફરિયાદ ID', estimatedResolution: 'અંદાજિત ઉકેલ', billingDispute: 'બિલિંગ વિવાદ', supplyIssue: 'પુરવઠા સમસ્યા', qualityComplaint: 'ગુણવત્તા સમસ્યા', meterIssue: 'મીટર સમસ્યા', other: 'અન્ય', priority: 'પ્રાધાન્યતા', high: 'ઉચ્ચ', medium: 'મધ્યમ', low: 'નીચું' },
  tracking: { title: 'સ્થિતિ ટ્રેક અને ઇતિહાસ', pending: 'બાકી', inProgress: 'પ્રગતિમાં', resolved: 'ઉકેલ', paymentHistory: 'ચુકવણી ઇતિહાસ', consumptionTrends: 'વપરાશ વલણો', filterByDate: 'તારીખ દ્વારા ફિલ્ટર', filterByUtility: 'સેવા દ્વારા ફિલ્ટર', all: 'બધા', requestId: 'વિનંતી ID', status: 'સ્થિતિ', date: 'તારીખ', type: 'પ્રકાર', amount: 'રકમ' },
  departments: { birthDeath: 'જન્મ / મૃત્યુ પ્રમાણપત્ર', birthDeathDesc: 'જન્મ અથવા મૃત્યુ પ્રમાણપત્ર માટે અરજી કરો', tradeLicense: 'વેપાર લાઇસન્સ', tradeLicenseDesc: 'નવું લાઇસન્સ, નવીકરણ અને દસ્તાવેજ સબમિશન', pension: 'પેન્શન સેવાઓ', pensionDesc: 'લાયકાત તપાસો, ચુકવણી સ્થિતિ જુઓ', transportPass: 'શહેરી પરિવહન પાસ', transportPassDesc: 'બસ/મેટ્રો પાસ માટે અરજી અથવા નવીકરણ', propertyTax: 'મિલકત વેરો', propertyTaxDesc: 'મિલકત વેરો ચૂકવો, મૂલ્યાંકન જુઓ', applyNow: 'હમણાં અરજી કરો', trackApplication: 'અરજી ટ્રેક કરો', downloadCertificate: 'પ્રમાણપત્ર ડાઉનલોડ', renewLicense: 'લાઇસન્સ નવીકરણ', checkEligibility: 'લાયકાત તપાસો', applyPass: 'પાસ અરજી', renewPass: 'પાસ નવીકરણ', payTax: 'વેરો ચૂકવો', assessmentNo: 'મૂલ્યાંકન નંબર', ownerName: 'માલિકનું નામ', propertyType: 'મિલકત પ્રકાર', residential: 'રહેણાંક', commercial: 'વ્યાપારિક', taxAmount: 'વેરો રકમ', applicationId: 'અરજી ID', certificateType: 'પ્રમાણપત્ર પ્રકાર', birthCertificate: 'જન્મ પ્રમાણપત્ર', deathCertificate: 'મૃત્યુ પ્રમાણપત્ર', licenseNo: 'લાઇસન્સ નંબર', businessName: 'વેપારનું નામ', businessType: 'વેપાર પ્રકાર', pensionId: 'પેન્શન ID', pensionType: 'પેન્શન પ્રકાર', oldAge: 'વૃદ્ધાવસ્થા પેન્શન', widow: 'વિધવા પેન્શન', disability: 'દિવ્યાંગ પેન્શન', passType: 'પાસ પ્રકાર', busPass: 'બસ પાસ', metroPass: 'મેટ્રો પાસ', monthlyPass: 'માસિક પાસ' },
  notifications: { powerOutage: '5 માર્ચે સેક્ટર 15માં 10AM-2PM વીજળી કાપ', gasMaintenance: '8 માર્ચે ઝોન Bમાં ગેસ પાઈપલાઈન જાળવણી', waterPayment: '₹625 પાણી બિલ ચુકવણી સફળ', waterTankCleaning: '12 માર્ચે પાણીની ટાંકી સફાઈ નિર્ધારિત', propertyTaxDue: '31 માર્ચ 2026 સુધીમાં મિલકત વેરો ચૂકવો', pensionCredit: 'ફેબ્રુઆરી 2026 માટે ₹3,000 પેન્શન જમા' },
  voice: { start: 'વૉઇસ ગાઈડ શરૂ કરો', stop: 'અવાજ બંધ કરો', listening: 'વાંચી રહ્યું છે...', readPage: 'આ પેજ વાંચો' },
  accessibility: { elderMode: 'વડીલ-અનુકૂળ મોડ', highContrast: 'ઉચ્ચ કોન્ટ્રાસ્ટ', largeText: 'મોટો ટેક્સ્ટ', voiceNav: 'વૉઇસ નેવિગેશન' },
  chatbot: { title: 'નાગરિક સેવા સહાયક', placeholder: 'કોઈપણ સેવા વિશે પૂછો...', send: 'મોકલો', greeting: 'નમસ્તે! હું તમારો સ્માર્ટ સિટી સહાયક છું. હું તમને કેવી રીતે મદદ કરી શકું?' },
  receipt: { govtOfIndia: 'ભારત સરકાર', department: 'શહેરી સેવા વિભાગ', officialReceipt: 'અધિકૃત ચુકવણી રસીદ', receiptNo: 'રસીદ નં.', dateTime: 'તારીખ અને સમય', consumerName: 'ગ્રાહકનું નામ', accountNo: 'એકાઉન્ટ નંબર', serviceType: 'સેવા પ્રકાર', amountPaid: 'ચૂકવેલ રકમ', paymentMode: 'ચુકવણી પદ્ધતિ', digitalSignature: 'ડિજિટલ ચકાસણી', disclaimer: 'આ કમ્પ્યુટર જનરેટ રસીદ છે. સહીની જરૂર નથી.' },
  common: { back: 'પાછળ', home: 'હોમ', cancel: 'રદ કરો', confirm: 'પુષ્ટિ કરો', loading: 'લોડ થઈ રહ્યું છે...', error: 'કંઈક ખોટું થયું', success: 'સફળ', changeLanguage: 'ભાષા બદલો', admin: 'એડમિન', units: 'એકમો', rupees: '₹' },
};

// Punjabi
const pa: TranslationStrings = {
  welcome: { title: 'ਸਮਾਰਟ ਸਿਟੀ ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ', subtitle: 'ਬਿਜਲੀ, ਗੈਸ ਅਤੇ ਮਿਉਂਸਿਪਲ ਸੇਵਾਵਾਂ ਲਈ ਸਵੈ-ਸੇਵਾ ਕਿਓਸਕ', selectLanguage: 'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ', continue: 'ਅੱਗੇ ਵਧੋ', govtTag: 'ਭਾਰਤ ਸਰਕਾਰ • ਆਵਾਸ ਅਤੇ ਸ਼ਹਿਰੀ ਮਾਮਲਿਆਂ ਦਾ ਮੰਤਰਾਲਾ' },
  auth: { title: 'ਨਾਗਰਿਕ ਲੌਗਇਨ', subtitle: 'ਸੇਵਾਵਾਂ ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਆਪਣੀ ਪਛਾਣ ਪ੍ਰਮਾਣਿਤ ਕਰੋ', aadhaarTab: 'ਆਧਾਰ', mobileTab: 'ਮੋਬਾਈਲ OTP', accountTab: 'ਖਾਤਾ ID', aadhaarPlaceholder: '12 ਅੰਕਾਂ ਦਾ ਆਧਾਰ ਨੰਬਰ ਦਰਜ ਕਰੋ', mobilePlaceholder: '10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ', accountPlaceholder: 'ਆਪਣਾ ਖਾਤਾ ID ਦਰਜ ਕਰੋ', sendOtp: 'OTP ਭੇਜੋ', enterOtp: 'OTP ਦਰਜ ਕਰੋ', verifyOtp: 'OTP ਪ੍ਰਮਾਣਿਤ ਕਰੋ', resendOtp: 'OTP ਦੁਬਾਰਾ ਭੇਜੋ', login: 'ਲੌਗਇਨ', verifying: 'ਪ੍ਰਮਾਣਿਤ ਹੋ ਰਿਹਾ ਹੈ...', sessionTimeout: 'ਸੈਸ਼ਨ ਸਰਗਰਮ', logout: 'ਲੌਗਆਊਟ' },
  dashboard: { title: 'ਸੇਵਾ ਡੈਸ਼ਬੋਰਡ', welcome: 'ਸਵਾਗਤ ਹੈ', electricity: 'ਬਿਜਲੀ', gas: 'ਗੈਸ', municipal: 'ਮਿਉਂਸਿਪਲ (ਪਾਣੀ ਅਤੇ ਕੂੜਾ)', lastBill: 'ਆਖਰੀ ਬਿੱਲ', dueDate: 'ਭੁਗਤਾਨ ਦੀ ਮਿਤੀ', pendingComplaints: 'ਲੰਬਿਤ ਸ਼ਿਕਾਇਤਾਂ', payNow: 'ਹੁਣੇ ਭੁਗਤਾਨ ਕਰੋ', viewDetails: 'ਵੇਰਵੇ ਵੇਖੋ', notifications: 'ਸੂਚਨਾਵਾਂ ਅਤੇ ਅਲਰਟ', quickActions: 'ਤੇਜ਼ ਕਾਰਵਾਈਆਂ', payBill: 'ਬਿੱਲ ਭੁਗਤਾਨ', newConnection: 'ਨਵਾਂ ਕੁਨੈਕਸ਼ਨ', fileComplaint: 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ', trackStatus: 'ਸਥਿਤੀ ਟ੍ਰੈਕ ਕਰੋ', documents: 'ਦਸਤਾਵੇਜ਼', departments: 'ਵਿਭਾਗ ਸੇਵਾਵਾਂ', propertyTax: 'ਜਾਇਦਾਦ ਟੈਕਸ' },
  bill: { title: 'ਬਿੱਲ ਵੇਰਵੇ', consumption: 'ਖਪਤ', breakdown: 'ਚਾਰਜ ਵੇਰਵਾ', total: 'ਕੁੱਲ ਰਕਮ', pay: 'ਹੁਣੇ ਭੁਗਤਾਨ ਕਰੋ', paymentMethod: 'ਭੁਗਤਾਨ ਢੰਗ ਚੁਣੋ', upi: 'UPI (GPay / PhonePe / Paytm)', card: 'ਡੈਬਿਟ/ਕ੍ਰੈਡਿਟ ਕਾਰਡ', netBanking: 'ਨੈੱਟ ਬੈਂਕਿੰਗ', processing: 'ਭੁਗਤਾਨ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ...', success: 'ਭੁਗਤਾਨ ਸਫਲ!', receipt: 'ਭੁਗਤਾਨ ਰਸੀਦ', print: 'ਰਸੀਦ ਪ੍ਰਿੰਟ ਕਰੋ', download: 'ਡਾਊਨਲੋਡ', transactionId: 'ਲੈਣ-ਦੇਣ ID', razorpaySecure: 'ਰੇਜ਼ਰਪੇ ਦੁਆਰਾ ਸੁਰੱਖਿਅਤ', poweredBy: 'ਸੰਚਾਲਿਤ' },
  service: { title: 'ਸੇਵਾ ਬੇਨਤੀਆਂ', newConnection: 'ਨਵਾਂ ਕੁਨੈਕਸ਼ਨ', meterReading: 'ਮੀਟਰ ਰੀਡਿੰਗ', nameChange: 'ਨਾਮ/ਪਤਾ ਬਦਲੋ', step: 'ਕਦਮ', next: 'ਅੱਗੇ', previous: 'ਪਿੱਛੇ', submit: 'ਜਮ੍ਹਾਂ ਕਰੋ', requestId: 'ਬੇਨਤੀ ID', submitted: 'ਬੇਨਤੀ ਸਫਲਤਾ ਨਾਲ ਜਮ੍ਹਾਂ!', personalDetails: 'ਨਿੱਜੀ ਵੇਰਵੇ', address: 'ਪਤਾ', documents: 'ਦਸਤਾਵੇਜ਼', review: 'ਸਮੀਖਿਆ ਅਤੇ ਜਮ੍ਹਾਂ', fullName: 'ਪੂਰਾ ਨਾਮ', phone: 'ਫ਼ੋਨ ਨੰਬਰ', email: 'ਈਮੇਲ', addressLine: 'ਪਤਾ', city: 'ਸ਼ਹਿਰ', pincode: 'ਪਿੰਨ ਕੋਡ', uploadDoc: 'ਦਸਤਾਵੇਜ਼ ਅੱਪਲੋਡ ਕਰੋ' },
  grievance: { title: 'ਸ਼ਿਕਾਇਤ ਦਰਜ', category: 'ਸ਼ਿਕਾਇਤ ਸ਼੍ਰੇਣੀ', description: 'ਆਪਣੀ ਸਮੱਸਿਆ ਦੱਸੋ', uploadPhoto: 'ਫੋਟੋ ਅੱਪਲੋਡ (ਵਿਕਲਪਿਕ)', submit: 'ਸ਼ਿਕਾਇਤ ਜਮ੍ਹਾਂ ਕਰੋ', complaintId: 'ਸ਼ਿਕਾਇਤ ID', estimatedResolution: 'ਅੰਦਾਜ਼ਨ ਹੱਲ', billingDispute: 'ਬਿਲਿੰਗ ਵਿਵਾਦ', supplyIssue: 'ਸਪਲਾਈ ਸਮੱਸਿਆ', qualityComplaint: 'ਗੁਣਵੱਤਾ ਸਮੱਸਿਆ', meterIssue: 'ਮੀਟਰ ਸਮੱਸਿਆ', other: 'ਹੋਰ', priority: 'ਤਰਜੀਹ', high: 'ਉੱਚ', medium: 'ਮੱਧਮ', low: 'ਘੱਟ' },
  tracking: { title: 'ਸਥਿਤੀ ਟ੍ਰੈਕ ਅਤੇ ਇਤਿਹਾਸ', pending: 'ਲੰਬਿਤ', inProgress: 'ਪ੍ਰਗਤੀ ਵਿੱਚ', resolved: 'ਹੱਲ', paymentHistory: 'ਭੁਗਤਾਨ ਇਤਿਹਾਸ', consumptionTrends: 'ਖਪਤ ਰੁਝਾਨ', filterByDate: 'ਮਿਤੀ ਅਨੁਸਾਰ ਫਿਲਟਰ', filterByUtility: 'ਸੇਵਾ ਅਨੁਸਾਰ ਫਿਲਟਰ', all: 'ਸਾਰੇ', requestId: 'ਬੇਨਤੀ ID', status: 'ਸਥਿਤੀ', date: 'ਮਿਤੀ', type: 'ਕਿਸਮ', amount: 'ਰਕਮ' },
  departments: { birthDeath: 'ਜਨਮ / ਮੌਤ ਸਰਟੀਫਿਕੇਟ', birthDeathDesc: 'ਜਨਮ ਜਾਂ ਮੌਤ ਸਰਟੀਫਿਕੇਟ ਲਈ ਅਰਜ਼ੀ ਦਿਓ', tradeLicense: 'ਵਪਾਰ ਲਾਇਸੰਸ', tradeLicenseDesc: 'ਨਵਾਂ ਲਾਇਸੰਸ, ਨਵੀਨੀਕਰਨ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਜਮ੍ਹਾਂ', pension: 'ਪੈਨਸ਼ਨ ਸੇਵਾਵਾਂ', pensionDesc: 'ਯੋਗਤਾ ਚੈੱਕ ਕਰੋ, ਭੁਗਤਾਨ ਸਥਿਤੀ ਵੇਖੋ', transportPass: 'ਸ਼ਹਿਰੀ ਆਵਾਜਾਈ ਪਾਸ', transportPassDesc: 'ਬੱਸ/ਮੈਟਰੋ ਪਾਸ ਲਈ ਅਰਜ਼ੀ ਜਾਂ ਨਵੀਨੀਕਰਨ', propertyTax: 'ਜਾਇਦਾਦ ਟੈਕਸ', propertyTaxDesc: 'ਜਾਇਦਾਦ ਟੈਕਸ ਭੁਗਤਾਨ ਕਰੋ, ਮੁਲਾਂਕਣ ਵੇਖੋ', applyNow: 'ਹੁਣੇ ਅਰਜ਼ੀ ਦਿਓ', trackApplication: 'ਅਰਜ਼ੀ ਟ੍ਰੈਕ ਕਰੋ', downloadCertificate: 'ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ', renewLicense: 'ਲਾਇਸੰਸ ਨਵੀਨੀਕਰਨ', checkEligibility: 'ਯੋਗਤਾ ਚੈੱਕ', applyPass: 'ਪਾਸ ਅਰਜ਼ੀ', renewPass: 'ਪਾਸ ਨਵੀਨੀਕਰਨ', payTax: 'ਟੈਕਸ ਭੁਗਤਾਨ', assessmentNo: 'ਮੁਲਾਂਕਣ ਨੰਬਰ', ownerName: 'ਮਾਲਕ ਦਾ ਨਾਮ', propertyType: 'ਜਾਇਦਾਦ ਕਿਸਮ', residential: 'ਰਿਹਾਇਸ਼ੀ', commercial: 'ਵਪਾਰਕ', taxAmount: 'ਟੈਕਸ ਰਕਮ', applicationId: 'ਅਰਜ਼ੀ ID', certificateType: 'ਸਰਟੀਫਿਕੇਟ ਕਿਸਮ', birthCertificate: 'ਜਨਮ ਸਰਟੀਫਿਕੇਟ', deathCertificate: 'ਮੌਤ ਸਰਟੀਫਿਕੇਟ', licenseNo: 'ਲਾਇਸੰਸ ਨੰਬਰ', businessName: 'ਵਪਾਰ ਦਾ ਨਾਮ', businessType: 'ਵਪਾਰ ਕਿਸਮ', pensionId: 'ਪੈਨਸ਼ਨ ID', pensionType: 'ਪੈਨਸ਼ਨ ਕਿਸਮ', oldAge: 'ਬਿਰਧ ਪੈਨਸ਼ਨ', widow: 'ਵਿਧਵਾ ਪੈਨਸ਼ਨ', disability: 'ਦਿਵਿਆਂਗ ਪੈਨਸ਼ਨ', passType: 'ਪਾਸ ਕਿਸਮ', busPass: 'ਬੱਸ ਪਾਸ', metroPass: 'ਮੈਟਰੋ ਪਾਸ', monthlyPass: 'ਮਹੀਨਾਵਾਰ ਪਾਸ' },
  notifications: { powerOutage: '5 ਮਾਰਚ ਨੂੰ ਸੈਕਟਰ 15 ਵਿੱਚ 10AM-2PM ਬਿਜਲੀ ਕੱਟ', gasMaintenance: '8 ਮਾਰਚ ਨੂੰ ਜ਼ੋਨ B ਵਿੱਚ ਗੈਸ ਪਾਈਪਲਾਈਨ ਮੁਰੰਮਤ', waterPayment: '₹625 ਪਾਣੀ ਬਿੱਲ ਭੁਗਤਾਨ ਸਫਲ', waterTankCleaning: '12 ਮਾਰਚ ਨੂੰ ਪਾਣੀ ਦੀ ਟੈਂਕੀ ਸਫਾਈ', propertyTaxDue: '31 ਮਾਰਚ 2026 ਤੱਕ ਜਾਇਦਾਦ ਟੈਕਸ ਭੁਗਤਾਨ ਕਰੋ', pensionCredit: 'ਫਰਵਰੀ 2026 ਲਈ ₹3,000 ਪੈਨਸ਼ਨ ਜਮ੍ਹਾਂ' },
  voice: { start: 'ਵੌਇਸ ਗਾਈਡ ਸ਼ੁਰੂ ਕਰੋ', stop: 'ਆਵਾਜ਼ ਬੰਦ ਕਰੋ', listening: 'ਪੜ੍ਹ ਰਿਹਾ ਹੈ...', readPage: 'ਇਹ ਪੇਜ ਪੜ੍ਹੋ' },
  accessibility: { elderMode: 'ਬਜ਼ੁਰਗ-ਅਨੁਕੂਲ ਮੋਡ', highContrast: 'ਉੱਚ ਕੰਟ੍ਰਾਸਟ', largeText: 'ਵੱਡਾ ਟੈਕਸਟ', voiceNav: 'ਵੌਇਸ ਨੈਵੀਗੇਸ਼ਨ' },
  chatbot: { title: 'ਨਾਗਰਿਕ ਸੇਵਾ ਸਹਾਇਕ', placeholder: 'ਕਿਸੇ ਵੀ ਸੇਵਾ ਬਾਰੇ ਪੁੱਛੋ...', send: 'ਭੇਜੋ', greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਸਮਾਰਟ ਸਿਟੀ ਸਹਾਇਕ ਹਾਂ। ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?' },
  receipt: { govtOfIndia: 'ਭਾਰਤ ਸਰਕਾਰ', department: 'ਸ਼ਹਿਰੀ ਸੇਵਾ ਵਿਭਾਗ', officialReceipt: 'ਅਧਿਕਾਰਤ ਭੁਗਤਾਨ ਰਸੀਦ', receiptNo: 'ਰਸੀਦ ਨੰ.', dateTime: 'ਮਿਤੀ ਅਤੇ ਸਮਾਂ', consumerName: 'ਖਪਤਕਾਰ ਦਾ ਨਾਮ', accountNo: 'ਖਾਤਾ ਨੰਬਰ', serviceType: 'ਸੇਵਾ ਕਿਸਮ', amountPaid: 'ਭੁਗਤਾਨ ਰਕਮ', paymentMode: 'ਭੁਗਤਾਨ ਢੰਗ', digitalSignature: 'ਡਿਜੀਟਲ ਪ੍ਰਮਾਣਿਤ', disclaimer: 'ਇਹ ਕੰਪਿਊਟਰ ਦੁਆਰਾ ਬਣਾਈ ਰਸੀਦ ਹੈ। ਦਸਤਖ਼ਤ ਦੀ ਲੋੜ ਨਹੀਂ।' },
  common: { back: 'ਪਿੱਛੇ', home: 'ਹੋਮ', cancel: 'ਰੱਦ ਕਰੋ', confirm: 'ਪੁਸ਼ਟੀ ਕਰੋ', loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...', error: 'ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ', success: 'ਸਫਲ', changeLanguage: 'ਭਾਸ਼ਾ ਬਦਲੋ', admin: 'ਐਡਮਿਨ', units: 'ਯੂਨਿਟ', rupees: '₹' },
};

export const translations: Record<Language, TranslationStrings> = { en, hi, ta, te, mr, as, gu, pa };
