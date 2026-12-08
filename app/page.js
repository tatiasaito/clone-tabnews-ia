export default function Home() {
  return (
    <>
      {/* Escudo estilizado nas cores do Palmeiras.
          Para usar o escudo oficial, coloque a imagem em public/ e substitua este <svg> por:
          <img className="escudo" src="/escudo-palmeiras.png" alt="Escudo do Palmeiras" /> */}
      <svg className="escudo" viewBox="0 0 200 230" role="img" aria-label="Escudo do Palmeiras">
        <path d="M100 5 L190 30 V110 C190 170 145 210 100 225 C55 210 10 170 10 110 V30 Z" fill="#fff" />
        <path d="M100 18 L178 40 V110 C178 162 140 197 100 211 C60 197 22 162 22 110 V40 Z" fill="#006437" />
        <circle cx="100" cy="115" r="58" fill="#fff" />
        <circle cx="100" cy="115" r="50" fill="#006437" />
        <text x="100" y="140" textAnchor="middle" fontFamily="Georgia, serif" fontSize="76" fontWeight="bold" fill="#fff">
          P
        </text>
        <g fill="#fff">
          <polygon points="70,42 73,50 81,50 75,55 77,63 70,58 63,63 65,55 59,50 67,50" />
          <polygon points="100,36 103,44 111,44 105,49 107,57 100,52 93,57 95,49 89,44 97,44" />
          <polygon points="130,42 133,50 141,50 135,55 137,63 130,58 123,63 125,55 119,50 127,50" />
        </g>
      </svg>

      <div className="tacas">
        <div className="taca">
          <svg viewBox="0 0 100 160" role="img" aria-label="Taça da Copa Libertadores">
            <defs>
              <linearGradient id="prata" x1="0" x2="1">
                <stop offset="0" stopColor="#9e9e9e" />
                <stop offset="0.5" stopColor="#f5f5f5" />
                <stop offset="1" stopColor="#8a8a8a" />
              </linearGradient>
            </defs>
            <path d="M20 10 H80 C80 50 70 70 56 78 V105 H44 V78 C30 70 20 50 20 10 Z" fill="url(#prata)" />
            <ellipse cx="50" cy="10" rx="30" ry="5" fill="#ddd" />
            <path d="M20 18 C5 18 5 45 25 50" stroke="url(#prata)" strokeWidth="5" fill="none" />
            <path d="M80 18 C95 18 95 45 75 50" stroke="url(#prata)" strokeWidth="5" fill="none" />
            <rect x="30" y="105" width="40" height="12" rx="2" fill="url(#prata)" />
            <rect x="22" y="117" width="56" height="38" rx="3" fill="#3e2723" />
            <rect x="30" y="124" width="40" height="6" fill="#c9a227" />
            <rect x="30" y="136" width="40" height="6" fill="#c9a227" />
          </svg>
          <span>Libertadores 2026</span>
        </div>

        <div className="taca">
          <svg viewBox="0 0 100 160" role="img" aria-label="Taça da Copa do Brasil">
            <defs>
              <linearGradient id="ouro" x1="0" x2="1">
                <stop offset="0" stopColor="#b8860b" />
                <stop offset="0.5" stopColor="#ffe680" />
                <stop offset="1" stopColor="#a87900" />
              </linearGradient>
            </defs>
            <path d="M18 15 H82 C82 60 68 80 56 86 V112 H44 V86 C32 80 18 60 18 15 Z" fill="url(#ouro)" />
            <ellipse cx="50" cy="15" rx="32" ry="6" fill="#ffd54f" />
            <circle cx="50" cy="45" r="12" fill="#009c3b" />
            <polygon points="50,36 59,45 50,54 41,45" fill="#ffdf00" />
            <circle cx="50" cy="45" r="4" fill="#002776" />
            <rect x="32" y="112" width="36" height="10" rx="2" fill="url(#ouro)" />
            <rect x="24" y="122" width="52" height="33" rx="3" fill="url(#ouro)" />
          </svg>
          <span>Copa do Brasil 2026</span>
        </div>
      </div>

      <h1>Eu sou tetra da Liberta e penta da Copa do Brasil!</h1>
    </>
  );
}
