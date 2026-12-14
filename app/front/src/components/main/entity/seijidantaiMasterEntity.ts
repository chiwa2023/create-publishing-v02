import { convertDateText } from "seijishikin-jp-normalize_common-tool";

interface SeijidantaiMasterEntityInterface {

    /** 政治団体関連者コード */
    seijidantaiKanrenshaCode: string;

    /** 政治団体番号 */
    poliOrgNo: string;

    /** 設立日(和暦) */
    establishDate: string;

    /** 設立日実値(西暦テキスト) */
    establishDateValueString: string;

    /** 申請日(和暦) */
    petitionDate: string;

    /** 申請日実値(西暦テキスト) */
    petitionDateValueString: string;

    /** 提出先選挙管理委員会コード(県) */
    submissionPrefCode: string;
    /** 提出先選挙管理委員会コード(名称) */
    submissionPrefName: string;

    /** 政治団体名称 */
    dantaiName01: string;

    /** 政治団体名称かな */
    dantaiNameKana: string;


    /** 事務所の郵便番号1 */
    jimushoPostalcode1: string
    /** 事務所の郵便番号2 */
    jimushoPostalcode2: string

    /** 事務所の住所 */
    jimushoJusho: string;

    /** 事務所の住所建物 */
    jimushoJushoTatemono: string;

    /** 事務所の電話番号1 */
    jimushoPhon1: string;

    /** 事務所の電話番号2 */
    jimushoPhon2: string;

    /** 事務所の電話番号3 */
    jimushoPhon3: string;

    /** 代表者関連者個人コード */
    daihyoushaKanrenshaCode: string;

    /** 代表者の姓かな */
    daihyoushaNameLastKana: string;

    /** 代表者の名かな */
    daihyoushaNameFirstKana: string;


    /** 代表者の姓 */
    daihyoushaNameLast: string;

    /** 代表者の名 */
    daihyoushaNameFirst: string;

    /** 代表者の住所 */
    daihyoushaJuusho: string;

    /** 代表者の住所建物 */
    daihyoushaJuushoTatemono: string;

    /** 代表者の郵便番号 */
    daihyoushaPostalcode: string;

    /** 代表者の電話番号 */
    daihyoushaTelephon: string;

    /** 代表者生年月日 */
    daihyoushaSeinengappi: string;

    /** 代表者生年月日(西暦) */
    daihyoushaSeinengappiValueString: string;

    /** 代表者選任月日 */
    daihyoushaAppointmentDate: string;

    /** 代表者選任月日(西暦) */
    daihyoushaAppointmentDateValueString: string;

    /** 会計責任者関連者個人コード */
    kaikeiSekinnshaKanrenshaCode: string;


    /** 会計責任者の姓かな */
    kaikeiSekinnshaNameLastKana: string;

    /** 会計責任者の名かな */
    kaikeiSekinnshaNameFirstKana: string;




    /** 会計責任者の姓 */
    kaikeiSekinnshaNameLast: string;

    /** 会計責任者の名 */
    kaikeiSekinnshaNameFirst: string;

    /** 会計責任者の住所 */
    kaikeiSekinnshaJuusho: string;

    /** 会計責任者の住所建物 */
    kaikeiSekinnshaJuushoTatemono: string;

    /** 会計責任者の郵便番号 */
    kaikeiSekinnshaPostalcode: string;

    /** 会計責任者の電話番号 */
    kaikeiSekinnshaTelephon: string;

    /** 会計責任者生年月日 */
    kaikeiSekinnshaSeinengappi: string;

    /** 会計責任者生年月日(西暦) */
    kaikeiSekinnshaSeinengappiValueString: string;

    /** 会計責任者選任月日 */
    kaikeiSekinnshaAppointmentDate: string;

    /** 会計責任者選任月日(西暦) */
    kaikeiSekinnshaAppointmentDateValueString: string;

    /** 事務担当者1関連者個人コード */
    jimuTantousha1KanrenshaCode: string;



    /** 事務担当者1の姓かな */
    jimuTantousha1NameLastKana: string;

    /** 事務担当者1の名かな */
    jimuTantousha1NameFirstKana: string;




    /** 事務担当者1の姓 */
    jimuTantousha1NameLast: string;

    /** 事務担当者1の名 */
    jimuTantousha1NameFirst: string;

    /** 事務担当者1の住所 */
    jimuTantousha1Juusho: string;

    /** 事務担当者1の住所建物 */
    jimuTantousha1JuushoTatemono: string;

    /** 事務担当者1の郵便番号 */
    jimuTantousha1Postalcode: string;

    /** 事務担当者1の電話番号 */
    jimuTantousha1Telephon: string;

    /** 事務担当者1生年月日 */
    jimuTantousha1Seinengappi: string;

    /** 事務担当者1生年月日(西暦) */
    jimuTantousha1SeinengappiValueString: string;

    /** 事務担当者1選任月日 */
    jimuTantousha1AppointmentDate: string;

    /** 事務担当者1選任月日(西暦) */
    jimuTantousha1AppointmentDateValueString: string;

    /** 事務担当者2の関連者コード */
    jimuTantousha2KanrenshaCode: string;

    /** 事務担当者2の姓 */
    jimuTantousha2NameLast: string;

    /** 事務担当者2の名 */
    jimuTantousha2NameFirst: string;

    /** 事務担当者2の電話番号 */
    jimuTantousha2Tel: string;

    /** 事務担当者3の関連者コード */
    jimuTantousha3KanrenshaCode: string;

    /** 事務担当者3の姓 */
    jimuTantousha3NameLast: string;

    /** 事務担当者3の名 */
    jimuTantousha3NameFirst: string;

    /** 事務担当者3の電話番号 */
    jimuTantousha3Tel: string;

    /** 団体区分 */
    dantaiKbn: string;

    /** 活動区域区分 */
    katsudouKuikiKbn: number;

    /** 支部の有無(親) */
    umuHaveShibu: boolean;

    /** 国会議員関連団体区分 */
    kokkaiGiinDantaiKbn: number;

    /** 資金管理団体の有無 */
    umuShikinKanrenDantai: number;
    /** 資金管理団体申請者公職の名称 */
    koushokuName: string;
    /** 資金管理団体申請者現職候補者の別 */
    koushokuGenKouho: string;
    /** 資金管理団体申請者資金管理団体申請者の姓 */
    shikinDaihyouName1: string;
    /** 資金管理団体申請者資金管理団体申請者の名 */
    shikinDaihyouName2: string;

    /**　資金管理団体申請者都道府県コード  */
    shikinPrefCode: string;

    /**　資金管理団体申請者都道府県名  */
    shikinPrefName: string;

    /**　資金管理団体申請者地方自治体コード  */
    shikinLocalGovCode: string;

    /**　資金管理団体申請者地方自治体名  */
    shikinLocalGovName: string;



    /** 政治家1Id */
    politician1Id: number;

    /** 政治家1コード */
    politician1Code: string;

    /** 政治家1名称 */
    politician1Name1: string;
    /** 政治家1名称 */
    politician1Name2: string;

    /** 政治家1名称 */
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

    /**　政治家1議員種別文字列  */
    politician1GiinShubetsuString: string;

    /**　政治家1現職候補者の別文字列  */
    politician1GenshokuKouhoString: string;



    /** 政治家2Id */
    politician2Id: number;

    /** 政治家2コード */
    politician2Code: string;

    /** 政治家2名称 */
    politician2Name1: string;
    /** 政治家2名称 */
    politician2Name2: string;

    /** 政治家2名称 */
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

    /**　政治家1議員種別文字列  */
    politician2GiinShubetsuString: string;

    /**　政治家1現職候補者の別文字列  */
    politician2GenshokuKouhoString: string;



    /** 政治家3Id */
    politician3Id: number;

    /** 政治家3コード */
    politician3Code: string;

    /** 政治家3名称 */
    politician3Name1: string;
    /** 政治家3名称 */
    politician3Name2: string;

    /** 政治家3名称 */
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

    /**　政治家3議員種別文字列  */
    politician3GiinShubetsuString: string;

    /**　政治家1現職候補者の別文字列  */
    politician3GenshokuKouhoString: string;

    /** 資金管理団体の指定期間(開始) */
    kanriDantaiPeriodStart: string;

    /** 資金管理団体の指定期間(終了) */
    kanriDantaiPeriodEnd: string;

    /** 資金管理団体の複数指定期間 */
    kanriDantaiPeriodRest: string;

    /** 国会議員関係団体の特例適用期間(開始) */
    giinDantantaiTokureiPeriodStart: string;

    /** 国会議員関係団体の特例適用期間(終了) */
    giinDantantaiTokureiPeriodEnd: string;

    /** 国会議員関係団体の複数特例適用期間 */
    giinDantantaiTokureiPeriodRest: string;

    /** 政治団体の目的 */
    dantaiPurpose: string;

    /** 規定以上の役員 */
    irregularPosts: string;

    /** 会費入金サイクル区分 */
    paymentCycleKbn: number;

    /** 会費入金サイクル区分 */
    membershipFee: number;

    /** 会費入金サイクル区分 */
    businessTextKiyaku: string;

    /** 規約追加条文 */
    addArticleContent: string
}

class SeijidantaiMasterEntity implements SeijidantaiMasterEntityInterface {

    /** 政治団体関連者コード */
    seijidantaiKanrenshaCode: string;

    /** 政治団体番号 */
    poliOrgNo: string;

    /** 設立日(和暦) */
    establishDate: string;

    /** 設立日実値(西暦テキスト) */
    establishDateValueString: string;

    /** 申請日(和暦) */
    petitionDate: string;

    /** 申請日実値(西暦テキスト) */
    petitionDateValueString: string;

    /** 提出先選挙管理委員会コード(県) */
    submissionPrefCode: string;
    /** 提出先選挙管理委員会コード(名称) */
    submissionPrefName: string;

    /** 政治団体名称 */
    dantaiName01: string;

    /** 政治団体名称かな */
    dantaiNameKana: string;

    /** 事務所の郵便番号1 */
    jimushoPostalcode1: string
    /** 事務所の郵便番号2 */
    jimushoPostalcode2: string

    /** 事務所の住所 */
    jimushoJusho: string;

    /** 事務所の住所建物 */
    jimushoJushoTatemono: string;

    /** 事務所の電話番号1 */
    jimushoPhon1: string;

    /** 事務所の電話番号2 */
    jimushoPhon2: string;

    /** 事務所の電話番号3 */
    jimushoPhon3: string;




    /** 代表者関連者個人コード */
    daihyoushaKanrenshaCode: string;

    /** 代表者の姓かな */
    daihyoushaNameLastKana: string;

    /** 代表者の名かな */
    daihyoushaNameFirstKana: string;

    /** 代表者の姓 */
    daihyoushaNameLast: string;

    /** 代表者の名 */
    daihyoushaNameFirst: string;

    /** 代表者の住所 */
    daihyoushaJuusho: string;

    /** 代表者の住所建物 */
    daihyoushaJuushoTatemono: string;

    /** 代表者の郵便番号 */
    daihyoushaPostalcode: string;

    /** 代表者の電話番号 */
    daihyoushaTelephon: string;

    /** 代表者生年月日 */
    daihyoushaSeinengappi: string;

    /** 代表者生年月日(西暦) */
    daihyoushaSeinengappiValueString: string;

    /** 代表者選任月日 */
    daihyoushaAppointmentDate: string;

    /** 代表者選任月日(西暦) */
    daihyoushaAppointmentDateValueString: string;

    /** 会計責任者関連者個人コード */
    kaikeiSekinnshaKanrenshaCode: string;

    /** 会計責任者の姓かな */
    kaikeiSekinnshaNameLastKana: string;

    /** 会計責任者の名かな */
    kaikeiSekinnshaNameFirstKana: string;

    /** 会計責任者の姓 */
    kaikeiSekinnshaNameLast: string;

    /** 会計責任者の名 */
    kaikeiSekinnshaNameFirst: string;

    /** 会計責任者の住所 */
    kaikeiSekinnshaJuusho: string;

    /** 会計責任者の住所建物 */
    kaikeiSekinnshaJuushoTatemono: string;

    /** 会計責任者の郵便番号 */
    kaikeiSekinnshaPostalcode: string;

    /** 会計責任者の電話番号 */
    kaikeiSekinnshaTelephon: string;

    /** 会計責任者生年月日 */
    kaikeiSekinnshaSeinengappi: string;

    /** 会計責任者生年月日(西暦) */
    kaikeiSekinnshaSeinengappiValueString: string;

    /** 会計責任者選任月日 */
    kaikeiSekinnshaAppointmentDate: string;

    /** 会計責任者選任月日(西暦) */
    kaikeiSekinnshaAppointmentDateValueString: string;

    /** 事務担当者1関連者個人コード */
    jimuTantousha1KanrenshaCode: string;

    /** 事務担当者1の姓かな */
    jimuTantousha1NameLastKana: string;

    /** 事務担当者1の名かな */
    jimuTantousha1NameFirstKana: string;

    /** 事務担当者1の姓 */
    jimuTantousha1NameLast: string;

    /** 事務担当者1の名 */
    jimuTantousha1NameFirst: string;

    /** 事務担当者1の住所 */
    jimuTantousha1Juusho: string;

    /** 事務担当者1の住所建物 */
    jimuTantousha1JuushoTatemono: string;

    /** 事務担当者1の郵便番号 */
    jimuTantousha1Postalcode: string;

    /** 事務担当者1の電話番号 */
    jimuTantousha1Telephon: string;

    /** 事務担当者1生年月日 */
    jimuTantousha1Seinengappi: string;

    /** 事務担当者1生年月日(西暦) */
    jimuTantousha1SeinengappiValueString: string;

    /** 事務担当者1選任月日 */
    jimuTantousha1AppointmentDate: string;

    /** 事務担当者1選任月日(西暦) */
    jimuTantousha1AppointmentDateValueString: string;

    /** 事務担当者2の関連者コード */
    jimuTantousha2KanrenshaCode: string;

    /** 事務担当者2の姓 */
    jimuTantousha2NameLast: string;

    /** 事務担当者2の名 */
    jimuTantousha2NameFirst: string;

    /** 事務担当者2の電話番号 */
    jimuTantousha2Tel: string;

    /** 事務担当者3の関連者コード */
    jimuTantousha3KanrenshaCode: string;

    /** 事務担当者3の姓 */
    jimuTantousha3NameLast: string;

    /** 事務担当者3の名 */
    jimuTantousha3NameFirst: string;

    /** 事務担当者3の電話番号 */
    jimuTantousha3Tel: string;

    /** 団体区分 */
    dantaiKbn: string;

    /** 活動区域区分 */
    katsudouKuikiKbn: number;

    /** 支部の有無(親) */
    umuHaveShibu: boolean;

    /** 国会議員関連団体区分 */
    kokkaiGiinDantaiKbn: number;

    /** 資金管理団体の有無 */
    umuShikinKanrenDantai: number;
    /** 公職の名称 */
    koushokuName: string;
    /** 現職候補者の別 */
    koushokuGenKouho: string;
    /** 資金管理団体申請者の姓 */
    shikinDaihyouName1: string;
    /** 資金管理団体申請者の名 */
    shikinDaihyouName2: string;



    /**　資金管理団体申請者都道府県コード  */
    shikinPrefCode: string;

    /**　資金管理団体申請者都道府県名  */
    shikinPrefName: string;

    /**　資金管理団体申請者地方自治体コード  */
    shikinLocalGovCode: string;

    /**　資金管理団体申請者地方自治体名  */
    shikinLocalGovName: string;




    /** 政治家1Id */
    politician1Id: number;

    /** 政治家1コード */
    politician1Code: string;

    /** 政治家1名称 */
    politician1Name1: string;
    /** 政治家1名称 */
    politician1Name2: string;



    /** 政治家1名称 */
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

    /**　政治家1議員種別文字列  */
    politician1GiinShubetsuString: string;

    /**　政治家1現職候補者の別文字列  */
    politician1GenshokuKouhoString: string;




    /** 政治家2Id */
    politician2Id: number;

    /** 政治家2コード */
    politician2Code: string;

    /** 政治家2名称 */
    politician2Name1: string;
    /** 政治家2名称 */
    politician2Name2: string;

    /** 政治家2名称 */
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
    /**　政治家2議員種別文字列  */
    politician2GiinShubetsuString: string;

    /**　政治家2現職候補者の別文字列  */
    politician2GenshokuKouhoString: string;




    /** 政治家3Id */
    politician3Id: number;

    /** 政治家3コード */
    politician3Code: string;

    /** 政治家3名称 */
    politician3Name1: string;
    /** 政治家3名称 */
    politician3Name2: string;

    /** 政治家3名称 */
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
    /**　政治家3議員種別文字列  */
    politician3GiinShubetsuString: string;

    /**　政治家1現職候補者の別文字列  */
    politician3GenshokuKouhoString: string;


    /** 資金管理団体の指定期間(開始) */
    kanriDantaiPeriodStart: string;

    /** 資金管理団体の指定期間(終了) */
    kanriDantaiPeriodEnd: string;

    /** 資金管理団体の複数指定期間 */
    kanriDantaiPeriodRest: string;

    /** 国会議員関係団体の特例適用期間(開始) */
    giinDantantaiTokureiPeriodStart: string;

    /** 国会議員関係団体の特例適用期間(終了) */
    giinDantantaiTokureiPeriodEnd: string;

    /** 国会議員関係団体の複数特例適用期間 */
    giinDantantaiTokureiPeriodRest: string;

    /** 政治団体の目的 */
    dantaiPurpose: string;

    /** 規定以上の役員 */
    irregularPosts: string;

    /** 会費入金サイクル区分 */
    paymentCycleKbn: number;

    /** 会費入金サイクル区分 */
    membershipFee: number;

    /** 会費入金サイクル区分 */
    businessTextKiyaku: string;

    /** 規約追加条文 */
    addArticleContent: string

    constructor() {
        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";
        const INIT_BOOLEAN: boolean = false;
        const INIT_DATE: string = convertDateText(new Date());

        // this.tableYear = INIT_NUMBER;
        // this.youshikiEdaKbn = INIT_STRING;
        // this.tekiyou = INIT_STRING;
        // this.kingaku = INIT_NUMBER;

        this.seijidantaiKanrenshaCode = INIT_STRING;
        this.poliOrgNo = INIT_STRING;
        this.establishDate = INIT_STRING;
        this.establishDateValueString = INIT_DATE;
        this.petitionDate = INIT_STRING;
        this.petitionDateValueString = INIT_DATE;
        this.submissionPrefCode = INIT_STRING;
        this.submissionPrefName = INIT_STRING;

        this.dantaiName01 = INIT_STRING;
        this.dantaiNameKana = INIT_STRING;

        this.jimushoPostalcode1 = INIT_STRING;
        this.jimushoPostalcode2 = INIT_STRING;

        this.jimushoJusho = INIT_STRING;
        this.jimushoJushoTatemono = INIT_STRING;
        this.jimushoPhon1 = INIT_STRING;
        this.jimushoPhon2 = INIT_STRING;
        this.jimushoPhon3 = INIT_STRING;

        this.daihyoushaKanrenshaCode = INIT_STRING;
        this.daihyoushaNameLastKana = INIT_STRING;
        this.daihyoushaNameFirstKana = INIT_STRING;
        this.daihyoushaNameLast = INIT_STRING;
        this.daihyoushaNameFirst = INIT_STRING;
        this.daihyoushaJuusho = INIT_STRING;
        this.daihyoushaJuushoTatemono = INIT_STRING;
        this.daihyoushaPostalcode = INIT_STRING;
        this.daihyoushaTelephon = INIT_STRING;
        this.daihyoushaSeinengappi = INIT_STRING;
        this.daihyoushaSeinengappiValueString = INIT_DATE;
        this.daihyoushaAppointmentDate = INIT_STRING;
        this.daihyoushaAppointmentDateValueString = INIT_DATE;
        this.kaikeiSekinnshaKanrenshaCode = INIT_STRING;
        this.kaikeiSekinnshaNameLastKana = INIT_STRING;
        this.kaikeiSekinnshaNameFirstKana = INIT_STRING;
        this.kaikeiSekinnshaNameLast = INIT_STRING;
        this.kaikeiSekinnshaNameFirst = INIT_STRING;
        this.kaikeiSekinnshaJuusho = INIT_STRING;
        this.kaikeiSekinnshaJuushoTatemono = INIT_STRING;
        this.kaikeiSekinnshaPostalcode = INIT_STRING;
        this.kaikeiSekinnshaTelephon = INIT_STRING;
        this.kaikeiSekinnshaSeinengappi = INIT_STRING;
        this.kaikeiSekinnshaSeinengappiValueString = INIT_DATE;
        this.kaikeiSekinnshaAppointmentDate = INIT_STRING;
        this.kaikeiSekinnshaAppointmentDateValueString = INIT_DATE;
        this.jimuTantousha1KanrenshaCode = INIT_STRING;
        this.jimuTantousha1NameLastKana = INIT_STRING;
        this.jimuTantousha1NameFirstKana = INIT_STRING;
        this.jimuTantousha1NameLast = INIT_STRING;
        this.jimuTantousha1NameFirst = INIT_STRING;
        this.jimuTantousha1Juusho = INIT_STRING;
        this.jimuTantousha1JuushoTatemono = INIT_STRING;
        this.jimuTantousha1Postalcode = INIT_STRING;
        this.jimuTantousha1Telephon = INIT_STRING;
        this.jimuTantousha1Seinengappi = INIT_STRING;
        this.jimuTantousha1SeinengappiValueString = INIT_DATE;
        this.jimuTantousha1AppointmentDate = INIT_STRING;
        this.jimuTantousha1AppointmentDateValueString = INIT_DATE;
        this.jimuTantousha2KanrenshaCode = INIT_STRING;
        this.jimuTantousha2NameLast = INIT_STRING;
        this.jimuTantousha2NameFirst = INIT_STRING;
        this.jimuTantousha2Tel = INIT_STRING;
        this.jimuTantousha3KanrenshaCode = INIT_STRING;
        this.jimuTantousha3NameLast = INIT_STRING;
        this.jimuTantousha3NameFirst = INIT_STRING;
        this.jimuTantousha3Tel = INIT_STRING;

        // 団体属性
        this.dantaiKbn = INIT_STRING;
        this.katsudouKuikiKbn = INIT_NUMBER;
        this.umuHaveShibu = INIT_BOOLEAN;

        this.kokkaiGiinDantaiKbn = INIT_NUMBER;

        // 資金管理団体の有無
        this.umuShikinKanrenDantai = INIT_NUMBER;
        this.koushokuName = INIT_STRING;
        this.koushokuGenKouho = INIT_STRING;
        this.shikinDaihyouName1 = INIT_STRING;
        this.shikinDaihyouName2 = INIT_STRING;

        this.shikinPrefCode = INIT_STRING;
        this.shikinPrefName = INIT_STRING;
        this.shikinLocalGovCode = INIT_STRING;
        this.shikinLocalGovName = INIT_STRING;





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
        this.politician1GenshokuKouho = -1;
        this.politician1GiinShubetsuString = INIT_STRING;
        this.politician1GenshokuKouhoString = INIT_STRING;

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
        this.politician2GenshokuKouho = -1;
        this.politician2GiinShubetsuString = INIT_STRING;
        this.politician2GenshokuKouhoString = INIT_STRING;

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
        this.politician3GenshokuKouho = -1;
        this.politician3GiinShubetsuString = INIT_STRING;
        this.politician3GenshokuKouhoString = INIT_STRING;

        this.kanriDantaiPeriodStart = INIT_STRING;
        this.kanriDantaiPeriodEnd = INIT_STRING;
        this.kanriDantaiPeriodRest = INIT_STRING;
        this.giinDantantaiTokureiPeriodStart = INIT_STRING;
        this.giinDantantaiTokureiPeriodEnd = INIT_STRING;
        this.giinDantantaiTokureiPeriodRest = INIT_STRING;

        this.dantaiPurpose = INIT_STRING;
        this.irregularPosts = INIT_STRING;
        this.businessTextKiyaku = INIT_STRING;
        this.paymentCycleKbn = INIT_NUMBER;
        this.membershipFee = INIT_NUMBER;
        this.addArticleContent = INIT_STRING;
        // this.isEditRequire = INIT_BOOLEAN;
    }
}

export { type SeijidantaiMasterEntityInterface, SeijidantaiMasterEntity }

