const express = require('express');
const router = express.Router();
const controlador = require('../controladores/discosControlador');

router.get('/', controlador.listarTodos);
router.get('/:id', controlador.buscarPorId);
router.post('/', controlador.criar);
router.put('/:id', controlador.atualizar);
router.delete('/:id', controlador.deletar);

module.exports = router;
