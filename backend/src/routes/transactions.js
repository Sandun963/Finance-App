const express = require('express');
const router  = express.Router();
const auth    = require('../middleware/auth');
const ctrl    = require('../controllers/transactionsController');

router.get('/',       auth, ctrl.getTransactions);
router.post('/',      auth, ctrl.addTransaction);
router.put('/:id',    auth, ctrl.updateTransaction);
router.delete('/:id', auth, ctrl.deleteTransaction);

module.exports = router;