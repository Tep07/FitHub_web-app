const { AuditLog } = require('../models');

const ORDER_STATUSES = ['pending', 'confirmed', 'preparing', 'packing', 'shipped', 'delivered', 'cancelled'];
const TERMINAL_STATUSES = ['delivered', 'cancelled'];
const STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  packing: 'Packing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

function getAllowedStatuses() {
  return ORDER_STATUSES;
}

function normalizeStatus(status) {
  return String(status || '').toLowerCase().replace('processing', 'pending');
}

function isTerminalStatus(status) {
  return TERMINAL_STATUSES.includes(normalizeStatus(status));
}

function getStatusLabel(status) {
  return STATUS_LABELS[normalizeStatus(status)] || status;
}

function isValidTransition(currentStatus, nextStatus) {
  const normalizedCurrent = normalizeStatus(currentStatus);
  const normalizedNext = normalizeStatus(nextStatus);

  if (!normalizedCurrent || !normalizedNext) {
    return false;
  }

  if (isTerminalStatus(normalizedCurrent)) {
    return false;
  }

  if (normalizedNext === 'cancelled') {
    return normalizedCurrent === 'pending';
  }

  const flow = ['pending', 'confirmed', 'preparing', 'packing', 'shipped', 'delivered'];
  const currentIndex = flow.indexOf(normalizedCurrent);
  const nextIndex = flow.indexOf(normalizedNext);

  return currentIndex !== -1 && nextIndex === currentIndex + 1;
}

async function rejectDeliveredOrderChange(req, orderId, reason) {
  const actor = req.user?.email || req.user?.first_name || req.user?.username || 'Unknown user';
  await AuditLog.create({
    user: actor,
    action: 'order_status_update_attempt',
    order_id: orderId,
    result: 'Rejected',
    details: reason
  });
}

module.exports = {
  ORDER_STATUSES,
  TERMINAL_STATUSES,
  STATUS_LABELS,
  getAllowedStatuses,
  getStatusLabel,
  normalizeStatus,
  isValidTransition,
  isTerminalStatus,
  rejectDeliveredOrderChange
};
