/**
 * 水墨山水加载动画：宣纸浅底，远山薄雾与一轮朱砂残阳沉入画面，
 * 与页面背景融为一体；主角是一只焦墨大雁，自画面中央缓缓飞向
 * 远山天际、渐小淡出，随后重来（循环）。仅动 transform / opacity；
 * 样式见 globals.css 的 `.ink-scenery` 一族，learn / slides 页共用。
 */
export function InkLoading() {
  return (
    <div className="ink-scenery">
      <svg
        className="ink-scenery-canvas"
        viewBox="0 0 240 110"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* 朱砂残阳：远山之上 */}
        <circle className="ink-sun" cx="178" cy="42" r="12" />

        {/* 远山：最淡最虚，垫底 */}
        <g className="ink-range ink-range-far">
          <path d="M0 60 C 22 50, 44 58, 66 48 C 88 40, 112 54, 134 46 C 158 38, 184 56, 208 48 C 222 44, 234 54, 240 50 L 240 110 L 0 110 Z" />
        </g>
        {/* 雾带 a：远中低空 */}
        <g className="ink-mist ink-mist-a">
          <rect x="-36" y="54" width="312" height="9" />
        </g>

        {/* 中山：层叠起伏 */}
        <g className="ink-range ink-range-mid">
          <path d="M0 76 C 18 70, 36 80, 56 72 C 74 64, 96 74, 116 66 C 138 58, 160 78, 182 70 C 202 62, 224 74, 240 70 L 240 110 L 0 110 Z" />
        </g>

        {/* 飞鸟：中央起笔，双翼一挥，滑翔飞向远处天际近大远小渐隐 */}
        <g className="ink-goose">
          <path className="ink-wing ink-wing-l" d="M101 44 Q108 39 114 42" />
          <path className="ink-wing ink-wing-r" d="M114 42 Q120 39 127 44" />
        </g>

        {/* 雾带 b：中近低空 */}
        <g className="ink-mist ink-mist-b">
          <rect x="-36" y="78" width="312" height="8" />
        </g>

        {/* 近山：焦墨主峰 */}
        <g className="ink-range ink-range-near">
          <path d="M0 92 C 24 84, 52 96, 82 88 C 112 80, 138 98, 168 88 C 198 78, 222 96, 240 90 L 240 110 L 0 110 Z" />
        </g>
      </svg>
    </div>
  );
}
