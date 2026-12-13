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

        {/* 远山：最淡最虚，垫底（路径超出 viewBox 两侧，裁切自然） */}
        <g className="ink-range ink-range-far">
          <path d="M-40 62 C -18 52, 6 58, 30 48 C 54 40, 78 54, 102 46 C 126 38, 150 56, 174 48 C 198 42, 222 54, 246 50 C 258 46, 270 52, 280 48 L 280 110 L -40 110 Z" />
        </g>
        {/* 雾带 a：远中低空 */}
        <g className="ink-mist ink-mist-a">
          <rect x="-36" y="54" width="312" height="9" />
        </g>

        {/* 中山：层叠起伏（路径超出 viewBox 两侧，裁切自然） */}
        <g className="ink-range ink-range-mid">
          <path d="M-40 78 C -20 72, -2 82, 18 74 C 40 66, 62 78, 84 70 C 106 62, 128 82, 150 74 C 172 66, 194 78, 216 72 C 238 66, 258 78, 280 74 L 280 110 L -40 110 Z" />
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

        {/* 近山：焦墨主峰（路径超出 viewBox 两侧，裁切自然） */}
        <g className="ink-range ink-range-near">
          <path d="M-40 94 C -18 86, 8 98, 34 90 C 60 82, 86 100, 112 90 C 138 80, 164 98, 190 88 C 216 78, 242 96, 280 92 L 280 110 L -40 110 Z" />
        </g>
      </svg>
    </div>
  );
}
