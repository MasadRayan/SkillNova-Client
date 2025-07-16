import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useNavigate } from 'react-router';
import axios from 'axios';

const AddClasses = () => {
    useEffect(() => {
        document.title = "Add Classes";
    }, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const navigate = useNavigate();
    const { register, handleSubmit, reset } = useForm();
    const [imageUrl, setImageUrl] = useState('');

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
            setImageUrl(res.data.secure_url);
        } catch (error) {
            console.error("Cloudinary upload failed:", error);
        }
    };
    // 📝 mutation to post class data
    const mutation = useMutation({
        mutationFn: async (classData) => {
            const res = await axiosSecure.post('/classes', classData);
            return res.data;
        },
        onSuccess: () => {
            Swal.fire("Success", "Class added successfully!", "success");
            reset();
            setImageUrl('');
            navigate('/dashboard/myClasses');
        },
        onError: () => {
            Swal.fire("Error", "Failed to add class.", "error");
        }
    });

    const onSubmit = (data) => {
        if (!imageUrl) {
            Swal.fire("Image Required", "Please upload an image.", "warning");
            return;
        }

        const classData = {
            title: data.title,
            name: user.displayName,
            email: user.email,
            price: parseFloat(data.price),
            description: data.description,
            image: imageUrl,
            category: data.category,
            teacherPhoto: user.photoURL,
            status: 'pending',
            rating: 0,
            createdAt: new Date()
        };

        mutation.mutate(classData);
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-8 text-center text-[#07A698]">Add New Class</h2>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="grid md:grid-cols-2 gap-6 bg-base-200 p-8 rounded-2xl shadow-xl"
                data-aos="fade-up"
                data-aos-duration="800"
            >
                {/* Title */}
                <div className="flex flex-col gap-2">
                    <label className="font-semibold">Title</label>
                    <input {...register('title', { required: true })}
                        type="text"
                        placeholder="Class Title"
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Name */}
                <div className="flex flex-col gap-2">
                    <label className="font-semibold">Teacher Name</label>
                    <input
                        defaultValue={user.displayName}
                        readOnly
                        className="input input-bordered w-full bg-base-300"
                    />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                    <label className="font-semibold">Teacher Email</label>
                    <input
                        defaultValue={user.email}
                        readOnly
                        className="input input-bordered w-full bg-base-300"
                    />
                </div>

                {/* Price */}
                <div className="flex flex-col gap-2">
                    <label className="font-semibold">Price</label>
                    <input {...register('price', { required: true })}
                        type="number"
                        placeholder="Price in USD"
                        className="input input-bordered w-full"
                    />
                </div>

                {/* Description */}
                <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="font-semibold">Description</label>
                    <textarea {...register('description', { required: true })}
                        placeholder="Description about your class"
                        className="textarea textarea-bordered w-full"
                        rows={4}
                    ></textarea>
                </div>

                {/* Image Upload */}
                <div className="flex flex-col gap-2">
                    <label className="font-semibold">Class Image</label>
                    <input
                        type="file"
                        onChange={handleImageUpload}
                        required
                        className="file-input file-input-bordered w-full"
                    />
                </div>

                {/* Category */}
                <div className="flex flex-col gap-2">
                    <label className="font-semibold">Category</label>
                    <select {...register('category', { required: true })}
                        className="select select-bordered w-full">
                        <option value="">Select category</option>
                        <option>Web Development</option>
                        <option>Digital Marketing</option>
                        <option>Graphic Design</option>
                        <option>Business</option>
                        <option>Data Science</option>
                        <option>Cyber Security</option>
                    </select>
                </div>

                {/* Submit Button */}
                <div className="md:col-span-2 mt-4">
                    <button
                        type="submit"
                        className="btn w-full bg-[#07A698] hover:bg-[#059786] text-white text-lg"
                        disabled={mutation.isLoading}
                    >
                        {mutation.isLoading ? 'Submitting...' : 'Add Class'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddClasses;
