import React from "react";
import { FiBriefcase, FiZap, FiHeart, FiCpu, FiWifi } from "react-icons/fi";
import { TbSchool, TbRocket, TbSparkles } from "react-icons/tb";

const MAP = {
  briefcase: FiBriefcase,
  bolt: FiZap,
  heart: FiHeart,
  brain: FiCpu,
  network: FiWifi,
  cap: TbSchool,
  rocket: TbRocket,
  spark: TbSparkles,
};

export default function Icon({ name, size = 22, className = "" }) {
  const C = MAP[name] || TbSparkles;
  return <C size={size} className={className} aria-hidden="true" />;
}
