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
    industry: 'Technology, financial services', registered: '2026-02-09', engagement: '2026-02-12',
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
  id: 'MFJ-DEMO-00402', registered: '2026-04-13', state: 'Selangor',
  industry: 'Engineering and manufacturing',
  employment: { employer: 'Seri Reka Engineering (demo)', position: 'Mechanical Design Engineer', start: '2026-11-09', order: 'DEMO-402-03', score: 91, applied: '2026-10-20' },
  applications: [
    ['2026-09-08', 'CAD Design Engineer', 'Rimba Precision (demo)', 'DEMO-402-01', 86, 'Shortlisted'],
    ['2026-09-29', 'Product Design Engineer', 'Awan Components (demo)', 'DEMO-402-02', 79, 'Applied'],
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

function buildMfjJourney(current, rows, canReadInterviews) {
  const { record, match, job } = current;
  const identity = record.mfjProfileId || record.id;
  const example = Object.values(journeyExamples).find(item => item.name === record.name);
  const original = rows.find(row => !row.record.mfjProfileId) || current;
  const info = match.details || {};
  const details = match.details || {};
  const latestHire = rows.find(row => row.status === 'Successful');
  const started = latestHire?.record.employmentStart || (latestHire && latestHire === original && example?.start) || '';
  const demo = original.job.id === 'RC-2026-000402' && original.record.id === 'c1' &&
    original.record.name === 'Hairul Nizam bin Ali' ? hairulDemoProfile : null;
  const employment = started ? { employer: latestHire.employer, position: latestHire.job.title, start: started }
    : !latestHire ? demo?.employment : null;
  const profile = {
    name: record.name, id: record.mfjId || info.mfjId || example?.id || demo?.id, demo: Boolean(demo),
    registered: info.registeredAt || example?.registered || demo?.registered, active: info.accountStatus || (example || demo ? 'Active' : ''),
    source: info.referralSource || (example ? 'Engagement Programme (TA001)' : match.source),
    state: info.residentialState || info.state || example?.state || demo?.state, industry: info.preferredIndustry || example?.industry || demo?.industry,
    education: record.education || info.education, experience: details.experience,
    salary: Number(details.salary) > 0 ? or(Number(details.salary)) : null,
    completeness: info.profileCompleteness ?? example?.complete ?? (record.profileComplete ? 100 : null),
    status: employment ? 'Employed – Job Changer' : latestHire ? 'Placement recorded' : example ? 'Seeking employment' : 'Not recorded',
    since: employment?.start || (!latestHire && example?.registered), start: employment?.start,
    employer: employment?.employer, position: employment?.position,
  };

  const groups = { 'Job Applications': [], 'Job Matches': [], 'Recruitment Referrals': [],
    ...(canReadInterviews ? { Interviews: [] } : {}), Placements: [] };
  const modules = { Event: [], 'Case Management': [], Talent: [], Training: [], Counselling: [], Employment: [], Documents: [] };
  const add = (section, date, title, status, extra = {}) => {
    const collection = groups[section] || modules[section];
    collection.push({ key: section + '-' + collection.length, section, date, title, status, ...extra });
  };
  let eisStart, eisEnd, obStart, obEnd;
  if (example) {
    add('Talent', example.registered, 'Jobseeker registration', 'Active', { note: example.id });
    add('Talent', example.engagement, 'Engagement programme', 'Enrolled', { note: 'TA001' });
    for (const [date, kind, name, venue] of example.events) add('Event', date, name, 'Attended', { kind, note: venue });
    for (const [date, name, duration] of example.training) add('Training', date, name, 'Completed', { note: duration });
    const [date, name, note] = example.counselling;
    add('Counselling', date, name, 'Completed', { note });
    const month = Number(example.registered.slice(5, 7));
    const review = index => '2026-' + String(month + index).padStart(2, '0') + '-22';
    for (let index = 0; index < 6; index++) {
      add('Case Management', review(index), 'EIS commitment ' + (index + 1) + ' of 6', 'Completed', { kind: 'EIS', note: 'Monthly job search review' });
    }
    [eisStart, eisEnd] = [review(0), review(5)];
    add('Case Management', review(6), 'OB Public', 'Completed', { kind: 'OB Public', note: 'Follow-up completed on ' + F(review(7)) });
    [obStart, obEnd] = [review(6), review(7)];

    example.applications.forEach(([applied, title, employer, score, status, interview, feedback], index) => {
      const fields = { employer, score, order: 'JO-' + (example === journeyExamples.c1 ? '72' : '85') + String(index + 1).padStart(4, '0') };
      add('Job Applications', applied, title, status, { ...fields, interview: canReadInterviews && interview, feedback: canReadInterviews ? feedback : '' });
      add('Job Matches', applied, title, 'Applied', fields);
      if (interview && canReadInterviews) add('Interviews', interview, title, status, { ...fields, feedback, note: 'Employer interview' });
    });
  }

  const demoPlacement = demo && !latestHire ? demo.employment : null;
  if (demo) {
    const sample = (section, date, title, status, extra = {}) => {
      add(section, date, title, status, { ...extra, demo: true,
        note: extra.note ? 'Demo record · ' + extra.note : 'Demo record' });
    };
    for (const [date, title, employer, order, score, status] of demo.applications) {
      sample('Job Applications', date, title, status, { employer, order, score });
      sample('Job Matches', date, title, 'Applied', { employer, order, score });
    }
    for (const [date, kind, title, venue] of demo.events) sample('Event', date, title, 'Attended', { kind, note: venue });
    for (const [date, title, duration] of demo.training) sample('Training', date, title, 'Completed', { note: duration });
    const [date, title, note] = demo.counselling;
    sample('Counselling', date, title, 'Completed', { note });
    demo.eisReviews.forEach((date, i) => {
      sample('Case Management', date, 'EIS commitment ' + (i + 1) + ' of 6', 'Completed', { kind: 'EIS', note: 'Monthly job search review' });
    });
    [eisStart, eisEnd] = [demo.eisReviews[0], demo.eisReviews.at(-1)];
    if (demoPlacement) {
      const { employer, order, score, position, start, applied } = demoPlacement;
      const fields = { employer, order, score };
      sample('Job Applications', applied, position, 'Hired', fields);
      sample('Job Matches', applied, position, 'Applied', fields);
      sample('Placements', start, position, 'Successful', { ...fields, note: 'Separate sample job order; not this case' });
      sample('Employment', start, position, 'Employed', fields);
    }
  }

  for (const row of rows) {
    const { job, record, employer, officer, status, interviews } = row;
    const fields = { ref: row, employer, order: job.vacancyId, score: row.match.score };
    const last = interviews.slice().sort((a, b) => b.date.localeCompare(a.date))[0];
    const outcome = last?.results?.[record.id];
    const applied = record.applicationDate || (row === original && example?.applied);
    const feedback = canReadInterviews && (record.employerFeedback || (row === original && outcome === 'Hired' && example?.feedback));
    if (applied) {
      const state = status === 'Successful' ? 'Hired' : status === 'Unsuccessful' ? 'Not hired' : last ? (last.date.slice(0, 10) < Ui() ? 'Interviewed' : 'Interview scheduled') : 'Referred';
      add('Job Applications', applied, job.title, state, { ...fields, interview: last?.date, feedback });
    }
    add('Job Matches', applied || row.date, job.title, 'Referred', fields);
    add('Recruitment Referrals', row.date, job.title, status, { ...fields, note: officer });
    for (const item of interviews) {
      add('Interviews', item.date, job.title, item.results?.[record.id] || 'Result pending',
        { ...fields, note: item.mode, feedback: item === last ? feedback : '' });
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
    { label: 'Registered', date: example?.engagement ? null : profile.registered,
      caption: example?.engagement ? 'Engagement TA001 ' + F(example.engagement) : '', completed: Boolean(profile.registered) },
    { label: 'EIS', date: eisStart, caption: eisEnd ? 'to ' + F(eisEnd) : '' },
    { label: 'OB Public', date: obStart, caption: obEnd ? 'to ' + F(obEnd) : '' },
    { label: 'Counselling', date: example?.counselling[0] || demo?.counselling[0] },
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
const facts = pairs => `<dl class="journey-facts">${pairs.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value || '—')}</dd></div>`).join('')}</dl>`;
const jobLink = (r, text) => r.ref ? `<a href="#/case/${encodeURIComponent(r.ref.job.id)}">${esc(text)}</a>` : esc(text);
function render(model,current) {
  const {profile:p, stages,groups:g,categories:c} = model;
  const best = Math.max(...g['Job Matches'].map(row => row.score ?? 0));
  const metrics = [
    ['Job Applications',g['Job Applications'].length,g['Job Applications'].filter(x=>x.status==='Shortlisted').length+' shortlisted','Job Applications'],
    ['Job Matches',g['Job Matches'].length,g['Job Matches'].length?'Highest '+best+'% · '+band(best):'No matches','Job Matches'],
    ['Recruitment Referrals',g['Recruitment Referrals'].length,current.interviews.length+' linked interview(s)','Recruitment Referrals'],
    ['Events Attended',c.Event.length,c.Event.filter(x=>x.kind==='Career fair').length+' career fairs','Event'],
    ['Trainings Completed',c.Training.length,'Professional development','Training'],
    ['EIS Commitment',c['Case Management'].filter(x=>x.kind==='EIS').length+' / 6','Monthly reviews','Case Management'],
    ['Counselling',c.Counselling.length,'Sessions attended','Counselling'],
    ['Placements',g.Placements.length,g.Placements.some(r=>r.demo)?'Includes a demo placement':g.Placements.length && p.start?'Currently employed':'Successful referrals','Placements'],
  ];
  const registered = p.registered && F(p.registered);
  return `<div class="profile-journey">
    <section class="card"><h1 class="h1" id="journey-overview" tabindex="-1">Jobseeker Profile Journey (360°)</h1>
      <p><a href="#/case/${encodeURIComponent(current.job.id)}/profiles">${esc(current.job.title)}</a></p><p class="sub">${esc(current.employer)}</p>
      <p>${current.match.score != null ? `${current.match.score}% · ${band(current.match.score)} · ` : ''}${esc(current.status)}</p>
      <div class="journey-controls"><button type="button" class="btn btn--ghost btn--sm" data-journey-export>Export Journey</button>
      <button type="button" class="btn btn--primary btn--sm" data-act="journey-refer">Add Referral Case</button></div>
    </section>
    <section class="card journey-profile" aria-label="Candidate profile">
      <div class="journey-profile__header">
        <div><h2 class="card__title">${esc(p.name)}</h2><p class="sub">MFJ${p.active?' · '+esc(p.active):''}</p></div>
        ${p.demo ? '<span class="tag tag--blue">Demo profile</span>' : ''}
      </div>
      <dl class="journey-facts journey-profile__identity">
        <div><dt>MFJ ID</dt><dd>${esc(p.id || '—')}</dd>${p.id ? '<button type="button" class="link-btn" data-journey-copy>Copy MFJ ID</button>' : ''}</div>
        <div><dt>IC No.</dt><dd>${esc(current.record.ic ? '••••••-••-'+current.record.ic.slice(-4) : '—')}</dd></div>
        <div><dt>Registered on</dt><dd>${esc(registered || '—')}</dd></div>
      </dl>
      <div class="journey-profile__section">
        <h3 class="h2">Current Status</h3>
        <p class="journey-profile__status">${esc(p.status)}${p.since && !p.start ? ' · Since '+esc(F(p.since)) : ''}</p>
        ${p.employer || p.position || p.start
          ? facts([['Current employer',p.employer],['Current position',p.position],['Employment start date',p.start && F(p.start)]])
          : '<p class="sub">No current employment details recorded.</p>'}
      </div>
      <div class="journey-profile__section">
        <h3 class="h2">Key Information</h3>
        ${facts([['Referral source',p.source],['Residential state',p.state],['Highest education',p.education],['Preferred industry',p.industry],['Experience',p.experience],['Expected salary',p.salary]])}
        ${p.completeness != null ? `<div class="journey-profile__progress">
          <label for="journey-completeness">Profile completeness</label><span>${esc(p.completeness)}%</span>
          <progress id="journey-completeness" max="100" value="${esc(p.completeness)}"></progress>
        </div>`:''}
      </div>
    </section>
    <section class="card"><h2 class="card__title">Journey at a Glance</h2>
      ${p.demo ? '<p class="sub">Counts include sample activities.</p>' : ''}<div class="journey-metrics">
      ${metrics.map(([name,count,note,key])=>`<button type="button" class="btn btn--ghost" data-journey-jump="${esc(key)}"><strong>${count}</strong><span>${esc(name)}</span><small>${esc(note)}</small></button>`).join('')}</div>
      <h3 class="h2" id="journey-lifecycle">Journey Lifecycle</h3>
      <ol class="timeline journey-lifecycle" aria-labelledby="journey-lifecycle" role="list">${stages.map((s,i)=>`<li class="${!s.date && !s.current && !s.completed ? 'is-pending' : ''}"${s.current ? ' aria-current="step"' : ''}>
        <span class="journey-step" aria-hidden="true">${i+1}</span><b>${esc(s.label)}</b>
        <p class="sub">${s.date ? esc(F(s.date)) : ''}${s.date && s.caption ? '<br>' : ''}${esc(s.caption || (!s.date ? 'Not recorded' : ''))}</p>
      </li>`).join('')}</ol>
    </section>
    <section class="card" id="journey-history"><h2 class="card__title" tabindex="-1">Journey Details</h2><button type="button" class="link-btn" data-journey-top>Back to Journey Overview</button>
      <form class="journey-filters" aria-label="Journey Details controls">
        <label>Activity type <select class="select" name="category">${options(c)}</select></label>
        <label data-journey-groups hidden>Recruitment type <select class="select" name="group" disabled><option value="">All recruitment activities</option>${options(g)}</select></label>
        <label>Search <input type="search" name="search" placeholder="Search activities"></label>
        <details class="journey-filter-panel">
          <summary>Filters<span data-journey-active-filters></span></summary>
          <div class="journey-filter-fields">
            <label data-journey-kind hidden>Record type <select class="select" name="kind" disabled><option value="">All records</option><option>EIS</option><option>OB Public</option></select></label>
            <label>Status <select class="select" name="status"></select></label>
            <label data-journey-score hidden>Match score <select class="select" name="score" disabled><option value="">All scores</option><option value="Top">Top · 90–100%</option><option value="High">High · 80–89%</option><option value="Medium">Medium · 60–79%</option><option value="Low">Low · Below 60%</option></select></label>
            <label>From <input type="date" name="from"></label>
            <label>To <input type="date" name="to"></label>
            <button class="link-btn" type="button" data-journey-clear>Clear filters</button>
          </div>
        </details>
        <div class="journey-results-bar">
          <h3 class="h2" data-journey-heading></h3>
          <label>Sort <select class="select" name="sort"><option value="desc">Newest first</option><option value="asc">Oldest first</option><option value="title">Title</option><option value="score">Highest match</option></select></label>
        </div>
        <div data-journey-rows></div>
        <div class="journey-results-footer">
          <label>Rows per page <select class="select" name="size"><option>10</option><option>25</option><option>50</option><option>100</option></select></label>
          <div class="journey-controls" data-journey-pages></div>
        </div>
      </form>
    </section></div>`;
}
function bind(root, model, actions) {
  const form=root.querySelector('form'), el=name=>form.elements.namedItem(name);
  let page=0;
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
    showField('score','[data-journey-score]',rows.some(x=>x.score != null));
    const statuses=[...new Set(rows.map(x=>x.status))].sort();
    const selected=el('status').value;
    el('status').innerHTML='<option value="">All statuses</option>'+statuses.map(s=>`<option>${esc(s)}</option>`).join('');
    if (statuses.includes(selected)) el('status').value=selected;
    const active=filterNames.filter(name=>el(name).value).length;
    root.querySelector('[data-journey-active-filters]').textContent=active?' ('+active+')':'';
    root.querySelector('[data-journey-heading]').textContent=group||category;
    const query=el('search').value.trim().toLowerCase(), from=el('from').value, to=el('to').value, invalid=from&&to&&from>to;
    const filtered=invalid?[]:rows.filter(x=> (!query || [x.title,x.employer,x.order,x.kind,x.note,x.ref?.job.id].some(v=>String(v??'').toLowerCase().includes(query))) &&
      (!el('kind').value||x.kind===el('kind').value) && (!el('status').value||x.status===el('status').value) &&
      (!el('score').value||band(x.score)===el('score').value) && (!from||x.date?.slice(0,10)>=from) && (!to||x.date?.slice(0,10)<=to));
    const sort=el('sort').value;
    filtered.sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):sort==='score'?(b.score??-1)-(a.score??-1):(sort==='asc'?1:-1)*(a.date||'').localeCompare(b.date||''));
    const size=Number(el('size').value)||10, pages=Math.max(1,Math.ceil(filtered.length/size));
    page=Math.min(page,pages-1);
    root.querySelector('[data-journey-rows]').innerHTML=(invalid?'<p role="alert">The end date must be on or after the start date.</p>':filtered.slice(page*size,(page+1)*size).map(r=>`<article class="journey-record">
      <h4>${jobLink(r,r.title)}</h4>${r.demo ? '<span class="tag tag--blue">Demo record</span>' : ''}${facts([['Date',r.date && F(r.date)],['Status',r.status],...(r.order?[['Job order',r.order],['Employer',r.employer]]:[]),...(r.score != null?[['Match score',r.score+'% · '+band(r.score)]]:[]),...(r.interview?[['Interview',F(r.interview)]]:[]),...(r.feedback?[['Employer feedback',r.feedback]]:[])])}
      <button class="link-btn" type="button" data-journey-detail="${esc(r.key)}">View Details</button></article>`).join('')||'<p>No records match these filters.</p>');
    root.querySelector('[data-journey-pages]').innerHTML=`<button type="button" class="btn btn--ghost btn--sm" data-journey-page="-1" ${page===0?'disabled':''}>Previous</button><span role="status">Page ${page+1} of ${pages} · ${filtered.length} records</span><button type="button" class="btn btn--ghost btn--sm" data-journey-page="1" ${page+1===pages?'disabled':''}>Next</button>`;
  }
  function resetScope() {
    for (const name of ['kind','status','score']) el(name).value='';
  }
  function select(value) {
    for (const name of [...filterNames,'search']) el(name).value='';
    page=0;
    const hasGroup=Object.hasOwn(model.groups,value);
    el('category').value=hasGroup?'Recruitment':value;
    el('group').value=hasGroup?value:'';
    if (value==='Case Management') el('kind').value='EIS';
    root.querySelector('.journey-filter-panel').open=value==='Case Management';
    draw();
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',e=>{if(e.target.name==='search'){page=0;draw();}});
  form.addEventListener('change',e=>{
    if (e.target.name==='category') { el('group').value=''; resetScope(); }
    if (e.target.name==='group') resetScope();
    page=0;draw();
  });
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if (d.journeyJump) {
      select(d.journeyJump);
      root.querySelector('#journey-history').scrollIntoView();root.querySelector('#journey-history h2').focus({preventScroll:true});
    } else if(d.journeyClear!==undefined) {
      for (const name of filterNames) el(name).value='';
      page=0;draw();
    } else if(d.journeyTop!==undefined) {root.querySelector('#journey-overview').scrollIntoView();root.querySelector('#journey-overview').focus({preventScroll:true});}
    else if(d.journeyPage){page+=Number(d.journeyPage);draw();}
    else if(d.journeyDetail){const r=model.all.find(x=>x.key===d.journeyDetail);if(r)actions.details(r);}
    else if(d.journeyExport!==undefined)actions.export();
    else if(d.journeyCopy!==undefined){
      if (navigator.clipboard) navigator.clipboard.writeText(model.profile.id).then(()=>{b.textContent='Copied';},()=>actions.copy(model.profile.id));
      else actions.copy(model.profile.id);
    }
  });
  draw();
}
window.MFJ_JOURNEY = { build:buildMfjJourney, render, bind, facts, esc, band, format:F };
})();
