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

function buildMfjJourney(current, rows, canReadInterviews) {
  const { record, match, job } = current;
  const identity = record.mfjProfileId || record.id;
  const example = Object.values(journeyExamples).find(item => item.name === record.name);
  const original = rows.find(row => !row.record.mfjProfileId) || current;
  const info = match.details || {};
  const details = match.details || {};
  const latestHire = rows.find(row => row.status === 'Successful');
  const started = latestHire?.record.employmentStart || (latestHire && latestHire === original && example?.start) || '';
  const profile = {
    name: record.name, id: record.mfjId || info.mfjId || example?.id,
    registered: info.registeredAt || example?.registered, active: info.accountStatus || (example ? 'Active' : ''),
    source: info.referralSource || (example ? 'Engagement Programme (TA001)' : match.source),
    state: info.residentialState || info.state || example?.state, industry: info.preferredIndustry || example?.industry,
    education: record.education || info.education, experience: details.experience,
    salary: Number(details.salary) > 0 ? or(Number(details.salary)) : null,
    completeness: info.profileCompleteness ?? example?.complete ?? (record.profileComplete ? 100 : null),
    status: started ? 'Employed – Job Changer' : latestHire ? 'Placement recorded' : example ? 'Seeking employment' : 'Not recorded',
    since: started || (!latestHire && example?.registered), start: started,
    employer: started ? latestHire.employer : '', position: started ? latestHire.job.title : '',
  };

  const groups = { 'Job Applications': [], 'Job Matches': [], 'Recruitment Referrals': [],
    ...(canReadInterviews ? { Interviews: [] } : {}), Placements: [] };
  const modules = { Event: [], 'Case Management': [], Talent: [], Training: [], Counselling: [], Employment: [], Documents: [] };
  const add = (section, date, title, status, extra = {}) => {
    const collection = groups[section] || modules[section];
    collection.push({ key: section + '-' + collection.length, section, date, title, status, ...extra });
  };
  const stages = [];
  const stage = (label, icon, date, caption) => stages.push({ label, icon, date, caption });
  stage('Registered', 'how_to_reg', profile.registered);
  if (example) {
    stage('Engagement', 'groups', example.engagement, 'TA001');
    add('Talent', example.registered, 'Jobseeker registration', 'Active', { note: example.id });
    add('Talent', example.engagement, 'Engagement programme', 'Enrolled', { note: 'TA001' });
    for (const [date, kind, name, venue] of example.events) add('Event', date, name, 'Attended', { kind, note: venue });
    for (const [date, name, duration] of example.training) add('Training', date, name, 'Completed', { note: duration });
    const [date, name, note] = example.counselling;
    add('Counselling', date, name, 'Completed', { note });
    stage('Counselling', 'rate_review', date);
    const month = Number(example.registered.slice(5, 7));
    const review = index => '2026-' + String(month + index).padStart(2, '0') + '-22';
    for (let index = 0; index < 6; index++) {
      add('Case Management', review(index), 'EIS commitment ' + (index + 1) + ' of 6', 'Completed', { kind: 'EIS', note: 'Monthly job search review' });
    }
    stage('EIS', 'verified', review(0), 'to ' + F(review(5)));
    add('Case Management', review(6), 'OB Public', 'Completed', { kind: 'OB Public', note: 'Follow-up completed on ' + F(review(7)) });
    stage('OB Public', 'badge', review(6), 'to ' + F(review(7)));

    example.applications.forEach(([applied, title, employer, score, status, interview, feedback], index) => {
      const fields = { employer, score, order: 'JO-' + (example === journeyExamples.c1 ? '72' : '85') + String(index + 1).padStart(4, '0') };
      add('Job Applications', applied, title, status, { ...fields, interview: canReadInterviews && interview, feedback: canReadInterviews ? feedback : '' });
      add('Job Matches', applied, title, 'Applied', fields);
      if (interview && canReadInterviews) add('Interviews', interview, title, status, { ...fields, feedback, note: 'Employer interview' });
    });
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
    add('Case Management', row.date, job.id, job.status, { ...fields, kind: 'Recruitment case', note: job.title });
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
  const first = rows.at(-1);
  stage('Referred', 'send', first.date, 'Recruitment');
  stages.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  stage('Placement', 'handshake', started, !started && (latestHire ? 'Start date pending' : 'Not yet placed'));
  stage(profile.status, 'work', null, 'Current');

  const recruitment = Object.values(groups).flat();
  const categories = { Recruitment: recruitment, ...modules };
  const all = Object.values(categories).flat();
  return { profile, stages, groups, categories: { 'All Activities': all, ...categories }, all };
}

const band = score => score == null ? '' : score >= 90 ? 'Top' : score >= 80 ? 'High' : score >= 60 ? 'Medium' : 'Low';
const buttons = (items, selected, kind) => items.map(([name,count]) => `<button type="button" class="btn btn--sm btn--ghost" aria-pressed="${name===selected}" data-journey-${kind}="${esc(name)}">${esc(name)} (${count})</button>`).join('');
const facts = pairs => `<dl class="journey-facts">${pairs.map(([label,value])=>`<div><dt>${esc(label)}</dt><dd>${esc(value || '—')}</dd></div>`).join('')}</dl>`;
const jobLink = (r, text) => r.ref ? `<a href="#/case/${encodeURIComponent(r.ref.job.id)}">${esc(text)}</a>` : esc(text);
function render(model,current) {
  const {profile:p, stages,groups:g,categories:c} = model;
  const metrics = [
    ['Job Applications',g['Job Applications'].length,g['Job Applications'].filter(x=>x.status==='Shortlisted').length+' shortlisted','Job Applications'],
    ['Job Matches',g['Job Matches'].length,g['Job Matches'].length?'Highest '+Math.max(...g['Job Matches'].map(x=>x.score||0))+'%':'No matches','Job Matches'],
    ['Recruitment Referrals',g['Recruitment Referrals'].length,current.interviews.length+' linked interview(s)','Recruitment Referrals'],
    ['Events Attended',c.Event.length,c.Event.filter(x=>x.kind==='Career fair').length+' career fairs','Event'],
    ['Trainings Completed',c.Training.length,'Professional development','Training'],
    ['EIS Commitment',c['Case Management'].filter(x=>x.kind==='EIS').length+' / 6','Monthly reviews','Case Management'],
    ['Counselling',c.Counselling.length,'Sessions attended','Counselling'],
    ['Placements',g.Placements.length,p.start?'Currently employed':'Successful referrals','Placements'],
  ];
  const registered = p.registered && F(p.registered);
  return `<div class="profile-journey">
    <section class="card"><h1 class="h1" id="journey-overview" tabindex="-1">Jobseeker Profile Journey (360°)</h1>
      <p><a href="#/case/${encodeURIComponent(current.job.id)}/profiles">${esc(current.job.title)}</a></p><p class="sub">${esc(current.employer)}</p>
      <p>${current.match.score != null ? `${current.match.score}% · ${band(current.match.score)} · ` : ''}${esc(current.status)}</p>
      <div class="journey-controls"><button type="button" class="btn btn--ghost btn--sm" data-journey-export>Export Journey</button>
      <button type="button" class="btn btn--primary btn--sm" data-act="journey-refer">Add Referral Case</button></div>
    </section>
    <section class="card" aria-label="Candidate profile"><h2 class="card__title">${esc(p.name)}</h2><p class="sub">MFJ${p.active?' · '+esc(p.active):''}</p>
      ${facts([['MFJ ID',p.id],['IC No.',current.record.ic && '••••••-••-'+current.record.ic.slice(-4)],['Registered on',registered]])}
      ${p.id ? '<button type="button" class="link-btn" data-journey-copy>Copy MFJ ID</button>' : ''}
      <h2 class="card__title">Current Status</h2><p>${esc(p.status)}${p.since?' · Since '+F(p.since):''}</p>
      ${facts([['Current employer',p.employer],['Current position',p.position],['Employment start date',p.start && F(p.start)]])}
      <h2 class="card__title">Key Information</h2>
      ${facts([['Referral source',p.source],['Residential state',p.state],['Highest education',p.education],['Preferred industry',p.industry],['Experience',p.experience],['Expected salary',p.salary]])}
      ${p.completeness != null ? `<label>Profile completeness <progress max="100" value="${esc(p.completeness)}"></progress> ${esc(p.completeness)}%</label>`:''}
    </section>
    <section class="card"><h2 class="card__title">Journey at a Glance</h2><div class="journey-metrics">
      ${metrics.map(([name,count,note,key])=>`<button type="button" class="btn btn--ghost" data-journey-jump="${esc(key)}"><strong>${count}</strong><span>${esc(name)}</span><small>${esc(note)}</small></button>`).join('')}</div>
      <h3 class="h2">Journey Lifecycle</h3><ol class="timeline">${stages.map(s=>`<li><b>${esc(s.label)}</b><p class="sub">${esc([s.date&&F(s.date),s.caption].filter(Boolean).join(' · '))}</p></li>`).join('')}</ol>
    </section>
    <section class="card" id="journey-history"><h2 class="card__title" tabindex="-1">Journey Details</h2><button type="button" class="link-btn" data-journey-top>Back to Journey Overview</button>
      <div class="journey-controls" data-journey-categories></div><div class="journey-controls" data-journey-groups></div>
      <form class="journey-filters" aria-label="Journey filters">
        <label>Search <input type="search" name="search"></label>
        <label data-journey-kind>Record type <select name="kind"><option value="">All records</option><option>EIS</option><option>OB Public</option><option>Recruitment case</option></select></label>
        <label>Status <select name="status"></select></label>
        <label data-journey-score>Match score <select name="score"><option value="">All scores</option><option value="Top">90–100%</option><option value="High">80–89%</option><option value="Medium">60–79%</option><option value="Low">Below 60%</option></select></label>
        <label>From <input type="date" name="from"></label><label>To <input type="date" name="to"></label>
        <label>Rows per page <select name="size"><option>10</option><option>25</option><option>50</option><option>100</option></select></label>
        <label>Sort <select name="sort"><option value="desc">Newest first</option><option value="asc">Oldest first</option><option value="title">Title</option><option value="score">Highest match</option></select></label>
        <button class="link-btn" type="reset">Clear filters</button>
      </form>
      <div data-journey-rows></div><div class="journey-controls" data-journey-pages></div>
    </section></div>`;
}
function bind(root, model, actions) {
  const form=root.querySelector('form'), el=name=>form.elements.namedItem(name);
  let category='Recruitment', group=model.groups['Job Applications'].length?'Job Applications':'Recruitment Referrals', page=0;
  const rows=()=> category==='Recruitment'?model.groups[group]:model.categories[category];
  const opts=(key)=>Object.entries(key).map(([label,items])=>[label,items.length]);
  function draw() {
    root.querySelector('[data-journey-categories]').innerHTML=buttons(opts(model.categories),category,'category');
    root.querySelector('[data-journey-groups]').innerHTML=category==='Recruitment'?buttons(opts(model.groups),group,'group'):'';
    root.querySelector('[data-journey-kind]').hidden=category!=='Case Management';
    root.querySelector('[data-journey-score]').hidden=!rows().some(x=>x.score != null);
    const statuses=[...new Set(rows().map(x=>x.status))].sort();
    const selected=el('status').value;
    el('status').innerHTML='<option value="">All statuses</option>'+statuses.map(s=>`<option>${esc(s)}</option>`).join('');
    if (statuses.includes(selected)) el('status').value=selected;
    const query=el('search').value.trim().toLowerCase(), from=el('from').value, to=el('to').value, invalid=from&&to&&from>to;
    const filtered=invalid?[]:rows().filter(x=> (!query || [x.title,x.employer,x.order,x.kind,x.note,x.ref?.job.id].some(v=>String(v??'').toLowerCase().includes(query))) &&
      (!el('kind').value||x.kind===el('kind').value) && (!el('status').value||x.status===el('status').value) &&
      (!el('score').value||band(x.score)===el('score').value) && (!from||x.date?.slice(0,10)>=from) && (!to||x.date?.slice(0,10)<=to));
    const sort=el('sort').value;
    filtered.sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):sort==='score'?(b.score??-1)-(a.score??-1):(sort==='asc'?1:-1)*(a.date||'').localeCompare(b.date||''));
    const size=Number(el('size').value)||10, pages=Math.max(1,Math.ceil(filtered.length/size));
    page=Math.min(page,pages-1);
    root.querySelector('[data-journey-rows]').innerHTML=`<h3 class="h2">${esc(category==='Recruitment'?group:category)}</h3>`+(invalid?'<p role="alert">The end date must be on or after the start date.</p>':filtered.slice(page*size,(page+1)*size).map(r=>`<article class="journey-record">
      <h4>${jobLink(r,r.title)}</h4>${facts([['Date',r.date && F(r.date)],['Status',r.status],...(r.order?[['Job order',r.order],['Employer',r.employer]]:[]),...(r.score != null?[['Match score',r.score+'% · '+band(r.score)]]:[]),...(r.interview?[['Interview',F(r.interview)]]:[]),...(r.feedback?[['Employer feedback',r.feedback]]:[])])}
      <button class="link-btn" type="button" data-journey-detail="${esc(r.key)}">View Details</button></article>`).join('')||'<p>No records match these filters.</p>');
    root.querySelector('[data-journey-pages]').innerHTML=`<button type="button" class="btn btn--ghost btn--sm" data-journey-page="-1" ${page===0?'disabled':''}>Previous</button><span role="status">Page ${page+1} of ${pages} · ${filtered.length} records</span><button type="button" class="btn btn--ghost btn--sm" data-journey-page="1" ${page+1===pages?'disabled':''}>Next</button>`;
  }
  function select(value) {
    form.reset(); page=0;
    if (model.groups[value]) {category='Recruitment';group=value;} else category=value;
    draw();
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('input',()=>{page=0;draw();});
  form.addEventListener('reset',()=>{page=0;queueMicrotask(draw);});
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if (d.journeyJump) {
      select(d.journeyJump);
      if (d.journeyJump==='Case Management') { el('kind').value='EIS'; draw(); }
      root.querySelector('#journey-history').scrollIntoView();root.querySelector('#journey-history h2').focus({preventScroll:true});
    } else if(d.journeyCategory||d.journeyGroup) {
      select(d.journeyCategory||d.journeyGroup);
      [...root.querySelectorAll('[aria-pressed="true"]')].find(x=>x.dataset.journeyCategory===d.journeyCategory && d.journeyCategory || x.dataset.journeyGroup===d.journeyGroup && d.journeyGroup)?.focus();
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
window.MFJ_JOURNEY = { build:buildMfjJourney, render, bind, facts, esc, format:F };
})();
