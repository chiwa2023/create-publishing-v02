import { SelectOptionStringDto, type SelectOptionStringDtoInterface } from "seijishikin-jp-normalize_common-tool";

interface KeizokujigyouOptionDtoInterface extends SelectOptionStringDtoInterface {

    /** 継続事業種類 */
    keizokuJigyouType: string;

}

class KeizokujigyouOptionDto extends SelectOptionStringDto
    implements KeizokujigyouOptionDtoInterface {

    /** 継続事業種類 */
    keizokuJigyouType: string;

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.keizokuJigyouType = INIT_STRING;

    }
}

export { type KeizokujigyouOptionDtoInterface, KeizokujigyouOptionDto }
