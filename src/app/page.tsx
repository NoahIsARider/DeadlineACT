'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  conferences,
  fieldConfig,
  getDaysRemaining,
  getDeadlineDate,
  isAllDayDeadline,
  getReminderLevel,
  type Conference,
  type ConferenceField,
  type ReminderLevel,
} from '@/lib/conferences';

// 倒计时组件
function CountdownTimer({ deadline }: { deadline: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = getDeadlineDate(deadline).getTime() - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  return (
    <div className="flex items-center gap-1 pop-mono">
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-pop-red">{timeLeft.days}</span>
        <span className="text-xs text-pop-blue">DAYS</span>
      </div>
      <span className="text-2xl font-bold text-pop-blue">:</span>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-pop-red">{String(timeLeft.hours).padStart(2, '0')}</span>
        <span className="text-xs text-pop-blue">HRS</span>
      </div>
      <span className="text-2xl font-bold text-pop-blue">:</span>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-pop-red">{String(timeLeft.minutes).padStart(2, '0')}</span>
        <span className="text-xs text-pop-blue">MIN</span>
      </div>
    </div>
  );
}

// 提醒徽章
function ReminderBadge({ level }: { level: ReminderLevel }) {
  const config: Record<ReminderLevel, { text: string; color: string; bg: string }> = {
    urgent: { text: 'URGENT!', color: '#FFFFFF', bg: '#E63946' },
    warning: { text: 'WARNING', color: '#1D1D1D', bg: '#F4A261' },
    notice: { text: 'NOTICE', color: '#1D1D1D', bg: '#2A9D8F' },
    normal: { text: 'OK', color: '#1D1D1D', bg: '#E0E7FF' },
  };

  const { text, color, bg } = config[level];

  return (
    <span
      className="inline-block px-3 py-1 border-2 border-pop-black text-xs font-bold uppercase tracking-wider"
      style={{ backgroundColor: bg, color }}
    >
      {text}
    </span>
  );
}

// 会议卡片
function ConferenceCard({ conference, rotation }: { conference: Conference; rotation: number }) {
  const daysLeft = getDaysRemaining(conference.submissionDeadline);
  const reminderLevel = getReminderLevel(conference.submissionDeadline);
  const fieldInfo = fieldConfig[conference.field];
  const isExpired = daysLeft < 0;
  const deadlineDate = getDeadlineDate(conference.submissionDeadline);

  return (
    <div
      className="pop-card relative p-5 pop-torn"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* 胶带效果 */}
      <div className="pop-tape" />

      {/* 提醒徽章 */}
      <div className="absolute -top-3 -right-3 z-10">
        <ReminderBadge level={reminderLevel} />
      </div>

      {/* 领域标签 */}
      <div className="mb-3 flex items-center gap-2">
        <span
          className="inline-block px-3 py-1 border-2 border-pop-black pop-marker text-sm"
          style={{ backgroundColor: fieldInfo.bgColor, color: fieldInfo.color }}
        >
          {fieldInfo.label}
        </span>
        <span className="pop-handwritten text-lg text-pop-blue">{conference.year}</span>
      </div>

      {/* 会议名称 */}
      <h3 className="pop-title text-2xl text-pop-black mb-1 leading-tight">
        {conference.name}
      </h3>
      <p className="text-xs text-pop-blue mb-3 leading-relaxed">
        {conference.fullName}
      </p>

      {/* 地点 */}
      <div className="flex items-center gap-2 mb-3">
        <svg className="w-4 h-4 text-pop-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span className="pop-mono text-sm text-pop-black">{conference.location}</span>
      </div>

      {/* 截止日期 */}
      <div className="border-t-2 border-dashed border-pop-black pt-3 mb-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="pop-marker text-xs text-pop-blue uppercase tracking-wider">Submission Deadline</p>
            <p className="pop-mono text-sm font-bold text-pop-black">
              {deadlineDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
            <p className="pop-mono text-xs text-pop-blue">
              {isAllDayDeadline(conference.submissionDeadline)
                ? 'End of day (local time)'
                : deadlineDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
          {!isExpired && <CountdownTimer deadline={conference.submissionDeadline} />}
        </div>
      </div>

      {/* 过期标记 */}
      {isExpired && (
        <div className="pop-stamp absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          EXPIRED
        </div>
      )}

      {/* 标签 */}
      <div className="flex flex-wrap gap-1 mb-3">
        {conference.tags.map((tag) => (
          <span key={tag} className="text-xs pop-handwritten text-pop-blue">
            #{tag}
          </span>
        ))}
      </div>

      {/* 链接 */}
      <div className="flex gap-2">
        {conference.website && (
          <a
            href={conference.website}
            target="_blank"
            rel="noopener noreferrer"
            className="pop-button text-xs !py-1 !px-3 !text-sm"
          >
            Website
          </a>
        )}
        {conference.submissionLink && (
          <a
            href={conference.submissionLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pop-button text-xs !py-1 !px-3 !text-sm"
            style={{ backgroundColor: '#264653' }}
          >
            Submit
          </a>
        )}
      </div>
    </div>
  );
}

// 主页面
export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedField, setSelectedField] = useState<ConferenceField | 'ALL'>('ALL');
  const [selectedReminder, setSelectedReminder] = useState<ReminderLevel | 'ALL'>('ALL');

  // 过滤会议
  const filteredConferences = useMemo(() => {
    return conferences.filter((conf) => {
      // 搜索过滤
      const matchesSearch = searchQuery === '' ||
        conf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conf.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conf.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conf.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      // 领域过滤
      const matchesField = selectedField === 'ALL' || conf.field === selectedField;

      // 提醒级别过滤
      const matchesReminder = selectedReminder === 'ALL' || getReminderLevel(conf.submissionDeadline) === selectedReminder;

      return matchesSearch && matchesField && matchesReminder;
    });
  }, [searchQuery, selectedField, selectedReminder]);

  // 按截止日期排序
  const sortedConferences = useMemo(() => {
    return [...filteredConferences].sort((a, b) => {
      return getDeadlineDate(a.submissionDeadline).getTime() - getDeadlineDate(b.submissionDeadline).getTime();
    });
  }, [filteredConferences]);

  // 统计
  const stats = useMemo(() => {
    const urgent = conferences.filter(c => getReminderLevel(c.submissionDeadline) === 'urgent').length;
    const warning = conferences.filter(c => getReminderLevel(c.submissionDeadline) === 'warning').length;
    const notice = conferences.filter(c => getReminderLevel(c.submissionDeadline) === 'notice').length;
    return { urgent, warning, notice, total: conferences.length };
  }, []);

  // 为每个卡片生成固定旋转角度（基于id的确定性hash）
  const rotations = useMemo(() => {
    return sortedConferences.map((conf) => {
      let hash = 0;
      for (let i = 0; i < conf.id.length; i++) {
        hash = ((hash << 5) - hash) + conf.id.charCodeAt(i);
        hash |= 0;
      }
      return ((hash % 400) - 200) / 100; // -2 to 2 degrees
    });
  }, [sortedConferences]);

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* 头部 */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="relative">
          {/* 装饰元素 */}
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-pop-yellow border-3 border-pop-black rotate-12 hidden md:block" />
          <div className="absolute -top-2 -right-2 w-12 h-12 bg-pop-mint border-3 border-pop-black -rotate-6 hidden md:block" />

          <div className="pop-card p-6 md:p-8 text-center relative overflow-hidden">
            {/* 半调网点背景 */}
            <div className="absolute inset-0 pop-dots text-pop-red opacity-5" />

            <div className="relative z-10">
              <h1 className="pop-title text-5xl md:text-7xl text-pop-red mb-2">
                DEADLINE!
              </h1>
              <p className="pop-marker text-xl md:text-2xl text-pop-blue mb-4">
                Academic Conference Tracker
              </p>
              <p className="pop-handwritten text-lg text-pop-black">
                Never miss a submission deadline again!
              </p>
            </div>
          </div>
        </div>

        {/* 统计条 */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="pop-card p-3 text-center" style={{ backgroundColor: '#FEE2E2' }}>
            <p className="pop-mono text-3xl font-bold text-pop-red">{stats.urgent}</p>
            <p className="pop-marker text-xs text-pop-black">URGENT</p>
          </div>
          <div className="pop-card p-3 text-center" style={{ backgroundColor: '#FEF3C7' }}>
            <p className="pop-mono text-3xl font-bold text-pop-yellow">{stats.warning}</p>
            <p className="pop-marker text-xs text-pop-black">WARNING</p>
          </div>
          <div className="pop-card p-3 text-center" style={{ backgroundColor: '#D1FAE5' }}>
            <p className="pop-mono text-3xl font-bold text-pop-mint">{stats.notice}</p>
            <p className="pop-marker text-xs text-pop-black">NOTICE</p>
          </div>
          <div className="pop-card p-3 text-center" style={{ backgroundColor: '#E0E7FF' }}>
            <p className="pop-mono text-3xl font-bold text-pop-blue">{stats.total}</p>
            <p className="pop-marker text-xs text-pop-black">TOTAL</p>
          </div>
        </div>
      </header>

      {/* 搜索和筛选 */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="pop-card p-4 md:p-6">
          {/* 搜索框 */}
          <div className="mb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search conferences, locations, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border-3 border-pop-black bg-pop-white pop-mono text-pop-black placeholder:text-pop-blue/50 focus:outline-none focus:shadow-[4px_4px_0_#1D1D1D] transition-shadow"
              />
              <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pop-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* 筛选器 */}
          <div className="flex flex-wrap gap-3">
            {/* 领域筛选 */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedField('ALL')}
                className={`px-3 py-1 border-2 border-pop-black pop-marker text-sm transition-all ${
                  selectedField === 'ALL'
                    ? 'bg-pop-black text-pop-white shadow-[3px_3px_0_#E63946]'
                    : 'bg-pop-white text-pop-black hover:bg-pop-cream'
                }`}
              >
                ALL
              </button>
              {(Object.keys(fieldConfig) as ConferenceField[]).map((field) => (
                <button
                  key={field}
                  onClick={() => setSelectedField(field)}
                  className="px-3 py-1 border-2 border-pop-black pop-marker text-sm transition-all hover:shadow-[2px_2px_0_#1D1D1D]"
                  style={{
                    backgroundColor: selectedField === field ? fieldConfig[field].color : fieldConfig[field].bgColor,
                    color: selectedField === field ? '#FFFFFF' : fieldConfig[field].color,
                  }}
                >
                  {fieldConfig[field].label}
                </button>
              ))}
            </div>

            {/* 提醒级别筛选 */}
            <div className="flex flex-wrap gap-2 ml-auto">
              <button
                onClick={() => setSelectedReminder('ALL')}
                className={`px-3 py-1 border-2 border-pop-black pop-marker text-sm transition-all ${
                  selectedReminder === 'ALL'
                    ? 'bg-pop-black text-pop-white shadow-[3px_3px_0_#E63946]'
                    : 'bg-pop-white text-pop-black hover:bg-pop-cream'
                }`}
              >
                ALL
              </button>
              <button
                onClick={() => setSelectedReminder('urgent')}
                className={`px-3 py-1 border-2 border-pop-black pop-marker text-sm transition-all ${
                  selectedReminder === 'urgent'
                    ? 'bg-pop-red text-pop-white shadow-[3px_3px_0_#1D1D1D]'
                    : 'bg-pop-white text-pop-red hover:bg-red-50'
                }`}
              >
                URGENT
              </button>
              <button
                onClick={() => setSelectedReminder('warning')}
                className={`px-3 py-1 border-2 border-pop-black pop-marker text-sm transition-all ${
                  selectedReminder === 'warning'
                    ? 'bg-pop-yellow text-pop-black shadow-[3px_3px_0_#1D1D1D]'
                    : 'bg-pop-white text-pop-yellow hover:bg-yellow-50'
                }`}
              >
                WARNING
              </button>
              <button
                onClick={() => setSelectedReminder('notice')}
                className={`px-3 py-1 border-2 border-pop-black pop-marker text-sm transition-all ${
                  selectedReminder === 'notice'
                    ? 'bg-pop-mint text-pop-white shadow-[3px_3px_0_#1D1D1D]'
                    : 'bg-pop-white text-pop-mint hover:bg-green-50'
                }`}
              >
                NOTICE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 会议列表 */}
      <main className="max-w-7xl mx-auto">
        {sortedConferences.length === 0 ? (
          <div className="pop-card p-12 text-center">
            <p className="pop-title text-4xl text-pop-blue mb-4">NO RESULTS!</p>
            <p className="pop-handwritten text-xl text-pop-black">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {sortedConferences.map((conference, index) => (
              <ConferenceCard
                key={conference.id}
                conference={conference}
                rotation={rotations[index]}
              />
            ))}
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="max-w-7xl mx-auto mt-12 text-center">
        <div className="pop-card p-4 inline-block">
          <p className="pop-handwritten text-lg text-pop-black">
            Made with love for researchers
          </p>
          <p className="pop-mono text-xs text-pop-blue mt-1">
            Track your deadlines in style
          </p>
        </div>
      </footer>
    </div>
  );
}
