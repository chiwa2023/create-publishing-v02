import { ShuushiDocV5KokkaiGiinShubestuConstants } from 'seijishikin-jp-normalize';

/**
 * 議員種別コードから議員種別名称を取得する
 * @param giinShubetsu 議員種別コード
 * @returns 議員種別名称（衆議院、参議院、地方議会、または空文字）
 */
export default function getGiinShubetsuText(giinShubetsu: number): string {
    switch (giinShubetsu) {
        case ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(giinShubetsu);
        case ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(giinShubetsu);
        case 3:
            return "地方議会";
        default:
            return "";
    }
}
