import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import useAuth from '../../Hooks/useAuth';
import Swal from 'sweetalert2';

const PaymentForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [errMsg, seterrMsg] = useState('')
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();
    const navigate = useNavigate();


    const { data: cls = {}, isPending } = useQuery({
        queryKey: ['classes', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/my-class/${id}`);
            return res.data;
        }
    })


    if (isPending) {
        return <Loading></Loading>
    }

    console.log(cls);
    const price = cls.price
    const priceInCent = price * 100;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) {
            return;
        }
        const card = elements.getElement(CardElement);

        if (!card) {
            return;
        }

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card
        })

        if (error) {
            seterrMsg(error.message)
        }
        else {
            seterrMsg('')
        }


        // create payment intent
        const res = await axiosSecure.post('/create-payment-intent', {
            priceInCent,
            classID: id
        })

        const clientSecret = res.data.clientSecret;

        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
                billing_details: {
                    name: user.displayName,
                    email: user.email
                }
            },
        });

        if (result.error) {
            seterrMsg(result.error.message);
        } else {
            seterrMsg('')
            // console.log('Payment successful:', result.paymentIntent);
            const transactionId = result.paymentIntent.id;
            const paymentData = {
                classId: id,
                email: user.email,
                amount: price,
                transactionId: result.paymentIntent.id,
                paymentMethod: result.paymentIntent.payment_method_types
            }

            const paymentRes = await axiosSecure.post('/payments', paymentData)
            if (paymentRes.data.paymentInserted) {
                console.log("done payment");
                Swal.fire({
                    icon: 'success',
                    title: 'Payment Successful!!',
                    html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
                    confirmButtonText: "Go to My Classes"
                }).then((result) => {
                    if (result.isConfirmed) {
                        navigate('/dashboard/enrolledClasses');
                    }
                });

            }
        }
    };




    return (
        <div>
            <form onSubmit={handleSubmit} className='space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-md mx-auto'>
                <CardElement className='p-2 border rounded'>

                </CardElement>
                <button type='submit'
                    disabled={!stripe}
                    className='btn btn-primary'
                >
                    Pay ${price}
                </button>
                {
                    errMsg && <p className='text-red-500 '>{errMsg}</p>
                }
            </form>
        </div>
    );
};

export default PaymentForm;