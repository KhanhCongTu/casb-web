"use client";
import { MotionConfig } from "framer-motion";

/** Tôn trọng cài đặt "giảm chuyển động" của người dùng. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
