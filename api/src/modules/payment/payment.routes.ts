import { randomUUID } from "node:crypto";
import { Router } from "express";
import { ObjectId } from "mongodb";
import paymentController from "./payment.controller.ts";
import bookingRepository from "../booking/booking.repository.ts";
import trainService from "../train/train.service.ts";
import SSLCommerzPayment from 'sslcommerz-lts';
import 'dotenv/config';

export const paymentRouter = Router();

paymentRouter.get('/', paymentController.getAllPayments)

const getSSLCz = () => {
    const sslcz = new SSLCommerzPayment(
        process.env.SSLCOMMERZ_STORE_ID,
        process.env.SSLCOMMERZ_STORE_PASS,
        process.env.SSLCOMMERZ_STORE_IS_LIVE === 'true');

    return sslcz;
}

paymentRouter.post('/init', async (req, res) => {
    console.log('Payment init request body:', req.body);

    const bookingId = req.body?.bookingId;
    if (typeof bookingId !== 'string' || !ObjectId.isValid(bookingId)) {
        res.status(400).send({ success: false, message: 'A valid bookingId is required.' });
        return;
    }

    const booking = await bookingRepository.findById(new ObjectId(bookingId));
    if (!booking) {
        res.status(404).send({ success: false, message: 'Booking not found.' });
        return;
    }

    const train = await trainService.loadTrainById(booking.trainId.toHexString());
    if (!train) {
        res.status(404).send({ success: false, message: 'Train not found.' });
        return;
    }

    const totalAmount = (train.fare.amountMinor * booking.quantity) / 100;

    const data = {
        total_amount: totalAmount,
        currency: 'BDT',
        tran_id: `txn_${randomUUID()}`, // unique for each api call
        success_url: `${process.env.SERVER_HOST_URL}/api/v1/payments/success`,
        fail_url: `${process.env.SERVER_HOST_URL}/api/v1/payments/failure`,
        cancel_url: 'http://localhost:3000/cancel',
        ipn_url: 'http://localhost:3000/ipn',
        shipping_method: 'Courier',
        product_name: 'Computer.',
        product_category: 'Electronic',
        product_profile: 'general',
        cus_name: 'Customer Name',
        cus_email: 'customer@example.com',
        cus_add1: 'Dhaka',
        cus_add2: 'Dhaka',
        cus_city: 'Dhaka',
        cus_state: 'Dhaka',
        cus_postcode: '1000',
        cus_country: 'Bangladesh',
        cus_phone: '01711111111',
        cus_fax: '01711111111',
        ship_name: 'Customer Name',
        ship_add1: 'Dhaka',
        ship_add2: 'Dhaka',
        ship_city: 'Dhaka',
        ship_state: 'Dhaka',
        ship_postcode: 1000,
        ship_country: 'Bangladesh',
    };



    getSSLCz().init(data).then(apiResponse => {
        // Redirect the user to payment gateway
        let GatewayPageURL = apiResponse.GatewayPageURL
        res.send({
            success: true,
            url: GatewayPageURL,
        })
        console.log('Redirecting to: ', GatewayPageURL)
    });

})

// 

paymentRouter.post('/success', async(req, res) => {
    // console.log('success on server body', req.body);
    const { tran_id, val_id } = req.body;

    const validationData = {
        val_id
    }

    const validationRes = await getSSLCz().validate(validationData);

    console.log('after validation', validationRes)

    if(validationRes.status === 'VALID' || validationRes.status === 'VALIDATED'){
        // payment status update
    }

    res.redirect(`${process.env.CLIENT_HOST_URL}/payment/success`)
})