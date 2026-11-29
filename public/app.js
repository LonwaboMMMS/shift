// Shift merchant dashboard and transaction workspace. All records are illustrative demo data.
(() => {
  const toast = document.getElementById('toast');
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

  function switchView(view) {
    if (view !== 'overview' && view !== 'transactions') {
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
    document.getElementById('export-button').hidden=view!=='overview';
    document.getElementById('create-link-button').hidden=view!=='overview';
    document.getElementById('sidebar').classList.remove('open');
    if(view==='transactions')renderTransactions();
  }

  document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>switchView(button.dataset.view)));
  document.getElementById('create-link-button').addEventListener('click',()=>notify('Payment link creation will be added in the Payment Links module.'));
  document.getElementById('export-button').addEventListener('click',exportTransactions);
  document.getElementById('transactions-export').addEventListener('click',exportTransactions);
  document.getElementById('transaction-search').addEventListener('input',renderTransactions);
  document.getElementById('transaction-status').addEventListener('change',renderTransactions);
  document.getElementById('transaction-method').addEventListener('change',renderTransactions);
  document.getElementById('all-transactions-body').addEventListener('click',event=>{const button=event.target.closest('[data-transaction-id]');if(button)showTransaction(button.dataset.transactionId);});
  document.getElementById('clear-transaction-filters').addEventListener('click',()=>{document.getElementById('transaction-search').value='';document.getElementById('transaction-status').value='all';document.getElementById('transaction-method').value='all';renderTransactions();});
  document.getElementById('dismiss-notice').addEventListener('click',()=>document.querySelector('.demo-notice').remove());
  document.getElementById('chart-range').addEventListener('change',event=>notify('Showing illustrative '+(event.target.value==='7'?'7 days':event.target.value==='30'?'30 days':'90 days')+' activity. Live reporting is not connected yet.'));
  document.getElementById('mobile-menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
  document.addEventListener('click',event=>{const sidebar=document.getElementById('sidebar');if(sidebar.classList.contains('open')&&!sidebar.contains(event.target)&&!event.target.closest('#mobile-menu'))sidebar.classList.remove('open');});
})();
