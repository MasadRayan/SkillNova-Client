import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../Loading/Loading';
import axios from 'axios';

const ClassUpdate = () => {
     useEffect(() => {
            document.title = "Update Details";
        }, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [profilePic, setProfilePic] = useState('');
    const { register, handleSubmit, reset } = useForm();

    useEffect(() => {
        const fetchClass = async () => {
            try {
                const res = await axiosSecure.get(`/my-class/${id}`);
                const data = res.data;
                reset(data);
                setProfilePic(data.image);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching class:", err);
            }
        };
        fetchClass();
    }, [id, axiosSecure, reset]);

    const handleImageUpload = async (e) => {
        const image = e.target.files[0];

        if (!image) return;

        const formData = new FormData();
        formData.append('file', image);
        formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
        formData.append('cloud_name', import.meta.env.VITE_CLOUDINARY_CLOUD_NAME);

        try {
            const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
                formData
            );

            console.log('Uploaded image URL:', res.data.secure_url);
            setProfilePic(res.data.secure_url);
        } catch (error) {
            console.error("Cloudinary upload failed:", error);
        }
    };

    const onSubmit = async (data) => {
        data.image = profilePic;
        data.teacherPhoto = user.photoURL;
        delete data._id;
        data.updatedAt = new Date();

        try {
            const res = await axiosSecure.patch(`/myClass/${id}`, data);
            if (res.data.modifiedCount > 0) {
                Swal.fire("Updated!", "Class has been updated successfully.", "success");
                navigate('/dashboard/myClasses');
            }
        } catch (err) {
            console.error("Update error:", err);
            Swal.fire("Error", "Could not update class.", "error");
        }
    };

    if (loading) return <Loading />;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl mx-auto p-6 bg-base-200 rounded-xl shadow-xl mt-10"
        >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
                Update <span className="text-[#07A698]">Class</span>
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-4">
                    <input {...register('title', { required: true })}
                        placeholder="Class Title"
                        className="input input-bordered w-full" />

                    <input {...register('name')}
                        defaultValue={user?.displayName}
                        readOnly
                        className="input input-bordered w-full" />

                    <input {...register('email')}
                        defaultValue={user?.email}
                        readOnly
                        className="input input-bordered w-full" />

                    <input {...register('price', { required: true })}
                        type="number"
                        placeholder="Price"
                        className="input input-bordered w-full" />

                    <input {...register('category', { required: true })}
                        placeholder="Category"
                        className="input input-bordered w-full" />
                </div>

                <div className="flex flex-col gap-4">
                    <textarea {...register('description', { required: true })}
                        placeholder="Description"
                        className="textarea textarea-bordered w-full h-32" />

                    <input type="file"
                        onChange={handleImageUpload}
                        className="file-input file-input-bordered w-full" />

                    {profilePic && (
                        <img src={profilePic}
                            alt="Uploaded"
                            className="w-full h-48 object-cover rounded-lg mt-2" />
                    )}
                </div>

                <div className="md:col-span-2">
                    <button type="submit"
                        className="btn w-full bg-[#07A698] hover:bg-[#068a82] text-white">
                        Update Class
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default ClassUpdate;
