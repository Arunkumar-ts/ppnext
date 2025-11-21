import React from 'react';

interface LogoProps {
  height?: string | number;
  width?: string | number;
  className?: string;
  style?: React.CSSProperties;
}

const ProfitPeakLogo: React.FC<LogoProps> = ({
  height = '120px',
  width = 'auto',
  className,
  style
}) => {
  const defaultStyle: React.CSSProperties = {
    height,
    width,
    ...style
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    // Try fallback images in order of preference
    if (target.src.includes('ProfitPeakLogo.png')) {
      target.src = '/images/ProfitPeak-2.webp';
    } else if (target.src.includes('ProfitPeak-2.webp')) {
      target.src = '/images/ProfitPeak-3.webp';
    } else {
      // Last fallback - could be a placeholder or text
      console.warn('All ProfitPeak logo images failed to load');
    }
  };

  return (
    <img
      src="/images/ProfitPeakLogo.png"
      alt="ProfitPeak Logo"
      className={className}
      style={defaultStyle}
      onError={handleImageError}
    />
  );
};

export default ProfitPeakLogo;
