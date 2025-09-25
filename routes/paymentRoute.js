const express = require('express');
const paymentController = require('../controller/paymentController');
const paymentRoute = express.Router();


paymentRoute.get('/',paymentController.loadProducts);
paymentRoute.post('/createOrder',paymentController.createOrder);


module.exports = paymentRoute;