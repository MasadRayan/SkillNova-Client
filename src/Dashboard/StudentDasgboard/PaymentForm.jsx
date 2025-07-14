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
        <div className="max-w-md w-full mx-auto space-y-6 mt-10">

            {/* Class Info Card */}
            <div className="p-4 rounded-xl shadow-md bg-base-200 w-full">
                <h2 className="text-xl font-bold mb-2">{cls.title}</h2>
                <p className="text-sm mb-1"><span className="font-semibold">Instructor:</span> {cls.name}</p>
                <p className="text-sm mb-1"><span className="font-semibold">Category:</span> {cls.category}</p>
                <p className="text-sm"><span className="font-semibold">Price:</span> ${cls.price}</p>
            </div>

            {/* Payment Card Form */}
            <form onSubmit={handleSubmit}>
                <div className="p-6 rounded-xl shadow-lg bg-gradient-to-br from-gray-900 to-black text-white space-y-6 w-full">
                    <div className="flex justify-between items-center">
                        <div className='flex items-center gap-2'>
                            <div className="text-sm font-semibold"> BANK</div>
                            <div className="flex relative mt-1">
                                <div className="w-6 h-6 bg-red-600 rounded-full"></div>
                                <div className="w-6 h-6 absolute left-4 bg-yellow-400 rounded-full"></div>
                            </div>
                        </div>
                        <div className="text-2xl font-bold">VISA</div>
                    </div>

                    <CardElement
                        options={{
                            style: {
                                base: {
                                    color: "#fff",
                                    fontSize: "18px",
                                    iconColor: "#fff",
                                    "::placeholder": { color: "#bbb" }
                                },
                                invalid: { color: "#ff4d4f" }
                            }
                        }}
                        className="p-3 border border-gray-700 rounded-lg bg-transparent"
                    />

                    <div className="flex justify-between text-sm mt-2">
                        <div>{user.displayName}</div>
                    </div>

                    <button
                        disabled={!stripe}
                        className="btn w-full bg-gradient-to-r from-red-500 to-yellow-300 mt-4"
                    >
                        Pay ${price}
                    </button>
                    {errMsg && <p className="text-red-500 mt-2">{errMsg}</p>}
                </div>
            </form>
        </div>

    );
};

export default PaymentForm;