"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [userType, setUserType] = useState<"B2C" | "B2B" | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [hoveredButton, setHoveredButton] = useState<"B2C" | "B2B" | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !userType) {
      setErrorMessage("모든 필드를 입력해주세요.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, userType }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "등록 중 오류가 발생했습니다.");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "등록 중 오류가 발생했습니다.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="text-center p-8 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm rounded-2xl border border-purple-400/30 shadow-2xl shadow-purple-600/20"
      >
        <motion.div 
          className="text-5xl mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          ✨
        </motion.div>
        <motion.h3 
          className="text-2xl font-medium mb-2 text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          관심 등록 완료!
        </motion.h3>
        <motion.p 
          className="text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          충분한 수요가 확인되면 연락드리겠습니다.
        </motion.p>
        <motion.div
          className="mt-4 flex justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`success-dot-${i}`}
              className="w-2 h-2 bg-purple-400 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.form 
      onSubmit={handleSubmit} 
      className="space-y-6 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="relative"
        animate={{
          scale: isEmailFocused ? 1.02 : 1
        }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={() => setIsEmailFocused(true)}
          onBlur={() => setIsEmailFocused(false)}
          placeholder="이메일 주소"
          required
          className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400/50 transition-all focus:bg-white/10"
        />
        {isEmailFocused && (
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl blur-md -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </motion.div>

      <div className="space-y-3">
        <motion.label 
          className="block text-sm text-gray-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          고객 유형을 선택해주세요
        </motion.label>
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            type="button"
            onClick={() => setUserType("B2C")}
            onHoverStart={() => setHoveredButton("B2C")}
            onHoverEnd={() => setHoveredButton(null)}
            className={`relative px-4 py-3 rounded-xl border transition-all overflow-hidden ${
              userType === "B2C"
                ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-purple-400/50 text-white"
                : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {userType === "B2C" && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            )}
            <span className="relative flex items-center justify-center gap-2">
              <motion.span
                animate={{ rotate: hoveredButton === "B2C" ? [0, -10, 10, 0] : 0 }}
                transition={{ duration: 0.5 }}
              >
                👰
              </motion.span>
              신혼부부입니다
            </span>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => setUserType("B2B")}
            onHoverStart={() => setHoveredButton("B2B")}
            onHoverEnd={() => setHoveredButton(null)}
            className={`relative px-4 py-3 rounded-xl border transition-all overflow-hidden ${
              userType === "B2B"
                ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-purple-400/50 text-white"
                : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {userType === "B2B" && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            )}
            <span className="relative flex items-center justify-center gap-2">
              <motion.span
                animate={{ rotate: hoveredButton === "B2B" ? [0, -10, 10, 0] : 0 }}
                transition={{ duration: 0.5 }}
              >
                📸
              </motion.span>
              사진 스튜디오입니다
            </span>
          </motion.button>
        </div>
      </div>

      <motion.button
        type="submit"
        disabled={status === "loading" || !email || !userType}
        className="relative w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full"
          transition={{ duration: 0.8 }}
        />
        {status === "loading" ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            처리 중...
          </span>
        ) : (
          <span className="relative flex items-center justify-center gap-2">
            대기 명단 등록하기
            {email && userType && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                →
              </motion.span>
            )}
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {status === "error" && errorMessage && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-red-400 text-sm text-center"
          >
            {errorMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.form>
  );
}