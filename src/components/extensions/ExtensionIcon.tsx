import React from 'react';
import './ExtensionCard.css';

export interface ExtensionIconProps {
  iconUrl?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ExtensionIcon: React.FC<ExtensionIconProps> = ({
  iconUrl,
  name,
  size = 'md',
  className = '',
}) => {
  const sizes = {
    sm: 28,
    md: 40,
    lg: 48,
  };

  const emojiFallback = getEmojiForExtension(name);

  if (iconUrl) {
    return (
      <img
        src={iconUrl}
        alt={name}
        className={['extension-icon-img', className].filter(Boolean).join(' ')}
        style={{ width: sizes[size], height: sizes[size] }}
      />
    );
  }

  return (
    <div
      className={['extension-icon', className].filter(Boolean).join(' ')}
      style={{ width: sizes[size], height: sizes[size] }}
    >
      {emojiFallback}
    </div>
  );
};

// Simple emoji fallback based on extension name
function getEmojiForExtension(name: string): string {
  const nameLower = name.toLowerCase();

  if (nameLower.includes('react') || nameLower.includes('javascript')) return '⚛️';
  if (nameLower.includes('vue')) return '💚';
  if (nameLower.includes('angular')) return '🅰️';
  if (nameLower.includes('copilot') || nameLower.includes('ai') || nameLower.includes('assistant')) return '🤖';
  if (nameLower.includes('dark') || nameLower.includes('reader')) return '🌙';
  if (nameLower.includes('block') || nameLower.includes('adblock')) return '🛡️';
  if (nameLower.includes('github')) return '🐙';
  if (nameLower.includes('chrome')) return '🌐';
  if (nameLower.includes('firefox')) return '🦊';
  if (nameLower.includes('json')) return '📋';
  if (nameLower.includes('color')) return '🎨';
  if (nameLower.includes('font')) return '🔤';
  if (nameLower.includes('video')) return '🎬';
  if (nameLower.includes('music') || nameLower.includes('audio')) return '🎵';
  if (nameLower.includes('download')) return '⬇️';
  if (nameLower.includes('bookmark')) return '🔖';
  if (nameLower.includes('history')) return '📜';
  if (nameLower.includes('tab')) return '📑';
  if (nameLower.includes('developer') || nameLower.includes('dev')) return '👨‍💻';
  if (nameLower.includes('privacy') || nameLower.includes('security')) return '🔒';
  if (nameLower.includes('translate')) return '🌍';
  if (nameLower.includes('screenshot') || nameLower.includes('capture')) return '📸';

  return '⚡';
}

export default ExtensionIcon;
