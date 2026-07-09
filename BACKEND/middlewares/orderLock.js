const { Order } = require('../models');
const { isTerminalStatus, rejectDeliveredOrderChange } = require('../services/orderStatusService');

async function ensureOrderNotDelivered(req, res, next) {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const currentStatus = (order.status || '').toLowerCase();
    if (isTerminalStatus(currentStatus)) {
      await rejectDeliveredOrderChange(req, id, `Attempted to update a terminal order with status ${currentStatus}.`);
      return res.status(400).json({
        success: false,
        message: 'Delivered or cancelled orders cannot be modified.'
      });
    }

    req.order = order;
    next();
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = { ensureOrderNotDelivered };
