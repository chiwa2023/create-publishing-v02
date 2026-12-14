import { SeijidantaiDantaiKbnConstants } from "seijishikin-jp-normalize_common-tool";
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from "../../../main/entity/seijidantaiMasterEntity";
import { ShuushiDocV5KatsudouKuikiConstants, ShuushiDocV5KokkaiGiinShubestuConstants, ShuushiDocV5KoushokuKbn, ShuushiDocV5ShikinKanridantaiUmuConstants } from "seijishikin-jp-normalize";
import getGiinShubetsuText from "../../../main/common/establish/getGiinShubetsuText";

export default function mockGetSeijidantaiMaster(): SeijidantaiMasterEntityInterface {

    const mockEntity: SeijidantaiMasterEntityInterface = new SeijidantaiMasterEntity();
    mockEntity.seijidantaiKanrenshaCode = "org-kanrensha-123";
    mockEntity.poliOrgNo = "123";
    mockEntity.dantaiName01 = "いいかげん政治団体";
    mockEntity.dantaiNameKana = "いいかげんせいじだんたい";
    mockEntity.establishDateValueString = "2026-09-17";
    mockEntity.petitionDateValueString = "2026-09-18";

    mockEntity.jimushoPostalcode1 = "123";
    mockEntity.jimushoPostalcode2 = "4567";
    mockEntity.jimushoJusho = "和歌山県架空市湖畔町";
    mockEntity.jimushoJushoTatemono = "三角ビル305";
    mockEntity.jimushoPhon1 = "010";
    mockEntity.jimushoPhon2 = "0200";
    mockEntity.jimushoPhon3 = "0300";

    mockEntity.daihyoushaKanrenshaCode = "person-kanrensha-001";
    mockEntity.daihyoushaNameLast = "代表者";
    mockEntity.daihyoushaNameFirst = "太郎";
    mockEntity.daihyoushaNameLastKana = "だいひょうしゃ";
    mockEntity.daihyoushaNameFirstKana = "たろう";
    mockEntity.daihyoushaJuusho = "三重県山麓市架空町";
    mockEntity.daihyoushaJuushoTatemono = "傾斜ビル";
    mockEntity.daihyoushaPostalcode = "1234567";
    mockEntity.daihyoushaTelephon = "0987654";
    mockEntity.daihyoushaSeinengappi = "昭和25年11月11日";
    mockEntity.daihyoushaSeinengappiValueString = "1950-11-11";
    mockEntity.daihyoushaAppointmentDate = "平成25年9月9日";
    mockEntity.daihyoushaAppointmentDateValueString = "2013-09-09";

    mockEntity.kaikeiSekinnshaKanrenshaCode = "123-abc";
    mockEntity.kaikeiSekinnshaNameLast = "会計責任者";
    mockEntity.kaikeiSekinnshaNameFirst = "花子";
    mockEntity.kaikeiSekinnshaNameLastKana = "かいけいせきにんしゃ";
    mockEntity.kaikeiSekinnshaNameFirstKana = "はなこ";
    mockEntity.kaikeiSekinnshaJuusho = "三重県山麓市架空町";
    mockEntity.kaikeiSekinnshaJuushoTatemono = "傾斜ビル";
    mockEntity.kaikeiSekinnshaPostalcode = "1234567";
    mockEntity.kaikeiSekinnshaTelephon = "0987654";
    mockEntity.kaikeiSekinnshaSeinengappi = "昭和25年11月11日";
    mockEntity.kaikeiSekinnshaSeinengappiValueString = "1950-11-11";
    mockEntity.kaikeiSekinnshaAppointmentDate = "平成25年9月9日";
    mockEntity.kaikeiSekinnshaAppointmentDateValueString = "2013-09-09";

    mockEntity.jimuTantousha1KanrenshaCode = "person-kanrensha-003";
    mockEntity.jimuTantousha1NameLast = "会計責任者代理";
    mockEntity.jimuTantousha1NameFirst = "一郎";
    mockEntity.jimuTantousha1NameLastKana = "かいけいせきにんしゃだいり";
    mockEntity.jimuTantousha1NameFirstKana = "いちろう";
    mockEntity.jimuTantousha1Juusho = "三重県山麓市架空町";
    mockEntity.jimuTantousha1JuushoTatemono = "傾斜ビル";
    mockEntity.jimuTantousha1Postalcode = "1234567";
    mockEntity.jimuTantousha1Telephon = "0987654";
    mockEntity.jimuTantousha1Seinengappi = "昭和25年11月11日";
    mockEntity.jimuTantousha1SeinengappiValueString = "1950-11-11";
    mockEntity.jimuTantousha1AppointmentDate = "平成25年9月9日";
    mockEntity.jimuTantousha1AppointmentDateValueString = "2013-09-09";

    mockEntity.jimuTantousha2KanrenshaCode = "person-kanrensha-004";
    mockEntity.jimuTantousha2NameLast = "事務担当者2";
    mockEntity.jimuTantousha2NameFirst = "次郎";
    mockEntity.jimuTantousha2Tel = "090-1111-2222";

    mockEntity.jimuTantousha3KanrenshaCode = "person-kanrensha-005";
    mockEntity.jimuTantousha3NameLast = "事務担当者3";
    mockEntity.jimuTantousha3NameFirst = "三郎";
    mockEntity.jimuTantousha3Tel = "090-3333-4444";

    mockEntity.dantaiKbn = SeijidantaiDantaiKbnConstants.SEITOU;
    mockEntity.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;
    mockEntity.submissionPrefCode = "12";
    mockEntity.submissionPrefName = "千葉県";

    mockEntity.politician1Name1 = "政治家1";
    mockEntity.politician1Name2 = "太郎1";
    mockEntity.politician1NameKana = "せいじかたろう1";
    mockEntity.politician1GiinShubetsu = ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN;
    mockEntity.politician1GenshokuKouho = ShuushiDocV5KoushokuKbn.KOUHOSHA;
    mockEntity.politician1GiinShubetsuString = getGiinShubetsuText(ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN);
    mockEntity.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(ShuushiDocV5KoushokuKbn.KOUHOSHA);
    mockEntity.politician1PrefCode = "00";
    mockEntity.politician1PrefName = "全国区";
    mockEntity.politician1LocalGovCode = "123456";
    mockEntity.politician1LocalGovName = "架空市1";
    mockEntity.politician2Name1 = "政治家2";
    mockEntity.politician2Name2 = "太郎2";
    mockEntity.politician2NameKana = "せいじかたろう2";
    mockEntity.politician2GiinShubetsu = ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN;
    mockEntity.politician2GenshokuKouho = ShuushiDocV5KoushokuKbn.GENSHOKU;
    mockEntity.politician2GiinShubetsuString = getGiinShubetsuText(ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN);
    mockEntity.politician2GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(ShuushiDocV5KoushokuKbn.GENSHOKU);
    mockEntity.politician2PrefCode = "01";
    mockEntity.politician2PrefName = "北海道";
    mockEntity.politician2LocalGovCode = "123456";
    mockEntity.politician2LocalGovName = "架空市2";
    mockEntity.politician3Name1 = "政治家3";
    mockEntity.politician3Name2 = "太郎3";
    mockEntity.politician3NameKana = "せいじかたろう3";
    mockEntity.politician3GiinShubetsu = ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN;
    mockEntity.politician3GenshokuKouho = ShuushiDocV5KoushokuKbn.KOUHOSHA;
    mockEntity.politician3GiinShubetsuString = getGiinShubetsuText(ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN);
    mockEntity.politician3GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(ShuushiDocV5KoushokuKbn.KOUHOSHA);
    mockEntity.politician3PrefCode = "13";
    mockEntity.politician3PrefName = "東京都";
    mockEntity.politician3LocalGovCode = "123456";
    mockEntity.politician3LocalGovName = "架空市3";
    mockEntity.giinDantantaiTokureiPeriodStart = "令和8年6月11日";
    mockEntity.giinDantantaiTokureiPeriodEnd = "令和8年6月12日";
    mockEntity.giinDantantaiTokureiPeriodRest = "R8.11.11～R8.11.12";

    mockEntity.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.ARI;
    mockEntity.shikinDaihyouName1 = mockEntity.politician1Name1;
    mockEntity.shikinDaihyouName2 = mockEntity.politician1Name2;
    mockEntity.shikinDaihyouName2 = mockEntity.politician1Name2;
    mockEntity.shikinLocalGovCode = "北海道札幌市中央区";
    mockEntity.shikinLocalGovCode = "011011";
    mockEntity.shikinPrefCode = "01";
    mockEntity.shikinPrefName = "北海道";
    mockEntity.koushokuName = getGiinShubetsuText(mockEntity.politician1GiinShubetsu) + "議員";
    mockEntity.koushokuGenKouho = ShuushiDocV5KoushokuKbn.getLabel(mockEntity.politician1GenshokuKouho);
    mockEntity.dantaiPurpose = mockEntity.politician1Name1 + "　" + mockEntity.politician1Name2 + "が唯一保持する資金管理団体としての活動";
    mockEntity.kanriDantaiPeriodStart = "令和8年5月21日";
    mockEntity.kanriDantaiPeriodEnd = "令和8年5月22日";
    mockEntity.kanriDantaiPeriodRest = "R8.10.21～R8.10.22";


    mockEntity.kokkaiGiinDantaiKbn = 1;
    mockEntity.dantaiPurpose = "政治団体の活動目的";
    mockEntity.paymentCycleKbn = 1;
    mockEntity.membershipFee = 10000;
    mockEntity.businessTextKiyaku = "機関誌発行事業・宣伝事業・政治資金パーティの開催・その他の金もうけ";
    mockEntity.irregularPosts = "副代表・書記";
    mockEntity.addArticleContent = "第11条：条文本文11\n第12条：条文本文12";

    return mockEntity;
}