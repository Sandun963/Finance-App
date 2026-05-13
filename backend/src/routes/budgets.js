const express = require('express');
const router  = express.Router();
const auth    = require('../middleware/auth');
const ctrl    = require('../controllers/budgetsController');

router.get('/',       auth, ctrl.getBudgets);
router.post('/',      auth, ctrl.addBudget);
router.put('/:id',    auth, ctrl.updateBudget);
router.delete('/:id', auth, ctrl.deleteBudget);

module.exports = router;