import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import teacherImage from "../../assets/BeATeacher.jpg";
import useAuth from "../../Hooks/useAuth";
import useAxios from "../../Hooks/useAxios";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { ScrollRestoration, useNavigate } from "react-router";
import useUserRole from "../../Hooks/useUserRole";
import { useEffect } from "react";

const BeATeacher = () => {
    useEffect(() => {
        document.title = "Be An Instructor";
    }, []);
    const { user } = useAuth();
    const navigate = useNavigate();
    const axiosInstance = useAxios();
    const axiosSecure = useAxiosSecure();
    const { role } = useUserRole();

    const { register, handleSubmit, formState: { errors } } = useForm();

    // Check rejected status
    const { data: rejectionStatus, isLoading: rejectionLoading } = useQuery({
        queryKey: ['rejectedStatus', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/teacher/rejected?email=${user.email}`);
            return res.data;
        }
    });
    const isRejected = rejectionStatus?.rejected;

    // Mutation to add teacher (for normal submit)
    const teacherMutation = useMutation({
        mutationFn: async (data) => {
            return await axiosSecure.post("/teachers", data);
        },
        onSuccess: (teacherRes) => {
            if (teacherRes.data.insertedId) {
                Swal.fire({
                    icon: "success",
                    title: "Application submitted successfully!",
                    showConfirmButton: false,
                    timer: 2000,
                    timerProgressBar: true,
                });
                navigate("/");
            }
        },
        onError: () => {
            Swal.fire("Error", "Something went wrong. Please try again.", "error");
        }
    });

    // Mutation to patch rejected teacher
    const patchMutation = useMutation({
        mutationFn: async () => {
            return await axiosSecure.patch(`/teacher/status/${user.email}`, { status: "pending" });
        },
        onSuccess: () => {
            Swal.fire({
                icon: "success",
                title: "Request sent again.",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        },
        onError: () => {
            Swal.fire("Error", "Failed to update status.", "error");
        }
    });

    const onSubmit = (data) => {
        if (isRejected) {
            // 🔥 Just patch the status to pending
            patchMutation.mutate();
        } else {
            // 🔥 Normal flow: insert new teacher request
            const teacherData = {
                name: user.displayName,
                photo: user.photoURL,
                email: user.email,
                experience: data.experience,
                title: data.title,
                category: data.category
            };
            teacherMutation.mutate(teacherData);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 shadow-2xl rounded-3xl my-5">
            <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-10">

                {/* LEFT SIDE */}
                <div className="flex-1">
                    {role === "teacher" ? (
                        <>
                            <h1 className="text-4xl font-bold mb-4 text-[#07A698]">You're already a Teacher!</h1>
                            <p className="mb-8 text-lg max-w-xl">
                                Thank you for sharing your knowledge on SkillNova.
                                You can start creating classes, manage assignments,
                                and inspire learners worldwide.
                            </p>
                        </>
                    ) : (
                        <>
                            <h1 className="text-4xl font-bold mb-4">
                                {isRejected ? "Your previous request was rejected" : "Teach on SkillNova"}
                            </h1>
                            <p className="mb-8 text-lg max-w-xl">
                                {isRejected
                                    ? "But you can request again for another review. Simply click below."
                                    : "Share your expertise with thousands of eager learners. Create courses, manage assignments, and grow your teaching career on SkillNova."}
                            </p>

                            <h2 className="text-2xl font-semibold mb-6">
                                {isRejected ? "Request review again" : "Apply to become a teacher"}
                            </h2>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block mb-1 text-sm font-medium">Your Name</label>
                                        <input defaultValue={user.displayName}
                                            {...register("name", { required: "Name is required" })}
                                            className="input input-bordered w-full" />
                                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block mb-1 text-sm font-medium">Your Email</label>
                                        <input type="email" defaultValue={user.email} readOnly
                                            className="input input-bordered w-full" />
                                    </div>

                                    <div>
                                        <label className="block mb-1 text-sm font-medium">Experience Level</label>
                                        <select {...register("experience", { required: "Experience is required" })}
                                            className="select select-bordered w-full">
                                            <option value="">Select experience</option>
                                            <option value="Beginner">Beginner</option>
                                            <option value="Mid-level">Mid-level</option>
                                            <option value="Experienced">Experienced</option>
                                        </select>
                                        {errors.experience && <p className="text-red-500 text-sm mt-1">{errors.experience.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block mb-1 text-sm font-medium">Category</label>
                                        <select {...register("category", { required: "Category is required" })}
                                            className="select select-bordered w-full">
                                            <option value="">Select category</option>
                                            <option value="Web Development">Web Development</option>
                                            <option value="Digital Marketing">Digital Marketing</option>
                                            <option value="Graphic Design">Graphic Design</option>
                                            <option value="Data Science">Data Science</option>
                                            <option value="Business & Management">Business & Management</option>
                                        </select>
                                        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block mb-1 text-sm font-medium">Teaching Title</label>
                                        <input {...register("title", { required: "Title is required" })}
                                            placeholder="e.g. Senior Web Developer"
                                            className="input input-bordered w-full" />
                                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                                    </div>
                                </div>

                                <button type="submit"
                                    className="btn w-full mt-2 bg-[#07A698] hover:bg-[#06887b] text-white">
                                    {isRejected ? "Request Again" : "Submit for Review"}
                                </button>
                            </form>
                        </>
                    )}
                </div>

                {/* RIGHT IMAGE */}
                <div className="flex-1">
                    <img src={teacherImage} alt="teach on SkillNova" className="w-full max-w-lg mx-auto rounded-3xl" />
                </div>
            </div>
            <ScrollRestoration />
        </div>
    );
};

export default BeATeacher;
