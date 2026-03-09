export const mockBills = {
  electricity: {
    accountNo: 'ELEC-MH-2026-5678',
    consumerName: 'Rajesh Kumar',
    billNo: 'EB-2026-001234',
    billDate: '2026-02-15',
    dueDate: '2026-03-05',
    lastBillAmount: 2450,
    currentReading: 4520,
    previousReading: 4280,
    unitsConsumed: 240,
    breakdown: [
      { item: 'Energy Charges (0-100 units)', amount: 350 },
      { item: 'Energy Charges (101-200 units)', amount: 600 },
      { item: 'Energy Charges (201-240 units)', amount: 320 },
      { item: 'Fixed Charges', amount: 150 },
      { item: 'Electricity Duty', amount: 120 },
      { item: 'Fuel Adjustment', amount: 85 },
      { item: 'Taxes & Cess', amount: 275 },
    ],
    totalAmount: 1900,
    status: 'unpaid',
  },
  gas: {
    accountNo: 'GAS-MH-2026-3456',
    consumerName: 'Rajesh Kumar',
    billNo: 'GB-2026-005678',
    billDate: '2026-02-10',
    dueDate: '2026-02-28',
    lastBillAmount: 850,
    currentReading: 1245,
    previousReading: 1210,
    unitsConsumed: 35,
    breakdown: [
      { item: 'Gas Consumption Charges', amount: 525 },
      { item: 'Fixed Charges', amount: 75 },
      { item: 'Pipeline Maintenance', amount: 50 },
      { item: 'Taxes & VAT', amount: 98 },
    ],
    totalAmount: 748,
    status: 'unpaid',
  },
  municipal: {
    accountNo: 'WTR-MH-2026-9012',
    consumerName: 'Rajesh Kumar',
    billNo: 'WB-2026-003456',
    billDate: '2026-02-01',
    dueDate: '2026-02-25',
    lastBillAmount: 620,
    currentReading: 890,
    previousReading: 860,
    unitsConsumed: 30,
    breakdown: [
      { item: 'Water Supply Charges', amount: 300 },
      { item: 'Sewerage Charges', amount: 120 },
      { item: 'Waste Collection', amount: 150 },
      { item: 'Infrastructure Cess', amount: 55 },
    ],
    totalAmount: 625,
    status: 'paid',
  },
};

export type NotificationKey = 'powerOutage' | 'gasMaintenance' | 'waterPayment' | 'waterTankCleaning' | 'propertyTaxDue' | 'pensionCredit';

export const mockNotifications: { id: number; type: string; messageKey: NotificationKey; utility: string }[] = [
  { id: 1, type: 'warning', messageKey: 'powerOutage', utility: 'electricity' },
  { id: 2, type: 'info', messageKey: 'gasMaintenance', utility: 'gas' },
  { id: 3, type: 'success', messageKey: 'waterPayment', utility: 'municipal' },
  { id: 4, type: 'warning', messageKey: 'waterTankCleaning', utility: 'municipal' },
  { id: 5, type: 'warning', messageKey: 'propertyTaxDue', utility: 'property' },
  { id: 6, type: 'success', messageKey: 'pensionCredit', utility: 'pension' },
];

export const mockComplaints = [
  { id: 'CMP-2026-001', category: 'Supply Issue', utility: 'electricity', status: 'in_progress', date: '2026-02-20', description: 'Frequent voltage fluctuations in evening hours', priority: 'high' },
  { id: 'CMP-2026-002', category: 'Billing Dispute', utility: 'gas', status: 'pending', date: '2026-02-22', description: 'Incorrect meter reading on last bill', priority: 'medium' },
  { id: 'CMP-2026-003', category: 'Quality Issue', utility: 'municipal', status: 'resolved', date: '2026-02-10', description: 'Low water pressure in morning hours', priority: 'low' },
];

export const mockServiceRequests = [
  { id: 'SR-2026-001', type: 'New Connection', utility: 'electricity', status: 'in_progress', date: '2026-02-18', estimatedCompletion: '2026-03-18' },
  { id: 'SR-2026-002', type: 'Name Change', utility: 'municipal', status: 'pending', date: '2026-02-24', estimatedCompletion: '2026-03-15' },
];

export const mockPaymentHistory = [
  { id: 'TXN-001', date: '2026-02-15', utility: 'electricity', amount: 2450, method: 'UPI', status: 'success' },
  { id: 'TXN-002', date: '2026-02-10', utility: 'gas', amount: 850, method: 'Card', status: 'success' },
  { id: 'TXN-003', date: '2026-02-01', utility: 'municipal', amount: 625, method: 'Net Banking', status: 'success' },
  { id: 'TXN-004', date: '2026-01-15', utility: 'electricity', amount: 2100, method: 'UPI', status: 'success' },
  { id: 'TXN-005', date: '2026-01-10', utility: 'gas', amount: 780, method: 'UPI', status: 'success' },
  { id: 'TXN-006', date: '2026-01-01', utility: 'municipal', amount: 590, method: 'Card', status: 'success' },
  { id: 'TXN-007', date: '2026-02-05', utility: 'property_tax', amount: 8500, method: 'Net Banking', status: 'success' },
];

export const mockConsumptionData = {
  electricity: [
    { month: 'Sep', units: 195 },
    { month: 'Oct', units: 225 },
    { month: 'Nov', units: 250 },
    { month: 'Dec', units: 230 },
    { month: 'Jan', units: 240 },
    { month: 'Feb', units: 235 },
  ],
  gas: [
    { month: 'Sep', units: 25 },
    { month: 'Oct', units: 30 },
    { month: 'Nov', units: 38 },
    { month: 'Dec', units: 42 },
    { month: 'Jan', units: 35 },
    { month: 'Feb', units: 32 },
  ],
  municipal: [
    { month: 'Sep', units: 28 },
    { month: 'Oct', units: 26 },
    { month: 'Nov', units: 30 },
    { month: 'Dec', units: 32 },
    { month: 'Jan', units: 30 },
    { month: 'Feb', units: 29 },
  ],
};

export const mockPropertyTax = {
  assessmentNo: 'PT-MH-2026-4567',
  ownerName: 'Rajesh Kumar',
  propertyAddress: '12-B, Sector 15, Navi Mumbai - 400705',
  propertyType: 'Residential',
  builtUpArea: '1200 sq.ft',
  annualValue: 180000,
  taxRate: '0.15%',
  breakdown: [
    { item: 'General Tax', amount: 4500 },
    { item: 'Water Tax', amount: 1200 },
    { item: 'Sewerage Tax', amount: 800 },
    { item: 'Education Cess', amount: 500 },
    { item: 'Tree Tax', amount: 200 },
    { item: 'Fire Tax', amount: 300 },
  ],
  totalAmount: 7500,
  dueDate: '2026-03-31',
  status: 'unpaid',
  lastPaidDate: '2025-09-15',
  lastPaidAmount: 7200,
};

export const mockCertificateApplications = [
  { id: 'CERT-2026-001', type: 'Birth Certificate', applicantName: 'Rajesh Kumar', status: 'approved', date: '2026-02-10', childName: 'Arjun Kumar', dob: '2026-01-15' },
  { id: 'CERT-2026-002', type: 'Death Certificate', applicantName: 'Priya Sharma', status: 'pending', date: '2026-02-20', deceasedName: 'Ram Sharma', dod: '2026-02-18' },
];

export const mockTradeLicenses = [
  { id: 'TL-2026-001', businessName: 'Kumar General Store', type: 'Retail', status: 'active', issueDate: '2025-04-01', expiryDate: '2026-03-31', ownerName: 'Rajesh Kumar' },
];

export const mockPensionRecords = [
  { id: 'PEN-MH-2026-001', name: 'Rajesh Kumar', type: 'Old Age Pension', monthlyAmount: 3000, status: 'active', lastCredited: '2026-02-01', nextDue: '2026-03-01', bankAccount: '****1234' },
];

export const mockTransportPasses = [
  { id: 'TP-2026-001', holderName: 'Rajesh Kumar', type: 'Bus Pass', route: 'Navi Mumbai - CST', validFrom: '2026-01-01', validTo: '2026-03-31', status: 'active', monthlyFare: 1500 },
];
