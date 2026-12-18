import { FrameworkPagingResultDto, type FrameworkPagingResultDtoInterface } from "seijishikin-jp-normalize_common-tool";
import type { FinancialOrgDtoInterface } from "./financialOrgDto";

interface SearchFinancialOrgResultDtoInterface extends FrameworkPagingResultDtoInterface {

    /** 金融機関検索結果 */
    listDto: FinancialOrgDtoInterface[];
}

class SearchFinancialOrgResultDto extends FrameworkPagingResultDto
    implements SearchFinancialOrgResultDtoInterface {

    /** 金融機関検索結果 */
    listDto: FinancialOrgDtoInterface[];

    constructor() {
        super();

        this.listDto = [];
    }

}

export { type SearchFinancialOrgResultDtoInterface, SearchFinancialOrgResultDto }
