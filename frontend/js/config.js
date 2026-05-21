'use strict';

const CONFIG = {
  API_URL: 'http://localhost:3000/api',
  WS_URL: 'ws://localhost:3000',
  APP_NAME: 'Don Abraham',
  VERSION: '1.0.0',
};

function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toastContainer');

  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${icons[type] || '🔔'}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, duration);
}

async function apiRequest(endpoint, method = 'GET', data = null, auth = false) {
  const headers = {
    'Content-Type': 'application/json'
  };

  if (auth) {
    const token = localStorage.getItem('da_token');

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const options = {
    method,
    headers
  };

  if (data && method !== 'GET') {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${CONFIG.API_URL}${endpoint}`, options);

    let json = {};

    try {
      json = await response.json();
    } catch (e) {
      json = {};
    }

    if (!response.ok) {
      throw new Error(json.error || `Error ${response.status}`);
    }

    return json;

  } catch (error) {
    console.error('Error en apiRequest:', error);
    throw error;
  }
}

function formatMXN(amount) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(Number(amount || 0));
}

function formatDate(dateStr) {
  return new Intl.DateTimeFormat('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dateStr));
}

function getCategoryEmoji(categoriaId) {
  const map = {
    1: '🍔',
    2: '🌭',
    3: '🍟',
    4: '⭐'
  };

  return map[categoriaId] || '🍽️';
}

function getEstadoLabel(estado) {
  const labels = {
    pendiente: 'Pendiente',
    en_preparacion: 'En Preparación',
    lista: 'Lista',
    entregada: 'Entregada',
    cancelada: 'Cancelada'
  };

  return labels[estado] || estado;
}

window.CONFIG = CONFIG;
window.showToast = showToast;
window.apiRequest = apiRequest;
window.formatMXN = formatMXN;
window.formatDate = formatDate;
window.getCategoryEmoji = getCategoryEmoji;
window.getEstadoLabel = getEstadoLabel;