export default function getWarekiLong(dateString: string): string {

    return new Intl.DateTimeFormat("ja-JP-u-ca-japanese", {
        timeZone: "Asia/Tokyo",
        era: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(new Date(dateString));

}