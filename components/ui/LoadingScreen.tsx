"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#120C0A] flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        {/* Nếu bạn có file GIF của nhân vật đó, hãy copy vào folder public rồi đổi path dưới đây nhé */}
        <div className="relative w-24 h-24 mb-6">
          <Image
            src="https://media.tenor.com/t5D2Yz9T800AAAAj/klee-genshin-impact.gif" // Đây là link GIF Klee tương đương
            alt="Loading..."
            fill
            className="object-contain"
            unoptimized
          />
        </div>

        <motion.div
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-on-surface font-medium tracking-tight text-lg"
        >
          Đang tải trang, chờ chút nhé ...
        </motion.div>

        {/* Thêm một thanh tiến trình nhỏ cho chuyên nghiệp */}
        <div className="mt-8 w-48 h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
