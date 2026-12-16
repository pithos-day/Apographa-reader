/**
 * Apographa のテキストを読む。
 *
 * Apographa の場所は環境変数 APOGRAPHA (既定は ~/ghq/github.com/pithos-day/Apographa)。
 * texts/<テキストの id>.json が箇所ごとの本文の配列で、形式は Apographa の README にある。
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const APOGRAPHA = process.env.APOGRAPHA ?? join(homedir(), 'ghq/github.com/pithos-day/Apographa');
const TEXTS = join(APOGRAPHA, 'texts');

/** URL のフラグメントにそのまま書ける loc。Archeion はこの前提でリンクを作る。 */
const LOC = /^[A-Za-z0-9.-]+$/;

interface Entry {
  loc: string;
  text: string;
  verse: boolean;
  witness?: string;
}

export interface Row extends Entry {
  /** この loc の最初の行なら、リンク先になる id。loc は 1 つのテキストに何行もある。 */
  id?: string;
  /** 直前の行と loc が違う行。左に loc を出す。 */
  numbered: boolean;
  /** 巻や見出し語が変わる行。前に余白を空ける。 */
  opensSection: boolean;
}

/** テキストの id (`<著者>/<作品>/<版>`) の一覧。 */
export function textIds(): string[] {
  if (!existsSync(TEXTS)) {
    throw new Error(`Apographa のテキストがない: ${TEXTS} (環境変数 APOGRAPHA で場所を指定する)`);
  }
  return readdirSync(TEXTS, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.json'))
    .map((file) => file.slice(0, -'.json'.length))
    .sort();
}

/** テキストの行。 */
export function textRows(id: string): Row[] {
  const entries: Entry[] = JSON.parse(readFileSync(join(TEXTS, `${id}.json`), 'utf8'));
  const linked = new Set<string>();
  let previous: string | undefined;
  return entries.map((entry) => {
    const { loc } = entry;
    if (!LOC.test(loc)) throw new Error(`URL に書けない loc: ${id} ${JSON.stringify(loc)}`);
    const row: Row = {
      ...entry,
      id: linked.has(loc) ? undefined : loc,
      numbered: loc !== previous,
      opensSection: previous !== undefined && section(loc) !== section(previous),
    };
    linked.add(loc);
    previous = loc;
    return row;
  });
}

/** loc の先頭の番号 (巻や見出し語)。番号が 1 つだけの loc はどれも同じ区切りに入れる。 */
function section(loc: string): string {
  const parts = loc.split('.');
  return parts.length > 1 ? (parts[0] ?? '') : '';
}

/** 本文の言語。id の末尾 (`-grc`、`-lat`) から決める。 */
export function textLang(id: string): string | undefined {
  if (id.endsWith('-grc')) return 'grc';
  if (id.endsWith('-lat')) return 'la';
  return undefined;
}
