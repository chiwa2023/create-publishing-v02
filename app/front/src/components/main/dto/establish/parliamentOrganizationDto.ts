interface ParliamentOrganizationDtoInterface {

    /**　都道府県コード  */
    prefCode: string;

    /**　都道府県名  */
    prefName: string;

    /**　地方自治体コード  */
    localGovCode: string;

    /**　地方自治体名  */
    localGovName: string;

    /**　議員種別  */
    giinShubetsu: number;
}

class ParliamentOrganizationDto implements ParliamentOrganizationDtoInterface {

    /**　都道府県コード  */
    prefCode: string;

    /**　都道府県名  */
    prefName: string;

    /**　地方自治体コード  */
    localGovCode: string;

    /**　地方自治体名  */
    localGovName: string;

    /**　議員種別  */
    giinShubetsu: number;


    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.prefCode = INIT_STRING;
        this.prefName = INIT_STRING;
        this.localGovCode = INIT_STRING;
        this.localGovName = INIT_STRING;
        this.giinShubetsu = INIT_NUMBER;
    }
}

export { type ParliamentOrganizationDtoInterface, ParliamentOrganizationDto }
