interface LogoOptions {
  initials: string;
  shape: 'circle' | 'square' | 'hex';
  fontWeight: string;
  primaryColor: string;
}

export function generateLogoSvg(options: LogoOptions): string {
  const { initials, shape, fontWeight, primaryColor } = options;
  const size = 200;
  const center = size / 2;

  let shapeSvg: string;
  switch (shape) {
    case 'circle':
      shapeSvg = `<circle cx="${center}" cy="${center}" r="${center - 10}" fill="${primaryColor}"/>`;
      break;
    case 'square':
      shapeSvg = `<rect x="10" y="10" width="${size - 20}" height="${size - 20}" rx="16" fill="${primaryColor}"/>`;
      break;
    case 'hex':
      const r = center - 10;
      const points = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
      }).join(' ');
      shapeSvg = `<polygon points="${points}" fill="${primaryColor}"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  ${shapeSvg}
  <text x="${center}" y="${center}" text-anchor="middle" dominant-baseline="central"
    fill="white" font-family="Arial, sans-serif" font-size="64" font-weight="${fontWeight}">
    ${initials}
  </text>
</svg>`;
}

export function generateLogoVariants(options: LogoOptions): {
  color: string;
  white: string;
  black: string;
} {
  return {
    color: generateLogoSvg(options),
    white: generateLogoSvg({ ...options, primaryColor: '#FFFFFF' }),
    black: generateLogoSvg({ ...options, primaryColor: '#000000' }),
  };
}
