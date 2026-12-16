/**
 * URL のフラグメントが指す箇所を、始まりと終わりの loc にする。
 *
 * `1.5` は 1 つの箇所、`4.765-4.803` は範囲。終わりの上位の番号を省いた `4.765-803` も読む。
 * loc そのものが `-` を含むことがあるので、まず全体が 1 つの loc かを確かめ、違えば `-` の位置ごとに
 * 始まりと終わりの両方がある分け方を探す。
 *
 * @param has loc がこのテキストにあるかを答える
 * @returns 箇所が見つからなければ undefined
 */
export function resolveRange(
  target: string,
  has: (loc: string) => boolean,
): [start: string, end: string] | undefined {
  if (has(target)) return [target, target];
  for (let at = target.indexOf('-'); at !== -1; at = target.indexOf('-', at + 1)) {
    const start = target.slice(0, at);
    const end = target.slice(at + 1);
    if (!has(start)) continue;
    if (has(end)) return [start, end];
    const startParts = start.split('.');
    const endParts = end.split('.');
    if (endParts.length >= startParts.length) continue;
    const fullEnd = [...startParts.slice(0, startParts.length - endParts.length), ...endParts].join(
      '.',
    );
    if (has(fullEnd)) return [start, fullEnd];
  }
  return undefined;
}
