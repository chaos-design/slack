/**
 * 水墨山水加载动画：宣纸长卷上三层墨山（远淡近浓）微微起伏，
 * 两条雾带在画间漂移，右下朱砂落款。样式见 globals.css 的
 * `.ink-landscape` 一族，learn / slides 页共用。
 */
export function InkLoading() {
  return (
    <div className="ink-landscape">
      <svg
        className="ink-landscape-mountains"
        viewBox="0 0 160 96"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="ink-peak-far"
          d="M0 58 C 24 44, 44 54, 68 46 C 92 38, 118 52, 140 44 C 148 41, 154 44, 160 42 L 160 96 L 0 96 Z"
        />
        <path
          className="ink-peak-mid"
          d="M0 70 C 20 60, 40 68, 58 58 C 80 46, 100 64, 122 56 C 138 50, 150 58, 160 54 L 160 96 L 0 96 Z"
        />
        <path
          className="ink-peak-near"
          d="M0 82 C 26 72, 48 82, 72 72 C 96 62, 118 80, 140 70 C 150 66, 156 72, 160 70 L 160 96 L 0 96 Z"
        />
      </svg>
      <span className="ink-mist ink-mist-1" aria-hidden="true" />
      <span className="ink-mist ink-mist-2" aria-hidden="true" />
      <span className="ink-seal" aria-hidden="true" />
    </div>
  );
}
