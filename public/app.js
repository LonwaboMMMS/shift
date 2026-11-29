// Shift merchant dashboard and transaction workspace. All records are illustrative demo data.
(() => {
  const toast = document.getElementById('toast');
  // Initialise the mobile navigation before optional dashboard modules.
  const mobileMenu = document.getElementById('mobile-menu');
  const sidebar = document.getElementById('sidebar');
  if (mobileMenu && sidebar) mobileMenu.addEventListener('click', () => sidebar.classList.toggle('open'));
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  const labels = {
    overview: ['Overview', "Here's what's happening with your payments today."],
    transactions: ['Transactions', 'Review, search and inspect your payment activity.'],
    'payment-links': ['Payment links', 'Create and manage links to collect payments.'],
    payouts: ['Payouts', 'Track payouts and settlement activity.'],
    analytics: ['Analytics', 'Understand your payment performance.'],
    settings: ['Settings', 'Manage your merchant profile and preferences.'],
    developers: ['Developers', 'Manage API credentials and integration tools.']
  };

  const transactions = [
    {id:'SHF-008421',customer:'Thando M.',email:'thando@example.test',date:'2026-11-29 14:32',method:'Card',methodKey:'card',amount:125000,status:'successful',reference:'CARD-DEMO-8421'},
    {id:'SHF-008420',customer:'Noluthando K.',email:'noluthando@example.test',date:'2026-11-29 13:58',method:'Instant EFT',methodKey:'instant-eft',amount:84000,status:'successful',reference:'EFT-DEMO-8420'},
    {id:'SHF-008419',customer:'Lwazi M.',email:'lwazi@example.test',date:'2026-11-29 12:41',method:'Card',methodKey:'card',amount:240000,status:'pending',reference:'CARD-DEMO-8419'},
    {id:'SHF-008418',customer:'Zanele A.',email:'zanele@example.test',date:'2026-11-29 11:16',method:'Card',methodKey:'card',amount:56000,status:'successful',reference:'CARD-DEMO-8418'},
    {id:'SHF-008417',customer:'Bongani M.',email:'bongani@example.test',date:'2026-11-28 17:05',method:'Instant EFT',methodKey:'instant-eft',amount:110000,status:'failed',reference:'EFT-DEMO-8417'},
    {id:'SHF-008416',customer:'Anele P.',email:'anele@example.test',date:'2026-11-28 15:44',method:'Payment link',methodKey:'payment-link',amount:75000,status:'successful',reference:'LINK-DEMO-8416'},
    {id:'SHF-008415',customer:'Sihle N.',email:'sihle@example.test',date:'2026-11-28 10:21',method:'Card',methodKey:'card',amount:199000,status:'refunded',reference:'CARD-DEMO-8415'},
    {id:'SHF-008414',customer:'Luthando B.',email:'luthando@example.test',date:'2026-11-27 16:08',method:'Payment link',methodKey:'payment-link',amount:65000,status:'successful',reference:'LINK-DEMO-8414'}
  ];
  const money = cents => 'R ' + (cents / 100).toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2});
  const dateLabel = value => { const d = new Date(value.replace(' ','T')+':00'); return d.toLocaleString('en-ZA',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}); };
  const statusLabel = value => value.charAt(0).toUpperCase()+value.slice(1);
  const initials = name => name.split(' ').map(part=>part[0]).join('').slice(0,2).toUpperCase();

  function renderTransactions() {
    const search = document.getElementById('transaction-search').value.trim().toLowerCase();
    const status = document.getElementById('transaction-status').value;
    const method = document.getElementById('transaction-method').value;
    const filtered = transactions.filter(tx => {
      const matchesSearch = [tx.id,tx.customer,tx.email,tx.reference].join(' ').toLowerCase().includes(search);
      return matchesSearch && (status==='all'||tx.status===status) && (method==='all'||tx.methodKey===method);
    });
    const body = document.getElementById('all-transactions-body');
    body.innerHTML = filtered.map(tx => `<tr>
      <td><span class="customer-avatar av-one">${initials(tx.customer)}</span><span class="customer-name">${tx.customer}</span><small class="transaction-id">${tx.id}</small></td>
      <td>${dateLabel(tx.date)}</td><td><span class="method-label">${tx.method}</span></td>
      <td class="amount-cell">${money(tx.amount)}</td><td><span class="status-pill ${tx.status}">${statusLabel(tx.status)}</span></td>
      <td><button class="transaction-detail-button" data-transaction-id="${tx.id}">Details</button></td></tr>`).join('');
    document.getElementById('transaction-count').textContent = filtered.length + (filtered.length===1?' transaction':' transactions');
    document.getElementById('transactions-empty').hidden = filtered.length !== 0;
    document.querySelector('.all-transactions-table').style.display = filtered.length ? '' : 'none';
    document.getElementById('tx-total').textContent = transactions.length;
    document.getElementById('tx-volume').textContent = money(transactions.filter(tx=>tx.status==='successful').reduce((sum,tx)=>sum+tx.amount,0));
    document.getElementById('tx-success').textContent = transactions.filter(tx=>tx.status==='successful').length;
    document.getElementById('tx-attention').textContent = transactions.filter(tx=>['pending','failed'].includes(tx.status)).length;
  }

  function showTransaction(id) {
    const tx = transactions.find(item=>item.id===id);
    if (!tx) return;
    const overlay = document.createElement('div');
    overlay.className = 'transaction-detail-overlay';
    overlay.innerHTML = `<section class="transaction-detail" role="dialog" aria-modal="true" aria-label="Transaction details">
      <div class="transaction-detail-head"><h2>Transaction details</h2><button class="transaction-detail-close" aria-label="Close details">×</button></div>
      <div class="transaction-detail-amount">${money(tx.amount)}</div><div class="transaction-detail-id">${tx.id}</div>
      <div style="margin-top:12px"><span class="status-pill ${tx.status}">${statusLabel(tx.status)}</span></div>
      <div class="transaction-detail-grid">
        <div><span>Customer</span><strong>${tx.customer}</strong></div><div><span>Email</span><strong>${tx.email}</strong></div>
        <div><span>Date &amp; time</span><strong>${dateLabel(tx.date)}</strong></div><div><span>Payment method</span><strong>${tx.method}</strong></div>
        <div><span>Payment ID</span><strong>${tx.id}</strong></div><div><span>Provider reference</span><strong>${tx.reference}</strong></div>
      </div></section>`;
    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.querySelector('.transaction-detail-close').addEventListener('click',close);
    overlay.addEventListener('click',event=>{if(event.target===overlay)close();});
    document.addEventListener('keydown',function esc(event){if(event.key==='Escape'){close();document.removeEventListener('keydown',esc);}});
  }

  function exportTransactions() {
    const rows = [['Payment ID','Customer','Email','Date','Method','Amount ZAR','Status','Provider reference']];
    transactions.forEach(tx=>rows.push([tx.id,tx.customer,tx.email,tx.date,tx.method,(tx.amount/100).toFixed(2),statusLabel(tx.status),tx.reference]));
    const csv = rows.map(row=>row.map(value=>'"'+String(value).replace(/"/g,'""')+'"').join(',')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));
    const anchor=document.createElement('a');anchor.href=url;anchor.download='shift-demo-transactions.csv';document.body.appendChild(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url);
    notify('Demo transaction report exported.');
  }


  const paymentLinks = [
    {id:'LNK-000103',title:'Website design deposit',description:'Deposit for website design project',reference:'WEB-DEP-103',amount:450000,amountType:'fixed',status:'active',created:'2026-11-28'},
    {id:'LNK-000102',title:'Brand identity package',description:'Brand identity design services',reference:'BRAND-102',amount:1250000,amountType:'fixed',status:'active',created:'2026-11-25'},
    {id:'LNK-000101',title:'Consultation session',description:'Customer chooses the consultation fee',reference:'CONSULT-101',amount:null,amountType:'customer',status:'paused',created:'2026-11-20'}
  ];
  const linkMoney = cents => cents == null ? 'Customer enters amount' : money(cents);
  const linkUrl = link => location.origin + '/pay/' + link.id.toLowerCase();
  const escapeHTML = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function renderPaymentLinks() {
    const search=document.getElementById('link-search').value.trim().toLowerCase();
    const status=document.getElementById('link-status-filter').value;
    const filtered=paymentLinks.filter(link=>(link.title+' '+link.id+' '+link.reference).toLowerCase().includes(search)&&(status==='all'||link.status===status));
    document.getElementById('payment-links-body').innerHTML=filtered.map(link=>`<tr>
      <td><span class="link-title-cell">${escapeHTML(link.title)}</span><span class="link-url-cell">${linkUrl(link)}</span></td>
      <td class="link-amount">${linkMoney(link.amount)}</td><td>${new Date(link.created+'T12:00:00').toLocaleDateString('en-ZA',{day:'2-digit',month:'short',year:'numeric'})}</td>
      <td><span class="link-status ${link.status}">${statusLabel(link.status)}</span></td>
      <td><div class="link-actions"><button class="link-action" data-link-action="copy" data-link-id="${link.id}">Copy</button><button class="link-action" data-link-action="toggle" data-link-id="${link.id}">${link.status==='active'?'Pause':'Activate'}</button><button class="link-action" data-link-action="delete" data-link-id="${link.id}">Delete</button></div></td></tr>`).join('');
    document.getElementById('links-empty').hidden=filtered.length!==0;
    document.querySelector('.links-table').style.display=filtered.length?'':'none';
    document.getElementById('links-count').textContent=filtered.length+(filtered.length===1?' link':' links');
    document.getElementById('links-total').textContent=paymentLinks.length;
    document.getElementById('links-active').textContent=paymentLinks.filter(link=>link.status==='active').length;
    document.getElementById('links-payments').textContent='0';
  }
  function openLinkModal() {
    document.getElementById('payment-link-form').reset();
    document.getElementById('fixed-amount-wrap').hidden=false;
    document.getElementById('link-amount').required=true;
    document.getElementById('amount-hint').textContent='The customer will pay this exact amount.';
    document.getElementById('link-modal').hidden=false;
    document.getElementById('link-title').focus();
  }
  function closeLinkModal(){document.getElementById('link-modal').hidden=true;}
  function createPaymentLink(event) {
    event.preventDefault();
    const form=event.currentTarget;
    const data=new FormData(form);
    const amountType=data.get('amount-type');
    const amount=amountType==='fixed'?Math.round(Number(data.get('amount'))*100):null;
    if(amountType==='fixed'&&(!Number.isFinite(amount)||amount<=0)){notify('Enter a valid amount greater than zero.');return;}
    const id='LNK-'+String(Date.now()).slice(-6);
    const slug=id.toLowerCase();
    paymentLinks.unshift({id,title:String(data.get('title')).trim(),description:String(data.get('description')||'').trim(),reference:String(data.get('reference')||'').trim(),amount,amountType,status:'active',created:new Date().toISOString().slice(0,10)});
    renderPaymentLinks();
    closeLinkModal();
    notify('Demo payment link created. Checkout is not live yet.');
    const created=paymentLinks[0];
    const url=linkUrl(created);
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(()=>notify('Demo link created and copied.')).catch(()=>{});}
  }
  async function handleLinkAction(event) {
    const button=event.target.closest('[data-link-action]');
    if(!button)return;
    const link=paymentLinks.find(item=>item.id===button.dataset.linkId);
    if(!link)return;
    if(button.dataset.linkAction==='copy'){
      try{await navigator.clipboard.writeText(linkUrl(link));notify('Demo link copied.');}
      catch{notify(linkUrl(link));}
    } else if(button.dataset.linkAction==='toggle'){
      link.status=link.status==='active'?'paused':'active';renderPaymentLinks();notify('Payment link '+(link.status==='active'?'activated':'paused')+'.');
    } else if(button.dataset.linkAction==='delete'){
      if(!confirm('Delete this demo payment link?'))return;
      paymentLinks.splice(paymentLinks.indexOf(link),1);renderPaymentLinks();notify('Demo payment link deleted.');
    }
  }


  const payouts = [
    {id:'PAY-000284',date:'2026-11-29',account:'•••• 4821',amount:875000,status:'processing'},
    {id:'PAY-000283',date:'2026-11-27',account:'•••• 4821',amount:1250000,status:'processing'},
    {id:'PAY-000282',date:'2026-11-24',account:'•••• 4821',amount:640000,status:'paid'},
    {id:'PAY-000281',date:'2026-11-20',account:'•••• 4821',amount:420000,status:'paid'},
    {id:'PAY-000280',date:'2026-11-16',account:'•••• 4821',amount:210000,status:'failed'}
  ];
  function renderPayouts(){
    const filter=document.getElementById('payout-status-filter').value;
    const rows=payouts.filter(item=>filter==='all'||item.status===filter);
    document.getElementById('payout-history-body').innerHTML=rows.map(item=>`<tr>
      <td><span class="payout-id">${item.id}</span><span class="payout-sub">Bank transfer</span></td>
      <td>${new Date(item.date+'T12:00:00').toLocaleDateString('en-ZA',{day:'2-digit',month:'short',year:'numeric'})}</td>
      <td>${item.account}</td><td class="amount-cell">${money(item.amount)}</td>
      <td><span class="payout-status ${item.status}">${statusLabel(item.status)}</span></td></tr>`).join('');
    document.getElementById('payouts-empty').hidden=rows.length!==0;
    document.querySelector('.payout-table').style.display=rows.length?'':'none';
  }
  function requestDemoPayout(){
    const field=document.getElementById('payout-amount');
    const amount=Math.round(Number(field.value)*100);
    if(!Number.isFinite(amount)||amount<5000){notify('Enter at least R 50.00.');return;}
    if(amount>2458000){notify('Amount exceeds the available demo balance.');return;}
    const id='PAY-'+String(Date.now()).slice(-6);
    payouts.unshift({id,date:new Date().toISOString().slice(0,10),account:'•••• 4821',amount,status:'processing'});
    field.value='';
    document.getElementById('payout-status-filter').value='all';
    renderPayouts();
    notify('Demo payout request added. No money was transferred.');
  }


  function renderAnalytics(){
    const days=Number(document.getElementById('analytics-range').value);
    const periodTx=transactions.filter(tx=>{const age=(new Date('2026-11-29T23:59:00')-new Date(tx.date.replace(' ','T')+':00'))/86400000;return age<days;});
    const successful=periodTx.filter(tx=>tx.status==='successful'),pending=periodTx.filter(tx=>tx.status==='pending'),failed=periodTx.filter(tx=>tx.status==='failed'),refunded=periodTx.filter(tx=>tx.status==='refunded');
    const sum=list=>list.reduce((total,tx)=>total+tx.amount,0),volume=sum(successful),attempts=periodTx.length;
    document.getElementById('analytics-period-caption').textContent='Last '+days+' days';document.getElementById('analytics-volume').textContent=money(volume);document.getElementById('analytics-count').textContent=successful.length.toLocaleString('en-ZA');document.getElementById('analytics-average').textContent=money(successful.length?Math.round(volume/successful.length):0);document.getElementById('analytics-success-rate').textContent=(attempts?Math.round(successful.length/attempts*100):0)+'%';document.getElementById('analytics-attempts').textContent=attempts+' payment attempts';document.getElementById('outcome-total').textContent=attempts;
    [['success',successful],['pending',pending],['failed',failed],['refunded',refunded]].forEach(([key,list])=>{document.getElementById('outcome-'+key+'-count').textContent=list.length;document.getElementById('outcome-'+key).style.width=(attempts?list.length/attempts*100:0)+'%';});
    const methods=['Card','Instant EFT','Payment link'];document.getElementById('analytics-method-list').innerHTML=methods.map(method=>{const value=sum(successful.filter(tx=>tx.method===method)),pct=volume?Math.round(value/volume*100):0;return '<div class="method-analytics-row"><div class="method-analytics-head"><span>'+method+'</span><strong>'+money(value)+' · '+pct+'%</strong></div><div class="method-analytics-track"><i style="width:'+pct+'%"></i></div></div>';}).join('');
    const amounts=successful.map(tx=>tx.amount);document.getElementById('analytics-highest').textContent=money(amounts.length?Math.max(...amounts):0);document.getElementById('analytics-lowest').textContent=money(amounts.length?Math.min(...amounts):0);document.getElementById('analytics-refunds').textContent=money(sum(refunded));document.getElementById('analytics-pending-value').textContent=money(sum(pending));
    const sorted=[...successful].sort((a,b)=>a.date.localeCompare(b.date)),points=sorted.length?sorted.map((tx,i)=>[i/(Math.max(1,sorted.length-1))*700,Math.max(8,180-(tx.amount/Math.max(1,...amounts))*155)]):[[0,180],[700,180]],line=points.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
    document.getElementById('analytics-volume-chart').innerHTML='<path class="analytics-area-path" d="'+line+' L700 190 L0 190Z"/><path class="analytics-line-path" d="'+line+'"/>';document.getElementById('analytics-x-start').textContent=days===7?'23 Nov':days===30?'30 Oct':'31 Aug';document.getElementById('analytics-x-end').textContent='29 Nov';
  }

  function switchView(view, updateAddress = true) {
    if (!['overview','transactions','payment-links','payouts','analytics','settings','developers'].includes(view)) {
      notify(labels[view][0] + ' is queued for the next build step.');
      document.getElementById('sidebar').classList.remove('open');
      return;
    }
    document.querySelectorAll('.nav-link').forEach(link=>link.classList.toggle('active',link.dataset.view===view));
    document.getElementById('breadcrumb-current').textContent=labels[view][0];
    document.getElementById('page-title').innerHTML=labels[view][0]+'<span>.</span>';
    document.getElementById('page-subtitle').textContent=labels[view][1];
    document.getElementById('overview-view').hidden=view!=='overview';
    document.getElementById('transactions-view').hidden=view!=='transactions';
    document.getElementById('payment-links-view').hidden=view!=='payment-links';
    document.getElementById('payouts-view').hidden=view!=='payouts';
    document.getElementById('analytics-view').hidden=view!=='analytics';
    document.getElementById('settings-view').hidden=view!=='settings';
    document.getElementById('developers-view').hidden=view!=='developers';
    document.getElementById('export-button').hidden=view!=='overview';
    document.getElementById('create-link-button').hidden=!['overview','payment-links'].includes(view);
    document.getElementById('sidebar').classList.remove('open');
    if(updateAddress && location.hash !== '#'+view) history.replaceState(null, '', '#'+view);
    if(view==='transactions')renderTransactions();
    if(view==='payment-links')renderPaymentLinks();
    if(view==='payouts')renderPayouts();
    if(view==='analytics')renderAnalytics();
  }

  document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>switchView(button.dataset.view)));
  window.addEventListener('hashchange',()=>switchView(location.hash.slice(1)||'overview',false));
  document.getElementById('create-link-button').addEventListener('click',openLinkModal);
  document.getElementById('request-payout').addEventListener('click',requestDemoPayout);
  document.getElementById('analytics-range').addEventListener('change',renderAnalytics);
  document.getElementById('payout-status-filter').addEventListener('change',renderPayouts);
  document.getElementById('edit-payout-account').addEventListener('click',()=>notify('Bank account management will be available during merchant onboarding.'));
  document.getElementById('new-payment-link').addEventListener('click',openLinkModal);
  document.getElementById('close-link-modal').addEventListener('click',closeLinkModal);
  document.getElementById('cancel-link').addEventListener('click',closeLinkModal);
  document.getElementById('link-modal').addEventListener('click',event=>{if(event.target.id==='link-modal')closeLinkModal();});
  document.getElementById('payment-link-form').addEventListener('submit',createPaymentLink);
  document.querySelectorAll('input[name="amount-type"]').forEach(input=>input.addEventListener('change',event=>{
    const fixed=event.target.value==='fixed';document.getElementById('fixed-amount-wrap').hidden=!fixed;document.getElementById('link-amount').required=fixed;document.getElementById('amount-hint').textContent=fixed?'The customer will pay this exact amount.':'The customer will enter the amount on the checkout page.';
  }));
  document.getElementById('link-search').addEventListener('input',renderPaymentLinks);
  document.getElementById('link-status-filter').addEventListener('change',renderPaymentLinks);
  document.getElementById('payment-links-body').addEventListener('click',handleLinkAction);
  document.getElementById('clear-link-filters').addEventListener('click',()=>{document.getElementById('link-search').value='';document.getElementById('link-status-filter').value='all';renderPaymentLinks();});
  document.getElementById('export-button').addEventListener('click',exportTransactions);
  const transactionsExport = document.getElementById('transactions-export');
  if (transactionsExport) transactionsExport.addEventListener('click',exportTransactions);
  document.getElementById('transaction-search').addEventListener('input',renderTransactions);
  document.getElementById('transaction-status').addEventListener('change',renderTransactions);
  document.getElementById('transaction-method').addEventListener('change',renderTransactions);
  document.getElementById('all-transactions-body').addEventListener('click',event=>{const button=event.target.closest('[data-transaction-id]');if(button)showTransaction(button.dataset.transactionId);});
  const clearTransactionFilters = document.getElementById('clear-transaction-filters');
  if (clearTransactionFilters) clearTransactionFilters.addEventListener('click',()=>{document.getElementById('transaction-search').value='';document.getElementById('transaction-status').value='all';document.getElementById('transaction-method').value='all';renderTransactions();});
  document.getElementById('dismiss-notice').addEventListener('click',()=>document.querySelector('.demo-notice').remove());
  document.getElementById('chart-range').addEventListener('change',event=>notify('Showing illustrative '+(event.target.value==='7'?'7 days':event.target.value==='30'?'30 days':'90 days')+' activity. Live reporting is not connected yet.'));


  // Settings preview: persist non-sensitive preferences in this browser only.
  const settingsStorageKey='shift-demo-settings-v1';
  function loadSettings(){
    try{return JSON.parse(localStorage.getItem(settingsStorageKey)||'{}');}catch{return {};}
  }
  function saveSettingsForm(form,key){
    const values=Object.fromEntries(new FormData(form).entries());
    const saved=loadSettings();saved[key]=values;localStorage.setItem(settingsStorageKey,JSON.stringify(saved));
    notify('Settings saved in this browser preview.');
  }
  function restoreSettings(){
    const saved=loadSettings();
    [['profile','profile-settings-form'],['business','business-settings-form']].forEach(([key,id])=>{
      const form=document.getElementById(id),values=saved[key]||{};
      Object.entries(values).forEach(([name,value])=>{const field=form.elements.namedItem(name);if(field)field.value=value;});
    });
    Object.entries(saved.notifications||{}).forEach(([name,value])=>{const field=document.querySelector('[data-settings-panel="notifications"] [name="'+name+'"]');if(field)field.checked=value==='true';});
  }
  document.querySelectorAll('[data-settings-tab]').forEach(button=>button.addEventListener('click',()=>{
    const tab=button.dataset.settingsTab;
    document.querySelectorAll('[data-settings-tab]').forEach(item=>item.classList.toggle('active',item===button));
    document.querySelectorAll('[data-settings-panel]').forEach(panel=>panel.hidden=panel.dataset.settingsPanel!==tab);
  }));
  document.getElementById('profile-settings-form').addEventListener('submit',event=>{event.preventDefault();saveSettingsForm(event.currentTarget,'profile');});
  document.getElementById('business-settings-form').addEventListener('submit',event=>{event.preventDefault();saveSettingsForm(event.currentTarget,'business');});
  document.getElementById('save-notifications').addEventListener('click',()=>{
    const values={};document.querySelectorAll('[data-settings-panel="notifications"] input[type="checkbox"]').forEach(field=>values[field.name]=String(field.checked));
    const saved=loadSettings();saved.notifications=values;localStorage.setItem(settingsStorageKey,JSON.stringify(saved));notify('Notification preferences saved.');
  });
  document.getElementById('security-password').addEventListener('click',()=>notify('Secure password management will be available when account authentication is connected.'));
  document.getElementById('security-api').addEventListener('click',()=>switchView('developers'));
  restoreSettings();


  // Developer tools are a local UI preview; no real credentials or webhook delivery.
  const developerStorageKey='shift-demo-developer-v1';
  const developerSamples={
    curl:'curl https://api.shift.example/v1/health \\\n  -H "Authorization: Bearer YOUR_SECRET_KEY"',
    node:'const response = await fetch("https://api.shift.example/v1/health", {\n  headers: { Authorization: "Bearer YOUR_SECRET_KEY" }\n});\nconst data = await response.json();\nconsole.log(data);'
  };
  function developerState(){try{return JSON.parse(localStorage.getItem(developerStorageKey)||'{"webhooks":[]}');}catch{return {webhooks:[]};}}
  function saveDeveloperState(state){localStorage.setItem(developerStorageKey,JSON.stringify(state));}
  function renderWebhooks(){
    const state=developerState(),list=document.getElementById('webhook-list');
    if(!state.webhooks.length){list.innerHTML='<div class="developer-empty"><strong>No webhook endpoints</strong><span>Add an HTTPS endpoint to prepare your integration. No events will be sent in preview mode.</span></div>';return;}
    list.innerHTML=state.webhooks.map(item=>'<div class="webhook-row"><div><strong>'+escapeHTML(item.description||'Webhook endpoint')+'</strong><span>'+escapeHTML(item.url)+'</span><small>Preview endpoint · Delivery inactive</small></div><button class="link-action" data-remove-webhook="'+item.id+'" type="button">Remove</button></div>').join('');
  }
  document.getElementById('create-api-key').addEventListener('click',()=>notify('Real API key generation is not available until secure server-side key management is implemented.'));
  document.querySelectorAll('[data-copy-demo]').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(button.dataset.copyDemo);notify('Sample placeholder copied. It cannot authenticate requests.');}catch{notify('Clipboard access is unavailable.');}}));
  document.querySelectorAll('[data-env]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.env==='live'){notify('Live credentials are not available yet.');return;}document.querySelectorAll('[data-env]').forEach(item=>item.classList.toggle('active',item===button));document.getElementById('developer-env-label').textContent='Test environment';}));
  document.getElementById('add-webhook').addEventListener('click',()=>{document.getElementById('webhook-form-wrap').hidden=false;document.getElementById('webhook-form').elements.url.focus();});
  document.getElementById('cancel-webhook').addEventListener('click',()=>{document.getElementById('webhook-form-wrap').hidden=true;document.getElementById('webhook-form').reset();});
  document.getElementById('webhook-form').addEventListener('submit',event=>{
    event.preventDefault();const form=event.currentTarget,url=form.elements.url.value.trim();
    if(!url.startsWith('https://')){notify('Webhook endpoints must use HTTPS.');return;}
    const state=developerState();state.webhooks.unshift({id:'wh_'+Date.now(),url,description:form.elements.description.value.trim()});saveDeveloperState(state);renderWebhooks();form.reset();document.getElementById('webhook-form-wrap').hidden=true;notify('Demo webhook endpoint saved locally. Delivery is not active.');
  });
  document.getElementById('webhook-list').addEventListener('click',event=>{const button=event.target.closest('[data-remove-webhook]');if(!button)return;const state=developerState();state.webhooks=state.webhooks.filter(item=>item.id!==button.dataset.removeWebhook);saveDeveloperState(state);renderWebhooks();notify('Demo endpoint removed.');});
  document.querySelectorAll('[data-code-tab]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-code-tab]').forEach(item=>item.classList.toggle('active',item===button));document.getElementById('developer-code-sample').textContent=developerSamples[button.dataset.codeTab];}));
  document.getElementById('copy-code-sample').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.getElementById('developer-code-sample').textContent);notify('Example copied. Remember: the URL is a placeholder.');}catch{notify('Clipboard access is unavailable.');}});
  renderWebhooks();

  // Restore the selected dashboard section when the page is refreshed or opened from a link.
  switchView(location.hash.slice(1) || 'overview', false);

  document.addEventListener('click',event=>{if(sidebar && sidebar.classList.contains('open')&&!sidebar.contains(event.target)&&!event.target.closest('#mobile-menu'))sidebar.classList.remove('open');});
})();
