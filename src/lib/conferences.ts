// 会议数据模型
export interface Conference {
  id: string;
  name: string;
  fullName: string;
  field: ConferenceField;
  year: number;
  location: string;
  submissionDeadline: string; // ISO date string
  conferenceDate: string; // ISO date string
  website?: string;
  submissionLink?: string;
  description: string;
  tags: string[];
}

export type ConferenceField = 'HCI' | 'CG' | 'AI' | 'CV' | 'NLP' | 'Other';

export type ReminderLevel = 'urgent' | 'warning' | 'notice' | 'normal';

const dayMillis = 24 * 60 * 60 * 1000;
const allDayPattern = /^\d{4}-\d{2}-\d{2}$/;

export function isAllDayDeadline(deadline: string): boolean {
  return allDayPattern.test(deadline);
}

export function getDeadlineDate(deadline: string): Date {
  // Date-only deadlines expire at the end of that day in the viewer's time zone.
  return new Date(isAllDayDeadline(deadline) ? `${deadline}T23:59:59.999` : deadline);
}

export function getReminderLevel(deadline: string, now = Date.now()): ReminderLevel {
  const diff = getDeadlineDate(deadline).getTime() - now;
  if (diff <= 0) return 'normal';
  if (diff <= 3 * dayMillis) return 'urgent';
  if (diff <= 7 * dayMillis) return 'warning';
  if (diff <= 14 * dayMillis) return 'notice';
  return 'normal';
}

export function getDaysRemaining(deadline: string, now = Date.now()): number {
  const diff = getDeadlineDate(deadline).getTime() - now;
  return diff <= 0 ? Math.min(-1, Math.ceil(diff / dayMillis)) : Math.ceil(diff / dayMillis);
}

// 领域配置
export const fieldConfig: Record<ConferenceField, { label: string; color: string; bgColor: string }> = {
  HCI: { label: 'HCI', color: '#E63946', bgColor: '#FEE2E2' },
  CG: { label: 'CG', color: '#264653', bgColor: '#D1E8E4' },
  AI: { label: 'AI/ML', color: '#1D1D1D', bgColor: '#F3F4F6' },
  CV: { label: 'CV', color: '#2A9D8F', bgColor: '#D1FAE5' },
  NLP: { label: 'NLP', color: '#F4A261', bgColor: '#FEF3C7' },
  Other: { label: 'Other', color: '#264653', bgColor: '#E0E7FF' },
};

// 示例会议数据
export const conferences: Conference[] = [
  {
    id: 'chi-2025',
    name: 'CHI 2025',
    fullName: 'ACM Conference on Human Factors in Computing Systems',
    field: 'HCI',
    year: 2025,
    location: 'Yokohama, Japan',
    submissionDeadline: '2025-09-15T23:59:00',
    conferenceDate: '2025-04-26',
    website: 'https://chi2025.acm.org',
    submissionLink: 'https://chi2025.acm.org/for-authors/',
    description: 'The premier conference on human-computer interaction',
    tags: ['interaction design', 'user experience', 'usability'],
  },
  {
    id: 'uist-2025',
    name: 'UIST 2025',
    fullName: 'ACM Symposium on User Interface Software and Technology',
    field: 'HCI',
    year: 2025,
    location: 'Busan, South Korea',
    submissionDeadline: '2025-08-20T23:59:00',
    conferenceDate: '2025-10-19',
    website: 'https://uist.acm.org/2025',
    description: 'Leading conference on user interface software and technology',
    tags: ['UI', 'interaction techniques', 'input devices'],
  },
  {
    id: 'siggraph-2025',
    name: 'SIGGRAPH 2025',
    fullName: 'ACM SIGGRAPH Conference',
    field: 'CG',
    year: 2025,
    location: 'Vancouver, Canada',
    submissionDeadline: '2025-07-10T23:59:00',
    conferenceDate: '2025-08-10',
    website: 'https://s2025.siggraph.org',
    description: 'The premier conference on computer graphics and interactive techniques',
    tags: ['computer graphics', 'rendering', 'animation'],
  },
  {
    id: 'neurips-2025',
    name: 'NeurIPS 2025',
    fullName: 'Conference on Neural Information Processing Systems',
    field: 'AI',
    year: 2025,
    location: 'San Diego, USA',
    submissionDeadline: '2025-07-25T23:59:00',
    conferenceDate: '2025-12-08',
    website: 'https://neurips.cc',
    description: 'Top conference on machine learning and neural information processing',
    tags: ['machine learning', 'deep learning', 'neural networks'],
  },
  {
    id: 'cvpr-2025',
    name: 'CVPR 2025',
    fullName: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition',
    field: 'CV',
    year: 2025,
    location: 'Nashville, USA',
    submissionDeadline: '2025-08-05T23:59:00',
    conferenceDate: '2025-06-17',
    website: 'https://cvpr.cc',
    description: 'Premier computer vision conference',
    tags: ['computer vision', 'image recognition', 'object detection'],
  },
  {
    id: 'acl-2025',
    name: 'ACL 2025',
    fullName: 'Annual Meeting of the Association for Computational Linguistics',
    field: 'NLP',
    year: 2025,
    location: 'Vienna, Austria',
    submissionDeadline: '2025-09-01T23:59:00',
    conferenceDate: '2025-07-20',
    website: 'https://2025.aclweb.org',
    description: 'Top conference on computational linguistics and NLP',
    tags: ['natural language processing', 'linguistics', 'text mining'],
  },
  {
    id: 'icml-2025',
    name: 'ICML 2025',
    fullName: 'International Conference on Machine Learning',
    field: 'AI',
    year: 2025,
    location: 'Vienna, Austria',
    submissionDeadline: '2025-07-18T23:59:00',
    conferenceDate: '2025-07-23',
    website: 'https://icml.cc',
    description: 'Leading international machine learning conference',
    tags: ['machine learning', 'optimization', 'statistical learning'],
  },
  {
    id: 'dis-2025',
    name: 'DIS 2025',
    fullName: 'ACM Conference on Designing Interactive Systems',
    field: 'HCI',
    year: 2025,
    location: 'Porto, Portugal',
    submissionDeadline: '2025-08-28T23:59:00',
    conferenceDate: '2025-07-01',
    website: 'https://dis.acm.org/2025',
    description: 'Conference on interactive system design',
    tags: ['interactive systems', 'design', 'creativity'],
  },
];
