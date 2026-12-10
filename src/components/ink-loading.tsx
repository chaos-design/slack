/**
 * 水墨山水加载动画（参考图1 的全景）：宣纸浅底上一幅静谧远山——
 * 左上淡日、层山薄雾（由远及近墨色渐浓、模糊渐小）、中峰上一座亭子、
 * 右岭落瀑、山影飞鸟、水面一舟渔翁，右下朱砂落款。
 * 各层以不同周期错落漂移（视差呼吸），仅动 transform；
 * 样式见 globals.css 的 `.ink-scenery` 一族，learn / slides 页共用。
 */
export function InkLoading() {
  return (
    <div className="ink-scenery">
      <svg
        className="ink-scenery-canvas"
        viewBox="0 0 200 84"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* 左上淡日 */}
        <circle className="ink-sun" cx="30" cy="19" r="7" />

        {/* 远山：最淡、最虚，垫底 */}
        <g className="ink-range ink-range-far">
          <path d="M0 48 C 18 38, 34 44, 52 34 C 70 26, 92 40, 112 32 C 132 24, 156 42, 176 34 C 188 30, 196 40, 200 36 L 200 84 L 0 84 Z" />
        </g>
        {/* 雾带 a：远中低空 */}
        <g className="ink-mist ink-mist-a">
          <rect x="-30" y="44" width="260" height="7" />
        </g>

        {/* 中山：中峰突起 */}
        <g className="ink-range ink-range-mid">
          <path d="M0 58 C 16 52, 32 60, 48 54 C 62 44, 78 46, 90 40 C 100 36, 108 50, 122 46 C 140 42, 158 58, 176 50 C 188 46, 196 54, 200 52 L 200 84 L 0 84 Z" />
        </g>
        {/* 中峰上的亭子 */}
        <g className="ink-pavilion">
          <path d="M84 38 L90 34 L96 38" />
          <path d="M86 38 L86 43 M90 38 L90 44 M94 38 L94 43" />
        </g>
        {/* 雾带 b：中近低空 */}
        <g className="ink-mist ink-mist-b">
          <rect x="-30" y="58" width="260" height="6" />
        </g>

        {/* 近山：最浓、最实 */}
        <g className="ink-range ink-range-near">
          <path d="M0 68 C 20 62, 44 70, 70 64 C 96 58, 120 70, 146 64 C 172 58, 190 68, 200 64 L 200 84 L 0 84 Z" />
        </g>
        {/* 右岭落瀑 */}
        <g className="ink-falls">
          <path d="M150 64 L150 73" />
          <path d="M162 62 L162 73" />
        </g>

        {/* 山影飞鸟 */}
        <g className="ink-birds">
          <path d="M104 16 q3 -2.4 6 0 q3 -2.4 6 0" />
          <path d="M132 12 q2.6 -2 5.2 0 q2.6 -2 5.2 0" />
          <path d="M150 24 q2.4 -2 4.8 0 q2.4 -2 4.8 0" />
          <path d="M120 28 q2 -1.8 4 0 q2 -1.8 4 0" />
        </g>

        {/* 水面一舟渔翁 */}
        <g className="ink-boat">
          <path d="M84 72 C 92 76, 106 76, 114 72 L 110 75 C 103 77.5, 93 77.5, 88 75 Z" />
          <path d="M98 72 L98 66" />
          <circle cx="98" cy="65" r="1.6" />
        </g>
      </svg>
      <span className="ink-seal" aria-hidden="true" />
    </div>
  );
}
