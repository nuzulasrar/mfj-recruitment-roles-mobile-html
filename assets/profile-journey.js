/* Desktop journey fixtures and view model, adapted to the mobile demo. */
(function () {
"use strict";
const F = value => value ? new Intl.DateTimeFormat('en-GB', {day:'numeric',month:'short',year:'numeric'}).format(new Date(value.slice(0,10)+'T12:00:00')) : '—';
const or = value => 'RM ' + Number(value).toLocaleString('en-MY');
const Ui = () => new Date().toISOString().slice(0,10);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const journeyExamples = {
  c1: {
    name: 'Mohd Arif bin Zainal', id: 'MFJ000125174', state: 'Selangor', complete: 96,
    industry: 'Technology, financial services', registered: '2024-02-12', engagement: '2024-02-12', webReference: true,
    start: '2026-11-16', applied: '2026-10-20', feedback: 'Strong data engineering and SQL skills.',
    events: [
      ['2026-04-18', 'Career fair', 'Selangor Digital Careers Fair', 'Shah Alam'],
      ['2026-06-11', 'Workshop', 'Technical interview preparation', 'Online'],
      ['2026-09-05', 'Career fair', 'Kuala Lumpur Technology Careers', 'Kuala Lumpur'],
    ],
    training: [
      ['2026-05-20', 'Cloud data pipelines', '24 hours'],
      ['2026-07-17', 'Advanced SQL', '16 hours'],
      ['2026-09-14', 'Data governance', '8 hours'],
    ],
    counselling: ['2026-09-24', 'Career planning', 'Focus on senior data engineering roles.'],
    // Historical referrals by job order. The current case supplies its own referral.
    referrals: {
      'JO-720001': ['2026-10-16', 'Lim Wei Ming'],
      'JO-720002': ['2026-10-09', 'Lim Wei Ming'],
      'JO-720003': ['2026-10-01', 'Siti Aminah'],
      'JO-720004': ['2026-09-21', 'Lim Wei Ming'],
      'JO-720005': ['2026-09-11', 'Siti Aminah'],
      'JO-720006': ['2026-08-28', 'Lim Wei Ming'],
      'JO-720007': ['2026-08-20', 'Siti Aminah'],
      'JO-720008': ['2026-08-06', 'Lim Wei Ming'],
      'JO-720009': ['2026-07-24', 'Siti Aminah'],
    },
    // Date, job title, employer, match score, stage, interview date and feedback.
    applications: [
      ['2026-10-15', 'Data Platform Lead', 'Meridian Analytics', 91, 'Shortlisted'],
      ['2026-10-07', 'ETL Developer', 'Sinar Digital', 80, 'Not hired', '2026-10-14', 'More cloud migration experience required.'],
      ['2026-09-29', 'Cloud Data Engineer', 'Awan Systems', 88, 'Shortlisted'],
      ['2026-09-18', 'Analytics Engineer', 'Puncak Retail', 84, 'Not hired', null, 'Position filled internally.'],
      ['2026-09-10', 'BI Developer', 'Jaya Insights', 76, 'Withdrawn'],
      ['2026-08-26', 'Database Engineer', 'Mutiara Tech', 79, 'Not hired', '2026-09-02', 'The role requires database administration experience.'],
      ['2026-08-18', 'Data Warehouse Lead', 'Sentral Logistics', 82, 'Withdrawn'],
      ['2026-08-04', 'Data Architect', 'Setia Digital', 73, 'Not hired'],
      ['2026-07-22', 'SQL Developer', 'Cahaya Solutions', 89, 'Withdrawn'],
      ['2026-07-08', 'Data Integration Engineer', 'Straits Analytics', 85, 'Not hired'],
    ],
  },
  c4: {
    name: 'Faizal bin Hassan', id: 'MFJ000138602', state: 'Selangor', complete: 92,
    industry: 'Telecommunications, IT services', registered: '2026-03-16', engagement: '2026-03-19',
    applied: '2026-11-04', feedback: '',
    events: [
      ['2026-05-09', 'Career fair', 'Selangor Technical Careers Fair', 'Petaling Jaya'],
      ['2026-09-12', 'Workshop', 'Getting started in IT support', 'Online'],
    ],
    training: [
      ['2026-06-24', 'Network troubleshooting', '16 hours'],
      ['2026-09-16', 'IT service desk fundamentals', '12 hours'],
    ],
    counselling: ['2026-10-08', 'Interview coaching', 'Practise explaining network troubleshooting steps.'],
    applications: [
      ['2026-11-02', 'IT Support Executive', 'Meridian Services', 84, 'Shortlisted'],
      ['2026-10-28', 'Helpdesk Technician', 'Sentral Support', 81, 'Applied'],
      ['2026-10-19', 'Network Support Assistant', 'Awan Systems', 77, 'Not hired', '2026-10-26', 'More routing experience required.'],
      ['2026-10-09', 'Junior Field Technician', 'Sinar Digital', 72, 'Shortlisted'],
      ['2026-09-28', 'IT Operations Assistant', 'Puncak Retail', 79, 'Not hired', null, 'Vacancy filled.'],
      ['2026-09-21', 'Desktop Support Technician', 'Cahaya Solutions', 86, 'Withdrawn'],
      ['2026-09-10', 'Service Desk Analyst', 'Mutiara Tech', 74, 'Not hired', '2026-09-17', 'More ticketing experience required.'],
      ['2026-08-17', 'IT Technician', 'Setia Digital', 82, 'Withdrawn'],
      ['2026-08-03', 'Technical Support Officer', 'Jaya Networks', 76, 'Not hired'],
      ['2026-07-23', 'NOC Technician', 'Straits Networks', 69, 'Not hired'],
    ],
  },
};

// Sample activity for the seeded profile only. No case records are modified.
const hairulDemoProfile = {
  id: 'MFJ-DEMO-00402', registered: '2026-04-13', engagement: '2026-04-16', state: 'Selangor', complete: 94, score: 83,
  industry: 'Engineering and manufacturing',
  employment: { employer: 'Seri Reka Engineering (demo)', position: 'Mechanical Design Engineer', start: '2026-11-09', order: 'DEMO-402-03', score: 91, applied: '2026-10-20' },
  applications: [
    ['2026-09-08', 'CAD Design Engineer', 'Rimba Precision (demo)', 86, 'Shortlisted'],
    ['2026-09-29', 'Product Design Engineer', 'Awan Components (demo)', 79, 'Applied'],
  ],
  events: [
    ['2026-05-16', 'Career fair', 'Selangor Engineering Career Fair', 'Shah Alam'],
    ['2026-07-11', 'Workshop', 'Manufacturing Careers Workshop', 'Petaling Jaya'],
  ],
  training: [
    ['2026-06-18', 'Advanced CATIA Surface Modelling', '16 hours'],
    ['2026-08-13', 'Geometric Dimensioning and Tolerancing', '8 hours'],
  ],
  eisReviews: ['2026-04-22', '2026-05-21', '2026-06-22', '2026-07-22', '2026-08-21', '2026-09-22'],
  counselling: ['2026-09-24', 'Career planning for mechanical design roles', 'Reviewed CAD portfolio and interview preparation.'],
};

// Only identities present in the original demo receive programme history.
// Each entry is shared by that person's referrals, never by name alone.
function sampleLookup(seed) {
  const samples = new Map();
  const key = x => [x.name, x.email, /^0+$/.test(x.ic) ? '' : x.ic].join('|');
  function register(x, job) {
    if (!/^MYFutureJobs/i.test(x.source) || samples.has(key(x))) return;
    const code = job ? job.id.slice(-3) + '-' + x.id : x.id;
    const number = Number((x.id.startsWith('g') ? x.id : code).match(/\d+/)[0]);
    let sample;
    if (x.email === 'arif.zainal@example.my') sample = { ...journeyExamples.c1, orderPrefix:'72', score:86, experience:'7 years', salary:15000 };
    else if (x.email === 'faizal.h@example.my') sample = { ...journeyExamples.c4, orderPrefix:'85', score:78 };
    else if (x.email === 'hairul.n@example.my') sample = hairulDemoProfile;
    else sample = sampleHistory(code, number, job?.title || x.summary, x.state || job?.state);
    samples.set(key(x), sample);
  }
  for (const job of seed.cases) for (const x of job.candidates) register(x, job);
  for (const x of seed.jobseekerRecords) register(x);
  return x => samples.get(key(x));
}

function sampleHistory(code, n, title, state) {
  const tracks = [
    [/data|software|developer|network/i, 'Technology', 'Systems Analyst', 'Application Support Engineer', 'Cloud services fundamentals', 'SQL for reporting'],
    [/warehouse|forklift|logistics/i, 'Logistics', 'Inventory Assistant', 'Dispatch Coordinator', 'Inventory control', 'Warehouse safety'],
    [/production|quality|engineer/i, 'Manufacturing', 'Quality Technician', 'Production Coordinator', 'Quality inspection', 'Lean manufacturing'],
    [/account|finance|banking/i, 'Financial services', 'Accounts Executive', 'Finance Analyst', 'Financial reporting', 'Spreadsheet analysis'],
    [/sales|customer/i, 'Customer service', 'Client Advisor', 'Sales Executive', 'Customer communication', 'Managing service requests'],
    [/security/i, 'Security services', 'Security Supervisor', 'Site Coordinator', 'Team supervision', 'Incident reporting'],
    [/.*/, 'Business operations', 'Operations Executive', 'Project Coordinator', 'Project planning', 'Business communication'],
  ];
  const [, industry, role, alternative, course, workshop] = tracks.find(([pattern]) => pattern.test(title));
  const day = String(3 + n % 16).padStart(2,'0');
  return {
    id: 'MFJ-DEMO-' + code.toUpperCase(), orderPrefix: 'DEMO-' + code + '-',
    industry, state, complete: 85 + n % 15, score: 70 + n % 26,
    registered: '2026-01-' + day, engagement: '2026-01-21',
    events: [
      ['2026-03-' + day, 'Career fair', state + ' Careers Fair', state],
      ['2026-06-' + day, 'Workshop', 'Preparing for employer interviews', 'Online'],
    ],
    training: [['2026-04-' + day, course, '16 hours'], ['2026-07-' + day, workshop, '8 hours']],
    counselling: ['2026-08-' + day, 'Career planning', 'Reviewed the CV and shortlisted roles in ' + industry.toLowerCase() + '.'],
    applications: [
      ['2026-08-24', role, 'Meridian Services', 81 + n % 14, 'Shortlisted'],
      ['2026-07-23', alternative, 'Sentral Resources', 70 + n % 10, 'Not hired', '2026-07-30', 'The employer selected another applicant.'],
      ['2026-06-22', role, 'Puncak Group', 76 + n % 15, 'Withdrawn'],
    ],
    previous: ['2025-12-19', alternative, 'Mutiara Services'],
  };
}

function buildMfjJourney(current, rows, canReadInterviews, example) {
  const { record, match } = current;
  const original = rows.find(row => !row.record.mfjProfileId);
  const info = { ...original?.match.details, ...match.details };
  const latestHire = rows.find(row => row.status === 'Successful');
  const started = latestHire?.record.employmentStart || (latestHire && latestHire === original && example?.start) || '';
  const employment = started ? { employer: latestHire.employer, position: latestHire.job.title, start: started }
    : !latestHire ? example?.employment : null;
  const profile = {
    name: record.name, id: record.mfjId || info.mfjId || example?.id, demo: Boolean(example),
    registered: info.registeredAt || example?.registered, active: info.accountStatus || (example ? 'Active' : ''),
    source: info.referralSource || (example ? 'Engagement Programme (TA001)' : match.source),
    state: info.residentialState || info.state || example?.state, industry: info.preferredIndustry || example?.industry,
    education: record.education || info.education, experience: info.experience, summary: info.summary,
    salary: Number(info.salary) > 0 ? or(Number(info.salary)) : null,
    completeness: info.profileCompleteness ?? example?.complete ?? (record.profileComplete ? 100 : null),
    status: employment ? 'Employed – Job Changer' : latestHire ? 'Placement recorded' : example ? 'Seeking employment' : 'Not recorded',
    since: employment?.start || (!latestHire && (info.registeredAt || example?.registered)), start: employment?.start,
    employer: employment?.employer, position: employment?.position,
  };

  const groups = { 'Job Applications': [], 'Job Matches': [], 'Recruitment Referrals': [],
    ...(canReadInterviews ? { Interviews: [] } : {}), Placements: [] };
  const modules = { Event: [], 'Case Management': [], Talent: [], Training: [], Counselling: [], Employment: [], Documents: [] };
  const add = (section, date, title, status, extra = {}) => {
    const collection = groups[section] || modules[section];
    collection.push({ key: section + '-' + collection.length, section, date, title, status, demo: Boolean(example && !extra.ref), ...extra });
  };
  let eisStart, eisEnd, obStart, obEnd;
  if (profile.registered) add('Talent', profile.registered, 'Jobseeker registration', profile.active || 'Registered', { note: profile.id, demo: !info.registeredAt });
  if (example) {
    if (example.previous) {
      const [date, title, employer] = example.previous;
      add('Employment', date, title, 'Employment ended', { employer, demo: true });
    }
    add('Talent', example.engagement, 'Engagement programme', 'Enrolled', { note: 'TA001' });
    for (const [date, kind, name, venue] of example.events) add('Event', date, name, 'Attended', { kind, note: venue });
    for (const [date, name, duration] of example.training) add('Training', date, name, 'Completed', { note: duration });
    const [date, name, note] = example.counselling;
    add('Counselling', date, name, 'Completed', { note });
    const month = Number(example.registered.slice(5, 7));
    const review = index => example.eisReviews?.[index] || '2026-' + String(month + index).padStart(2, '0') + '-22';
    for (let index = 0; index < 6; index++) {
      add('Case Management', review(index), 'EIS commitment ' + (index + 1) + ' of 6', 'Completed', { kind: 'EIS', note: 'Monthly job search review' });
    }
    [eisStart, eisEnd] = [review(0), review(5)];
    add('Case Management', review(6), 'OB Public', 'Completed', { kind: 'OB Public', note: 'Follow-up completed on ' + F(review(7)) });
    [obStart, obEnd] = [review(6), review(7)];

    example.applications.forEach(([applied, title, employer, score, status, interview, feedback], index) => {
      const order = example === hairulDemoProfile ? 'DEMO-402-0' + (index + 1)
        : 'JO-' + example.orderPrefix + String(index + 1).padStart(4, '0');
      const fields = { employer, score, order };
      add('Job Applications', applied, title, status, { ...fields, interview: canReadInterviews ? interview : '', feedback: canReadInterviews ? feedback : '' });
      add('Job Matches', applied, title, 'Applied', fields);
      const referral = example.referrals?.[order];
      if (referral && !rows.some(row => row.job.vacancyId === order)) {
        const [date, officer] = referral;
        const outcome = status === 'Not hired' ? 'Unsuccessful' : status === 'Shortlisted' ? 'In process' : status;
        add('Recruitment Referrals', date, title, outcome, { ...fields, officer, note: officer });
      }
      if (interview && canReadInterviews) add('Interviews', interview, title, status, { ...fields, feedback, note: 'Employer interview' });
    });
  }

  const demoPlacement = !latestHire && example?.employment;
  if (demoPlacement) {
    const { employer, order, score, position, start, applied } = demoPlacement;
    const fields = { employer, order, score };
    add('Job Applications', applied, position, 'Hired', fields);
    add('Job Matches', applied, position, 'Applied', fields);
    add('Placements', start, position, 'Successful', { ...fields, note: 'Separate sample job order' });
    add('Employment', start, position, 'Employed', fields);
  }

  for (const row of rows) {
    const { job, record, employer, officer, status } = row;
    const interviews = canReadInterviews ? row.interviews : [];
    const fields = { ref: row, employer, order: job.vacancyId, score: row.match.score };
    const last = interviews.slice().sort((a, b) => b.date.localeCompare(a.date))[0];
    const outcome = last?.results?.[record.id];
    const applied = record.applicationDate || (row === original ? example?.applied : null);
    const feedback = canReadInterviews ? record.employerFeedback || (row === original && outcome === 'Hired' ? example?.feedback : '') : '';
    if (applied) {
      const state = status === 'Successful' ? 'Hired' : status === 'Unsuccessful' ? 'Not hired' : last ? (last.date.slice(0, 10) < Ui() ? 'Interviewed' : 'Interview scheduled') : 'Referred';
      add('Job Applications', applied, job.title, state, { ...fields, interview: last?.date, feedback });
    }
    add('Job Matches', applied || row.date, job.title, 'Referred', fields);
    const webReferenceCase = example?.webReference && job.id==='RC-2026-000412' && record.id==='c1';
    add('Recruitment Referrals', row.date, job.title, status, { ...fields, officer, method: record.referralMethod,
      resume: record.file, referralNote: record.referralNote, ...(webReferenceCase ? {} : { interview: last?.date, feedback }) });
    for (const item of interviews) {
      const referenceInterview = webReferenceCase && item.id==='i1';
      add('Interviews', item.date, job.title, item.results?.[record.id] || 'Result pending',
        { ...fields, note: referenceInterview && item.mode==='Employer alone' ? 'Alone' : item.mode,
          proof: item.proof, resultsBy: item.resultsBy, feedback: item === last ? feedback : '' });
      // Match the web history without hiding or removing the proof on the interview.
      if (item.proof && !referenceInterview) add('Documents', item.date, item.proof, 'Recorded', { ...fields, kind: 'Interview proof', note: job.title });
    }
    if (status === 'Successful') {
      // A successful referral does not supply an employment start date.
      const date = row === latestHire ? started : record.employmentStart;
      add('Placements', date, job.title, 'Successful', { ...fields, note: record.placementProof || 'No proof recorded' });
      add('Employment', date, job.title, date ? 'Employed' : 'Placement recorded', fields);
    }
    for (const [kind, file] of [['Resume', record.file], ['Placement proof', record.placementProof]]) {
      if (file) add('Documents', kind === 'Resume' ? row.date : null, file, 'Recorded', { ...fields, kind, note: job.title });
    }
  }
  // Keep the same milestones in the same order on every mobile journey.
  // An unrecorded milestone is visible without implying it happened.
  const first = rows.at(-1);
  const placementDate = started || demoPlacement?.start;
  const stages = [
    { label: 'Registered', date: profile.registered,
      caption: example?.engagement ? '· Engagement TA001 ' + F(example.engagement) : '' },
    { label: 'EIS', date: eisStart, caption: eisEnd ? 'to ' + F(eisEnd) : '' },
    { label: 'OB Public', date: obStart, caption: obEnd ? 'to ' + F(obEnd) : '' },
    { label: 'Counselling', date: example?.counselling[0] },
    { label: 'Referred', date: first?.date, caption: first?.date ? 'Recruitment' : '' },
    { label: 'Placement', date: placementDate, caption: !placementDate && (latestHire ? 'Start date pending' : 'No placement recorded') },
    { label: profile.status === 'Not recorded' ? 'Employment status' : profile.status,
      caption: profile.status === 'Not recorded' ? 'Not recorded' : 'Current', current: profile.status !== 'Not recorded' },
  ];

  const recruitment = Object.values(groups).flat();
  // Documents remain in the activity history and export without a separate tab.
  const { Documents, ...activityModules } = modules;
  const categories = { Recruitment: recruitment, ...activityModules };
  const all = [...Object.values(categories).flat(), ...Documents];
  return { profile, stages, groups, categories: { 'All Activities': all, ...categories }, all };
}

const band = score => score == null ? '' : score >= 90 ? 'Top' : score >= 80 ? 'High' : score >= 60 ? 'Medium' : 'Low';
const options = entries => Object.entries(entries).map(([name,records]) => `<option value="${esc(name)}">${esc(name)} (${records.length})</option>`).join('');
const facts = pairs => `<dl class="journey-facts">${pairs.map(([label,value])=>
  `<div class="${String(value??'').length>32?'j-wide':''}"><dt>${esc(label)}</dt><dd>${esc(value || '—')}</dd></div>`).join('')}</dl>`;

const paths = {
  back:'m15 6-6 6 6 6', next:'m9 6 6 6-6 6', plus:'M12 5v14M5 12h14',
  copy:'M9 8h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16H3V5a2 2 0 0 1 2-2h10v2',
  check:'m5 12 4 4 10-10', download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  file:'M6 3h8l5 5v13H5V3h1Zm7 0v6h6M9 13h6m-6 4h4',
  target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-5 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-4 0h.01',
  users:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M17 5a3 3 0 0 1 0 6m1 3q4 1 4 6',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
  school:'m2 9 10-5 10 5-10 5L2 9Zm4 3v5q6 5 12 0v-5m4-3v8',
  reviews:'M8 5H5v16h14V5h-3M9 3h6v4H9zM8 14l3 3 5-6',
  talk:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4V6a2 2 0 0 1 2-2ZM8 9h8m-8 4h5',
  work:'M9 6V3h6v3M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM3 11q9 4 18 0m-9 1v3',
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
};
const icon = (name, size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const skyline = `<svg class="j-skyline" viewBox="0 0 150 118" fill="none" aria-hidden="true">
  <circle cx="115" cy="88" r="74" fill="white" opacity=".055"/><circle cx="115" cy="88" r="58" fill="white" opacity=".06"/>
  <path opacity=".10" fill="white" d="M0 118v-12h14V91h15v9h6V77h7v8h10v11h9V68h11v21h10V77h9v10h11V68h13v-7h10v29h8V75h8V49h9v69Z"/>
  <g stroke="white" stroke-linejoin="round" stroke-linecap="round" opacity=".42">
    <path d="M9 118v-9h12V97h9V82l12-4v40m10 0 2-44-4-9h13l-4 9 2 44m-9-56h9m-4-1V45m37 22h17m-17 4h17M126 118V91h9v-9h12v36"/>
    ${[88,116].map(x=>`<g transform="translate(${x} 0)"><path d="M0 17v16m-2 5 2-7 2 7v5h2v7h2v10h2v17h2v41h-20V77h2V60h2V50h2v-7h2v-5Z"/>
    ${Array.from({length:16},(_,i)=>{const half=i<2?4:i<5?6:i<9?8:10;return `<path d="M-${half} ${46+i*4}h${half*2}"/>`;}).join('')}</g>`).join('')}
  </g></svg>`;
const quantity=(n,unit)=>`${n} ${unit}${n===1?'':'s'}`;
function statusTag(status) {
  const ok = ['Successful','Hired','Completed','Attended','Active','Employed'].includes(status);
  const tone = ok ? 'green' : ['Unsuccessful','Not hired','Rejected'].includes(status) ? 'red'
    : ['In process','Result pending','Interview scheduled'].includes(status) ? 'amber' : status==='Withdrawn' ? '' : 'blue';
  return `<span class="pill pill--${tone}">${ok?icon('check',14):tone==='amber'?icon('clock',14):''}${esc(status)}</span>`;
}
function profileDetails(p,record) {
  return `<div class="j-profile-details">
    <h3>Personal details</h3>
    ${facts([['MFJ ID',p.id],['IC No.',record.ic && !/^0+$/.test(record.ic) && '••••••-••-'+record.ic.slice(-4)],['Registered on',p.registered&&F(p.registered)],['Account',p.active],['Phone',record.phone],['Email',record.email]])}
    ${p.completeness!=null?`<label class="j-progress">Profile completeness <b>${esc(p.completeness)}%</b><progress max="100" value="${esc(p.completeness)}"></progress></label>`:''}
    <h3>Employment</h3><p>${esc(p.status)}${p.since?' since '+esc(F(p.since)):''}</p>
    ${p.employer||p.position||p.start?facts([['Current employer',p.employer],['Current position',p.position],['Employment start date',p.start&&F(p.start)]]):''}
    <h3>Key information</h3>
    ${p.summary ? `<p>${esc(p.summary)}</p>` : ''}
    ${facts([['Highest education',p.education],['Experience',p.experience],['Residential state',p.state],['Expected salary',p.salary],['Preferred industry',p.industry],['Referral source',p.source]])}
  </div>`;
}
function header(back) {
  return `<header class="topbar j-header">
    <a class="icon-btn" href="${esc(back)}" aria-label="Back to Profile Referral">${icon('back',24)}</a>
    <h1 tabindex="-1"><span class="sr-only">Jobseeker </span>Profile Journey <span>360°</span></h1>
    <button type="button" class="icon-btn" data-journey-export aria-label="Export Journey to CSV" title="Export Journey">${icon('download',21)}</button>
  </header>`;
}
const footer = () => `<button type="button" class="btn j-refer" data-act="journey-refer">${icon('plus')}Add Referral Case</button>`;
function render(model,current) {
  const {profile:p, stages,groups:g,categories:c} = model;
  const scores = g['Job Matches'].map(row=>row.score).filter(Number.isFinite);
  const best = Math.max(...scores);
  const eis = c['Case Management'].filter(x=>x.kind==='EIS');
  const metrics = [
    ['Job Applications',g['Job Applications'].length,g['Job Applications'].filter(x=>x.status==='Shortlisted').length+' shortlisted','Job Applications','file','blue'],
    ['Job Matches',g['Job Matches'].length,scores.length?'Best '+best+'% · '+band(best):'No score yet','Job Matches','target','teal'],
    ['Referrals',g['Recruitment Referrals'].length,quantity(g.Interviews?.filter(x=>x.ref).length || 0,'linked interview'),'Recruitment Referrals','users','violet'],
    ['Events Attended',c.Event.length,quantity(c.Event.filter(x=>x.kind==='Career fair').length,'career fair'),'Event','calendar','orange'],
    ['Training',c.Training.filter(x=>x.status==='Completed').length,'Courses completed','Training','school','blue'],
    ['EIS Commitment',eis.filter(x=>x.status==='Completed').length+' / 6','Monthly reviews','Case Management','reviews','teal'],
    ['Counselling',c.Counselling.length,'Sessions attended','Counselling','talk','violet'],
    ['Placements',g.Placements.length,g.Placements.some(r=>r.demo)?'Demo placement':g.Placements.length && p.start?'Currently employed':'Successful referrals','Placements','work','orange'],
    ...(g.Interviews ? [['Interviews',g.Interviews.length,'Interview records','Interviews','calendar','blue']] : []),
    ['Employment',c.Employment.length,'Employment history','Employment','work','teal'],
    ['Talent',c.Talent.length,'Registration and engagement','Talent','user','violet'],
    ['OB Public',c['Case Management'].filter(x=>x.kind==='OB Public').length,'Follow-up records','OB Public','reviews','orange'],
  ];
  const names = p.name.trim().split(/\s+/);
  const initials = (names[0].slice(0,1)+(names.length>1?names.at(-1).slice(0,1):'')).toUpperCase();
  const score=current.match.score, matchTier=band(score);
  const tabs = ['Overview','Lifecycle','Activities'];
  return `<div class="profile-journey">
    <section class="j-summary" aria-label="Candidate profile">
      <div class="j-identity">
        ${skyline}
        <div class="j-person">
          <div class="j-avatar ${p.active==='Active'?'is-active':''}" aria-hidden="true">${esc(initials)}</div>
          <div><h2>${esc(p.name)}</h2>
            ${p.id ? `<button class="j-copy" type="button" data-journey-copy aria-label="Copy MFJ ID ${esc(p.id)}">${esc(p.id)} ${icon('copy',14)}<span role="status"></span></button>`:''}
          </div>
        </div>
        <div class="j-employment">${icon('work',15)}<span>${esc(p.status)}</span></div>
        <button type="button" class="j-profile-link" data-journey-profile>View profile ${icon('next',15)}</button>
      </div>
      <a class="j-vacancy" href="#/case/${encodeURIComponent(current.job.id)}/profiles">
        <div class="j-position"><strong>${esc(current.job.title)}</strong><span>${esc(current.employer)}</span>
          <div>${statusTag(current.status)} <span class="j-case">${esc(current.job.id)}</span></div>
        </div>
        ${score!=null?`<div class="j-score j-score--${matchTier}" aria-label="Match score ${score}% · ${matchTier}">
          <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26"/><circle cx="30" cy="30" r="26" pathLength="100" stroke-dasharray="${Math.min(100,Math.max(0,score))} 100"/></svg>
          <b>${esc(score)}%</b><span>${matchTier} match</span></div>`:''}
      </a>
    </section>
    <nav class="j-nav" aria-label="Journey sections">${tabs.map((name,i)=>`<button type="button" data-section="${i}" aria-pressed="${i===0}" aria-controls="j-panel-${i}">${name}</button>`).join('')}</nav>
    <section id="j-panel-0" class="j-panel">
      <div class="j-line"><h2 id="journey-overview" tabindex="-1">Journey at a Glance</h2>
        <button type="button" data-journey-jump="All Activities">View all (${model.all.length}) ${icon('next',16)}</button></div>
      ${p.demo?'<p class="sub">This profile includes sample activities.</p>':''}
      <div class="journey-metrics">${metrics.map(([name,count,note,key,glyph,tone])=>`
        <button type="button" data-journey-jump="${esc(key)}">
          <span class="j-number"><span class="j-glyph j-${tone}">${icon(glyph)}</span><strong>${count}</strong>${icon('next',16)}</span>
          <span>${esc(name)}</span><small>${esc(note)}</small>
        </button>`).join('')}</div>
    </section>
    <section id="j-panel-1" class="j-panel" hidden>
      <div class="j-line"><h2>Journey Lifecycle</h2><span>${stages.length} stages</span></div>
      <ol class="journey-lifecycle">${stages.map((s,i)=>{
        const pending=!s.date&&!s.current;
        return `<li class="${pending?'is-pending':''}" ${s.current?'aria-current="step"':''}>
          <span class="j-marker">${icon(['user','reviews','users','talk','file','work','target'][i],19)}</span>
          <div><b>${esc(s.label)}</b><p>${esc([s.date&&F(s.date),s.caption].filter(Boolean).join(' ')||'Not recorded')}</p></div>
        </li>`;
      }).join('')}</ol>
    </section>
    <section id="j-panel-2" class="j-panel" hidden>
      <form class="journey-filters" aria-label="Journey activities">
        <div class="j-line"><h2>Activities</h2><button type="button" aria-expanded="false" aria-controls="j-filter-box" data-toggle-filters>${icon('filter',17)} Filters<span data-journey-active-filters></span></button></div>
        <label><span class="sr-only">Activity type</span><select name="category" class="select">${options(c)}</select></label>
        <label data-journey-groups hidden><span class="sr-only">Recruitment type</span><select class="select" name="group" disabled><option value="">All recruitment activities</option>${options(g)}</select></label>
        <label class="j-search">${icon('search',19)}<input aria-label="Search activities" type="search" name="search" placeholder="Search activities"></label>
        <div id="j-filter-box" hidden>
          <label data-journey-kind hidden>Record type<select class="select" name="kind" disabled><option value="">All records</option><option>EIS</option><option>OB Public</option></select></label>
          <label>Status<select class="select" name="status"></select></label>
          <label data-journey-score hidden>Match score<select class="select" name="score" disabled><option value="">All scores</option><option value="Top">Top · 90–100%</option><option value="High">High · 80–89%</option><option value="Medium">Medium · 60–79%</option><option value="Low">Low · Below 60%</option></select></label>
          <label>From<input type="date" name="from"></label><label>To<input type="date" name="to"></label>
          <label>Rows per page<select class="select" name="size"><option>10</option><option>25</option><option>50</option><option>100</option></select></label>
          <button class="btn btn--ghost" type="button" data-journey-clear>Clear filters</button>
          <button class="btn btn--soft" type="button" data-toggle-filters>Done</button>
        </div>
        <div class="j-results"><span data-journey-heading role="status" tabindex="-1"></span><label><span class="sr-only">Sort records</span><select class="select" name="sort"><option value="desc">Newest first</option><option value="asc">Oldest first</option><option value="title">Title A–Z</option><option value="score">Highest match</option></select></label></div>
        <div data-journey-rows></div><div class="j-pages" data-journey-pages></div>
      </form>
    </section></div>`;
}

function activityCard(r) {
  return `<button class="journey-record" type="button" data-journey-detail="${esc(r.key)}">
    <span class="j-meta"><span>${esc(r.section)}${r.demo?' · Demo':''}</span>${esc(r.date?F(r.date):'Undated')}</span>
    <span class="j-title"><strong>${esc(r.title)}</strong>${icon('next',18)}</span>
    ${r.employer||r.note?`<span class="j-sub">${esc(r.employer||r.note)}</span>`:''}
    ${r.order||r.ref?`<span class="j-case">${esc([r.order,r.ref&&'Case '+r.ref.job.id].filter(Boolean).join(' · '))}</span>`:''}
    ${r.officer?`<span class="j-sub">Referral officer · ${esc(r.officer)}</span>`:''}
    <span class="j-record-foot">${statusTag(r.status)}${r.score!=null && ['Job Applications','Job Matches','Recruitment Referrals','Interviews'].includes(r.section)?`<b>${esc(r.score)}% · ${band(r.score)}</b>`:''}</span>
  </button>`;
}

function bind(root, model, actions) {
  const form=root.querySelector('form'), el=name=>form.elements.namedItem(name);
  const scroller=root.closest('.view');
  const nav=root.querySelector('.j-nav');
  const box=root.querySelector('#j-filter-box');
  let page=0;
  function showPage(index, scrollToRecords=false) {
    root.querySelectorAll('.j-panel').forEach((panel,i)=>{panel.hidden=i!==index;});
    nav.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    scroller.scrollTop = scrollToRecords ? nav.getBoundingClientRect().top-scroller.getBoundingClientRect().top+scroller.scrollTop : 0;
    nav.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  }
  function filters(open) {
    box.hidden=!open;
    form.querySelector('[aria-controls="j-filter-box"]').setAttribute('aria-expanded',String(open));
  }
  const filterNames=['kind','status','score','from','to'];
  const showField=(field, selector, visible)=>{
    root.querySelector(selector).hidden=!visible;
    el(field).disabled=!visible;
    if (!visible) el(field).value='';
  };
  function draw() {
    const category=el('category').value;
    showField('group','[data-journey-groups]',category==='Recruitment');
    const group=el('group').value;
    const rows=(category==='Recruitment' && group ? model.groups[group] : model.categories[category]) || [];
    showField('kind','[data-journey-kind]',category==='Case Management');
    const scored=rows.some(x=>x.score!=null);
    showField('score','[data-journey-score]',scored);
    el('sort').querySelector('[value="score"]').disabled=!scored;
    if(!scored && el('sort').value==='score') el('sort').value='desc';
    const statuses=[...new Set(rows.map(x=>x.status))].sort();
    const selected=el('status').value;
    el('status').innerHTML='<option value="">All statuses</option>'+statuses.map(s=>`<option>${esc(s)}</option>`).join('');
    if (statuses.includes(selected)) el('status').value=selected;
    const active=filterNames.filter(name=>el(name).value).length;
    root.querySelector('[data-journey-active-filters]').textContent=active?' ('+active+')':'';
    const query=el('search').value.trim().toLowerCase(), from=el('from').value, to=el('to').value, invalid=from&&to&&from>to;
    const filtered=invalid?[]:rows.filter(x=> (!query || [x.title,x.employer,x.order,x.kind,x.note,x.ref?.job.id,x.section,x.status,x.feedback,x.officer,x.resume,x.referralNote,x.proof].some(v=>String(v??'').toLowerCase().includes(query))) &&
      (!el('kind').value||x.kind===el('kind').value) && (!el('status').value||x.status===el('status').value) &&
      (!el('score').value||band(x.score)===el('score').value) && (!from||x.date?.slice(0,10)>=from) && (!to||x.date?.slice(0,10)<=to));
    const sort=el('sort').value;
    filtered.sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):sort==='score'?(b.score??-1)-(a.score??-1):(sort==='asc'?1:-1)*(a.date||'').localeCompare(b.date||''));
    const size=Number(el('size').value)||10, pages=Math.max(1,Math.ceil(filtered.length/size));
    page=Math.max(0,Math.min(page,pages-1));
    root.querySelector('[data-journey-heading]').textContent=quantity(filtered.length,'record');
    const empty=invalid?'Choose an end date on or after the start date.':rows.length?'No activities match your filters.':'No records in this section.';
    root.querySelector('[data-journey-rows]').innerHTML=filtered.slice(page*size,(page+1)*size).map(activityCard).join('') ||
      `<div class="j-empty" role="status">${icon('search',24)}<p>${empty}</p>${active||query?'<button type="button" class="link-btn" data-journey-clear>Clear filters</button>':''}</div>`;
    root.querySelector('[data-journey-pages]').innerHTML=pages===1?'':`<button type="button" class="btn btn--ghost" data-journey-page="-1" ${page===0?'disabled':''}>Previous</button><span role="status">${page+1} / ${pages}</span><button type="button" class="btn btn--ghost" data-journey-page="1" ${page+1===pages?'disabled':''}>Next</button>`;
  }
  function reset(names) {
    for (const name of names) el(name).value='';
    page=0;
  }
  function select(value) {
    reset([...filterNames,'search']);
    const hasGroup=Object.hasOwn(model.groups,value);
    el('category').value=hasGroup?'Recruitment':value==='OB Public'?'Case Management':value;
    el('group').value=hasGroup?value:'';
    if (value==='Case Management') el('kind').value='EIS';
    if (value==='OB Public') el('kind').value='OB Public';
    filters(false);
    draw();
    showPage(2,true);
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',e=>{if(e.target.name==='search'){page=0;draw();}});
  form.addEventListener('change',e=>{
    // Search already updates on input. Redrawing on blur replaces the button being tapped.
    if(e.target.name==='search') return;
    if(e.target.name==='category') el('group').value='';
    if(['category','group'].includes(e.target.name)) reset(['kind','status','score']);
    page=0;draw();
  });
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if (d.section!==undefined) showPage(Number(d.section),scroller.scrollTop>0 && d.section!=='0');
    else if(d.journeyJump) select(d.journeyJump);
    else if(d.journeyProfile!==undefined) actions.profile();
    else if(d.toggleFilters!==undefined) {
      filters(box.hidden);
      if(box.hidden) form.querySelector('[aria-controls="j-filter-box"]').focus({preventScroll:true});
    } else if(d.journeyClear!==undefined) {
      reset([...filterNames,'search']);draw();
    } else if(d.journeyPage){
      page+=Number(d.journeyPage);draw();
      const heading=root.querySelector('[data-journey-heading]');
      scroller.scrollTop+=heading.getBoundingClientRect().top-scroller.getBoundingClientRect().top-nav.offsetHeight-10;
      heading.focus({preventScroll:true});
    } else if(d.journeyDetail){
      const r=model.all.find(x=>x.key===d.journeyDetail);
      if(r)actions.details(r);
    } else if(d.journeyCopy!==undefined){
      if (navigator.clipboard) navigator.clipboard.writeText(model.profile.id).then(()=>{
        const label=b.querySelector('[role=status]');
        label.textContent='Copied';
        setTimeout(()=>{label.textContent='';},1800);
      },()=>actions.copy(model.profile.id));
      else actions.copy(model.profile.id);
    }
  });
  root.closest('#app').querySelector('[data-journey-export]').addEventListener('click',actions.export);
  draw();
}
window.MFJ_JOURNEY = { sampleLookup, build:buildMfjJourney, header, footer, render, bind, facts, profileDetails, esc, band, format:F };
})();
