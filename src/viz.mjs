// Small animated stages. Every part carries data-s="n": it appears at step n and stays (cumulative),
// so a stage visibly assembles itself, part by part, while shimmer, pulse and travel animations keep running.
const i = (n) => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const wire = () => `<div class="v-wire">
  <div class="vw-frame">
    <div class="vw-bar"><i></i><i></i><i></i><span>yourbrand.com</span></div>
    <div class="vw-nav" data-s="1"><b></b><u></u><u></u><u></u><em></em></div>
    <div class="vw-hero" data-s="2"><div class="vw-h"><i></i><i></i><i class="s"></i><span></span></div><div class="vw-img"><s></s></div></div>
    <div class="vw-cards" data-s="3"><i></i><i></i><i></i></div>
    <div class="vw-foot" data-s="4"><i></i><i></i><i></i></div>
  </div>
  <div class="vw-phone" data-s="4"><b></b><i></i><i></i><i class="s"></i><span></span></div>
  <span class="vw-badge" data-s="4">${i('check')} Responsive</span>
</div>`;

const dash = () => `<div class="v-dash">
  <aside data-s="1"><b></b><i></i><i class="on"></i><i></i><i></i></aside>
  <div class="vd-main">
    <div class="vd-top" data-s="2"><b>Overview</b><span class="av"></span></div>
    <div class="vd-kpis" data-s="2"><div><small>Requests</small><i></i></div><div><small>Approved</small><i></i></div><div><small>Waiting</small><i></i></div></div>
    <div class="vd-chart" data-s="3"><i style="--h:42%"></i><i style="--h:64%"></i><i style="--h:50%"></i><i style="--h:82%"></i><i style="--h:60%"></i><i style="--h:94%"></i><i style="--h:72%"></i></div>
    <div class="vd-table" data-s="4"><div><span></span><em>Admin</em></div><div><span></span><em>Editor</em></div><div><span></span><em class="w">Review</em></div></div>
  </div>
</div>`;

const phone = () => `<div class="v-phone">
  <div class="ph3 a" data-s="1"><b></b><u></u><i></i><i class="s"></i><span></span></div>
  <div class="ph3 b" data-s="2"><b></b><div class="row"><u></u><i></i></div><div class="row"><u></u><i></i></div><div class="row"><u></u><i></i></div></div>
  <div class="ph3 c" data-s="3"><b></b><div class="mini"><i style="--h:45%"></i><i style="--h:70%"></i><i style="--h:55%"></i><i style="--h:90%"></i></div><span></span></div>
  <div class="stores" data-s="4"><em>${i('check')} App Store</em><em>${i('check')} Google Play</em></div>
</div>`;

const design = () => `<div class="v-design">
  <div class="vs-sw" data-s="1"><i style="--c:#d2b176"></i><i style="--c:#2a52dc"></i><i style="--c:#9aabeb"></i><i style="--c:#4fe3c1"></i><i style="--c:#0a153f"></i></div>
  <div class="vs-type" data-s="2"><b>Aa</b><div><i></i><i class="s"></i><i class="xs"></i></div></div>
  <div class="vs-comp" data-s="3"><span class="b1">Button</span><span class="b2">Ghost</span><span class="tg"><s></s></span><span class="in">Input</span></div>
  <div class="vs-tok" data-s="4"><em>color.brand</em><em>space.4</em><em>radius.md</em><em>type.h2</em></div>
</div>`;

const chat = (o) => `<div class="v-chat${o.browser ? ' br' : ''}${o.voice ? ' vo' : ''}">
  ${o.browser ? `<div class="vc-site"><div class="vw-bar"><i></i><i></i><i></i><span>yourbrand.com</span></div><div class="vc-sk"><i></i><i class="s"></i><i></i></div></div>` : ''}
  ${o.voice ? `<div class="vc-wave" aria-hidden="true">${'<i></i>'.repeat(18)}</div>` : ''}
  <div class="vc-win">
    <div class="vc-head"><span class="pulse"></span> Assistant</div>
    ${o.lines.map((l, k) => `<p class="vc-b ${l[0]}" data-s="${k + 1}">${l[0] === 'ok' ? i('check') : ''}<span>${l[1]}</span></p>`).join('')}
  </div>
</div>`;

const flow = (o, S) => {
  const n = o.nodes.length;
  return `<div class="v-flow" style="--n:${n}">
  <div class="vf-line" aria-hidden="true"><i></i></div>
  ${o.nodes.map((t, k) => `<div class="vf-node${k === n - 1 ? ' end' : ''}" data-s="${Math.min(k + 1, S)}" style="--k:${k}"><span>${k + 1}</span><b>${t}</b></div>`).join('')}
</div>`;
};

const docs = (o) => o.rag ? `<div class="v-docs rag">
  <div class="vr-stack" data-s="1"><i></i><i></i><i></i><b>Approved documents</b></div>
  <div class="vr-idx" data-s="2" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="vr-qa">
    <p class="vc-b me" data-s="3"><span>What is the parental leave policy?</span></p>
    <p class="vc-b ai" data-s="3"><span>It is covered in the leave policy. <em>[1]</em></span></p>
    <p class="vr-src" data-s="4">${i('doc')} Leave policy, section 4 <em>${i('check')} Source checked</em></p>
  </div>
</div>` : (() => { const rows = o.rows || ['Supplier', 'Date', 'Lines', 'Total']; return `<div class="v-docs">
  <div class="vd-doc" data-s="1"><b>${o.title || 'Supplier invoice'}</b>${rows.map((r, k) => `<div class="vdr${k === rows.length - 1 ? ' t' : ''}"><span>${r}</span><i></i></div>`).join('')}</div>
  <div class="vd-ex" data-s="2"><em>${i('spark')} Fields extracted</em></div>
  <div class="vd-flag" data-s="3"><b>${i('shield')} ${o.flag || 'Total does not match the lines'}</b><small>${o.sub || 'Sent to a reviewer'}</small></div>
  <div class="vd-ok" data-s="4"><em>${i('check')} Approved</em><em>${i('route')} Exported</em></div>
</div>`; })();

const agent = () => `<div class="v-agent">
  <div class="va-cards">
    <div class="va-c" data-s="1">${i('spark')}<b>Goal and limits</b><small>What it may do, and what it may never do</small></div>
    <div class="va-c" data-s="2">${i('code')}<b>Tools, not freedom</b><small>Inbox, CRM and sheet, with your permissions</small></div>
    <div class="va-c" data-s="3">${i('shield')}<b>Awkward cases</b><small>Tested before it touches real work</small></div>
    <div class="va-c gate" data-s="4">${i('check')}<b>Person approves</b><small>Anything outbound waits for a yes</small></div>
  </div>
  <div class="va-log" aria-hidden="true"><p><i></i>Reading the request</p><p><i></i>Looking up the account</p><p><i></i>Drafting a reply</p><p class="w"><i></i>Waiting for approval</p></div>
</div>`;

// ---- product stages ----
const cal = () => { const c = ['x', 'f', 'x', 'f', 'f', 'x', 'f', 'x', 'f', 'f', 'x', 'f'], t = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '1:00', '1:30', '2:00', '2:30', '3:00', '3:30'];
  return `<div class="v-cal">
  <div class="vk-head" data-s="1"><b>${i('cal')} Thursday</b><span>Live calendar</span></div>
  <div class="vk-grid">${c.map((k, n) => `<i class="${k}" data-s="${k === 'x' ? 1 : 2}">${t[n]}</i>`).join('')}<u class="vk-pick" data-s="3">11:00 booked</u></div>
  <div class="vk-chips"><em data-s="3">${i('check')} Confirmed to the customer</em><em data-s="4">${i('route')} Reminder scheduled</em><em data-s="4">${i('check')} CRM updated</em></div>
</div>`; };
const score = () => `<div class="v-score">
  <div class="vq" data-s="1"><span>Need</span><b>Kitchen remodel</b>${i('check')}</div>
  <div class="vq" data-s="1"><span>Location</span><b>In your service area</b>${i('check')}</div>
  <div class="vq" data-s="2"><span>Timing</span><b>Spring start</b>${i('check')}</div>
  <div class="vq" data-s="2"><span>Budget</span><b>Within your range</b>${i('check')}</div>
  <div class="vsc" data-s="3"><small>Fit against your rules</small><div class="vsc-bar"><i></i></div><b>High fit, reason shown</b></div>
  <div class="vro" data-s="4"><em>${i('route')} Routed to the senior estimator</em><em>${i('spark')} Owner alerted</em></div>
</div>`;
const signals = () => `<div class="v-sig">
  <div class="vg-acc" data-s="1">${i('building')}<div><b>Mid-size logistics firm</b><small>Matches your customer profile</small></div></div>
  <div class="vg-chips"><em data-s="2">${i('spark')} New depot announced</em><em data-s="2">${i('spark')} Hiring operations managers</em><em data-s="2">${i('spark')} New leadership</em></div>
  <div class="vg-brief" data-s="3"><b>${i('doc')} Research brief</b><i></i><i class="s"></i><i></i><small>Each fact links to its source</small></div>
  <div class="vg-draft" data-s="4"><b>Draft message</b><span class="w">${i('shield')} Waiting for your approval. Nothing is sent.</span></div>
</div>`;
const wa = () => `<div class="v-wa">
  <div class="vwa-head"><span class="av"></span><b>Your business</b><small>WhatsApp</small></div>
  <p class="vc-b me" data-s="1"><span>Do you have a slot this week?</span></p>
  <p class="vc-b ai" data-s="2"><span>Yes: Wednesday 11:00 or Thursday 15:00. Which suits you?</span></p>
  <p class="vc-b me" data-s="3"><span>Thursday, please.</span></p>
  <p class="vc-b ok" data-s="4">${i('check')}<span>Booked for Thursday 15:00. Saved to your CRM.</span></p>
</div>`;
const check = () => `<div class="v-chk">
  <div class="vh-top" data-s="1"><span class="av"></span><div><b>New hire: Operations</b><small>Starts Monday</small></div></div>
  <ul class="vh-list">
    <li data-s="1">${i('check')}<span>Offer accepted. Checklist created.</span></li>
    <li data-s="2">${i('check')}<span>Documents requested and tracked.</span></li>
    <li data-s="3">${i('check')}<span>Accounts and equipment requested.</span></li>
    <li data-s="4">${i('check')}<span>First-week questions answered from the handbook.</span></li>
  </ul>
  <div class="vh-prog" data-s="1"><i></i></div>
</div>`;

export const viz = (spec, steps = 4) => {
  switch (spec.t) {
    case 'cal': return cal();
    case 'score': return score();
    case 'signals': return signals();
    case 'wa': return wa();
    case 'check': return check();
    case 'wire': return wire();
    case 'dash': return dash();
    case 'phone': return phone();
    case 'design': return design();
    case 'chat': return chat(spec);
    case 'flow': return flow(spec, steps);
    case 'docs': return docs(spec);
    case 'agent': return agent();
    default: return '';
  }
};
