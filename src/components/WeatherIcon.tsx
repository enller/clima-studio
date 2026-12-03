import React from 'react';
import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Snowflake,
  SunMedium,
} from 'lucide-react';

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
  size?: number;
  glow?: boolean;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({
  code,
  isDay = true,
  className = 'w-6 h-6',
  size,
  glow = false,
}) => {
  const iconProps = {
    className,
    ...(size ? { size } : {}),
  };

  const glowFilter = (colorDrop: string) => (glow ? colorDrop : '');

  switch (code) {
    case 0:
      return isDay ? (
        <Sun
          {...iconProps}
          className={`${className} text-amber-300 ${glowFilter('drop-shadow-[0_0_16px_rgba(253,224,71,0.85)]')}`}
        />
      ) : (
        <Moon
          {...iconProps}
          className={`${className} text-indigo-200 ${glowFilter('drop-shadow-[0_0_16px_rgba(165,180,252,0.8)]')}`}
        />
      );
    case 1:
      return isDay ? (
        <SunMedium
          {...iconProps}
          className={`${className} text-amber-300 ${glowFilter('drop-shadow-[0_0_16px_rgba(252,211,77,0.8)]')}`}
        />
      ) : (
        <Moon
          {...iconProps}
          className={`${className} text-indigo-100 ${glowFilter('drop-shadow-[0_0_14px_rgba(199,210,254,0.75)]')}`}
        />
      );
    case 2:
      return isDay ? (
        <CloudSun
          {...iconProps}
          className={`${className} text-amber-200 ${glowFilter('drop-shadow-[0_0_14px_rgba(125,211,252,0.75)]')}`}
        />
      ) : (
        <CloudMoon
          {...iconProps}
          className={`${className} text-indigo-200 ${glowFilter('drop-shadow-[0_0_14px_rgba(165,180,252,0.75)]')}`}
        />
      );
    case 3:
      return (
        <Cloud
          {...iconProps}
          className={`${className} text-white ${glowFilter('drop-shadow-[0_0_14px_rgba(255,255,255,0.6)]')}`}
        />
      );
    case 45:
    case 48:
      return (
        <CloudFog
          {...iconProps}
          className={`${className} text-teal-100 ${glowFilter('drop-shadow-[0_0_14px_rgba(153,246,228,0.65)]')}`}
        />
      );
    case 51:
    case 53:
    case 55:
      return (
        <CloudDrizzle
          {...iconProps}
          className={`${className} text-cyan-200 ${glowFilter('drop-shadow-[0_0_15px_rgba(103,232,249,0.8)]')}`}
        />
      );
    case 56:
    case 57:
    case 66:
    case 67:
      return (
        <CloudSnow
          {...iconProps}
          className={`${className} text-cyan-100 ${glowFilter('drop-shadow-[0_0_15px_rgba(165,243,252,0.8)]')}`}
        />
      );
    case 61:
    case 63:
    case 65:
    case 80:
    case 81:
    case 82:
      return (
        <CloudRain
          {...iconProps}
          className={`${className} text-sky-200 ${glowFilter('drop-shadow-[0_0_16px_rgba(56,189,248,0.85)]')}`}
        />
      );
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return (
        <Snowflake
          {...iconProps}
          className={`${className} text-white ${glowFilter('drop-shadow-[0_0_16px_rgba(186,230,253,0.9)]')}`}
        />
      );
    case 95:
    case 96:
    case 99:
      return (
        <CloudLightning
          {...iconProps}
          className={`${className} text-amber-200 ${glowFilter('drop-shadow-[0_0_16px_rgba(192,132,252,0.9)]')}`}
        />
      );
    default:
      return isDay ? (
        <Sun
          {...iconProps}
          className={`${className} text-amber-300 ${glowFilter('drop-shadow-[0_0_16px_rgba(253,224,71,0.85)]')}`}
        />
      ) : (
        <Moon
          {...iconProps}
          className={`${className} text-indigo-200 ${glowFilter('drop-shadow-[0_0_14px_rgba(165,180,252,0.75)]')}`}
        />
      );
  }
};
