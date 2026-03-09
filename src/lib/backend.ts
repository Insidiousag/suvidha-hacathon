import { supabase } from '@/integrations/supabase/client';

export const saveApplication = async (data: {
  applicationId: string;
  citizenId: string;
  citizenName: string;
  citizenPhone?: string;
  department: string;
  serviceType: string;
  formData: Record<string, any>;
  documents?: string[];
}) => {
  const { error } = await supabase.from('applications').insert({
    application_id: data.applicationId,
    citizen_id: data.citizenId,
    citizen_name: data.citizenName,
    citizen_phone: data.citizenPhone || null,
    department: data.department,
    service_type: data.serviceType,
    form_data: data.formData,
    documents: data.documents || [],
  });
  if (error) console.error('Save application error:', error);
  return !error;
};

export const savePayment = async (data: {
  transactionId: string;
  receiptNo: string;
  citizenId: string;
  citizenName: string;
  department: string;
  serviceType: string;
  amount: number;
  paymentMethod: string;
  billDetails: Record<string, any>;
}) => {
  const { error } = await supabase.from('payments').insert({
    transaction_id: data.transactionId,
    receipt_no: data.receiptNo,
    citizen_id: data.citizenId,
    citizen_name: data.citizenName,
    department: data.department,
    service_type: data.serviceType,
    amount: data.amount,
    payment_method: data.paymentMethod,
    bill_details: data.billDetails,
  });
  if (error) console.error('Save payment error:', error);
  return !error;
};

export const saveGrievance = async (data: {
  complaintId: string;
  citizenId: string;
  citizenName: string;
  utility: string;
  category: string;
  description: string;
  priority: string;
  documents?: string[];
}) => {
  const { error } = await supabase.from('grievances').insert({
    complaint_id: data.complaintId,
    citizen_id: data.citizenId,
    citizen_name: data.citizenName,
    utility: data.utility,
    category: data.category,
    description: data.description,
    priority: data.priority,
    documents: data.documents || [],
  });
  if (error) console.error('Save grievance error:', error);
  return !error;
};

export const getApplications = async (citizenId: string) => {
  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('citizen_id', citizenId)
    .order('created_at', { ascending: false });
  if (error) console.error('Fetch applications error:', error);
  return data || [];
};

export const getPayments = async (citizenId: string) => {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('citizen_id', citizenId)
    .order('created_at', { ascending: false });
  if (error) console.error('Fetch payments error:', error);
  return data || [];
};
