/** High-quality static cross-section shown when WebGL is unavailable, on low-power devices, or before 3D loads. */
export function HeroFallback({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Illustrated cross-section of a molar showing enamel, dentin, pulp and two roots">
      <defs>
        <radialGradient id="hf-enamel" cx="45%" cy="30%" r="70%">
          <stop offset="0" stopColor="#fbf8f1" />
          <stop offset="0.7" stopColor="#ece4d3" />
          <stop offset="1" stopColor="#d8ccb2" />
        </radialGradient>
        <linearGradient id="hf-dentin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecd3a3" />
          <stop offset="1" stopColor="#d9b97f" />
        </linearGradient>
        <linearGradient id="hf-pulp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c86a61" />
          <stop offset="1" stopColor="#9c433c" />
        </linearGradient>
        <radialGradient id="hf-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#173b3a" stopOpacity="0.3" />
          <stop offset="1" stopColor="#173b3a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="372" rx="110" ry="12" fill="url(#hf-shadow)" />
      <g transform="translate(200 200) scale(1.55) translate(-100 -108)">
        <path fill="url(#hf-enamel)" d="M60 70C58 50 70 40 82 46C90 38 110 38 118 46C130 40 142 50 140 70C139 88 134 98 128 106C126 130 124 155 119 170C116 178 108 177 107 168C106 150 104 132 100 124C96 132 94 150 93 168C92 177 84 178 81 170C76 155 74 130 72 106C66 98 61 88 60 70Z" />
        <path fill="url(#hf-dentin)" d="M68 72C67 58 76 52 85 56C92 50 108 50 115 56C124 52 133 58 132 72C131 86 127 96 122 104C121 128 119 152 116 164C114 170 110 170 110 164C109 148 107 130 100 118C93 130 91 148 90 164C90 170 86 170 84 164C81 152 79 128 78 104C73 96 69 86 68 72Z" />
        <path fill="url(#hf-pulp)" d="M86 76C86 66 93 64 100 68C107 64 114 66 114 76C114 88 111 97 109 104C109 126 111 148 112 162L111 163C108 148 106 128 104 112L96 112C94 128 92 148 89 163L88 162C89 148 91 126 91 104C89 97 86 88 86 76Z" />
        <path d="M66 94C82 102 118 102 134 94" fill="none" stroke="#7a6238" strokeWidth="0.6" strokeDasharray="2 3" />
      </g>
    </svg>
  );
}
