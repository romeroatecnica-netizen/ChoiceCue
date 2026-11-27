import React, { useId } from 'react';
import type { EndingTier, SceneVisualMood, StoryId } from '../types/story';

interface ChoiceSceneSvgProps {
  storyId: StoryId;
  sceneId: string;
  mood: SceneVisualMood;
  items: string[];
  isEnding?: boolean;
  endingTier?: EndingTier;
  sceneTitle: string;
  storyTitle: string;
}

export const ChoiceSceneSvg: React.FC<ChoiceSceneSvgProps> = ({
  storyId,
  sceneId,
  mood,
  items,
  isEnding,
  endingTier,
  sceneTitle,
  storyTitle,
}) => {
  const uid = useId().replace(/:/g, '');
  const hasItem = (key: string) => items.includes(key);

  const isStorm = mood === 'storm';
  const isSecret = mood === 'secret';
  const isInterior = mood === 'interior';
  const isTriumph = mood === 'ending_triumph' || endingTier === 'triumph';
  const isMystery = mood === 'ending_mystery' || endingTier === 'mystery';
  const isReflection = mood === 'ending_reflection' || endingTier === 'reflection';

  const getSkyPalette = (): [string, string, string] => {
    if (storyId === 'lighthouse') {
      if (isTriumph) return ['#0F172A', '#1E3A8A', '#0D9488'];
      if (isReflection) return ['#1E293B', '#334155', '#F59E0B'];
      if (isSecret) return ['#082F49', '#0E7490', '#065F46'];
      if (isStorm) return ['#0F172A', '#1E293B', '#334155'];
      return ['#0F172A', '#1E3A8A', '#2563EB'];
    }
    if (storyId === 'skybridge') {
      if (isTriumph) return ['#1E1B4B', '#1D4ED8', '#F59E0B'];
      if (isReflection) return ['#312E81', '#9D174D', '#F59E0B'];
      if (isInterior) return ['#1E293B', '#3B2F2F', '#B45309'];
      return ['#0F172A', '#1E40AF', '#60A5FA'];
    }
    if (storyId === 'bazaar') {
      if (isReflection) return ['#1E1B4B', '#7C2D12', '#F59E0B'];
      if (isSecret) return ['#090D1F', '#1E1B4B', '#0F766E'];
      return ['#0B1120', '#1E1B4B', '#312E81'];
    }
    // cabin
    if (isTriumph || isMystery) return ['#090E1A', '#0F172A', '#065F46'];
    if (isReflection) return ['#1E293B', '#334155', '#D97706'];
    if (isInterior) return ['#1C1917', '#451A03', '#78350F'];
    return ['#0F172A', '#1E3A8A', '#1E293B'];
  };

  const [skyTop, skyMid, skyBottom] = getSkyPalette();

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
      <svg
        viewBox="0 0 800 380"
        className="block h-auto w-full select-none"
        role="img"
        aria-label={`${storyTitle} — ${sceneTitle}`}
      >
        <title>{`${storyTitle}: ${sceneTitle}`}</title>
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="55%" stopColor={skyMid} />
            <stop offset="100%" stopColor={skyBottom} />
          </linearGradient>

          <linearGradient id={`beam-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.92" />
            <stop offset="50%" stopColor={hasItem('prism_lens') ? '#34D399' : '#FDE68A'} stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`aurora-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0" />
            <stop offset="35%" stopColor="#34D399" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>

          <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Backdrop Sky */}
        <rect width="800" height="380" fill={`url(#sky-${uid})`} />

        {/* Subtle Starfield */}
        {!isInterior && (
          <g fill="#E2E8F0" opacity={isStorm ? 0.25 : 0.75}>
            <circle cx="84" cy="52" r="1.4" />
            <circle cx="152" cy="88" r="1.1" />
            <circle cx="220" cy="40" r="1.6" />
            <circle cx="315" cy="66" r="1.2" />
            <circle cx="468" cy="36" r="1.5" />
            <circle cx="556" cy="78" r="1.2" />
            <circle cx="642" cy="44" r="1.7" />
            <circle cx="725" cy="90" r="1.3" />
          </g>
        )}

        {/* ==================== STORY 1: LIGHTHOUSE ==================== */}
        {storyId === 'lighthouse' && (
          <g>
            {/* Moon or Dawn Sun */}
            <circle
              cx={isReflection ? 640 : 140}
              cy={isReflection ? 150 : 86}
              r={isReflection ? 42 : 28}
              fill={isReflection ? '#FCD34D' : '#E0F2FE'}
              opacity={isStorm ? 0.28 : 0.85}
            />

            {/* Storm Rain / Clouds */}
            {isStorm && (
              <g stroke="#94A3B8" strokeWidth="1.5" opacity="0.45">
                <line x1="90" y1="30" x2="70" y2="110" />
                <line x1="210" y1="50" x2="190" y2="135" />
                <line x1="360" y1="20" x2="340" y2="105" />
                <line x1="590" y1="40" x2="570" y2="125" />
                <line x1="710" y1="25" x2="690" y2="115" />
              </g>
            )}

            {/* Lighthouse Beam */}
            {(sceneId === 'lantern_room' || isTriumph || hasItem('prism_lens')) && (
              <g className="svg-beam">
                <polygon
                  points="440,126 800,45 800,205"
                  fill={`url(#beam-${uid})`}
                />
                <polygon
                  points="440,126 0,72 0,188"
                  fill={`url(#beam-${uid})`}
                  opacity="0.45"
                />
              </g>
            )}

            {/* Distant Schooner */}
            <g
              transform={
                isTriumph
                  ? 'translate(615, 245)'
                  : isStorm
                  ? 'translate(585, 256) rotate(-4)'
                  : 'translate(600, 252)'
              }
            >
              <path d="M0,22 L76,22 L64,34 L12,34 Z" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.2" />
              <line x1="28" y1="22" x2="28" y2="-16" stroke="#CBD5E1" strokeWidth="2" />
              <line x1="50" y1="22" x2="50" y2="-8" stroke="#CBD5E1" strokeWidth="1.6" />
              <polygon points="29,-14 48,14 29,14" fill="#F8FAFC" opacity="0.82" />
              <polygon points="51,-6 68,14 51,14" fill="#E2E8F0" opacity="0.72" />
              <circle cx="28" cy="-18" r="3" fill="#FBBF24" />
            </g>

            {/* Sea Cave Arch when in cave or discovery */}
            {(isSecret || sceneId === 'end_submerged_chart') && (
              <g opacity="0.9">
                <path
                  d="M0,260 Q140,180 260,290 L0,310 Z"
                  fill="#064E3B"
                />
                <ellipse cx="145" cy="285" rx="75" ry="16" fill="#34D399" opacity="0.35" />
              </g>
            )}

            {/* Basalt Cliff & Jetty */}
            <path d="M0,290 L190,265 L350,248 L495,248 L555,295 L0,320 Z" fill="#0F172A" />
            <rect x="88" y="274" width="128" height="8" rx="2" fill="#334155" />
            <rect x="108" y="282" width="8" height="30" fill="#1E293B" />
            <rect x="184" y="282" width="8" height="30" fill="#1E293B" />

            {/* Lighthouse Tower */}
            <g>
              <polygon points="402,250 478,250 462,146 418,146" fill="#F8FAFC" />
              <polygon points="410,210 470,210 466,184 414,184" fill="#1E40AF" />
              <rect x="412" y="138" width="56" height="10" rx="2" fill="#0F172A" />
              <rect x="422" y="112" width="36" height="26" fill="#FEF3C7" opacity={isTriumph || sceneId === 'lantern_room' ? 0.95 : 0.45} />
              <path d="M416,112 L440,90 L464,112 Z" fill="#1E293B" />
              <circle cx="440" cy="86" r="4" fill="#D97706" />
              {/* Keeper study warm window */}
              <rect x="434" y="218" width="12" height="18" rx="6" fill="#F59E0B" opacity="0.9" />
            </g>

            {/* Ocean Waves & Bioluminescence */}
            <path
              d="M0,310 Q100,294 200,310 T400,310 T600,310 T800,310 L800,380 L0,380 Z"
              fill={isMystery ? '#065F46' : '#0C4A6E'}
            />
            <path
              d="M0,334 Q90,322 180,334 T360,334 T540,334 T720,334 T800,334 L800,380 L0,380 Z"
              fill="#082F49"
            />
            {(isMystery || hasItem('tidal_chart')) && (
              <path
                d="M140,322 Q290,308 440,322 T740,322"
                fill="none"
                stroke="#34D399"
                strokeWidth="3"
                strokeDasharray="10 8"
                opacity="0.85"
              />
            )}
          </g>
        )}

        {/* ==================== STORY 2: SKYBRIDGE ==================== */}
        {storyId === 'skybridge' && (
          <g>
            {/* Distant Cloud Layers */}
            <path
              d="M0,310 Q120,275 240,305 T500,295 T800,310 L800,380 L0,380 Z"
              fill="#E2E8F0"
              opacity="0.22"
            />
            <path
              d="M0,335 Q160,305 320,335 T640,320 T800,335 L800,380 L0,380 Z"
              fill="#F8FAFC"
              opacity="0.32"
            />

            {/* Giant Rotating Gears */}
            <g className={isTriumph || hasItem('gear_key') ? 'svg-spin' : ''} opacity="0.88">
              <circle cx="400" cy="175" r="64" fill="none" stroke="#F59E0B" strokeWidth="10" strokeDasharray="18 10" />
              <circle cx="400" cy="175" r="44" fill="#1E293B" stroke="#FBBF24" strokeWidth="4" />
              <circle cx="400" cy="175" r="14" fill={hasItem('gear_key') || isTriumph ? '#10B981' : '#94A3B8'} />
            </g>

            <g opacity="0.55">
              <circle cx="230" cy="215" r="36" fill="none" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="12 8" />
              <circle cx="570" cy="210" r="40" fill="none" stroke="#CBD5E1" strokeWidth="6" strokeDasharray="12 8" />
            </g>

            {/* Twin Sky Towers & Arch */}
            <rect x="84" y="130" width="76" height="210" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="2" />
            <path d="M80,130 L122,82 L164,130 Z" fill="#1E40AF" />
            <rect x="640" y="118" width="84" height="222" rx="6" fill="#0F172A" stroke="#475569" strokeWidth="2" />
            <path d="M634,118 L682,66 L730,118 Z" fill="#1E40AF" />

            {/* Suspension Sky-Bridge */}
            <path d="M160,185 Q400,248 640,185" fill="none" stroke="#F59E0B" strokeWidth="4" />
            <path d="M160,235 L640,235" stroke="#CBD5E1" strokeWidth="6" />
            <line x1="250" y1="205" x2="250" y2="235" stroke="#94A3B8" strokeWidth="2" />
            <line x1="400" y1="216" x2="400" y2="235" stroke="#94A3B8" strokeWidth="2" />
            <line x1="550" y1="205" x2="550" y2="235" stroke="#94A3B8" strokeWidth="2" />

            {/* Sky-Tram Gondola */}
            <g className="svg-float" transform={hasItem('tram_pass') || sceneId === 'end_cloud_express' ? 'translate(500, 128)' : 'translate(245, 146)'}>
              <line x1="34" y1="-20" x2="34" y2="0" stroke="#E2E8F0" strokeWidth="3" />
              <rect x="6" y="0" width="56" height="32" rx="8" fill="#D97706" stroke="#FEF3C7" strokeWidth="2" />
              <rect x="14" y="8" width="16" height="12" rx="2" fill="#FEF08A" />
              <rect x="38" y="8" width="16" height="12" rx="2" fill="#FEF08A" />
            </g>

            {/* Blueprint Geometric Overlay */}
            {(hasItem('blueprint') || isMystery) && (
              <g stroke="#34D399" strokeWidth="1.2" opacity="0.65" fill="none">
                <circle cx="400" cy="175" r="95" strokeDasharray="6 6" />
                <line x1="290" y1="175" x2="510" y2="175" />
                <line x1="400" y1="70" x2="400" y2="280" />
              </g>
            )}

            {/* Warm Tower Windows */}
            <rect x="110" y="160" width="24" height="32" rx="12" fill="#FBBF24" />
            <rect x="670" y="148" width="24" height="34" rx="12" fill="#FBBF24" />
          </g>
        )}

        {/* ==================== STORY 3: BAZAAR ==================== */}
        {storyId === 'bazaar' && (
          <g>
            {/* Crescent Moon */}
            <circle cx="660" cy="82" r="28" fill="#FEF3C7" opacity="0.9" />
            <circle cx="672" cy="76" r="24" fill={skyTop} />

            {/* Celestial Astrolabe Rings */}
            {(hasItem('astrolabe') || hasItem('star_map') || isTriumph) && (
              <g opacity="0.72" fill="none" stroke="#FBBF24" strokeWidth="1.5">
                <circle cx="400" cy="110" r="68" strokeDasharray="5 5" />
                <circle cx="400" cy="110" r="46" />
                <polyline points="355,110 400,72 445,110 400,148 355,110" />
              </g>
            )}

            {/* Bazaar Arches & Rooftops */}
            <path d="M40,340 L40,185 Q120,125 200,185 L200,340 Z" fill="#1E293B" stroke="#475569" strokeWidth="2" />
            <path d="M220,340 L220,160 Q400,90 580,160 L580,340 Z" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
            <path d="M600,340 L600,185 Q680,125 760,185 L760,340 Z" fill="#1E293B" stroke="#475569" strokeWidth="2" />

            {/* Hanging Paper Lanterns */}
            <g className="svg-float">
              <line x1="120" y1="156" x2="120" y2="195" stroke="#CBD5E1" strokeWidth="1.5" />
              <ellipse cx="120" cy="212" rx="14" ry="20" fill="#2563EB" stroke="#93C5FD" strokeWidth="2" />

              <line x1="310" y1="130" x2="310" y2="176" stroke="#CBD5E1" strokeWidth="1.5" />
              <ellipse cx="310" cy="194" rx="16" ry="22" fill="#D97706" stroke="#FDE68A" strokeWidth="2" />

              <line x1="400" y1="120" x2="400" y2="164" stroke="#CBD5E1" strokeWidth="1.5" />
              <ellipse cx="400" cy="182" rx="18" ry="24" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="2" />

              <line x1="490" y1="130" x2="490" y2="176" stroke="#CBD5E1" strokeWidth="1.5" />
              <ellipse cx="490" cy="194" rx="16" ry="22" fill="#D97706" stroke="#FDE68A" strokeWidth="2" />

              <line x1="680" y1="156" x2="680" y2="195" stroke="#CBD5E1" strokeWidth="1.5" />
              <ellipse cx="680" cy="212" rx="14" ry="20" fill="#2563EB" stroke="#93C5FD" strokeWidth="2" />
            </g>

            {/* Spice Bowls & Saffron Brazier */}
            <rect x="0" y="320" width="800" height="60" fill="#0F172A" />
            <g transform="translate(275, 292)">
              <path d="M0,24 Q30,42 60,24 Z" fill="#D97706" />
              <polygon points="8,24 30,4 52,24" fill="#F59E0B" />
              <path d="M90,24 Q120,42 150,24 Z" fill="#B45309" />
              <polygon points="98,24 120,2 142,24" fill="#EF4444" />
              <path d="M180,24 Q210,42 240,24 Z" fill="#059669" />
              <polygon points="188,24 210,6 232,24" fill="#10B981" />
            </g>
            {hasItem('saffron_seal') && (
              <circle cx="400" cy="285" r="46" fill={`url(#glow-${uid})`} opacity="0.7" />
            )}
          </g>
        )}

        {/* ==================== STORY 4: CABIN ==================== */}
        {storyId === 'cabin' && (
          <g>
            {/* Aurora Borealis Ribbon */}
            <path
              d="M0,95 Q180,45 360,95 T720,75 L800,115 L800,45 Q620,10 420,55 T0,45 Z"
              fill={`url(#aurora-${uid})`}
              opacity={isInterior ? 0.25 : 0.9}
            />

            {/* Distant Alpine Peaks */}
            <polygon points="0,280 140,145 290,280" fill="#1E293B" />
            <polygon points="110,174 140,145 172,174 152,168 140,180 128,168" fill="#E2E8F0" />
            <polygon points="460,280 630,130 800,280" fill="#1E293B" />
            <polygon points="592,164 630,130 668,164 648,158 630,172 612,158" fill="#E2E8F0" />

            {/* Snowy Pine Trees */}
            {[65, 130, 650, 725].map((tx, idx) => (
              <g key={tx} transform={`translate(${tx}, ${idx % 2 === 0 ? 205 : 218})`}>
                <polygon points="0,0 -28,55 28,55" fill="#064E3B" />
                <polygon points="0,35 -36,92 36,92" fill="#065F46" />
                <polygon points="0,0 -16,32 16,32" fill="#F8FAFC" opacity="0.88" />
              </g>
            ))}

            {/* Cedar Cabin */}
            <g transform="translate(280, 185)">
              {/* Chimney & Smoke */}
              <rect x="168" y="4" width="22" height="44" fill="#475569" />
              {(hasItem('hearth_ember') || isInterior || isReflection) && (
                <g fill="#E2E8F0" opacity="0.55" className="svg-float">
                  <circle cx="179" cy="-12" r="7" />
                  <circle cx="186" cy="-28" r="10" />
                  <circle cx="177" cy="-46" r="12" />
                </g>
              )}
              {/* Roof */}
              <polygon points="-22,60 120,-8 262,60" fill="#334155" />
              <polygon points="-28,60 120,-14 268,60 250,65 120,0 -10,65" fill="#F8FAFC" />
              {/* Timber Walls */}
              <rect x="8" y="60" width="224" height="84" fill="#78350F" stroke="#451A03" strokeWidth="2" />
              {/* Glowing Windows & Door */}
              <rect x="34" y="82" width="42" height="36" rx="4" fill="#FBBF24" />
              <line x1="55" y1="82" x2="55" y2="118" stroke="#78350F" strokeWidth="3" />
              <line x1="34" y1="100" x2="76" y2="100" stroke="#78350F" strokeWidth="3" />

              <rect x="102" y="78" width="38" height="66" rx="4" fill="#451A03" />
              <circle cx="132" cy="112" r="3" fill="#F59E0B" />

              <rect x="164" y="82" width="42" height="36" rx="4" fill="#FBBF24" />
              <line x1="185" y1="82" x2="185" y2="118" stroke="#78350F" strokeWidth="3" />
              <line x1="164" y1="100" x2="206" y2="100" stroke="#78350F" strokeWidth="3" />
            </g>

            {/* Iron Lantern Glow */}
            {(hasItem('iron_lantern') || isTriumph) && (
              <circle cx="400" cy="290" r="95" fill={`url(#glow-${uid})`} opacity="0.72" />
            )}

            {/* Snow Ground & Creek */}
            <path d="M0,312 Q220,290 420,310 T800,305 L800,380 L0,380 Z" fill="#E2E8F0" />
            <path d="M520,330 Q620,342 740,380 L615,380 Q545,350 480,334 Z" fill="#38BDF8" opacity="0.55" />
          </g>
        )}

        {/* Ending Celebration Framing Glow */}
        {isEnding && (
          <rect
            x="8"
            y="8"
            width="784"
            height="364"
            rx="10"
            fill="none"
            stroke="#10B981"
            strokeWidth="2.5"
            opacity="0.7"
          />
        )}
      </svg>
    </div>
  );
};
