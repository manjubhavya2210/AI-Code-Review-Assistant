import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, trend, color = 'text-brand-primary', bg = 'bg-brand-primary/10' }) => {
  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="p-6 rounded-2xl border border-brand-border bg-brand-card shadow-lg flex items-center justify-between"
    >
      <div className="space-y-1">
        <p className="text-xs font-semibold text-brand-muted uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-extrabold text-brand-text tracking-tight">{value}</h3>
        {trend && (
          <p className="text-xs font-medium text-emerald-400 flex items-center gap-1">
            <span>↑</span> {trend}
          </p>
        )}
      </div>
      <div className={`p-4 rounded-xl ${bg} ${color} flex items-center justify-center`}>
        <Icon size={26} />
      </div>
    </motion.div>
  );
};

export default StatCard;
