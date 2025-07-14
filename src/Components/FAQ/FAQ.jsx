import { useState } from "react";
import { Fade } from "react-awesome-reveal";
import { motion } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
    {
        question: "How do I become a teacher on SkillNova?",
        answer: "To become a teacher, go to the 'Teach on SkillNova' page, fill out the application form, and submit it for admin review. Once approved, you can start adding classes."
    },
    {
        question: "Can I enroll in multiple classes at the same time?",
        answer: "Yes, as a student you can enroll in as many classes as you want. All your enrolled classes will appear in your dashboard under 'My Enroll Class.'"
    },
    {
        question: "What payment methods are accepted for class enrollment?",
        answer: "We support secure online payments via credit/debit cards through our integrated payment gateway."
    },
    {
        question: "How can I update my profile information on SkillNova?",
        answer: "You can easily update your name, photo,and other details by visiting the 'Profile' section in your dashboard and editing your information."
    },
    {
        question: "What happens if my teacher request is rejected?",
        answer: "If your teacher application is rejected, you can again submit the request"
    }
];


const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleIndex = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-16 px-6 bg-base-100">
            <div className="max-w-4xl mx-auto">
                <Fade cascade damping={0.2} triggerOnce>
                    <h2 className="text-4xl font-extrabold mb-8 text-center">Frequently Asked <span className="text-[#07A698]">Questions</span></h2>
                </Fade>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <Fade key={index} triggerOnce delay={index * 150}>
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.15 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="rounded-2xl shadow-md cursor-pointer"
                                    onClick={() => toggleIndex(index)}
                                >
                                    <div className="flex justify-between items-center p-5">
                                        <h3 className="text-xl font-semibold">{faq.question}</h3>
                                        <span className="text-[#07A698]">
                                            {isOpen ? <FaChevronUp size={20} /> : <FaChevronDown size={20} />}
                                        </span>
                                    </div>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="px-5 pb-6 "
                                        >
                                            {faq.answer}
                                        </motion.div>
                                    )}
                                </motion.div>
                            </Fade>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;