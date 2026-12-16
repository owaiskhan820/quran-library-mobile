import Link from "next/link";

interface JuzData {
  id: number;
  juz: number;
  name_english?: string;
  name_arabic: string;
  verses_count: number;
  verse_mapping: {
    start_surah: number;
    start_verse: number;
    end_surah: number;
    end_verse: number;
  };
}

interface JuzGridProps {
  juzs: JuzData[];
  juzStartPages: number[];
}

export default function JuzGrid({ juzs, juzStartPages }: JuzGridProps) {

  // Filter duplicates - keep only unique Juz numbers (1-30)
  const uniqueJuzs = Array.from(
    new Map(juzs.map((juz) => [juz.juz, juz])).values()
  ).sort((a, b) => a.juz - b.juz);

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {uniqueJuzs.map((juz, index) => {
        const startPage = juzStartPages[index];

        return (
          <Link
            href={`/read?p=${startPage}`}
            key={juz.juz}
            className="flex items-center gap-3 min-h-16 px-4 py-2 rounded-lg bg-surface shadow-sm active:bg-primary/5 [content-visibility:auto] [contain-intrinsic-size:auto_64px]"
          >
            <span className="shrink-0 w-9 h-9 rounded-full bg-primary/5 flex items-center justify-center text-sm font-serif font-bold text-primary">
              {juz.juz}
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-base font-semibold text-foreground leading-tight">Juz {juz.juz}</span>
              <span className="block text-xs text-muted">Page {startPage}</span>
            </span>
            <span
              className="shrink-0 text-lg leading-none text-primary"
              style={{
                fontFamily: 'QuranCommon',
                fontVariantLigatures: 'common-ligatures',
                fontFeatureSettings: '"liga" on',
                textRendering: 'optimizeLegibility'
              }}
              dir="ltr"
            >
              {`j${juz.juz.toString().padStart(3, "0")}`}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
