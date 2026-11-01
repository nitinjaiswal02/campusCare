const Counter = require("../models/Counter");

/**
 * Atomically increments the ticket counter and returns a unique ticket
 * number in the format CC-1001, CC-1002, ...
 */
async function generateTicketNumber() {
  const counter = await Counter.findByIdAndUpdate(
    "issueTicket",
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return `CC-${counter.seq}`;
}

module.exports = { generateTicketNumber };
