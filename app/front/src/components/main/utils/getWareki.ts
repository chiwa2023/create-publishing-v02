export default function getWareki(dateString: string): string {

    const formatter = new Intl.DateTimeFormat('ja-JP-u-ca-japanese', {
        era: 'narrow',     // R, H, S, T, M などの頭文字を取得
        year: 'numeric',   // 年
        month: 'numeric',  // 月
        day: 'numeric'     // 日
    });

    // 2. フォーマット結果を分解（例: [{type: "era", value: "R"}, {type: "year", value: "6"}... ]）
    const parts = formatter.formatToParts(new Date(dateString));

    // 3. 各パーツの値を取り出す
    const era = parts.find(p => p.type === 'era')?.value ?? '';
    const year = parts.find(p => p.type === 'year')?.value ?? '';
    const month = parts.find(p => p.type === 'month')?.value ?? '';
    const day = parts.find(p => p.type === 'day')?.value ?? '';

    // 4. 「R.Y.M.D」の形に結合して返す
    return `${era}.${year}.${month}.${day}`;
}