const express = require('express');
const router  = express.Router();
const auth    = require('../middleware/auth');
const ctrl    = require('../controllers/categoriesController');

router.get('/',     auth, ctrl.getCategories);
router.post('/',    auth, ctrl.addCategory);
router.put('/:id',  auth, ctrl.updateCategory);
router.delete('/:id', auth, ctrl.deleteCategory);

module.exports = router;