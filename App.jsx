import React, { useState, useEffect } from 'react';

const LifeOS = () => {
  const [view, setView] = useState('today');
  
  // Load saved state from localStorage
  const loadState = (key, defaultValue) => {
    if (typeof window === 'undefined') return defaultValue;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultValue;
      }
    }
    return defaultValue;
  };

  const [weeklyWins, setWeeklyWins] = useState(() => 
    loadState('lifeOS_weeklyWins', {
      archie: false,
      recruiting: false,
      content: false,
      relationships: false,
      dateNight: false,
      run: false
    })
  );
  
  const [crossfitCount, setCrossfitCount] = useState(() => 
    loadState('lifeOS_crossfitCount', 0)
  );
  
  const [relationshipCount, setRelationshipCount] = useState(() => 
    loadState('lifeOS_relationshipCount', 0)
  );
  
  const [monthlyWins, setMonthlyWins] = useState(() => 
    loadState('lifeOS_monthlyWins', {
      mastermind: false,
      listing: false,
      wellness: false,
      rachelTrip: false
    })
  );

  const [lastWeekReset, setLastWeekReset] = useState(() => 
    loadState('lifeOS_lastWeekReset', null)
  );

  const [lastMonthReset, setLastMonthReset] = useState(() => 
    loadState('lifeOS_lastMonthReset', null)
  );

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('lifeOS_weeklyWins', JSON.stringify(weeklyWins));
  }, [weeklyWins]);

  useEffect(() => {
    localStorage.setItem('lifeOS_crossfitCount', JSON.stringify(crossfitCount));
  }, [crossfitCount]);

  useEffect(() => {
    localStorage.setItem('lifeOS_relationshipCount', JSON.stringify(relationshipCount));
  }, [relationshipCount]);

  useEffect(() => {
    localStorage.setItem('lifeOS_monthlyWins', JSON.stringify(monthlyWins));
  }, [monthlyWins]);

  // Auto-reset weekly on Sunday/Monday transition
  useEffect(() => {
    const today = new Date();
    const currentWeek = getWeekNumber(today);
    
    if (lastWeekReset !== currentWeek && today.getDay() === 1) { // Monday
      setWeeklyWins({
        archie: false,
        recruiting: false,
        content: false,
        relationships: false,
        dateNight: false,
        run: false
      });
      setCrossfitCount(0);
      setRelationshipCount(0);
      setLastWeekReset(currentWeek);
      localStorage.setItem('lifeOS_lastWeekReset', JSON.stringify(currentWeek));
    }
  }, [lastWeekReset]);

  // Auto-reset monthly on the 1st
  useEffect(() => {
    const today = new Date();
    const currentMonth = `${today.getFullYear()}-${today.getMonth()}`;
    
    if (lastMonthReset !== currentMonth && today.getDate() === 1) {
      setMonthlyWins({
        mastermind: false,
        listing: false,
        wellness: false,
        rachelTrip: false
      });
      setLastMonthReset(currentMonth);
      localStorage.setItem('lifeOS_lastMonthReset', JSON.stringify(currentMonth));
    }
  }, [lastMonthReset]);

  const getWeekNumber = (date) => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  };

  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const dateString = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const monthName = today.toLocaleDateString('en-US', { month: 'long' });

  const days = {
    Monday: { theme: 'Archie Day', color: '#B45309', icon: '◆', blocks: ['All-hands + Design', 'James 1:1 Strategy', 'Deep work'], win: 'Strategic conversation with James' },
    Tuesday: { theme: 'TPG Day', color: '#047857', icon: '◆', blocks: ['Recruiting outreach', 'Office presence', 'Training / Mastermind'], win: 'One recruiting conversation' },
    Wednesday: { theme: 'Build Day', color: '#6D28D9', icon: '◆', blocks: ['Podcast production', 'Content & writing', 'IFS (every other week)'], win: 'Tangible content progress' },
    Thursday: { theme: 'Relationships', color: '#B91C1C', icon: '◆', blocks: ['Networking calls', 'Retention outreach', 'Julie + Hanna strategy'], win: 'Three relationship touches' },
    Friday: { theme: 'White Space', color: '#0E7490', icon: '◆', blocks: ['Light meetings', 'Strategic thinking', 'Early shutdown'], win: 'Date night protected' },
    Saturday: { theme: 'Recovery', color: '#525252', icon: '○', blocks: ['5K run or longer', 'Family time', 'Rest'], win: 'Be present' },
    Sunday: { theme: 'Recovery', color: '#525252', icon: '○', blocks: ['Family', 'Rest', '5-min week preview'], win: 'Set intention' }
  };

  const currentDay = days[dayName];

  // Calculate weekly progress
  const weeklyCompleted = Object.values(weeklyWins).filter(Boolean).length + 
    (crossfitCount >= 4 ? 1 : 0) + 
    (relationshipCount >= 3 ? 1 : 0);
  const weeklyTotal = 8;
  const weeklyProgress = (weeklyCompleted / weeklyTotal) * 100;

  // Calculate monthly progress  
  const monthlyCompleted = Object.values(monthlyWins).filter(Boolean).length;
  const monthlyTotal = 4;
  const monthlyProgress = (monthlyCompleted / monthlyTotal) * 100;

  const ProgressRing = ({ progress, size = 140, stroke = 6, color = '#F59E0B' }) => {
    const radius = (size - stroke) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progress / 100) * circumference;
    
    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E7E5E4"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-semibold text-stone-800">{Math.round(progress)}%</span>
        </div>
      </div>
    );
  };

  const CheckRow = ({ checked, onToggle, label, sublabel, count, target, onIncrement, onDecrement }) => {
    if (count !== undefined) {
      const isComplete = count >= target;
      return (
        <div className="flex items-center justify-between py-4 border-b border-stone-100">
          <div className="flex-1">
            <p className={`font-medium ${isComplete ? 'text-stone-400' : 'text-stone-800'}`}>{label}</p>
            {sublabel && <p className="text-sm text-stone-400 mt-0.5">{sublabel}</p>}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onDecrement}
              className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors active:scale-95"
            >
              <span className="text-stone-500 text-xl leading-none">−</span>
            </button>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg transition-all duration-300 ${
              isComplete ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-600'
            }`}>
              {count}
            </div>
            <button
              onClick={onIncrement}
              className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors active:scale-95"
            >
              <span className="text-stone-500 text-xl leading-none">+</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 border-b border-stone-100 group"
      >
        <div className="flex-1 text-left">
          <p className={`font-medium transition-colors ${checked ? 'text-stone-400 line-through' : 'text-stone-800'}`}>
            {label}
          </p>
          {sublabel && <p className="text-sm text-stone-400 mt-0.5">{sublabel}</p>}
        </div>
        <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          checked 
            ? 'bg-amber-500 border-amber-500' 
            : 'border-stone-300 group-hover:border-amber-400'
        }`}>
          {checked && (
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </button>
    );
  };

  const NavItem = ({ id, label, icon, isActive }) => (
    <button
      onClick={() => setView(id)}
      className={`flex flex-col items-center gap-1 py-2 px-5 transition-all ${
        isActive ? 'text-amber-600' : 'text-stone-400'
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  const TodayView = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center pt-2">
        <p className="text-stone-400 text-sm tracking-wide">{dateString}</p>
        <h1 className="text-4xl font-bold text-stone-800 mt-1">{dayName}</h1>
      </div>

      {/* Theme Card */}
      <div 
        className="rounded-2xl p-6 text-center"
        style={{ backgroundColor: currentDay.color + '12' }}
      >
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-3"
          style={{ backgroundColor: currentDay.color + '20', color: currentDay.color }}
        >
          <span>{currentDay.icon}</span>
          <span>{currentDay.theme}</span>
        </div>
        <p className="text-stone-600 text-lg font-medium mt-2">"{currentDay.win}"</p>
      </div>

      {/* Time Blocks */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100">
        <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">Today's Blocks</h3>
        <div className="space-y-4">
          {currentDay.blocks.map((block, i) => (
            <div key={i} className="flex items-center gap-4">
              <div 
                className="w-1.5 h-10 rounded-full" 
                style={{ backgroundColor: currentDay.color }}
              />
              <div>
                <p className="text-xs text-stone-400">
                  {i === 0 ? 'Morning' : i === 1 ? 'Midday' : 'Afternoon'}
                </p>
                <p className="text-stone-800 font-medium">{block}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Week Progress */}
      <div 
        className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100 cursor-pointer active:scale-[0.99] transition-transform"
        onClick={() => setView('week')}
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider">This Week</h3>
            <p className="text-2xl font-bold text-stone-800 mt-1">{weeklyCompleted}/{weeklyTotal} wins</p>
          </div>
          <ProgressRing progress={weeklyProgress} size={80} stroke={5} />
        </div>
      </div>
    </div>
  );

  const WeekView = () => (
    <div className="space-y-6">
      {/* Header with Ring */}
      <div className="text-center pt-2">
        <h1 className="text-2xl font-bold text-stone-800">Weekly Wins</h1>
        <div className="flex justify-center mt-6">
          <ProgressRing progress={weeklyProgress} size={160} stroke={8} />
        </div>
        <p className="text-stone-500 mt-4">{weeklyCompleted} of {weeklyTotal} wins captured</p>
      </div>

      {/* Wins List */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100">
        <CheckRow
          checked={weeklyWins.archie}
          onToggle={() => setWeeklyWins(w => ({ ...w, archie: !w.archie }))}
          label="Archie strategy with James"
          sublabel="Monday"
        />
        <CheckRow
          checked={weeklyWins.recruiting}
          onToggle={() => setWeeklyWins(w => ({ ...w, recruiting: !w.recruiting }))}
          label="Recruiting conversation"
          sublabel="Tuesday"
        />
        <CheckRow
          checked={weeklyWins.content}
          onToggle={() => setWeeklyWins(w => ({ ...w, content: !w.content }))}
          label="Podcast / content progress"
          sublabel="Wednesday"
        />
        <CheckRow
          checked={weeklyWins.relationships}
          onToggle={() => setWeeklyWins(w => ({ ...w, relationships: !w.relationships }))}
          label="Relationship touches"
          sublabel="Thursday"
        />
        <CheckRow
          checked={weeklyWins.dateNight}
          onToggle={() => setWeeklyWins(w => ({ ...w, dateNight: !w.dateNight }))}
          label="Date night protected"
          sublabel="Friday"
        />
        <CheckRow
          checked={weeklyWins.run}
          onToggle={() => setWeeklyWins(w => ({ ...w, run: !w.run }))}
          label="Weekend run"
          sublabel="5K or longer"
        />
        <CheckRow
          label="CrossFit sessions"
          sublabel="Target: 4+"
          count={crossfitCount}
          target={4}
          onIncrement={() => setCrossfitCount(c => Math.min(c + 1, 7))}
          onDecrement={() => setCrossfitCount(c => Math.max(c - 1, 0))}
        />
        <CheckRow
          label="Relationship touches"
          sublabel="Target: 3+"
          count={relationshipCount}
          target={3}
          onIncrement={() => setRelationshipCount(c => Math.min(c + 1, 10))}
          onDecrement={() => setRelationshipCount(c => Math.max(c - 1, 0))}
        />
      </div>

      {/* Reset */}
      <button
        onClick={() => {
          setWeeklyWins({ archie: false, recruiting: false, content: false, relationships: false, dateNight: false, run: false });
          setCrossfitCount(0);
          setRelationshipCount(0);
        }}
        className="w-full py-3 text-stone-400 text-sm hover:text-stone-600 transition-colors"
      >
        Reset Week
      </button>
    </div>
  );

  const MonthView = () => (
    <div className="space-y-6">
      {/* Header with Ring */}
      <div className="text-center pt-2">
        <h1 className="text-2xl font-bold text-stone-800">{monthName}</h1>
        <p className="text-stone-400 mt-1">Monthly Rituals</p>
        <div className="flex justify-center mt-6">
          <ProgressRing progress={monthlyProgress} size={160} stroke={8} color="#059669" />
        </div>
        <p className="text-stone-500 mt-4">{monthlyCompleted} of {monthlyTotal} complete</p>
      </div>

      {/* Monthly Rituals */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100">
        <CheckRow
          checked={monthlyWins.mastermind}
          onToggle={() => setMonthlyWins(m => ({ ...m, mastermind: !m.mastermind }))}
          label="Top producer mastermind"
          sublabel="First Tuesday"
        />
        <CheckRow
          checked={monthlyWins.listing}
          onToggle={() => setMonthlyWins(m => ({ ...m, listing: !m.listing }))}
          label="High-end listing appointment"
          sublabel="Stay sharp, stay current"
        />
        <CheckRow
          checked={monthlyWins.wellness}
          onToggle={() => setMonthlyWins(m => ({ ...m, wellness: !m.wellness }))}
          label="Wellness day in Philly"
          sublabel="Cryo, massage, sauna, NAD+"
        />
        <CheckRow
          checked={monthlyWins.rachelTrip}
          onToggle={() => setMonthlyWins(m => ({ ...m, rachelTrip: !m.rachelTrip }))}
          label="Rachel overnight trip"
          sublabel="Philly, DC, Baltimore, or NYC"
        />
      </div>

      {/* Quarterly Reminders */}
      <div className="bg-stone-50 rounded-2xl p-5">
        <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-4">Quarterly</h3>
        <div className="space-y-3 text-stone-600">
          <p className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-stone-300" />
            Archie investor update
          </p>
          <p className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-stone-300" />
            90-day strategic review
          </p>
          <p className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-stone-300" />
            Big event execution
          </p>
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() => setMonthlyWins({ mastermind: false, listing: false, wellness: false, rachelTrip: false })}
        className="w-full py-3 text-stone-400 text-sm hover:text-stone-600 transition-colors"
      >
        Reset Month
      </button>
    </div>
  );

  const CompassView = () => (
    <div className="space-y-6 pt-2">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-stone-800">The Rules</h1>
        <p className="text-stone-400 mt-1">When you feel lost, return here</p>
      </div>

      <div className="space-y-3">
        {[
          { num: 1, rule: 'Tuesday is sacred for TPG. Recruiting doesn\'t happen by accident.' },
          { num: 2, rule: 'Wednesday is for building. Protect it from meetings.' },
          { num: 3, rule: 'Friday is for margin. Don\'t stack it. Let it breathe.' },
          { num: 4, rule: 'One therapy session every other week is enough.' },
          { num: 5, rule: 'Monthly wellness day is medicine, not indulgence.' },
          { num: 6, rule: 'Date night is non-negotiable. Everything else can flex.' },
          { num: 7, rule: 'Review Sunday evening. Five minutes of intention beats a week of reaction.' },
        ].map(({ num, rule }) => (
          <div key={num} className="bg-white rounded-xl p-4 shadow-sm border border-stone-100">
            <div className="flex gap-4">
              <span className="w-7 h-7 rounded-full bg-stone-800 text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                {num}
              </span>
              <p className="text-stone-700 leading-relaxed">{rule}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-2xl p-6 text-center">
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-3">Remember</p>
        <p className="text-white text-base leading-relaxed mb-4">
          You built this when you had clarity. The goal isn't perfection. The goal is rhythm.
        </p>
        <p className="text-xl font-semibold text-white">
          Get back to winning.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      <div className="max-w-md mx-auto px-5 py-4">
        {view === 'today' && <TodayView />}
        {view === 'week' && <WeekView />}
        {view === 'month' && <MonthView />}
        {view === 'compass' && <CompassView />}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-stone-200">
        <div className="max-w-md mx-auto flex justify-around py-1 pb-safe">
          <NavItem id="today" label="Today" icon="◉" isActive={view === 'today'} />
          <NavItem id="week" label="Week" icon="▤" isActive={view === 'week'} />
          <NavItem id="month" label="Month" icon="◫" isActive={view === 'month'} />
          <NavItem id="compass" label="Compass" icon="◎" isActive={view === 'compass'} />
        </div>
      </div>
    </div>
  );
};

export default LifeOS;
