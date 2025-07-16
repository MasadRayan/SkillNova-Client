import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { PDFDownloadLink } from "@react-pdf/renderer";
import Loading from "../../Components/Loading/Loading";
import InvoicePDF from "./InvoicePDF";
import { ScrollRestoration } from "react-router";

const PaymentHistory = () => {
    useEffect(() => {
  document.title = "Payment History";
}, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: payments = [], isLoading } = useQuery({
        queryKey: ["paymentHistory", user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/payment-history/${user.email}`);
            return res.data;
        }
    });

    if (isLoading) return <Loading />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8 text-[#07A698]">Your Payment History</h1>

            <div className="overflow-x-auto shadow rounded-lg">
                <table className="table w-full">
                    <thead className="bg-[#07A698] text-white">
                        <tr>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Price</th>
                            <th>Transaction ID</th>
                            <th>Student Email</th>
                            <th>Teacher Email</th>
                            <th>Invoice</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map((payment) => (
                            <tr key={payment._id}>
                                <td>
                                    <img
                                        src={payment.classInfo?.image}
                                        alt={payment.classInfo?.title}
                                        className="w-16 h-16 rounded object-cover"
                                    />
                                </td>
                                <td>{payment.classInfo?.title}</td>
                                <td>${payment.amount}</td>
                                <td className="text-xs">{payment.transactionId}</td>
                                <td className="text-xs">{payment.email}</td>
                                <td className="text-xs">{payment.classInfo?.email}</td>
                                <td>
                                    <PDFDownloadLink
                                        document={<InvoicePDF payment={payment} />}
                                        fileName={`invoice_${payment.transactionId}.pdf`}
                                        className="btn btn-sm bg-[#07A698] hover:bg-[#06887b] text-white"
                                    >
                                        {({ loading }) => loading ? "Loading..." : "Download"}
                                    </PDFDownloadLink>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default PaymentHistory;
