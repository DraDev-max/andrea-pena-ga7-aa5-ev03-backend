import { Router } from 'express';
import {
  listarCategorias,
  obtenerCategoria,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria,
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
  listarCarrito,
  obtenerCarritoItem,
  crearCarritoItem,
  actualizarCarritoItem,
  eliminarCarritoItem,
  vaciarCarrito,
  listarPedidos,
  obtenerPedido,
  crearPedido,
  actualizarPedido,
  eliminarPedido
} from '../controllers/controller.catalogo.js';

const router = Router();

router.get('/categorias', listarCategorias);
router.get('/categorias/:id', obtenerCategoria);
router.post('/categorias', crearCategoria);
router.put('/categorias/:id', actualizarCategoria);
router.delete('/categorias/:id', eliminarCategoria);

router.get('/productos', listarProductos);
router.get('/productos/:id', obtenerProducto);
router.post('/productos', crearProducto);
router.put('/productos/:id', actualizarProducto);
router.delete('/productos/:id', eliminarProducto);

router.get('/carrito', listarCarrito);
router.get('/carrito/:id', obtenerCarritoItem);
router.post('/carrito', crearCarritoItem);
router.put('/carrito/:id', actualizarCarritoItem);
router.delete('/carrito/:id', eliminarCarritoItem);
router.delete('/carrito', vaciarCarrito);

router.get('/pedidos', listarPedidos);
router.get('/pedidos/:id', obtenerPedido);
router.post('/pedidos', crearPedido);
router.put('/pedidos/:id', actualizarPedido);
router.delete('/pedidos/:id', eliminarPedido);

export default router;
