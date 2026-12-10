/**
 * 水墨晕染加载动画：宣纸上三处焦墨墨点先后落下，墨色在纸面
 * 晕染扩散（近大远小、快慢错落），墨意渐淡隐去，右下朱砂落款。
 * 样式见 globals.css 的 `.ink-bleed` 一族，learn / slides 页共用。
 */
export function InkLoading() {
  return (
    <div className="ink-bleed">
      <span className="ink-bleed-blob ink-bleed-blob-1" aria-hidden="true" />
      <span className="ink-bleed-blob ink-bleed-blob-2" aria-hidden="true" />
      <span className="ink-bleed-blob ink-bleed-blob-3" aria-hidden="true" />
      <span className="ink-seal" aria-hidden="true" />
    </div>
  );
}
