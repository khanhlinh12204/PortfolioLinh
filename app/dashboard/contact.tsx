"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Send, Sparkles, Star, X } from 'lucide-react';
import seededRandom from "@/app/utils/seededRandom";
import VisibleEffects from "@/app/component/VisibleEffects";
import { LocalizedContent, useLanguage, translateText } from "@/app/language";

const PETALS_COUNT = 15;
type Petal = {
    id: number;
    x: number;
    drift: number;
    delay: number;
    duration: number;
    size: number;
    type: string;
};
type PetalCustom = {
    x: number;
    drift: number;
    delay: number;
    duration: number;
};

const petals: Petal[] = Array.from({ length: PETALS_COUNT }, (_, i) => ({
    id: i,
    x: seededRandom(i * 6 + 1) * 100,
    drift: seededRandom(i * 6 + 2) > 0.5 ? 5 : -5,
    delay: seededRandom(i * 6 + 3) * 5,
    duration: 10 + seededRandom(i * 6 + 4) * 10,
    size: 15 + seededRandom(i * 6 + 5) * 20,
    type: seededRandom(i * 6 + 6) > 0.6 ? '🌸' : '🍃'
}));

const ContactAndFooter = () => {
    const [isMounted, setIsMounted] = useState(false);
    const { language } = useLanguage();

    // --- PHẦN MỚI: State quản lý Form và Pop-up ---
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        msg: ""
    });

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // --- PHẦN MỚI: Hàm xử lý khi nhấn nút ---
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            alert(translateText("Bạn ơi, cho mình biết tên của bạn trước nhé! ✨", language));
            return;
        }
        setShowSuccess(true); // Mở pop-up thông báo
    };

    const closePopup = () => {
        setShowSuccess(false);
        setFormData({ name: "", email: "", msg: "" }); // Reset form sau khi gửi
    };

    const petalVariants = {
        hidden: { y: '-10vh', opacity: 0 },
        visible: (custom: PetalCustom) => ({
            y: '110vh',
            x: [
                `${custom.x}%`,
                `${custom.x + custom.drift}%`,
                `${custom.x}%`
            ],
            opacity: [0, 1, 1, 0],
            rotate: [0, 360],
            transition: {
                duration: custom.duration,
                delay: custom.delay,
                repeat: Infinity,
                ease: 'linear',
            }
        })
    };

    if (!isMounted) return null;

    return (
        <LocalizedContent>
        <section className="relative w-full pt-32 pb-10 bg-[#fcfaf7] overflow-hidden min-h-screen flex flex-col justify-center">

            {/* 1. BACKGROUND */}
            <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <Image
                    src="/picture/anhcv/background.jpg"
                    alt="decor"
                    fill
                    sizes="100vw"
                    className="object-cover object-center opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#fcfaf7] via-transparent to-[#fcfaf7]"></div>
            </div>

            {/* 2. LAYER HIỆU ỨNG CÁNH HOA RƠI */}
            <VisibleEffects className="absolute inset-0 pointer-events-none z-10">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            y: [0, 900],
                            x: [0, seededRandom(i * 3 + 1301) * 120 - 60],
                            rotate: [0, 720]
                        }}
                        transition={{
                            duration: 12 + seededRandom(i * 3 + 1302) * 15,
                            repeat: Infinity,
                            delay: i * 1.5,
                            ease: "linear"
                        }}
                        className="absolute text-2xl opacity-20"
                        style={{ left: `${seededRandom(i * 3 + 1303) * 100}%`, top: "-10%" }}
                    >
                        {i % 2 === 0 ? "🌸" : "🍃"}
                    </motion.div>
                ))}
            </VisibleEffects>

            <div className="container mx-auto px-6 relative z-20">

                {/* 3. TIÊU ĐỀ */}
                <div className="relative flex flex-col items-center mb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="mb-4 flex items-center gap-3 bg-[#d85165]/10 px-5 py-2 rounded-full border border-[#d85165]/20"
                    >
                        <Sparkles className="w-4 h-4 text-[#d85165]" />
                        <span className="text-[#d85165] text-xs font-bold tracking-[0.4em] uppercase">
                            Contact Me
                        </span>
                        <Sparkles className="w-4 h-4 text-[#d85165]" />
                    </motion.div>

                    <div className="relative">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-7xl font-black text-[#4a3728] leading-[1.1] tracking-tight"
                        >
                            Liên hệ <br />
                            <span className="text-[#d85165] relative inline-block">
                                với mình
                                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 20" fill="none">
                                    <motion.path
                                        initial={{ pathLength: 0 }}
                                        whileInView={{ pathLength: 1 }}
                                        transition={{ duration: 1.5, delay: 0.5 }}
                                        d="M5 15Q150 -5 295 15"
                                        stroke="#d85165"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </motion.h2>

                        <motion.div
                            animate={{ y: [0, -10, 0], rotate: [0, 15, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -top-10 -right-12 hidden md:block text-[#d85165] opacity-40"
                        >
                            <Star size={48} fill="currentColor" />
                        </motion.div>
                    </div>

                    <p className="mt-8 text-[#6f5643] font-semibold text-lg opacity-70 italic max-w-2xl">
                        "Rất vui được kết nối và cùng bạn chia sẻ, học hỏi những điều mới trên hành trình phía trước."
                    </p>
                </div>

                {/* 4. CONTACT SECTION */}
                <div className="relative max-w-5xl mx-auto mb-32">
                    {/* PORTRAIT IMAGE BOX */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="relative w-full md:w-3/4 aspect-[16/9] rounded-[50px] overflow-hidden shadow-2xl z-0"
                    >
                        <Image
                            src="/picture/khenthuong/anhlinh1.jpg"
                            alt="Portrait"
                            fill
                            sizes="(max-width: 768px) calc(100vw - 3rem), 768px"
                            className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#4a3728]/90 via-[#4a3728]/20 to-transparent" />
                        <div className="absolute bottom-10 left-0 right-0 px-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="space-y-2"
                            >
                                <span className="block w-12 h-1 bg-[#d85165] mb-4 rounded-full" />
                                <h3 className="text-2xl md:text-3xl font-medium leading-tight text-white/95 italic">
                                    "Bắt đầu từ một lời chào, <br />
                                    <span className="text-[#d85165] font-black not-italic drop-shadow-[0_2px_10px_rgba(216,81,101,0.4)]">
                                        mình cùng kết nối nhé 💕
                                    </span>"
                                </h3>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* FORM BOX */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="relative md:absolute md:top-1/2 md:-translate-y-1/2 md:right-0 w-full md:w-[500px] p-8 md:p-12 rounded-[40px] z-20 mt-[-50px] md:mt-0"
                        style={{
                            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.3) 100%)",
                            backdropFilter: "blur(25px)",
                            border: "1px solid rgba(255, 255, 255, 0.4)",
                            boxShadow: "0 50px 100px -20px rgba(216,81,101,0.2), inset 0 0 20px rgba(255, 255, 255, 0.2)"
                        }}
                    >
                        <div className="mb-8 flex items-center justify-between">
                            <div>
                                <h4 className="text-2xl font-black text-[#4a3728]">Gửi lời nhắn</h4>
                                <div className="h-1 w-12 bg-[#d85165] mt-2 rounded-full" />
                            </div>
                            <Send className="w-6 h-6 text-[#d85165] opacity-40" />
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="space-y-4">
                                {[
                                    { key: "name", type: "text", label: "Họ và tên", placeholder: "Tên của bạn..." },
                                    { key: "email", type: "email", label: "Email / SĐT", placeholder: "Email/SĐT của bạn..." },
                                    { key: "msg", type: "textarea", label: "Nội dung", placeholder: "Bạn đang nghĩ gì?" }
                                ].map((input) => (
                                    <div key={input.key} className="relative group">
                                        <label className="text-[10px] font-black text-[#d85165] uppercase tracking-widest ml-2 mb-1 block">
                                            {input.label}
                                        </label>
                                        {input.type === 'textarea' ? (
                                            <textarea
                                                required
                                                rows={3}
                                                value={formData.msg}
                                                onChange={(e) => setFormData({ ...formData, msg: e.target.value })}
                                                placeholder={input.placeholder}
                                                className="w-full px-6 py-4 rounded-2xl outline-none transition-all text-[#4a3728] font-bold placeholder:text-[#4a3728]/20 resize-none shadow-inner bg-white/40 focus:bg-white/80 border border-transparent focus:border-[#d85165]/20"
                                            />
                                        ) : (
                                            <input
                                                required={input.key === "name"}
                                                type={input.type}
                                                value={input.key === "name" ? formData.name : formData.email}
                                                onChange={(e) => setFormData({ ...formData, [input.key]: e.target.value })}
                                                placeholder={input.placeholder}
                                                className="w-full px-6 py-4 rounded-2xl outline-none transition-all text-[#4a3728] font-bold placeholder:text-[#4a3728]/20 shadow-inner bg-white/40 focus:bg-white/80 border border-transparent focus:border-[#d85165]/20"
                                            />
                                        )}
                                        <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-[#d85165] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 rounded-full" />
                                    </div>
                                ))}
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{
                                    y: -5,
                                    boxShadow: "0 20px 40px -10px rgba(216,81,101,0.5)"
                                }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-5 bg-[#d85165] text-white rounded-2xl font-black uppercase tracking-widest text-[11px] relative overflow-hidden group shadow-lg"
                            >
                                <span className="relative z-10">Kết nối với mình </span>
                                <motion.div
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 z-0"
                                />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* --- PHẦN MỚI: POP-UP THÔNG BÁO XINH XẮN --- */}
        <AnimatePresence>
                {showSuccess && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        {/* Backdrop */}
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={closePopup}
                            className="absolute inset-0 bg-[#4a3728]/40 backdrop-blur-sm" 
                        />
                        
                        {/* Nội dung Pop-up */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: 20 }}
                            className="relative w-full max-w-sm bg-white rounded-[40px] p-8 text-center shadow-2xl border-4 border-[#fce7eb]"
                        >
                            <button onClick={closePopup} className="absolute top-4 right-4 text-[#4a3728]/30 hover:text-[#d85165] transition-colors">
                                <X size={24} />
                            </button>

                            <div className="mb-6 flex justify-center">
                                <div className="relative">
                                    <motion.div 
                                        animate={{ scale: [1, 1.2, 1] }} 
                                        transition={{ repeat: Infinity, duration: 1.5 }}
                                        className="w-20 h-20 bg-[#fce7eb] rounded-full flex items-center justify-center text-[#d85165]"
                                    >
                                        <Heart size={40} fill="currentColor" />
                                    </motion.div>
                                    <Sparkles className="absolute -top-2 -right-2 text-yellow-400" />
                                </div>
                            </div>

                            <h3 className="text-2xl font-black text-[#4a3728] mb-2">Chào {formData.name} nhé!</h3>
                            <p className="text-[#6f5643] leading-relaxed mb-8">
                                Cảm ơn bạn đã gửi lời nhắn cho Linh. Mình đã nhận được thông tin và sẽ phản hồi bạn thật sớm qua 
                                <span className="text-[#d85165] font-bold"> {formData.email || "tin nhắn"}</span>. 
                                Chúc bạn một ngày ngập nắng! 🌸
                            </p>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={closePopup}
                                className="w-full py-4 bg-[#4a3728] text-white rounded-2xl font-bold tracking-wide shadow-lg"
                            >
                                Đóng lại nè
                            </motion.button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
        </LocalizedContent>
    );
};

export default ContactAndFooter;