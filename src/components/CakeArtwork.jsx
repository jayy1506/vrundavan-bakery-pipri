import React, { useId } from 'react';

/**
 * Studio-lit, multi-layered illustrative 3D cake artwork for Vrundavan Bakery.
 * Uses cylindrical studio shading, specular highlights, and layered garnishes
 * so each flavour is crisp at any resolution with zero layout shift.
 */
export default function CakeArtwork({
  flavourId = 'rasmalai',
  className = '',
  showStand = true,
  floatingGarnish = false,
}) {
  const uid = useId().replace(/:/g, '');

  const isRasmalai = flavourId === 'rasmalai';
  const isBlackForest = flavourId === 'black-forest';
  const isTruffle = flavourId === 'chocolate-truffle';

  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 420 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_22px_28px_rgba(46,28,22,0.16)]"
      >
        <defs>
          {/* Ambient contact shadow */}
          <radialGradient id={`${uid}-groundShadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2E1C16" stopOpacity="0.26" />
            <stop offset="60%" stopColor="#2E1C16" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#2E1C16" stopOpacity="0" />
          </radialGradient>

          {/* Cake stand ceramic & brass */}
          <linearGradient id={`${uid}-standPlate`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6DAC8" />
            <stop offset="30%" stopColor="#FFFDF9" />
            <stop offset="68%" stopColor="#F5EBDC" />
            <stop offset="100%" stopColor="#D6C5AE" />
          </linearGradient>
          <linearGradient id={`${uid}-brassRim`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E7B43" />
            <stop offset="35%" stopColor="#E3C78F" />
            <stop offset="65%" stopColor="#C9A66B" />
            <stop offset="100%" stopColor="#8A6833" />
          </linearGradient>
          <linearGradient id={`${uid}-pedestal`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D8C7B0" />
            <stop offset="35%" stopColor="#FFFDF8" />
            <stop offset="70%" stopColor="#EFE3D1" />
            <stop offset="100%" stopColor="#C7B399" />
          </linearGradient>

          {/* Rasmalai gradients */}
          <linearGradient id={`${uid}-rasmalaiBody`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EAD8B8" />
            <stop offset="22%" stopColor="#FFFDF7" />
            <stop offset="55%" stopColor="#FFF8EA" />
            <stop offset="85%" stopColor="#F0DFC2" />
            <stop offset="100%" stopColor="#DFC79F" />
          </linearGradient>
          <radialGradient id={`${uid}-rasmalaiTop`} cx="42%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#FFF7E6" />
            <stop offset="100%" stopColor="#EEDBB9" />
          </radialGradient>
          <linearGradient id={`${uid}-rasmalaiDrip`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8E7C2" />
            <stop offset="100%" stopColor="#E8C98E" />
          </linearGradient>

          {/* Black Forest gradients */}
          <linearGradient id={`${uid}-bfBody`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#26130E" />
            <stop offset="26%" stopColor="#4A2B22" />
            <stop offset="58%" stopColor="#3B2018" />
            <stop offset="88%" stopColor="#29150F" />
            <stop offset="100%" stopColor="#1D0E0A" />
          </linearGradient>
          <radialGradient id={`${uid}-bfTop`} cx="42%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="70%" stopColor="#F5ECE2" />
            <stop offset="100%" stopColor="#DFCFC0" />
          </radialGradient>
          <radialGradient id={`${uid}-cherryGrad`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#C93B52" />
            <stop offset="50%" stopColor="#8A1629" />
            <stop offset="100%" stopColor="#4A0914" />
          </radialGradient>

          {/* Chocolate Truffle gradients */}
          <linearGradient id={`${uid}-truffleBody`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#24120D" />
            <stop offset="22%" stopColor="#543125" />
            <stop offset="52%" stopColor="#41241B" />
            <stop offset="82%" stopColor="#2A150F" />
            <stop offset="100%" stopColor="#1B0C08" />
          </linearGradient>
          <radialGradient id={`${uid}-truffleTop`} cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#6B4031" />
            <stop offset="45%" stopColor="#45261C" />
            <stop offset="100%" stopColor="#24120C" />
          </radialGradient>
          <linearGradient id={`${uid}-ganacheGloss`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8E5A46" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#4D2B20" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#23110C" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse
          cx="210"
          cy={showStand ? 344 : 292}
          rx={showStand ? 148 : 136}
          ry={showStand ? 22 : 24}
          fill={`url(#${uid}-groundShadow)`}
        />

        {/* Cake Stand */}
        {showStand && (
          <g>
            {/* Base foot */}
            <path
              d="M148 336 C148 326, 272 326, 272 336 L282 342 C282 349, 138 349, 138 342 Z"
              fill={`url(#${uid}-pedestal)`}
            />
            <ellipse cx="210" cy="341" rx="72" ry="8" fill={`url(#${uid}-brassRim)`} opacity="0.65" />
            {/* Pedestal stem */}
            <path
              d="M192 288 C194 306, 182 322, 166 334 L254 334 C238 322, 226 306, 228 288 Z"
              fill={`url(#${uid}-pedestal)`}
            />
            {/* Plate underside shadow */}
            <ellipse cx="210" cy="285" rx="146" ry="24" fill={`url(#${uid}-brassRim)`} />
            {/* Plate top */}
            <ellipse cx="210" cy="279" rx="146" ry="23" fill={`url(#${uid}-standPlate)`} />
            <ellipse cx="210" cy="278" rx="134" ry="18" fill="#FFFDF9" opacity="0.7" />
            {/* Contact shadow under cake on plate */}
            <ellipse cx="210" cy="272" rx="116" ry="18" fill="#2E1C16" opacity="0.18" />
          </g>
        )}

        {/* Main Cake Cylinder */}
        <g transform={showStand ? 'translate(0, 0)' : 'translate(0, 12)'}>
          {/* Cake Side Wall */}
          <path
            d="M102 152 L102 256 C102 276, 318 276, 318 256 L318 152 Z"
            fill={
              isRasmalai
                ? `url(#${uid}-rasmalaiBody)`
                : isBlackForest
                ? `url(#${uid}-bfBody)`
                : `url(#${uid}-truffleBody)`
            }
          />

          {/* Black Forest visible cream middle ribbon */}
          {isBlackForest && (
            <path
              d="M102 204 C102 222, 318 222, 318 204 L318 216 C318 234, 102 234, 102 216 Z"
              fill="#FFFBF4"
              opacity="0.92"
            />
          )}

          {/* Rasmalai subtle cardamom-cream glaze drips */}
          {isRasmalai && (
            <path
              d="M102 154 C112 182, 124 180, 130 162 C138 190, 152 195, 160 168 C170 186, 186 202, 196 172 C206 196, 224 198, 232 172 C244 190, 260 192, 268 168 C278 186, 294 184, 302 162 C308 175, 314 172, 318 154 Z"
              fill={`url(#${uid}-rasmalaiDrip)`}
              opacity="0.55"
            />
          )}

          {/* Chocolate Truffle glossy ganache drips */}
          {isTruffle && (
            <>
              <path
                d="M102 152 C110 192, 124 198, 132 166 C140 208, 158 214, 166 172 C176 196, 192 222, 204 176 C214 206, 232 210, 240 174 C252 198, 268 202, 276 170 C286 192, 302 192, 310 164 C314 174, 316 168, 318 152 Z"
                fill={`url(#${uid}-ganacheGloss)`}
              />
              {/* Specular highlight on side */}
              <path
                d="M126 165 C124 195, 125 230, 128 254"
                stroke="#9C6B56"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.28"
              />
            </>
          )}

          {/* Cake Top Surface */}
          <ellipse
            cx="210"
            cy="152"
            rx="108"
            ry="28"
            fill={
              isRasmalai
                ? `url(#${uid}-rasmalaiTop)`
                : isBlackForest
                ? `url(#${uid}-bfTop)`
                : `url(#${uid}-truffleTop)`
            }
          />

          {/* Top rim soft highlight */}
          <ellipse
            cx="210"
            cy="152"
            rx="106"
            ry="26"
            stroke={isTruffle ? '#7A4C3B' : '#FFFFFF'}
            strokeWidth="1.5"
            opacity="0.45"
          />

          {/* === RASMALAI TOPPINGS & PIPING === */}
          {isRasmalai && (
            <g>
              {/* Base pistachio & cream border */}
              {[116, 134, 154, 176, 198, 222, 244, 266, 286, 304].map((x, idx) => {
                const y = 260 + Math.sin(((x - 102) / 216) * Math.PI) * 11;
                return (
                  <g key={x}>
                    <ellipse cx={x} cy={y} rx="11" ry="7" fill="#FFFDF8" />
                    <ellipse cx={x - 1} cy={y - 1} rx="8" ry="4.5" fill="#F6E9CE" />
                    {idx % 2 === 0 && (
                      <polygon
                        points={`${x - 4},${y - 3} ${x + 1},${y - 6} ${x + 4},${y - 2}`}
                        fill="#7F9B57"
                      />
                    )}
                  </g>
                );
              })}

              {/* Top whipped cream rosettes */}
              {[
                [128, 150],
                [154, 138],
                [190, 131],
                [230, 131],
                [266, 138],
                [292, 150],
                [262, 165],
                [210, 171],
                [158, 165],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <ellipse cx={cx} cy={cy + 2} rx="15" ry="9" fill="#EBD7B5" opacity="0.6" />
                  <ellipse cx={cx} cy={cy} rx="14" ry="8.5" fill="#FFFDF9" />
                  <path
                    d={`M${cx - 6} ${cy} C${cx - 4} ${cy - 6}, ${cx + 4} ${cy - 6}, ${cx + 6} ${cy}`}
                    fill="#FFF7E6"
                  />
                  {/* Saffron strand on rosette */}
                  <path
                    d={`M${cx - 5} ${cy - 3} Q${cx} ${cy - 7} ${cx + 5} ${cy - 2}`}
                    stroke="#C83E1B"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </g>
              ))}

              {/* Crushed pistachio crown cluster in center */}
              {[
                [195, 148, 7, 4, '#6E8C4A', 12],
                [212, 145, 8, 4.5, '#8DA963', -18],
                [224, 151, 6.5, 3.8, '#A8B98A', 28],
                [203, 154, 7.5, 4, '#7D9B56', -8],
                [186, 153, 5.5, 3.5, '#9DB677', 40],
                [216, 156, 6, 3.2, '#6A8746', -30],
                [234, 147, 5, 3, '#8DA963', 15],
                [178, 147, 5.5, 3.2, '#A8B98A', -20],
                [208, 140, 5, 2.8, '#7A9753', 10],
              ].map(([x, y, rx, ry, color, rot], i) => (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx={rx}
                  ry={ry}
                  fill={color}
                  transform={`rotate(${rot} ${x} ${y})`}
                />
              ))}

              {/* Central saffron threads */}
              <path d="M198 144 Q208 136 218 143" stroke="#C83E1B" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M204 150 Q215 142 224 151" stroke="#D95D24" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M192 152 Q202 146 211 153" stroke="#B83214" strokeWidth="1.5" strokeLinecap="round" />

              {/* Subtle gold leaf fleck */}
              <polygon points="207,147 213,144 215,149 209,151" fill="#D9B46A" opacity="0.9" />
            </g>
          )}

          {/* === BLACK FOREST TOPPINGS === */}
          {isBlackForest && (
            <g>
              {/* Chocolate shavings scattered on sides */}
              {[
                [122, 178, 18],
                [145, 192, -22],
                [178, 184, 15],
                [222, 186, -12],
                [264, 182, 24],
                [294, 176, -18],
                [134, 236, -14],
                [188, 242, 20],
                [246, 240, -16],
                [286, 234, 12],
              ].map(([x, y, rot], i) => (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="12"
                  height="5"
                  rx="2"
                  fill="#23120D"
                  stroke="#5A362A"
                  strokeWidth="0.6"
                  transform={`rotate(${rot} ${x} ${y})`}
                />
              ))}

              {/* Top chocolate curls */}
              {[
                [176, 150, -12],
                [198, 146, 22],
                [214, 153, -18],
                [234, 148, 15],
                [206, 140, 6],
                [190, 156, 30],
                [224, 157, -25],
              ].map(([x, y, rot], i) => (
                <path
                  key={i}
                  d={`M${x - 7} ${y} Q${x} ${y - 7} ${x + 7} ${y + 1}`}
                  stroke="#3A2018"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  transform={`rotate(${rot} ${x} ${y})`}
                />
              ))}

              {/* Cream rosettes + glossy cherries */}
              {[
                [136, 146],
                [172, 134],
                [210, 130],
                [248, 134],
                [284, 146],
                [254, 163],
                [210, 169],
                [166, 163],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <ellipse cx={cx} cy={cy + 2} rx="14" ry="8" fill="#E3D7CA" opacity="0.6" />
                  <ellipse cx={cx} cy={cy} rx="13" ry="7.5" fill="#FFFDF9" />
                  {/* Cherry */}
                  <circle cx={cx} cy={cy - 5} r="7.5" fill={`url(#${uid}-cherryGrad)`} />
                  {/* Cherry specular highlight */}
                  <ellipse cx={cx - 2.5} cy={cy - 7.5} rx="2.2" ry="1.4" fill="#FFFFFF" opacity="0.7" />
                  {/* Cherry stem */}
                  <path
                    d={`M${cx} ${cy - 12} Q${cx + 4} ${cy - 20} ${cx + 9} ${cy - 21}`}
                    stroke="#4C6B3C"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>
          )}

          {/* === CHOCOLATE TRUFFLE TOPPINGS === */}
          {isTruffle && (
            <g>
              {/* Piped ganache swirls */}
              {[
                [138, 148],
                [174, 135],
                [210, 131],
                [246, 135],
                [282, 148],
                [252, 164],
                [210, 169],
                [168, 164],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <ellipse cx={cx} cy={cy + 2} rx="13" ry="8" fill="#1B0D09" opacity="0.55" />
                  <ellipse cx={cx} cy={cy} rx="12" ry="7.5" fill="#4A2B20" />
                  <ellipse cx={cx - 1} cy={cy - 2.5} rx="8" ry="4.5" fill="#633B2D" />
                  <circle cx={cx - 2} cy={cy - 4} r="2.2" fill="#8C5945" opacity="0.7" />
                </g>
              ))}

              {/* Center truffle spheres */}
              {[
                [198, 148, 10],
                [220, 147, 9.5],
                [209, 139, 10.5],
              ].map(([cx, cy, r], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r={r} fill={`url(#${uid}-ganacheGloss)`} />
                  <ellipse cx={cx - 3} cy={cy - 3.5} rx="3" ry="1.8" fill="#B88672" opacity="0.55" />
                </g>
              ))}

              {/* Delicate gold accent flecks */}
              <polygon points="205,135 210,132 212,137 207,138" fill="#D4AF6A" opacity="0.92" />
              <polygon points="224,145 228,143 229,147 225,148" fill="#D4AF6A" opacity="0.85" />
            </g>
          )}
        </g>

        {/* Floating decorative pistachio & saffron elements for Hero 3D depth */}
        {floatingGarnish && (
          <g>
            <g className="animate-garnish-a">
              <ellipse cx="64" cy="112" rx="9" ry="5.5" fill="#8DA963" transform="rotate(-24 64 112)" />
              <ellipse cx="63" cy="111" rx="6" ry="3.2" fill="#B5C994" transform="rotate(-24 63 111)" />
              <path d="M338 98 Q348 88 358 96" stroke="#C83E1B" strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <g className="animate-garnish-b">
              <ellipse cx="354" cy="184" rx="8" ry="4.8" fill="#7D9B56" transform="rotate(28 354 184)" />
              <ellipse cx="353" cy="183" rx="5" ry="2.8" fill="#A8B98A" transform="rotate(28 353 183)" />
              <path d="M74 206 Q84 198 92 206" stroke="#D95D24" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
