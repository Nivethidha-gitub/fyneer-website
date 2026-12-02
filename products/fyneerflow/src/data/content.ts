import { BarChart3, Building2, CalendarClock, FileText, Home, IdCard, Landmark, ListChecks, PiggyBank, Receipt, ShieldCheck, Smartphone, Users, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type Group = 'Record' | 'Plan and track' | 'Report' | 'Manage'
export interface Feature { icon: LucideIcon; title: string; text: string; group: Group }

/** Taken from the FyneerFlow project (web app, mobile app and shared packages). */
export const FEATURES: Feature[] = [
  { icon: Wallet, title: 'Income', text: 'Record donations, property rent and santha in categories such as Jumu’ah, Ramadan and Iftar, and sadaqah box.', group: 'Record' },
  { icon: Receipt, title: 'Expenses', text: 'Record staff payments and running costs such as electricity, water and bills, by category.', group: 'Record' },
  { icon: Home, title: 'Properties and rent', text: 'Record rent against each property, and see which rents are due and which are overdue.', group: 'Record' },
  { icon: Users, title: 'Santha', text: 'Keep the list of regular contributors and see who has paid and who is unpaid for the month.', group: 'Record' },
  { icon: IdCard, title: 'Reference codes', text: 'Every entry has a reference code the committee can quote when confirming a record.', group: 'Record' },
  { icon: BarChart3, title: 'Dashboard', text: 'Income, expenses, net balance (surplus or deficit) and rents overdue, with recent activity and a six-month trend.', group: 'Plan and track' },
  { icon: PiggyBank, title: 'Budgets', text: 'Set a monthly budget for each category and revise it. A hint shows how much is used as you type.', group: 'Plan and track' },
  { icon: ShieldCheck, title: 'Over-budget warning', text: 'Before an expense that would go over budget is saved, FyneerFlow shows the budget, what is spent and the overage, and asks you to confirm.', group: 'Plan and track' },
  { icon: FileText, title: 'Monthly and annual reports', text: 'Income and expense reports for a month or a full year, broken down by category.', group: 'Report' },
  { icon: Landmark, title: 'Statement for trustees', text: 'Download the monthly statement as a PDF, with the mosque name, address and registration details.', group: 'Report' },
  { icon: ListChecks, title: 'Corrections with reasons', text: 'Fix an entry with a correction. Deletions are requested with a reason and reviewed by the mosque admin.', group: 'Manage' },
  { icon: Users, title: 'Members and roles', text: 'Invite members and give each a role, so people only see and do what their role allows.', group: 'Manage' },
  { icon: Building2, title: 'Areas and many mosques', text: 'State, district and mosque levels roll up together, with a scope bar and area statements.', group: 'Manage' },
  { icon: CalendarClock, title: 'Mosque details and letterhead', text: 'Name, address, registration numbers and a Tamil letterhead appear on statements.', group: 'Manage' },
  { icon: Smartphone, title: 'Web and mobile', text: 'A web app for the committee room and a mobile app with a phone tab bar for recording on the go.', group: 'Manage' },
]

export interface Step { t: string; d: string }
export const FLOWS: { id: string; role: string; lead: string; steps: Step[]; mock: 'record' | 'tenants' | 'admin' | 'dash' | 'area' }[] = [
  { id: 'clerk', role: 'Clerks who record', lead: 'Enter income and expenses as they happen.', mock: 'record', steps: [
    { t: 'Open the Record menu', d: 'Choose income or expense.' },
    { t: 'Fill in the entry', d: 'Pick the category, the amount and the date, and add a note.' },
    { t: 'Check the budget hint', d: 'For an expense, see how much of the monthly budget is used, and confirm if it goes over.' },
    { t: 'Save and note the code', d: 'The entry gets a reference code. Fix mistakes later with a correction and a reason.' },
  ] },
  { id: 'tenants', role: 'Shops and tenants', lead: 'Add each shop and its tenant once, with the monthly rent they pay. Rent entries are then recorded against the right shop.', mock: 'tenants', steps: [
    { t: 'Add a shop', d: 'Enter the shop name or number and its location in the mosque property.' },
    { t: 'Add the tenant', d: 'Save the tenant name and contact details against that shop.' },
    { t: 'Set the monthly rent', d: 'Enter the rent each tenant has to pay every month.' },
    { t: 'Record each payment', d: 'When rent is received, record it against the shop. It is added to income and matched to the rent due.' },
    { t: 'Follow what is due', d: 'Shops with unpaid rent show as overdue on the dashboard, and you can update or end a tenancy when things change.' },
  ] },
  { id: 'admin', role: 'Mosque admins', lead: 'Set up the mosque and keep the records in order.', mock: 'admin', steps: [
    { t: 'Add the mosque details', d: 'Name, address, registration numbers and letterhead.' },
    { t: 'Invite members', d: 'Give each person a role.' },
    { t: 'Review deletion requests', d: 'Read the reason, then approve or reject.' },
    { t: 'Set monthly budgets', d: 'One budget per category, revised when needed.' },
  ] },
  { id: 'committee', role: 'Committee and trustees', lead: 'See where the money came from and where it went.', mock: 'dash', steps: [
    { t: 'Open the dashboard', d: 'See income, expenses, net balance and rents overdue.' },
    { t: 'Compare budget and actual', d: 'Spot categories that are close to or over budget.' },
    { t: 'Choose a report', d: 'Monthly or annual, for income or for expenses.' },
    { t: 'Download the statement', d: 'Get the monthly statement as a PDF.' },
  ] },
  { id: 'area', role: 'Area and district bodies', lead: 'Look across many mosques from one place.', mock: 'area', steps: [
    { t: 'Choose the scope', d: 'State, district or a single mosque.' },
    { t: 'See the roll-up', d: 'Dashboards add up the mosques in your scope.' },
    { t: 'Open area statements', d: 'Read the statement for the area you chose.' },
  ] },
]

export const FAQS: { q: string; a: string }[] = [
  { q: 'What is FyneerFlow?', a: 'FyneerFlow is a finance and management platform for mosques. Committees record donations, rents, santha and expenses, follow budgets and share monthly and annual statements, on the web and on a phone.' },
  { q: 'Who is it for?', a: 'Mosque committees and the people who keep their accounts: clerks who record entries, mosque admins who manage members and settings, trustees who read reports, and area bodies that look across several mosques.' },
  { q: 'What can I record?', a: 'Income such as donations, property rent and santha, and expenses such as staff payments, electricity, water and bills. Each entry belongs to a category.' },
  { q: 'What if I make a mistake?', a: 'Entries are fixed with a correction, and deletions are requested with a reason and reviewed by the mosque admin, so every change has a trail.' },
  { q: 'Does it track rent?', a: 'Yes. Rent is recorded against each property, and overdue rents appear on the dashboard.' },
  { q: 'Can I get statements for the trustees?', a: 'Yes. There are monthly and annual income and expense reports, and a monthly statement you can download as a PDF.' },
  { q: 'How do I get access?', a: 'Use the Request a demo button or email us. We will talk through how FyneerFlow would work for your mosque and help you get started.' },
  { q: 'Who makes FyneerFlow?', a: 'FyneerFlow is a product of Fyneer Technologies, a software company based in Tamil Nadu, India.' },
  { q: 'How can I contact support?', a: 'Email support@fyneer.com or call +91 7200 407 409. Our details are on the Support page.' },
]
