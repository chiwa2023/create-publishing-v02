import { ShuushiDocV5KatsudouKuikiConstants } from 'seijishikin-jp-normalize';

/**
 * 活動区域区分および提出先都道府県名から届け先（総務大臣または各都道府県選挙管理委員会）を取得する
 * @param katsudouKuikiKbn 活動区域区分
 * @param submissionPrefName 提出先都道府県名
 * @returns 届け先名称
 */
export default function getTodokedesaki(katsudouKuikiKbn: number, submissionPrefName: string): string {
    if (ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF === katsudouKuikiKbn) {
        return "総務大臣"; // 総務省管轄
    } else {
        return (submissionPrefName || "") + "選挙管理委員会"; // 県選挙管理委員会
    }
}
