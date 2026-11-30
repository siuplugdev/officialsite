import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface AppImageProps {
  src: string;
  alt: string;
  title?: string;
  accent?: string;
  className?: string;
}

export function AppImage({
  src,
  alt,
  title = 'Siuplug Dev.',
  accent = '#01875F',
  className = '',
}: AppImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF2F1] text-gray-700 select-none ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, ${accent}22, transparent 60%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-2.5"
          style={{ backgroundColor: accent }}
        >
          <Smartphone className="w-6 h-6" />
        </div>
        <span className="text-sm font-semibold text-gray-800 px-4 text-center">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
