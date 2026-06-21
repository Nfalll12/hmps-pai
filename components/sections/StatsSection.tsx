"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, BookOpen, Trophy, Heart } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: 120,
    suffix: "+",
    label: "Anggota Aktif",
    description: "Mahasiswa PAI yang bergabung",
    color: "var(--primary)",
    iconColor: "var(--dark-green)",
  },
  {
    icon: BookOpen,
    value: 15,
    suffix: "+",
    label: "Program Kerja",
    description: "Proker dalam satu periode",
    color: "var(--accent)",
    iconColor: "#92400e",
  },
  {
    icon: Trophy,
    value: 8,
    suffix: "+",
    label: "Prestasi",
    description: "Penghargaan tingkat nasional",
    color: "var(--secondary)",
    iconColor: "var(--dark-green)",
  },
  {
    icon: Heart,
    value: 500,
    suffix: "+",
    label: "Dampak Sosial",
    description: "Masyarakat yang terbantu",
    color: "#fce4ec",
    iconColor: "#c62828",
  },
];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20" style={{ background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-medium mb-2" style={{ color: "var(--secondary)" }}>
            Dalam Angka
          </p>
          <h2 className="text-4xl font-heading font-bold" style={{ color: "var(--text)" }}>
            HMPS PAI dalam Angka 📊
          </h2>
          <p className="mt-3 text-base max-w-md mx-auto" style={{ color: "var(--text-muted)" }}>
            Perjalanan kami dalam melayani dan memberdayakan mahasiswa PAI
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl p-6 text-center card-hover"
              style={{ background: stat.color }}
            >
              <div
                className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.5)" }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.iconColor }} />
              </div>
              <p className="text-4xl font-heading font-bold mb-1" style={{ color: stat.iconColor }}>
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-heading font-semibold text-sm mb-1" style={{ color: stat.iconColor }}>
                {stat.label}
              </p>
              <p className="text-xs opacity-70" style={{ color: stat.iconColor }}>
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
