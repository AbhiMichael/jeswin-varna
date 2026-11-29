import React from 'react';

/**
 * Romantic Wedding Floral & Leaf Botanical Decorations
 * Featuring lush emerald & sage greenery with warm golden-yellow blossoms,
 * delicate buds, and graceful vines framing corners and sides.
 */

// Shared reusable SVG botanical definitions (gradients, shadows, filters)
const FloralDefs = () => (
  <defs>
    {/* Deep Emerald to Lush Sage Green Leaf Gradient */}
    <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#1a4224" />
      <stop offset="50%" stopColor="#295e38" />
      <stop offset="100%" stopColor="#418355" />
    </linearGradient>

    {/* Olive to Warm Celadon Leaf Gradient */}
    <linearGradient id="leafGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#255231" />
      <stop offset="60%" stopColor="#3d724c" />
      <stop offset="100%" stopColor="#679e76" />
    </linearGradient>

    {/* Golden Yellow Blossom Petal Gradient */}
    <linearGradient id="yellowPetalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#fff2a8" />
      <stop offset="35%" stopColor="#fed352" />
      <stop offset="75%" stopColor="#f5b82a" />
      <stop offset="100%" stopColor="#df9616" />
    </linearGradient>

    {/* Warm Amber Flower Center Disc Gradient */}
    <radialGradient id="flowerCenterDisc" cx="45%" cy="45%" r="55%">
      <stop offset="0%" stopColor="#e5a122" />
      <stop offset="65%" stopColor="#9e640e" />
      <stop offset="100%" stopColor="#663c05" />
    </radialGradient>

    {/* Subtle Botanical Drop Shadow for depth */}
    <filter id="botanicalShadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="1" dy="3" stdDeviation="2.5" floodColor="#1a2e1d" floodOpacity="0.16" />
    </filter>
  </defs>
);

// Individual Yellow Flower Blossom with overlapping layered petals and center
const Blossom = ({ cx, cy, scale = 1, rotation = 0 }) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
    {/* 5 rounded petals */}
    {[0, 72, 144, 216, 288].map((angle, i) => (
      <path
        key={i}
        d="M0,0 C-7,-14 -11,-24 0,-30 C11,-24 7,-14 0,0 Z"
        fill="url(#yellowPetalGrad)"
        stroke="#cca034"
        strokeWidth="0.8"
        transform={`rotate(${angle})`}
      />
    ))}
    {/* Inner small petal layer */}
    {[36, 108, 180, 252, 324].map((angle, i) => (
      <path
        key={`inner-${i}`}
        d="M0,0 C-5,-10 -8,-17 0,-21 C8,-17 5,-10 0,0 Z"
        fill="url(#yellowPetalGrad)"
        opacity="0.95"
        transform={`rotate(${angle})`}
      />
    ))}
    {/* Floral center core */}
    <circle cx="0" cy="0" r="7.5" fill="url(#flowerCenterDisc)" stroke="#cca034" strokeWidth="0.7" />
    {/* Stamen stamens accents */}
    <circle cx="-2.5" cy="-2.5" r="1" fill="#fff7b8" />
    <circle cx="2" cy="-2" r="1.1" fill="#fff7b8" />
    <circle cx="-1.5" cy="2.5" r="1.1" fill="#fff7b8" />
    <circle cx="2.5" cy="2" r="1" fill="#fff7b8" />
    <circle cx="0" cy="0" r="1.3" fill="#fffae0" />
  </g>
);

// Small Yellow Flower Bud
const FlowerBud = ({ cx, cy, rotation = 0, scale = 1 }) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
    {/* Green calyx/sepals */}
    <path d="M0,4 C-5,1 -6,-6 0,-12 C6,-6 5,1 0,4 Z" fill="url(#leafGrad1)" />
    {/* Peeking yellow petals */}
    <path d="M0,-3 C-4,-8 -3,-17 0,-21 C3,-17 4,-8 0,-3 Z" fill="url(#yellowPetalGrad)" stroke="#d4a329" strokeWidth="0.6" />
  </g>
);

// Leaf blade helper
const Leaf = ({ d, grad = 'url(#leafGrad1)', stroke = '#1c4d29', opacity = 1 }) => (
  <path d={d} fill={grad} stroke={stroke} strokeWidth="0.75" opacity={opacity} />
);

export default function GlimpseFloralDecorations() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-20 select-none">
      <svg className="w-0 h-0 absolute">
        <FloralDefs />
      </svg>

      {/* TOP-LEFT CORNER: Cascading eucalyptus branches & yellow wedding blossoms */}
      <div className="absolute top-0 left-0 w-[130px] min-[380px]:w-[160px] sm:w-[210px] md:w-[250px] aspect-square">
        <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_4px_12px_rgba(20,40,20,0.12)]">
          {/* Main sweeping branch */}
          <path
            d="M-10,-10 C35,25 70,60 115,100 C135,120 155,145 180,180"
            fill="none"
            stroke="#204d2b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Secondary branchlet */}
          <path
            d="M30,20 C65,15 110,30 150,55"
            fill="none"
            stroke="#265832"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M75,65 C95,95 105,130 110,165"
            fill="none"
            stroke="#265832"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Lush green foliage leaves */}
          <Leaf d="M10,8 C-2,28 12,48 30,35 C38,20 28,2 10,8 Z" />
          <Leaf d="M42,22 C32,45 52,65 68,48 C72,32 58,15 42,22 Z" grad="url(#leafGrad2)" />
          <Leaf d="M72,18 C65,38 85,55 102,42 C105,28 92,12 72,18 Z" />
          <Leaf d="M112,28 C110,50 132,62 148,48 C148,30 130,20 112,28 Z" grad="url(#leafGrad2)" />
          <Leaf d="M142,48 C145,68 168,75 178,58 C175,42 155,38 142,48 Z" />

          {/* Downward branch leaves */}
          <Leaf d="M48,58 C32,75 42,98 62,90 C68,75 62,55 48,58 Z" />
          <Leaf d="M78,85 C65,105 80,128 98,118 C102,100 95,80 78,85 Z" grad="url(#leafGrad2)" />
          <Leaf d="M92,125 C82,148 102,168 118,155 C120,138 108,120 92,125 Z" />
          <Leaf d="M115,145 C110,168 132,185 148,170 C148,152 132,138 115,145 Z" grad="url(#leafGrad2)" />

          {/* Golden Yellow Blossoms */}
          <Blossom cx={62} cy={38} scale={0.78} rotation={15} />
          <Blossom cx={110} cy={70} scale={0.92} rotation={-25} />
          <Blossom cx={145} cy={125} scale={0.65} rotation={40} />

          {/* Delicate flower buds */}
          <FlowerBud cx={165} cy={45} scale={0.75} rotation={60} />
          <FlowerBud cx={110} cy={175} scale={0.7} rotation={120} />
          <FlowerBud cx={188} cy={185} scale={0.65} rotation={75} />
        </svg>
      </div>

      {/* TOP-RIGHT CORNER: Symmetrical lush botanical bouquet with green leaves & yellow blooms */}
      <div className="absolute top-0 right-0 w-[130px] min-[380px]:w-[160px] sm:w-[210px] md:w-[250px] aspect-square transform scale-x-[-1]">
        <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_4px_12px_rgba(20,40,20,0.12)]">
          {/* Main sweeping branch */}
          <path
            d="M-10,-10 C35,25 70,60 115,100 C135,120 155,145 180,180"
            fill="none"
            stroke="#204d2b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Secondary branchlet */}
          <path
            d="M30,20 C65,15 110,30 150,55"
            fill="none"
            stroke="#265832"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M75,65 C95,95 105,130 110,165"
            fill="none"
            stroke="#265832"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Lush foliage */}
          <Leaf d="M10,8 C-2,28 12,48 30,35 C38,20 28,2 10,8 Z" />
          <Leaf d="M42,22 C32,45 52,65 68,48 C72,32 58,15 42,22 Z" grad="url(#leafGrad2)" />
          <Leaf d="M72,18 C65,38 85,55 102,42 C105,28 92,12 72,18 Z" />
          <Leaf d="M112,28 C110,50 132,62 148,48 C148,30 130,20 112,28 Z" grad="url(#leafGrad2)" />
          <Leaf d="M142,48 C145,68 168,75 178,58 C175,42 155,38 142,48 Z" />

          {/* Downward branch leaves */}
          <Leaf d="M48,58 C32,75 42,98 62,90 C68,75 62,55 48,58 Z" />
          <Leaf d="M78,85 C65,105 80,128 98,118 C102,100 95,80 78,85 Z" grad="url(#leafGrad2)" />
          <Leaf d="M92,125 C82,148 102,168 118,155 C120,138 108,120 92,125 Z" />
          <Leaf d="M115,145 C110,168 132,185 148,170 C148,152 132,138 115,145 Z" grad="url(#leafGrad2)" />

          {/* Golden Yellow Blossoms */}
          <Blossom cx={62} cy={38} scale={0.78} rotation={15} />
          <Blossom cx={110} cy={70} scale={0.92} rotation={-25} />
          <Blossom cx={145} cy={125} scale={0.65} rotation={40} />

          {/* Delicate flower buds */}
          <FlowerBud cx={165} cy={45} scale={0.75} rotation={60} />
          <FlowerBud cx={110} cy={175} scale={0.7} rotation={120} />
          <FlowerBud cx={188} cy={185} scale={0.65} rotation={75} />
        </svg>
      </div>

      {/* BOTTOM-LEFT CORNER: Upward floral sprig framing the control buttons */}
      <div className="absolute bottom-0 left-0 w-[120px] min-[380px]:w-[145px] sm:w-[190px] md:w-[220px] aspect-square">
        <svg viewBox="0 0 180 180" className="w-full h-full filter drop-shadow-[0_-4px_10px_rgba(20,40,20,0.1)]">
          {/* Arching stem from bottom corner */}
          <path
            d="M-10,190 C30,150 65,120 110,85 C130,70 150,55 170,30"
            fill="none"
            stroke="#22502d"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M40,160 C75,165 115,150 145,130"
            fill="none"
            stroke="#275c34"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Leaves */}
          <Leaf d="M25,170 C10,150 25,130 45,140 C48,158 38,172 25,170 Z" />
          <Leaf d="M50,140 C35,122 55,105 72,118 C72,135 60,148 50,140 Z" grad="url(#leafGrad2)" />
          <Leaf d="M80,120 C70,100 92,85 108,98 C108,115 95,128 80,120 Z" />
          <Leaf d="M115,95 C110,75 130,65 145,78 C142,95 128,105 115,95 Z" grad="url(#leafGrad2)" />
          <Leaf d="M140,65 C138,45 158,38 170,50 C165,68 152,75 140,65 Z" />

          {/* Bottom horizontal branch leaves */}
          <Leaf d="M70,158 C85,140 108,145 112,162 C98,172 80,172 70,158 Z" />
          <Leaf d="M110,145 C125,128 145,135 148,150 C135,160 118,160 110,145 Z" grad="url(#leafGrad2)" />

          {/* Golden Yellow Blossoms */}
          <Blossom cx={65} cy={135} scale={0.72} rotation={45} />
          <Blossom cx={105} cy={95} scale={0.85} rotation={-15} />

          {/* Flower Buds */}
          <FlowerBud cx={155} cy={42} scale={0.7} rotation={-45} />
          <FlowerBud cx={145} cy={125} scale={0.65} rotation={25} />
        </svg>
      </div>

      {/* BOTTOM-RIGHT CORNER: Symmetrical bottom botanical framing */}
      <div className="absolute bottom-0 right-0 w-[120px] min-[380px]:w-[145px] sm:w-[190px] md:w-[220px] aspect-square transform scale-x-[-1]">
        <svg viewBox="0 0 180 180" className="w-full h-full filter drop-shadow-[0_-4px_10px_rgba(20,40,20,0.1)]">
          {/* Arching stem */}
          <path
            d="M-10,190 C30,150 65,120 110,85 C130,70 150,55 170,30"
            fill="none"
            stroke="#22502d"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M40,160 C75,165 115,150 145,130"
            fill="none"
            stroke="#275c34"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Leaves */}
          <Leaf d="M25,170 C10,150 25,130 45,140 C48,158 38,172 25,170 Z" />
          <Leaf d="M50,140 C35,122 55,105 72,118 C72,135 60,148 50,140 Z" grad="url(#leafGrad2)" />
          <Leaf d="M80,120 C70,100 92,85 108,98 C108,115 95,128 80,120 Z" />
          <Leaf d="M115,95 C110,75 130,65 145,78 C142,95 128,105 115,95 Z" grad="url(#leafGrad2)" />
          <Leaf d="M140,65 C138,45 158,38 170,50 C165,68 152,75 140,65 Z" />

          {/* Bottom horizontal branch leaves */}
          <Leaf d="M70,158 C85,140 108,145 112,162 C98,172 80,172 70,158 Z" />
          <Leaf d="M110,145 C125,128 145,135 148,150 C135,160 118,160 110,145 Z" grad="url(#leafGrad2)" />

          {/* Golden Yellow Blossoms */}
          <Blossom cx={65} cy={135} scale={0.72} rotation={45} />
          <Blossom cx={105} cy={95} scale={0.85} rotation={-15} />

          {/* Flower Buds */}
          <FlowerBud cx={155} cy={42} scale={0.7} rotation={-45} />
          <FlowerBud cx={145} cy={125} scale={0.65} rotation={25} />
        </svg>
      </div>

      {/* MID-LEFT & MID-RIGHT SIDE GARLANDS (Visible on tablets and desktops, subtle and delicate on mobile) */}
      <div className="hidden sm:block absolute top-1/2 -translate-y-1/2 left-0 lg:left-2 w-[55px] md:w-[75px] h-[340px] opacity-80">
        <svg viewBox="0 0 80 340" className="w-full h-full filter drop-shadow-[0_2px_8px_rgba(20,40,20,0.08)]">
          {/* Gentle vertical climbing vine */}
          <path
            d="M-5,10 C25,60 10,120 28,170 C45,220 15,280 5,330"
            fill="none"
            stroke="#275c34"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <Leaf d="M12,45 C28,35 48,42 42,58 C30,68 15,60 12,45 Z" />
          <Leaf d="M18,105 C38,98 52,112 45,128 C30,135 18,122 18,105 Z" grad="url(#leafGrad2)" />
          <Leaf d="M22,175 C42,165 58,178 50,195 C35,202 22,190 22,175 Z" />
          <Leaf d="M15,245 C32,238 48,252 42,268 C28,272 16,260 15,245 Z" grad="url(#leafGrad2)" />
          <Leaf d="M8,305 C25,298 38,312 32,325 C20,330 10,320 8,305 Z" />

          {/* Small yellow florets along side vine */}
          <Blossom cx={32} cy={80} scale={0.52} rotation={20} />
          <Blossom cx={35} cy={210} scale={0.55} rotation={-10} />
          <FlowerBud cx={42} cy={145} scale={0.6} rotation={45} />
          <FlowerBud cx={35} cy={280} scale={0.55} rotation={-30} />
        </svg>
      </div>

      <div className="hidden sm:block absolute top-1/2 -translate-y-1/2 right-0 lg:right-2 w-[55px] md:w-[75px] h-[340px] opacity-80 transform scale-x-[-1]">
        <svg viewBox="0 0 80 340" className="w-full h-full filter drop-shadow-[0_2px_8px_rgba(20,40,20,0.08)]">
          {/* Gentle vertical climbing vine */}
          <path
            d="M-5,10 C25,60 10,120 28,170 C45,220 15,280 5,330"
            fill="none"
            stroke="#275c34"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <Leaf d="M12,45 C28,35 48,42 42,58 C30,68 15,60 12,45 Z" />
          <Leaf d="M18,105 C38,98 52,112 45,128 C30,135 18,122 18,105 Z" grad="url(#leafGrad2)" />
          <Leaf d="M22,175 C42,165 58,178 50,195 C35,202 22,190 22,175 Z" />
          <Leaf d="M15,245 C32,238 48,252 42,268 C28,272 16,260 15,245 Z" grad="url(#leafGrad2)" />
          <Leaf d="M8,305 C25,298 38,312 32,325 C20,330 10,320 8,305 Z" />

          {/* Small yellow florets along side vine */}
          <Blossom cx={32} cy={80} scale={0.52} rotation={20} />
          <Blossom cx={35} cy={210} scale={0.55} rotation={-10} />
          <FlowerBud cx={42} cy={145} scale={0.6} rotation={45} />
          <FlowerBud cx={35} cy={280} scale={0.55} rotation={-30} />
        </svg>
      </div>
    </div>
  );
}
