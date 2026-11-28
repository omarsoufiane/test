/**
 * Simple module providing a pledge utility.
 *
 * @param {number} amount - The amount to pledge. Must be a positive number.
 * @returns {string} Confirmation message of the pledge.
 * @throws {Error} If the amount is not a positive number.
 */
function pledge(amount) {
  if (typeof amount !== 'number' || amount <= 0) {
    throw new Error('Invalid amount');
  }
  return `Pledged $${amount}`;
}

// Export the pledge function for external use.
module.exports = {
  pledge,
};
