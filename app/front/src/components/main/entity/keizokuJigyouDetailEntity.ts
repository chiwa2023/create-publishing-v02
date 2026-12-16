import { convertDateText } from "seijishikin-jp-normalize_common-tool";

interface KeizokuJigyouDetailEntityInterface {

    /** 継続事業マスタ詳細Id */
    KeizokuJigyouDetailId: number;

    /** 継続事業マスタ詳細コード */
    KeizokuJigyouDetailCode: number;

    /** 継続事業コード */
    keizokuJigyouCode: string;

    /** 発生年 */
    tableYear: number;

    /** 開催日(西暦) */
    accrualDateValueString: string;

}

class KeizokuJigyouDetailEntity implements KeizokuJigyouDetailEntityInterface {

    /** 継続事業マスタ詳細Id */
    KeizokuJigyouDetailId: number;

    /** 継続事業マスタ詳細コード */
    KeizokuJigyouDetailCode: number;

    /** 継続事業コード */
    keizokuJigyouCode: string;

    /** 発生年 */
    tableYear: number;

    /** 開催日(西暦) */
    accrualDateValueString: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_DATE: string = convertDateText(new Date());

        this.KeizokuJigyouDetailId = INIT_NUMBER;
        this.KeizokuJigyouDetailCode = INIT_NUMBER;
        this.keizokuJigyouCode = INIT_STRING;
        this.tableYear = INIT_NUMBER;
        this.accrualDateValueString = INIT_DATE;
    }
}

export { type KeizokuJigyouDetailEntityInterface, KeizokuJigyouDetailEntity }
