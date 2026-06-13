document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.mega-nav-item');
  const dropdowns = document.querySelectorAll('.mega-dropdown');
  const detailPanel = document.getElementById('detailPanel');
  const detailContent = document.getElementById('detailContent');
  const detailClose = document.getElementById('detailClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  // Mega nav toggle
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const method = item.dataset.method;
      const dropdown = document.getElementById(`dropdown-${method}`);
      const isOpen = dropdown.classList.contains('open');

      dropdowns.forEach(d => d.classList.remove('open'));
      navItems.forEach(n => n.classList.remove('active'));

      if (!isOpen) {
        dropdown.classList.add('open');
        item.classList.add('active');
      }

      searchResults.classList.remove('open');
    });
  });

  // Workstream link clicks -> open detail panel
  document.querySelectorAll('.workstream-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const name = link.textContent.trim();
      openDetail(name);
    });
  });

  // Close detail panel
  detailClose.addEventListener('click', () => {
    detailPanel.classList.remove('open');
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      detailPanel.classList.remove('open');
    }
  });

  function openDetail(name) {
    const data = workstreamData[name];
    if (!data) return;

    const plan = projectPlans[name];
    const items = deliverables[name];
    const statusLabel = data.status === 'in-progress' ? 'In Progress' :
                        data.status === 'paused' ? 'Paused' :
                        'Launch in Q2';

    let html = `
      <div class="detail-category">${data.method} &bull; ${data.category}</div>
      <h2>${name}</h2>
      <span class="detail-status ${data.status}">${statusLabel}</span>
      <div class="detail-description">${data.description}</div>
      <div class="detail-meta">
        <div class="meta-row">
          <span class="meta-label">Sponsors</span>
          <span class="meta-value">${data.sponsors}</span>
        </div>
        <div class="meta-row">
          <span class="meta-label">Cross-Fxn</span>
          <span class="meta-value">${data.crossFxn}</span>
        </div>
      </div>
    `;

    if (plan) {
      html += `
        <div class="project-plan">
          <div class="plan-header">
            <span class="plan-badge">${plan.id}</span>
            <h3>${plan.title}</h3>
          </div>
          <div class="plan-objective">
            <strong>Objective:</strong> ${plan.objective}
          </div>
          <div class="plan-phases">
            <h4>Execution Phases</h4>
            <div class="phase-timeline">
              ${plan.phases.map((p, i) => `
                <div class="phase-item">
                  <div class="phase-marker">${i + 1}</div>
                  <div class="phase-detail">
                    <div class="phase-timing">${p.timing}</div>
                    <div class="phase-name">${p.phase}</div>
                    <div class="phase-activities">${p.activities}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="plan-global">
            <h4>Global Considerations</h4>
            <p>${plan.globalConsiderations}</p>
          </div>
          <div class="plan-metrics">
            <h4>Success Metrics</h4>
            <ul>
              ${plan.metrics.map(m => `<li>${m}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    }

    if (items && items.length > 0) {
      html += `
        <div class="deliverables-section">
          <h3>Activities & Content Deliverables</h3>
          <div class="deliverable-grid" id="deliverableGrid">
            ${items.map(item => `
              <div class="deliverable-card" data-deliverable-id="${item.id}">
                <div class="card-icon ${item.icon}">${getIcon(item.icon)}</div>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="card-type">${item.type}</div>
              </div>
            `).join('')}
          </div>
          <div id="deliverableDetail"></div>
        </div>
      `;
    }

    detailContent.innerHTML = html;
    detailPanel.classList.add('open');
    detailPanel.scrollTop = 0;

    // Close dropdowns
    dropdowns.forEach(d => d.classList.remove('open'));
    navItems.forEach(n => n.classList.remove('active'));

    // Bind deliverable card clicks
    if (items && items.length > 0) {
      detailContent.querySelectorAll('.deliverable-card').forEach(card => {
        card.addEventListener('click', () => {
          const id = card.dataset.deliverableId;
          const item = items.find(i => i.id === id);
          if (item) openDeliverable(item);
        });
      });
    }
  }

  function openDeliverable(item) {
    const detailDiv = document.getElementById('deliverableDetail');
    const grid = document.getElementById('deliverableGrid');

    grid.style.display = 'none';

    let html = `
      <div class="deliverable-detail">
        <button class="deliverable-back-btn" id="deliverableBack">&larr; Back to deliverables</button>
        <h4>${item.title}</h4>
        ${item.content.sections.map(section => `
          <div class="detail-section">
            <h5>${section.heading}</h5>
            ${section.body}
          </div>
        `).join('')}
      </div>
    `;

    detailDiv.innerHTML = html;

    document.getElementById('deliverableBack').addEventListener('click', () => {
      grid.style.display = 'grid';
      detailDiv.innerHTML = '';
    });
  }

  function getIcon(type) {
    switch(type) {
      case 'template': return '📄';
      case 'form': return '📋';
      case 'rubric': return '📊';
      case 'dashboard': return '📈';
      case 'playbook': return '📘';
      default: return '📁';
    }
  }

  // Resource tabs
  document.querySelectorAll('.resource-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.resource-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.resource-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`resource-${tab.dataset.resource}`).classList.add('active');
    });
  });

  // Search
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    if (query.length < 2) {
      searchResults.classList.remove('open');
      return;
    }

    const workstreamMatches = Object.entries(workstreamData).filter(([name, data]) => {
      return name.toLowerCase().includes(query) ||
             data.category.toLowerCase().includes(query) ||
             data.sponsors.toLowerCase().includes(query) ||
             data.description.toLowerCase().includes(query) ||
             data.method.toLowerCase().includes(query);
    });

    const resourceMatches = Object.entries(resourceData).filter(([key, data]) => {
      const searchable = [
        data.title,
        data.subtitle || '',
        data.description,
        data.owner || '',
        data.repo || '',
        ...data.sections.map(s => s.heading)
      ].join(' ').toLowerCase();
      return searchable.includes(query);
    });

    const totalMatches = workstreamMatches.length + resourceMatches.length;

    if (totalMatches === 0) {
      searchResults.innerHTML = '<h3>No results found</h3>';
      searchResults.classList.add('open');
      return;
    }

    dropdowns.forEach(d => d.classList.remove('open'));
    navItems.forEach(n => n.classList.remove('active'));

    let html = `<h3>${totalMatches} result${totalMatches > 1 ? 's' : ''}</h3>`;

    html += workstreamMatches.map(([name, data]) => `
      <div class="search-result-item" data-name="${name}" data-type="workstream">
        <span class="result-dot" style="background: ${data.status === 'in-progress' ? '#22c55e' : data.status === 'paused' ? '#eab308' : '#8b5cf6'}"></span>
        <span class="result-name">${name}</span>
        <span class="result-meta">${data.category}</span>
      </div>
    `).join('');

    html += resourceMatches.map(([key, data]) => `
      <div class="search-result-item" data-resource-key="${key}" data-type="resource">
        <span class="result-dot" style="background: #4a90d9"></span>
        <span class="result-name">${data.title}</span>
        <span class="result-meta">Resource</span>
      </div>
    `).join('');

    searchResults.innerHTML = html;
    searchResults.classList.add('open');

    searchResults.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        if (item.dataset.type === 'resource') {
          const resource = resourceData[item.dataset.resourceKey];
          if (resource) openResourceDetail(resource);
        } else {
          openDetail(item.dataset.name);
        }
        searchResults.classList.remove('open');
        searchInput.value = '';
      });
    });
  });

  // Resource link clicks -> open resource detail
  document.querySelectorAll('.resource-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const key = link.dataset.resourceItem;
      if (key && resourceData[key]) {
        openResourceDetail(resourceData[key]);
      }
    });
  });

  function openResourceDetail(resource) {
    let html = `
      <div class="detail-category">Resources &bull; AI</div>
      <h2>${resource.title}</h2>
      ${resource.subtitle ? `<span class="detail-status in-progress">${resource.subtitle}</span>` : ''}
      <div class="detail-description">${resource.description}</div>
      ${resource.owner ? `
      <div class="detail-meta">
        ${resource.owner ? `<div class="meta-row"><span class="meta-label">Owner</span><span class="meta-value">${resource.owner}</span></div>` : ''}
        ${resource.repo ? `<div class="meta-row"><span class="meta-label">Repository</span><span class="meta-value">${resource.repo}</span></div>` : ''}
        ${resource.skillCount ? `<div class="meta-row"><span class="meta-label">Skills</span><span class="meta-value">${resource.skillCount} skills</span></div>` : ''}
      </div>` : ''}
      <div class="deliverables-section">
        <div class="deliverable-detail" style="margin-top:0;">
          ${resource.sections.map(section => `
            <div class="detail-section">
              <h5>${section.heading}</h5>
              ${section.body}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    detailContent.innerHTML = html;
    detailPanel.classList.add('open');
    detailPanel.scrollTop = 0;

    dropdowns.forEach(d => d.classList.remove('open'));
    navItems.forEach(n => n.classList.remove('active'));
  }

  // Click outside to close dropdown
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.mega-nav') && !e.target.closest('.mega-dropdown')) {
      dropdowns.forEach(d => d.classList.remove('open'));
      navItems.forEach(n => n.classList.remove('active'));
    }
  });
});
