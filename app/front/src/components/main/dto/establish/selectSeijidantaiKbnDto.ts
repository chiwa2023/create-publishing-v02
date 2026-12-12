interface SelectSeijidantaiKbnDtoInterface {

    /** 政治団体代替指定 */
    organizationKbn: string;

    /** 資金管理団体指定 */
    isFundsManageOrg: boolean;

    /** 政治団体Id */
    seijidantaiId: number;

    /** 政治団体同一識別コード */
    seijidantaiCode: string;

    /** 政治団体名称 */
    seijidantaiName: string;

    /** 政党Id */
    politicalPartyId: number;

    /** 政党同一識別コード */
    politicalPartyCode: string;

    /** 政党名称 */
    politicalPartyName: string;

    /** 政治家1Id */
    politician1Id: number;

    /** 政治家1コード */
    politician1Code: string;

    /** 政治家1名称 */
    politician1Name1: string;
    /** 政治家1名称 */
    politician1Name2: string;

    /** 政治家1名称かな */
    politician1NameKana: string;

    /**　政治家1都道府県コード  */
    politician1PrefCode: string;

    /**　政治家1都道府県名  */
    politician1PrefName: string;

    /**　政治家1地方自治体コード  */
    politician1LocalGovCode: string;

    /**　政治家1地方自治体名  */
    politician1LocalGovName: string;

    /**　政治家1議員種別  */
    politician1GiinShubetsu: number;

    /**　政治家1現職候補者の別  */
    politician1GenshokuKouho: number;




    /** 政治家2Id */
    politician2Id: number;

    /** 政治家2コード */
    politician2Code: string;

    /** 政治家2名称 */
    politician2Name1: string;
    /** 政治家2名称 */
    politician2Name2: string;

    /** 政治家2名称かな */
    politician2NameKana: string;

    /**　政治家2都道府県コード  */
    politician2PrefCode: string;

    /**　政治家2都道府県名  */
    politician2PrefName: string;

    /**　政治家2地方自治体コード  */
    politician2LocalGovCode: string;

    /**　政治家2地方自治体名  */
    politician2LocalGovName: string;

    /**　政治家2議員種別  */
    politician2GiinShubetsu: number;

    /**　政治家2現職候補者の別  */
    politician2GenshokuKouho: number;




    /** 政治家3Id */
    politician3Id: number;

    /** 政治家3コード */
    politician3Code: string;

    /** 政治家3名称 */
    politician3Name1: string;
    /** 政治家3名称 */
    politician3Name2: string;

    /** 政治家3名称かな */
    politician3NameKana: string;

    /**　政治家3都道府県コード  */
    politician3PrefCode: string;

    /**　政治家3都道府県名  */
    politician3PrefName: string;

    /**　政治家3地方自治体コード  */
    politician3LocalGovCode: string;

    /**　政治家3地方自治体名  */
    politician3LocalGovName: string;

    /**　政治家3議員種別  */
    politician3GiinShubetsu: number;

    /**　政治家3現職候補者の別  */
    politician3GenshokuKouho: number;

}

/**
 * 政治団体区分選択情報Dto
 */
class SelectSeijidantaiKbnDto implements SelectSeijidantaiKbnDtoInterface {

    /** 政治団体代替指定 */
    organizationKbn: string;

    /** 資金管理団体指定 */
    isFundsManageOrg: boolean;

    /** 政治団体Id */
    seijidantaiId: number;

    /** 政治団体同一識別コード */
    seijidantaiCode: string;

    /** 政治団体名称 */
    seijidantaiName: string;

    /** 政党Id */
    politicalPartyId: number;

    /** 政党同一識別コード */
    politicalPartyCode: string;

    /** 政党名称 */
    politicalPartyName: string;

    /** 政治家1Id */
    politician1Id: number;

    /** 政治家1コード */
    politician1Code: string;

    /** 政治家1名称 */
    politician1Name1: string;
    /** 政治家1名称 */
    politician1Name2: string;

    /** 政治家1名称かな */
    politician1NameKana: string;

    /**　政治家1都道府県コード  */
    politician1PrefCode: string;

    /**　政治家1都道府県名  */
    politician1PrefName: string;

    /**　政治家1地方自治体コード  */
    politician1LocalGovCode: string;

    /**　政治家1地方自治体名  */
    politician1LocalGovName: string;

    /**　政治家1議員種別  */
    politician1GiinShubetsu: number;

    /**　政治家1現職候補者の別  */
    politician1GenshokuKouho: number;







    /** 政治家2Id */
    politician2Id: number;

    /** 政治家2コード */
    politician2Code: string;

    /** 政治家2名称 */
    politician2Name1: string;
    /** 政治家2名称 */
    politician2Name2: string;

    /** 政治家2名称かな */
    politician2NameKana: string;

    /**　政治家2都道府県コード  */
    politician2PrefCode: string;

    /**　政治家2都道府県名  */
    politician2PrefName: string;

    /**　政治家2地方自治体コード  */
    politician2LocalGovCode: string;

    /**　政治家2地方自治体名  */
    politician2LocalGovName: string;

    /**　政治家2議員種別  */
    politician2GiinShubetsu: number;

    /**　政治家2現職候補者の別  */
    politician2GenshokuKouho: number;




    /** 政治家3Id */
    politician3Id: number;

    /** 政治家3コード */
    politician3Code: string;

    /** 政治家3名称 */
    politician3Name1: string;
    /** 政治家3名称 */
    politician3Name2: string;

    /** 政治家3名称かな */
    politician3NameKana: string;

    /**　政治家3都道府県コード  */
    politician3PrefCode: string;

    /**　政治家3都道府県名  */
    politician3PrefName: string;

    /**　政治家3地方自治体コード  */
    politician3LocalGovCode: string;

    /**　政治家3地方自治体名  */
    politician3LocalGovName: string;

    /**　政治家3議員種別  */
    politician3GiinShubetsu: number;

    /**　政治家3現職候補者の別  */
    politician3GenshokuKouho: number;




    /**
     * コンストラクタ
     */
    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;

        this.organizationKbn = INIT_STRING;
        this.isFundsManageOrg = INIT_BOOLEAN;
        this.seijidantaiId = INIT_NUMBER;
        this.seijidantaiCode = INIT_STRING;
        this.seijidantaiName = INIT_STRING;
        this.politicalPartyId = INIT_NUMBER;
        this.politicalPartyCode = INIT_STRING;
        this.politicalPartyName = INIT_STRING;

        this.politician1Id = INIT_NUMBER;
        this.politician1Code = INIT_STRING;
        this.politician1Name1 = INIT_STRING;
        this.politician1Name2 = INIT_STRING;
        this.politician1NameKana = INIT_STRING;
        this.politician1PrefCode = INIT_STRING;
        this.politician1PrefName = INIT_STRING;
        this.politician1LocalGovCode = INIT_STRING;
        this.politician1LocalGovName = INIT_STRING;
        this.politician1GiinShubetsu = INIT_NUMBER;
        this.politician1GenshokuKouho = INIT_NUMBER;


        this.politician2Id = INIT_NUMBER;
        this.politician2Code = INIT_STRING;
        this.politician2Name1 = INIT_STRING;
        this.politician2Name2 = INIT_STRING;
        this.politician2NameKana = INIT_STRING;
        this.politician2PrefCode = INIT_STRING;
        this.politician2PrefName = INIT_STRING;
        this.politician2LocalGovCode = INIT_STRING;
        this.politician2LocalGovName = INIT_STRING;
        this.politician2GiinShubetsu = INIT_NUMBER;
        this.politician2GenshokuKouho = INIT_NUMBER;

        this.politician3Id = INIT_NUMBER;
        this.politician3Code = INIT_STRING;
        this.politician3Name1 = INIT_STRING;
        this.politician3Name2 = INIT_STRING;
        this.politician3NameKana = INIT_STRING;
        this.politician3PrefCode = INIT_STRING;
        this.politician3PrefName = INIT_STRING;
        this.politician3LocalGovCode = INIT_STRING;
        this.politician3LocalGovName = INIT_STRING;
        this.politician3GiinShubetsu = INIT_NUMBER;
        this.politician3GenshokuKouho = INIT_NUMBER;

    }
}

export { type SelectSeijidantaiKbnDtoInterface, SelectSeijidantaiKbnDto }
