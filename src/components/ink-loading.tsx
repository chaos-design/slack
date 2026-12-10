/**
 * 水墨远山加载动画（参考图1 的气象）：宣纸浅底上，远山淡墨、雾带低空，
 * 各层以不同周期缓缓漂移（视差），山影两点远鸟，右下朱砂落款。
 * 样式见 globals.css 的 `.ink-scenery` 一族，learn / slides 页共用。
 */
export function InkLoading() {
  return (
    <div className="ink-scenery">
      <svg
        className="ink-scenery-canvas"
        viewBox="0 0 192 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g className="ink-range ink-range-far">
          <path d="M0 46 C 30 38, 55 44, 85 38 C 115 32, 150 42, 192 36 L 192 72 L 0 72 Z" />
        </g>
        <g className="ink-mist ink-mist-a">
          <rect x="-24" y="38" width="240" height="7" />
        </g>
        <g className="ink-range ink-range-mid">
          <path d="M0 54 C 26 48, 52 56, 80 50 C 108 44, 142 54, 172 48 C 182 46, 190 50, 192 49 L 192 72 L 0 72 Z" />
        </g>
        <g className="ink-mist ink-mist-b">
          <rect x="-24" y="52" width="240" height="6" />
        </g>
        <g className="ink-range ink-range-near">
          <path d="M0 63 C 30 59, 60 66, 96 61 C 132 56, 164 64, 192 60 L 192 72 L 0 72 Z" />
        </g>
        <g className="ink-birds">
          <path d="M88 24 q3 -2.6 6 0 q3 -2.6 6 0" />
          <path d="M108 30 q2.4 -2 4.8 0 q2.4 -2 4.8 0" />
        </g>
      </svg>
      <span className="ink-seal" aria-hidden="true" />
    </div>
  );
}
