// Shift merchant dashboard interactions. All displayed figures are sample data.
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
    transactions: ['Transactions', 'Review and manage your payment activity.'],
    'payment-links': ['Payment links', 'Create and manage links to collect payments.'],
    payouts: ['Payouts', 'Track payouts and settlement activity.'],
    analytics: ['Analytics', 'Understand your payment performance.'],
    settings: ['Settings', 'Manage your merchant profile and preferences.'],
    developers: ['Developers', 'Manage API credentials and integration tools.']
  };

  document.querySelectorAll('[data-view]').forEach(button => {
    button.addEventListener('click', () => {
      const view = button.dataset.view;
      if (view !== 'overview') {
        notify(labels[view][0] + ' is queued for the next build step.');
        document.getElementById('sidebar').classList.remove('open');
        return;
      }
      document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.view === view));
    });
  });

  document.getElementById('create-link-button').addEventListener('click', () => {
    notify('Payment link creation will be added in the Payment Links module.');
  });

  document.getElementById('export-button').addEventListener('click', () => {
    const rows = [
      ['Payment ID', 'Customer', 'Date', 'Method', 'Amount (ZAR)', 'Status'],
      ['SHF-008421', 'Thando M.', '2026-11-29 14:32', 'Card', '1250.00', 'Successful'],
      ['SHF-008420', 'Noluthando K.', '2026-11-29 13:58', 'Instant EFT', '840.00', 'Successful'],
      ['SHF-008419', 'Lwazi M.', '2026-11-29 12:41', 'Card', '2400.00', 'Pending'],
      ['SHF-008418', 'Zanele A.', '2026-11-29 11:16', 'Card', '560.00', 'Successful'],
      ['SHF-008417', 'Bongani M.', '2026-11-28 17:05', 'Instant EFT', '1100.00', 'Failed']
    ];
    const csv = rows.map(row => row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'shift-demo-transactions.csv';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    notify('Sample transaction report exported.');
  });

  document.getElementById('dismiss-notice').addEventListener('click', () => {
    document.querySelector('.demo-notice').remove();
  });

  document.getElementById('chart-range').addEventListener('change', event => {
    const range = event.target.value;
    const period = range === '7' ? '7 days' : range === '30' ? '30 days' : '90 days';
    notify('Showing illustrative ' + period + ' activity. Live reporting is not connected yet.');
  });

  document.getElementById('mobile-menu').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  document.addEventListener('click', event => {
    const sidebar = document.getElementById('sidebar');
    if (sidebar.classList.contains('open') && !sidebar.contains(event.target) && !event.target.closest('#mobile-menu')) {
      sidebar.classList.remove('open');
    }
  });
})();
