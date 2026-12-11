/**
 * 水墨山水加载动画（参考图1 的气象，强化国画签名）：
 * 宣纸浅底上一幅静谧远山——朱砂日轮悬于天际、近峰焦墨留白、
 * 远山薄雾层层、山影飞鸟、水面一舟，右下朱砂「钤印」周期性盖落。
 * 各层以不同周期错落漂移（视差呼吸），仅动 transform / opacity；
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
        {/* 朱砂日轮 */}
        <circle className="ink-sun" cx="58" cy="38" r="13" />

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
        {/* 中峰上的亭子 */}
        <g className="ink-pavilion">
          <path d="M98 52 L105 47 L112 52" />
          <path d="M101 52 L101 58 M105 52 L105 59 M109 52 L109 58" />
        </g>
        {/* 雾带 b：中近低空 */}
        <g className="ink-mist ink-mist-b">
          <rect x="-36" y="72" width="312" height="8" />
        </g>

        {/* 近山：焦墨主峰，留白为谷 */}
        <g className="ink-range ink-range-near">
          <path d="M0 92 C 24 84, 52 96, 82 88 C 112 80, 138 98, 168 88 C 198 78, 222 96, 240 90 L 240 110 L 0 110 Z" />
        </g>
        {/* 主峰落瀑 */}
        <g className="ink-falls">
          <path d="M182 88 L182 99" />
          <path d="M196 86 L196 99" />
        </g>

        {/* 山影飞鸟 */}
        <g className="ink-birds">
          <path d="M126 26 q3.5 -2.6 7 0 q3.5 -2.6 7 0" />
          <path d="M158 20 q3 -2.2 6 0 q3 -2.2 6 0" />
          <path d="M182 34 q2.6 -2 5.2 0 q2.6 -2 5.2 0" />
          <path d="M142 40 q2.2 -1.9 4.4 0 q2.2 -1.9 4.4 0" />
        </g>

        {/* 水面一舟渔翁 */}
        <g className="ink-boat">
          <path d="M86 100 C 95 104, 110 104, 119 100 L 114 103 C 106 105.5, 96 105.5, 91 103 Z" />
          <path d="M102 100 L102 93" />
          <circle cx="102" cy="91.5" r="1.9" />
        </g>
      </svg>
      {/* 朱砂钤印：周期性盖落 */}
      <span className="ink-seal" aria-hidden="true" />
    </div>
  );
}
