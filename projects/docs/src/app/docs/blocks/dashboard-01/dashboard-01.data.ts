export interface DashboardVisitorPoint {
  date: string;
  desktop: number;
  mobile: number;
}

export interface DashboardRow {
  id: number;
  header: string;
  type: string;
  status: 'Done' | 'In Process';
  target: string;
  limit: string;
  reviewer: string;
}

export const DASHBOARD_CHART_DATA: DashboardVisitorPoint[] = [
  { date: '2026-04-01', desktop: 222, mobile: 150 },
  { date: '2026-04-08', desktop: 409, mobile: 320 },
  { date: '2026-04-15', desktop: 120, mobile: 170 },
  { date: '2026-04-22', desktop: 224, mobile: 170 },
  { date: '2026-04-29', desktop: 315, mobile: 240 },
  { date: '2026-05-06', desktop: 498, mobile: 520 },
  { date: '2026-05-13', desktop: 197, mobile: 160 },
  { date: '2026-05-20', desktop: 177, mobile: 230 },
  { date: '2026-05-27', desktop: 420, mobile: 460 },
  { date: '2026-06-03', desktop: 103, mobile: 160 },
  { date: '2026-06-10', desktop: 155, mobile: 200 },
  { date: '2026-06-17', desktop: 475, mobile: 520 },
  { date: '2026-06-24', desktop: 132, mobile: 180 },
  { date: '2026-06-30', desktop: 446, mobile: 400 },
];

export const DASHBOARD_ROWS: DashboardRow[] = [
  { id: 1, header: 'Cover page', type: 'Cover page', status: 'In Process', target: '18', limit: '5', reviewer: 'Eddie Lake' },
  { id: 2, header: 'Table of contents', type: 'Table of contents', status: 'Done', target: '29', limit: '24', reviewer: 'Eddie Lake' },
  { id: 3, header: 'Executive summary', type: 'Narrative', status: 'Done', target: '10', limit: '13', reviewer: 'Eddie Lake' },
  { id: 4, header: 'Technical approach', type: 'Narrative', status: 'Done', target: '27', limit: '23', reviewer: 'Jamik Tashpulatov' },
  { id: 5, header: 'Design', type: 'Narrative', status: 'In Process', target: '2', limit: '16', reviewer: 'Jamik Tashpulatov' },
  { id: 6, header: 'Capabilities', type: 'Narrative', status: 'In Process', target: '20', limit: '8', reviewer: 'Jamik Tashpulatov' },
  { id: 7, header: 'Integration with existing systems', type: 'Narrative', status: 'In Process', target: '19', limit: '21', reviewer: 'Jamik Tashpulatov' },
  { id: 8, header: 'Innovation and Advantages', type: 'Narrative', status: 'Done', target: '25', limit: '26', reviewer: 'Assign reviewer' },
  { id: 9, header: 'Overview of EMR Innovative Solutions', type: 'Technical content', status: 'Done', target: '7', limit: '23', reviewer: 'Assign reviewer' },
  { id: 10, header: 'Advanced Algorithms and Machine Learning', type: 'Narrative', status: 'Done', target: '30', limit: '28', reviewer: 'Assign reviewer' },
];
