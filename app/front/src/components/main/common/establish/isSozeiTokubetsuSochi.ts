import { SeijidantaiDantaiKbnConstants } from 'seijishikin-jp-normalize_common-tool';

/**
 * 政治団体区分および政治家氏名から、租税特別措置法上の課税優遇措置適用の有無を判定する
 * @param dantaiKbn 政治団体区分
 * @param politician1Name1 対象政治家名1
 * @returns 課税上の優遇措置が適用される場合はtrue、それ以外はfalse
 */
export default function isSozeiTokubetsuSochi(dantaiKbn: string, politician1Name1?: string | null): boolean {
    // 政党は課税上の優遇措置に該当(租税特別措置法 第四十一条の十八の1)
    if (SeijidantaiDantaiKbnConstants.SEITOU === dantaiKbn) {
        return true;
    }
    // 政治資金管理団体は課税上の優遇措置に該当(租税特別措置法 第四十一条の十八の2)
    if (SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI === dantaiKbn) {
        return true;
    }

    // 公職の現職・候補者・あるいはその推薦・応援団体は課税上の優遇措置に該当(租税特別措置法 第四十一条の十八の3～4)
    // →何らかの形で一人目に『選挙立候補者』を記載した場合
    if (politician1Name1 !== undefined && politician1Name1 !== null && politician1Name1 !== "") {
        return true;
    }
    return false;
}
