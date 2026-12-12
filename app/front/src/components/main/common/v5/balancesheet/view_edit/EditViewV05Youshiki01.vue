<script setup lang="ts">
import { InputAccessDto, InputAddressDto, InputOrgNameDto, InputPref, MessageConstants, MessageView, SeijidantaiDantaiKbnConstants, ViewInputAccess, ViewInputAddress, ViewInputOrgName, type InputAccessDtoInterface, type InputAddressDtoInterface, type InputOrgNameDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { computed, ref, toRaw, watch, type ComputedRef, type Ref } from 'vue';
import { ShuushiDocV5KatsudouKuikiConstants, ShuushiDocV5KokkaiGiinShubestuConstants, ShuushiDocV5KoushokuKbn, ShuushiDocV5ShikinKanridantaiUmuConstants } from 'seijishikin-jp-normalize';
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../../../entity/seijidantaiMasterEntity';
import InputSekininsha from '../../../establish/InputSekininsha.vue';
import InputTantousha from '../../../establish/InputTantousha.vue';
import { InputSekininshaDto, type InputSekininshaDtoInterface } from '../../../../dto/establish/inputSekininshaDto.ts';
import { InputTantoushaDto, type InputTantoushaDtoInterface } from '../../../../dto/establish/inputTantoushaDto.ts';
import inputSelectDisplayBold from '../../../establish/inputSelectDisplayBold.ts';
import SelectPoliticalOrgnizationKbn from '../../../establish/SelectPoliticalOrgnizationKbn.vue';
import type { SelectSeijidantaiKbnDtoInterface } from '../../../../dto/establish/selectSeijidantaiKbnDto.ts';
import InputMultiplePeriod from '../../../establish/InputMultiplePeriod.vue';
import type { DatePeriodDtoInterface } from '../../../../dto/establish/datePeriodDto.ts';
import getWareki from '../../../../utils/getWareki.ts';
import getWarekiLong from '../../../../utils/getWarekiLong.ts';
import InputArticle from '../../../establish/InputArticle.vue';
import type { ArticleBodyDtoInterface } from '../../../../dto/establish/articleBodyDto.ts';

//emits
const emits = defineEmits(["sendCancelSeijidantaiMasterEntity", "sendSeijidantaiMasterEntityInterface"]);

// よく使う定数
const BLANK: string = "";
const INIT_NUMBER: number = 0;
const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "フロア郵便番号追加";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);



// Q1.政党要件を満たす政党である
const cntParty: string = "1";
// Q2.(各議員でなく、政党への唯一の資金提供窓口である)政治資金団体である
const cntPartyManageFunds: string = "2";
// Q3.政党要件を満たす政党の支部である
const cntPartyBranch: string = "3";
// Q4.代表者は国会議員の現職である
const cntCountryParliament: string = "4";
// Q5.国会議員の現職または候補者を後援または推薦している
const cntCountryParliamentSupport: string = "5";
// Q6.代表者は地方の首長または地方議会議員の現職である
const cntLocalityParliament: string = "6";
// Q7.地方の首長または地方議会議員の現職または候補者を後援または推薦している
const cntLocalityParliamentSupport: string = "7";
// Q8.パーティの収益(の一部)が政治活動に使われ、かつ収入が10,000,000円である団体である
const cntSpecialPartyOrgnization: string = "8";
// Q9.議員の後援・推薦はしていないが、政治的主張活動を継続的に行っている
const cntPurposeOrganization: string = "9";
// Q10.政治団体の支部である
const cntOrganizationBranch: string = "10";

// 編集Dto
const editEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

// 団体属性
const orgNameDto: Ref<InputOrgNameDtoInterface> = ref(new InputOrgNameDto());
const orgAddressDto: Ref<InputAddressDtoInterface> = ref(new InputAddressDto())
const orgAccessDto: Ref<InputAccessDtoInterface> = ref(new InputAccessDto())

// 組織員属性
const sekininshaDtoDaihyousha: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
const sekininshaDtoKaikeiSekininsha: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
const sekininshaDtoJimuTantousha1: Ref<InputSekininshaDtoInterface> = ref(new InputSekininshaDto());
const tantoushaDto2: Ref<InputTantoushaDtoInterface> = ref(new InputTantoushaDto());
const tantoushaDto3: Ref<InputTantoushaDtoInterface> = ref(new InputTantoushaDto());

watch(editEntity.value, () => {
    emits("sendSeijidantaiMasterEntityInterface", editEntity.value);
});

// 団体属性
watch(orgNameDto.value, () => {
    editEntity.value.dantaiName01 = orgNameDto.value.orgName;
    editEntity.value.dantaiNameKana = orgNameDto.value.orgNameKana;
    // TODO あとでMockデータを削除する
    orgAddressDto.value.addressPostal = "和歌山県架空市山麓町";
    orgAddressDto.value.addressBuilding = "三角ビル109";
});
watch(orgAddressDto.value, () => {
    editEntity.value.jimushoJusho = orgAddressDto.value.addressPostal + orgAddressDto.value.addressBlock;
    editEntity.value.jimushoJushoTatemono = orgAddressDto.value.addressBuilding;
    // 郵便番号
    // editEntity.value.posjimushoposJushoTatemono = orgAddressDto.value.orgName;
});
watch(orgAccessDto.value, () => {
    // 電話番号
    // editEntity.value.posjimushoposJushoTatemono = orgAddressDto.value.orgName;
});

// 組織員属性
watch(sekininshaDtoDaihyousha.value, () => {
    editEntity.value.daihyoushaNameLastKana = sekininshaDtoDaihyousha.value.personNameLastKana;
    editEntity.value.daihyoushaNameFirstKana = sekininshaDtoDaihyousha.value.personNameFirstKana;
    editEntity.value.daihyoushaNameLast = sekininshaDtoDaihyousha.value.personNameLast;
    editEntity.value.daihyoushaNameFirst = sekininshaDtoDaihyousha.value.personNameFirst;
    editEntity.value.daihyoushaJuusho = sekininshaDtoDaihyousha.value.personJuusho;
    editEntity.value.daihyoushaJuushoTatemono = sekininshaDtoDaihyousha.value.personJuushoTatemono;
    editEntity.value.daihyoushaPostalcode = sekininshaDtoDaihyousha.value.personPostalcode;
    editEntity.value.daihyoushaTelephon = sekininshaDtoDaihyousha.value.personTelephon;
    editEntity.value.daihyoushaSeinengappi = sekininshaDtoDaihyousha.value.seinengappi;
    editEntity.value.daihyoushaSeinengappiValueString = sekininshaDtoDaihyousha.value.seinengappiValueString;
    editEntity.value.daihyoushaAppointmentDate = sekininshaDtoDaihyousha.value.appointmentDate;
    editEntity.value.daihyoushaAppointmentDateValueString = sekininshaDtoDaihyousha.value.appointmentDateValueString;
});
watch(sekininshaDtoKaikeiSekininsha.value, () => {
    editEntity.value.kaikeiSekinnshaNameLastKana = sekininshaDtoDaihyousha.value.personNameLastKana;
    editEntity.value.kaikeiSekinnshaNameFirstKana = sekininshaDtoDaihyousha.value.personNameFirstKana;
    editEntity.value.kaikeiSekinnshaNameLast = sekininshaDtoDaihyousha.value.personNameLast;
    editEntity.value.kaikeiSekinnshaNameFirst = sekininshaDtoDaihyousha.value.personNameFirst;
    editEntity.value.kaikeiSekinnshaJuusho = sekininshaDtoDaihyousha.value.personJuusho;
    editEntity.value.kaikeiSekinnshaJuushoTatemono = sekininshaDtoDaihyousha.value.personJuushoTatemono;
    editEntity.value.kaikeiSekinnshaPostalcode = sekininshaDtoDaihyousha.value.personPostalcode;
    editEntity.value.kaikeiSekinnshaTelephon = sekininshaDtoDaihyousha.value.personTelephon;
    editEntity.value.kaikeiSekinnshaSeinengappi = sekininshaDtoDaihyousha.value.seinengappi;
    editEntity.value.kaikeiSekinnshaSeinengappiValueString = sekininshaDtoDaihyousha.value.seinengappiValueString;
    editEntity.value.kaikeiSekinnshaAppointmentDate = sekininshaDtoDaihyousha.value.appointmentDate;
    editEntity.value.kaikeiSekinnshaAppointmentDateValueString = sekininshaDtoDaihyousha.value.appointmentDateValueString;
});
watch(sekininshaDtoJimuTantousha1.value, () => {
    editEntity.value.jimuTantousha1NameLastKana = sekininshaDtoDaihyousha.value.personNameLastKana;
    editEntity.value.jimuTantousha1NameFirstKana = sekininshaDtoDaihyousha.value.personNameFirstKana;
    editEntity.value.jimuTantousha1NameLast = sekininshaDtoDaihyousha.value.personNameLast;
    editEntity.value.jimuTantousha1NameFirst = sekininshaDtoDaihyousha.value.personNameFirst;
    editEntity.value.jimuTantousha1Juusho = sekininshaDtoDaihyousha.value.personJuusho;
    editEntity.value.jimuTantousha1JuushoTatemono = sekininshaDtoDaihyousha.value.personJuushoTatemono;
    editEntity.value.jimuTantousha1Postalcode = sekininshaDtoDaihyousha.value.personPostalcode;
    editEntity.value.jimuTantousha1Telephon = sekininshaDtoDaihyousha.value.personTelephon;
    editEntity.value.jimuTantousha1Seinengappi = sekininshaDtoDaihyousha.value.seinengappi;
    editEntity.value.jimuTantousha1SeinengappiValueString = sekininshaDtoDaihyousha.value.seinengappiValueString;
    editEntity.value.jimuTantousha1AppointmentDate = sekininshaDtoDaihyousha.value.appointmentDate;
    editEntity.value.jimuTantousha1AppointmentDateValueString = sekininshaDtoDaihyousha.value.appointmentDateValueString;
});

watch(tantoushaDto2.value, () => {
    editEntity.value.jimuTantousha2NameLast = tantoushaDto2.value.personNameLast;
    editEntity.value.jimuTantousha2NameFirst = tantoushaDto2.value.personNameFirst;
    editEntity.value.jimuTantousha2Tel = tantoushaDto2.value.phon1 + "-" + tantoushaDto2.value.phon2 + "-" + tantoushaDto2.value.phon3;
});
watch(tantoushaDto3.value, () => {
    editEntity.value.jimuTantousha3NameLast = tantoushaDto3.value.personNameLast;
    editEntity.value.jimuTantousha3NameFirst = tantoushaDto3.value.personNameFirst;
    editEntity.value.jimuTantousha3Tel = tantoushaDto3.value.phon1 + "-" + tantoushaDto3.value.phon2 + "-" + tantoushaDto3.value.phon3;
});

/** 一括入力未使用 */
const isUseInput: Ref<boolean> = ref(true);
const isVisibleSeijidantaiKbn: Ref<boolean> = ref(false);


/**
 * 政治団体区分指定コンポーネント表示
 */
function onSelectSeijidantaiKbn() {

    // 団体区分によってはで団体代表者本人情報が必要
    if (BLANK === sekininshaDtoDaihyousha.value.personKanrenshaCode) {
        infoLevel.value = MessageConstants.LEVEL_WARNING;
        message.value = "団体代表者を先に設定してください";
        messageType.value = MessageConstants.VIEW_OK;
        return;
    }

    isVisibleSeijidantaiKbn.value = true;
}

/**
 * 政治団体区分指定検索キャンセル
 */
function recieveCancelSelectSeijidantaiKbn() {
    //非表示
    isVisibleSeijidantaiKbn.value = false;
}

function recieveSelectSeijidantaiKbnInterface(sendDto: SelectSeijidantaiKbnDtoInterface) {

    switch (sendDto.organizationKbn) {

        // Q1.政党要件を満たす政党である
        case cntParty:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SEITOU; // 政党
            // 政党が国会議員が5人以上なので活動地域は2か所以上(総務省提出)
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;

            // 政治資金規正法第19条の7第1項は国会議員個人に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 資金管理団体指定
            // 政党登録申請時にそのとき下部団体は存在しない(後々下部団体を設立して、その時にありに変更する)
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;

            // 政党の設立目的
            disablePurposeEdit.value = true; // 編集させません
            editEntity.value.dantaiPurpose = "法の基準を満たす政党としての政治活動";
            break;

        // Q2.(各議員でなく、政党への唯一の資金提供窓口である)政治資金団体である
        case cntPartyManageFunds:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI; // 政治資金団体
            // 国会議員が5人以上なので活動地域は2か所以上(総務省提出)
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;

            // 資金管理団体指定。個人議員に該当する項目なので該当なし
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;

            // 政治資金規正法第19条の7第1項は国会議員個人に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 政党の設立目的
            disablePurposeEdit.value = true;// 編集させません
            editEntity.value.dantaiPurpose = "政党の唯一の資金窓口である政治資金管理活動";
            break;

        // Q3.政党要件を満たす政党の支部である
        case cntPartyBranch:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SEITOU_SHIBU; // 政党支部
            // 政党が国会議員が5人以上なので活動地域は2か所以上(総務省提出)
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;

            // 政治資金規正法第19条の7第1項は国会議員個人に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 資金管理団体指定。個人の該当はない
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;

            // 政党の設立目的
            disablePurposeEdit.value = true;// 編集させません
            editEntity.value.dantaiPurpose = "政党支部としての政治活動";
            break;

        // Q4.代表者は国会議員の現職である
        case cntCountryParliament:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA; // その他の政治団体
            // 国会議員が代表者なので活動地域は2か所以上(総務省提出)
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF;

            // 国会議員現職または候補者が代表者本人
            editEntity.value.politician1Name1 = sendDto.politician1Name1;
            editEntity.value.politician1Name2 = sendDto.politician1Name2;
            editEntity.value.politician1NameKana = sendDto.politician1NameKana;
            editEntity.value.politician1GiinShubetsu = sendDto.politician1GiinShubetsu;
            editEntity.value.politician1GenshokuKouho = sendDto.politician1GenshokuKouho;
            editEntity.value.politician1PrefCode = sendDto.politician1PrefCode;
            editEntity.value.politician1PrefName = sendDto.politician1PrefName;
            editEntity.value.politician1LocalGovCode = sendDto.politician1LocalGovCode;
            editEntity.value.politician1LocalGovName = sendDto.politician1LocalGovName;
            editEntity.value.politician1GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editEntity.value.politician1GiinShubetsu);
            editEntity.value.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(editEntity.value.politician1GenshokuKouho);
            kokkaigiinKoushoku1.value = editEntity.value.politician1GenshokuKouho;
            kokkaigiinShubetsu1.value = editEntity.value.politician1GiinShubetsu;

            editEntity.value.politician2Name1 = sendDto.politician2Name1;
            editEntity.value.politician2Name2 = sendDto.politician2Name2;
            editEntity.value.politician2NameKana = sendDto.politician2NameKana;
            editEntity.value.politician2GiinShubetsu = sendDto.politician2GiinShubetsu;
            editEntity.value.politician2GenshokuKouho = sendDto.politician2GenshokuKouho;
            editEntity.value.politician2PrefCode = sendDto.politician2PrefCode;
            editEntity.value.politician2PrefName = sendDto.politician2PrefName;
            editEntity.value.politician2LocalGovCode = sendDto.politician2LocalGovCode;
            editEntity.value.politician2LocalGovName = sendDto.politician2LocalGovName;
            editEntity.value.politician2GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editEntity.value.politician2GiinShubetsu);
            editEntity.value.politician2GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(editEntity.value.politician2GenshokuKouho);
            kokkaigiinKoushoku2.value = editEntity.value.politician2GenshokuKouho;
            kokkaigiinShubetsu2.value = editEntity.value.politician2GiinShubetsu;

            editEntity.value.politician3Name1 = sendDto.politician3Name1;
            editEntity.value.politician3Name2 = sendDto.politician3Name2;
            editEntity.value.politician3NameKana = sendDto.politician3NameKana;
            editEntity.value.politician3GiinShubetsu = sendDto.politician3GiinShubetsu;
            editEntity.value.politician3GenshokuKouho = sendDto.politician3GenshokuKouho;
            editEntity.value.politician3PrefCode = sendDto.politician3PrefCode;
            editEntity.value.politician3PrefName = sendDto.politician3PrefName;
            editEntity.value.politician3LocalGovCode = sendDto.politician3LocalGovCode;
            editEntity.value.politician3LocalGovName = sendDto.politician3LocalGovName;
            editEntity.value.politician3GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editEntity.value.politician3GiinShubetsu);
            editEntity.value.politician3GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(editEntity.value.politician3GenshokuKouho);
            kokkaigiinKoushoku3.value = editEntity.value.politician3GenshokuKouho;
            kokkaigiinShubetsu3.value = editEntity.value.politician3GiinShubetsu;

            // 県に相当する部分は選択されている
            editEntity.value.prefCode = sendDto.politician1PrefCode;
            editEntity.value.prefName = sendDto.politician1PrefName;
            // editEntity.value.localGovCode = sendDto.localGovCode;
            // editEntity.value.localGovName = sendDto.localGovName;

            // 政治資金規正法第19条の7第1項は代表者本人が現職または候補者の場合はその1団体
            editEntity.value.kokkaiGiinDantaiKbn = 1;

            // TODO 議員名が手入力修正されていた場合、姓名ふりがなの入力を受け付ける必要がある

            // 政党の設立目的
            disablePurposeEdit.value = true;// 編集させません
            editEntity.value.dantaiPurpose = "代表者" + sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "の政治活動";

            //資金管理団体指定のある時だけ入力窓を埋める
            if (sendDto.isFundsManageOrg) {
                editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.ARI;
                editEntity.value.shikinDaihyouName1 = editEntity.value.daihyoushaNameLast;
                editEntity.value.shikinDaihyouName2 = editEntity.value.daihyoushaNameFirst;
                editEntity.value.koushokuName = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(sendDto.politician1GiinShubetsu) + "議員";
                editEntity.value.koushokuGenKouho = ShuushiDocV5KoushokuKbn.getLabel(sendDto.politician1GenshokuKouho);
                editEntity.value.dantaiPurpose = sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "が唯一保持する資金管理団体としての活動";
            } else {
                editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
                editEntity.value.shikinDaihyouName1 = BLANK;
                editEntity.value.shikinDaihyouName2 = BLANK;
                editEntity.value.koushokuName = BLANK;
                editEntity.value.koushokuGenKouho = BLANK;
            }

            break;

        // Q5.国会議員の現職または候補者を後援または推薦している
        case cntCountryParliamentSupport:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA; // その他の政治団体

            // 国会議員自身でないため同一地域
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;

            // 国会議員を推薦・支援しているので選択された議員(関連者個人)を指定する
            editEntity.value.politician1Name1 = sendDto.politician1Name1;
            editEntity.value.politician1Name2 = sendDto.politician1Name2;
            editEntity.value.politician1NameKana = sendDto.politician1NameKana;
            editEntity.value.politician1GiinShubetsu = sendDto.politician1GiinShubetsu;
            editEntity.value.politician1GenshokuKouho = sendDto.politician1GenshokuKouho;
            editEntity.value.politician1PrefCode = sendDto.politician1PrefCode;
            editEntity.value.politician1PrefName = sendDto.politician1PrefName;
            editEntity.value.politician1LocalGovCode = sendDto.politician1LocalGovCode;
            editEntity.value.politician1LocalGovName = sendDto.politician1LocalGovName;
            editEntity.value.politician1GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editEntity.value.politician1GiinShubetsu);
            editEntity.value.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(editEntity.value.politician1GenshokuKouho);
            kokkaigiinKoushoku1.value = editEntity.value.politician1GenshokuKouho;
            kokkaigiinShubetsu1.value = editEntity.value.politician1GiinShubetsu;

            editEntity.value.politician2Name1 = sendDto.politician2Name1;
            editEntity.value.politician2Name2 = sendDto.politician2Name2;
            editEntity.value.politician2NameKana = sendDto.politician2NameKana;
            editEntity.value.politician2GiinShubetsu = sendDto.politician2GiinShubetsu;
            editEntity.value.politician2GenshokuKouho = sendDto.politician2GenshokuKouho;
            editEntity.value.politician2PrefCode = sendDto.politician2PrefCode;
            editEntity.value.politician2PrefName = sendDto.politician2PrefName;
            editEntity.value.politician2LocalGovCode = sendDto.politician2LocalGovCode;
            editEntity.value.politician2LocalGovName = sendDto.politician2LocalGovName;
            editEntity.value.politician2GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editEntity.value.politician2GiinShubetsu);
            editEntity.value.politician2GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(editEntity.value.politician2GenshokuKouho);
            kokkaigiinKoushoku2.value = editEntity.value.politician2GenshokuKouho;
            kokkaigiinShubetsu2.value = editEntity.value.politician2GiinShubetsu;

            editEntity.value.politician3Name1 = sendDto.politician3Name1;
            editEntity.value.politician3Name2 = sendDto.politician3Name2;
            editEntity.value.politician3NameKana = sendDto.politician3NameKana;
            editEntity.value.politician3GiinShubetsu = sendDto.politician3GiinShubetsu;
            editEntity.value.politician3GenshokuKouho = sendDto.politician3GenshokuKouho;
            editEntity.value.politician3PrefCode = sendDto.politician3PrefCode;
            editEntity.value.politician3PrefName = sendDto.politician3PrefName;
            editEntity.value.politician3LocalGovCode = sendDto.politician3LocalGovCode;
            editEntity.value.politician3LocalGovName = sendDto.politician3LocalGovName;
            editEntity.value.politician3GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editEntity.value.politician3GiinShubetsu);
            editEntity.value.politician3GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(editEntity.value.politician3GenshokuKouho);
            kokkaigiinKoushoku3.value = editEntity.value.politician3GenshokuKouho;
            kokkaigiinShubetsu3.value = editEntity.value.politician3GiinShubetsu;

            // 県に相当する部分は選択されている
            editEntity.value.prefCode = sendDto.politician1PrefCode;
            editEntity.value.prefName = sendDto.politician1PrefName;
            // editEntity.value.localGovCode = sendDto.localGovCode;
            // editEntity.value.localGovName = sendDto.localGovName;

            // 政治資金規正法第19条の7第1項は代表者本人が現職または候補者の場合はその2団体
            editEntity.value.kokkaiGiinDantaiKbn = 2;

            // 資金管理団体指定
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;
            editEntity.value.koushokuGenKouho = BLANK;

            // 政党の設立目的
            disablePurposeEdit.value = true; // 編集させません
            editEntity.value.dantaiPurpose = sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "を推薦・後援する政治活動";

            break;

        // Q5.代表者は地方の首長または地方議会議員の現職である
        case cntLocalityParliament:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA; // その他の政治団体
            // 国会議員自身でないため同一地域
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;


            // 政治資金規正法第19条の7第1項は国会議員個人に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 指定された地方自治体議会部分は選択されている
            editEntity.value.prefCode = sendDto.politician1PrefCode;
            editEntity.value.prefName = sendDto.politician1PrefName;
            editEntity.value.localGovCode = sendDto.politician1LocalGovCode;
            editEntity.value.localGovName = sendDto.politician1LocalGovName;

            const allName7 = editEntity.value.daihyoushaNameLast + "　" + editEntity.value.daihyoushaNameFirst;

            // 政党の設立目的
            disablePurposeEdit.value = true;// 編集させません
            editEntity.value.dantaiPurpose = allName7 + "の政治活動";

            // 選択があれば資金管理団体の指定
            if (sendDto.isFundsManageOrg) {
                editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.ARI;
                editEntity.value.shikinDaihyouName1 = editEntity.value.daihyoushaNameLast;
                editEntity.value.shikinDaihyouName2 = editEntity.value.daihyoushaNameFirst;
                editEntity.value.koushokuName = sendDto.politician1PrefName + sendDto.politician1LocalGovName + "議員";
                editEntity.value.koushokuGenKouho = ShuushiDocV5KoushokuKbn.getLabel(sendDto.politician1GenshokuKouho);
                editEntity.value.dantaiPurpose = allName7 + "が唯一保持する資金管理団体としての活動";
            } else {
                editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
                editEntity.value.shikinDaihyouName1 = BLANK;
                editEntity.value.shikinDaihyouName2 = BLANK;
                editEntity.value.koushokuName = BLANK;
                editEntity.value.koushokuGenKouho = BLANK;
            }

            break;

        // Q6.地方の首長または地方議会議員の現職または候補者を後援または推薦している
        case cntLocalityParliamentSupport:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA; // その他の政治団体
            // 国会議員自身でないため同一地域
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;

            // 政治資金規正法第19条の7第1項は国会議員個人に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 指定された地方自治体議会部分は選択されている
            editEntity.value.prefCode = sendDto.politician1PrefCode;
            editEntity.value.prefName = sendDto.politician1PrefName;
            editEntity.value.localGovCode = sendDto.politician1LocalGovCode;
            editEntity.value.localGovName = sendDto.politician1LocalGovName;

            // 資金管理団体指定。後援または推薦時には資金管理団体を設定できない
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;
            editEntity.value.koushokuGenKouho = BLANK;

            // 政党の設立目的
            disablePurposeEdit.value = true;// 編集させません
            editEntity.value.dantaiPurpose = sendDto.politician1Name1 + "　" + sendDto.politician1Name2 + "を推薦・後援する政治活動";

            break;

        // Q8.パーティの収益(の一部)が政治活動に使われ、かつ収入が10,000,000円である団体である
        case cntSpecialPartyOrgnization:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU; // 18条の2第1項団体
            // 国会議員自身でないため同一地域
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;

            // 政治資金規正法第19条の7第1項は国会議員に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 資金管理団体指定
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;

            // 政党の設立目的
            disablePurposeEdit.value = true;// 編集させません
            editEntity.value.dantaiPurpose = "政治活動に寄付を行っているかつ収支が法律の規定以上に大きいパーティの開催";

            break;

        // Q9.議員の後援・推薦はしていないが、政治的主張活動を継続的に行っている
        case cntPurposeOrganization:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA; // その他の政治団体
            // 政治的主張だけなので地域は同一でよい
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;

            // 政治資金規正法第19条の7第1項は国会議員に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 資金管理団体指定
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;

            // 政党の設立目的
            disablePurposeEdit.value = false;
            editEntity.value.dantaiPurpose = ""; // 初期化

            break;

        // Q10.政治団体の支部である
        case cntOrganizationBranch:
            editEntity.value.dantaiKbn = SeijidantaiDantaiKbnConstants.SONOTA_SHIBU; // その他の政治団体の支部
            // 政治的主張だけなので地域は同一でよい
            editEntity.value.katsudouKuikiKbn = ShuushiDocV5KatsudouKuikiConstants.DOUITSU;

            // 国会議員個人でないので該当しない項目は空
            editEntity.value.politician1Name1 = BLANK;
            editEntity.value.politician1Name2 = BLANK;
            editEntity.value.politician1NameKana = BLANK;
            editEntity.value.politician1GiinShubetsu = 0;
            editEntity.value.politician1GenshokuKouho = 0;
            editEntity.value.politician1PrefCode = BLANK;
            editEntity.value.politician1PrefName = BLANK;
            editEntity.value.politician1LocalGovCode = BLANK;
            editEntity.value.politician1LocalGovName = BLANK;
            editEntity.value.politician2Name1 = BLANK;
            editEntity.value.politician2Name2 = BLANK;
            editEntity.value.politician2NameKana = BLANK;
            editEntity.value.politician2GiinShubetsu = 0;
            editEntity.value.politician2GenshokuKouho = 0;
            editEntity.value.politician2PrefCode = BLANK;
            editEntity.value.politician2PrefName = BLANK;
            editEntity.value.politician2LocalGovCode = BLANK;
            editEntity.value.politician2LocalGovName = BLANK;
            editEntity.value.politician3Name1 = BLANK;
            editEntity.value.politician3Name2 = BLANK;
            editEntity.value.politician3NameKana = BLANK;
            editEntity.value.politician3GiinShubetsu = 0;
            editEntity.value.politician3GenshokuKouho = 0;
            editEntity.value.politician3PrefCode = BLANK;
            editEntity.value.politician3PrefName = BLANK;
            editEntity.value.politician3LocalGovCode = BLANK;
            editEntity.value.politician3LocalGovName = BLANK;
            // 政治資金規正法第19条の7第1項は国会議員に関する項目なので該当はない
            editEntity.value.kokkaiGiinDantaiKbn = 0;

            // 資金管理団体指定
            editEntity.value.umuShikinKanrenDantai = ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI;
            editEntity.value.koushokuName = BLANK;
            editEntity.value.shikinDaihyouName1 = BLANK;
            editEntity.value.shikinDaihyouName2 = BLANK;

            // 政党の設立目的
            disablePurposeEdit.value = true; //  編集させません
            editEntity.value.dantaiPurpose = "政治団体支部としての政治活動";
            break;
    }

    //非表示
    isVisibleSeijidantaiKbn.value = false;
}


//政治団体の目的編集フラグ
const disablePurposeEdit: Ref<boolean> = ref(true);

// 資金管理団体の現職候補者区分
const shikinKoushoku: Ref<string> = ref(BLANK);
function onKoushokuKbn() {
    editEntity.value.koushokuGenKouho = shikinKoushoku.value;
}
// 資金管理団体の議員
const shikinShubetsu: Ref<string> = ref(BLANK);
function onGiinShubetsu() {
    editEntity.value.koushokuName = shikinShubetsu.value;
}

//国会議員団体用 
const isKokkaiGiinDantai1Kou: Ref<boolean> = ref(false);
const isKokkaiGiinDantai2Kou: Ref<boolean> = ref(false);

// 国会議員1現職候補者区分
const kokkaigiinKoushoku1: Ref<number> = ref(INIT_NUMBER);
function onKoushokuKbn1() {
    editEntity.value.politician1GenshokuKouho = kokkaigiinShubetsu1.value;
    editEntity.value.politician1GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(kokkaigiinShubetsu1.value);
}
// 国会議員1議員区分
const kokkaigiinShubetsu1: Ref<number> = ref(INIT_NUMBER);
function onGiinShubetsu1() {
    editEntity.value.politician1GiinShubetsu = kokkaigiinKoushoku1.value;
    editEntity.value.politician1GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(kokkaigiinKoushoku1.value);
}


// 国会議員2現職候補者区分
const kokkaigiinKoushoku2: Ref<number> = ref(INIT_NUMBER);
function onKoushokuKbn2() {
    editEntity.value.politician2GenshokuKouho = kokkaigiinShubetsu2.value;
    editEntity.value.politician2GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(kokkaigiinShubetsu2.value);
}
// 国会議員1議員区分
const kokkaigiinShubetsu2: Ref<number> = ref(INIT_NUMBER);
function onGiinShubetsu2() {
    editEntity.value.politician2GiinShubetsu = kokkaigiinKoushoku2.value;
    editEntity.value.politician2GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(kokkaigiinKoushoku2.value);
}


// 国会議員3現職候補者区分
const kokkaigiinKoushoku3: Ref<number> = ref(INIT_NUMBER);
function onKoushokuKbn3() {
    editEntity.value.politician3GenshokuKouho = kokkaigiinShubetsu3.value;
    editEntity.value.politician3GenshokuKouhoString = ShuushiDocV5KoushokuKbn.getLabel(kokkaigiinShubetsu3.value);
}
// 国会議員1議員区分
const kokkaigiinShubetsu3: Ref<number> = ref(INIT_NUMBER);
function onGiinShubetsu3() {
    editEntity.value.politician3GiinShubetsu = kokkaigiinKoushoku3.value;
    editEntity.value.politician3GiinShubetsuString = ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(kokkaigiinKoushoku3.value);
}

function recieveSubmit() {
    // 非表示(呼び出し元は初期化)
    infoLevel.value = 0;
    messageType.value = 0;
    caller.value = INIT_CALLER;
}

function recieveSekininshaDaihyousha(dto: InputSekininshaDtoInterface) {
    sekininshaDtoDaihyousha.value = structuredClone(toRaw(dto));
    // editEntity.value.daihyoushaKanrenshaCode =  sekininshaDtoDaihyousha.value.idpersonKanrenshaiCode;
    editEntity.value.daihyoushaKanrenshaCode = sekininshaDtoDaihyousha.value.personKanrenshaCode;
    editEntity.value.daihyoushaNameFirst = sekininshaDtoDaihyousha.value.personNameFirst;
    editEntity.value.daihyoushaNameFirstKana = sekininshaDtoDaihyousha.value.personNameFirstKana;
    editEntity.value.daihyoushaNameLast = sekininshaDtoDaihyousha.value.personNameLast;
    editEntity.value.daihyoushaNameLastKana = sekininshaDtoDaihyousha.value.personNameLastKana;
    editEntity.value.daihyoushaJuusho = sekininshaDtoDaihyousha.value.personJuusho;
    editEntity.value.daihyoushaJuushoTatemono = sekininshaDtoDaihyousha.value.personJuushoTatemono;
}


function recieveSekininshaKaikeiSekinsha(dto: InputSekininshaDtoInterface) {
    sekininshaDtoKaikeiSekininsha.value = structuredClone(toRaw(dto));
    // editEntity.value.daihyoushaKanrenshaCode =  sekininshaDtoDaihyousha.value.idpersonKanrenshaiCode;
    editEntity.value.kaikeiSekinnshaKanrenshaCode = sekininshaDtoKaikeiSekininsha.value.personKanrenshaCode;
    editEntity.value.kaikeiSekinnshaNameFirst = sekininshaDtoKaikeiSekininsha.value.personNameFirst;
    editEntity.value.kaikeiSekinnshaNameFirstKana = sekininshaDtoKaikeiSekininsha.value.personNameFirstKana;
    editEntity.value.kaikeiSekinnshaNameLast = sekininshaDtoKaikeiSekininsha.value.personNameLast;
    editEntity.value.kaikeiSekinnshaNameLastKana = sekininshaDtoDaihyousha.value.personNameLastKana;
    editEntity.value.kaikeiSekinnshaJuusho = sekininshaDtoKaikeiSekininsha.value.personJuusho;
    editEntity.value.kaikeiSekinnshaJuushoTatemono = sekininshaDtoKaikeiSekininsha.value.personJuushoTatemono;
}

function recieveSekininshaJimuTantousha1(dto: InputSekininshaDtoInterface) {
    sekininshaDtoJimuTantousha1.value = structuredClone(toRaw(dto));
    // editEntity.value.daihyoushaKanrenshaCode =  sekininshaDtoDaihyousha.value.idpersonKanrenshaiCode;
    editEntity.value.jimuTantousha1KanrenshaCode = sekininshaDtoJimuTantousha1.value.personKanrenshaCode;
    editEntity.value.kaikeiSekinnshaNameFirst = sekininshaDtoJimuTantousha1.value.personNameFirst;
    editEntity.value.kaikeiSekinnshaNameFirstKana = sekininshaDtoJimuTantousha1.value.personNameFirstKana;
    editEntity.value.kaikeiSekinnshaNameLast = sekininshaDtoJimuTantousha1.value.personNameLast;
    editEntity.value.kaikeiSekinnshaNameLastKana = sekininshaDtoJimuTantousha1.value.personNameLastKana;
    editEntity.value.kaikeiSekinnshaJuusho = sekininshaDtoJimuTantousha1.value.personJuusho;
    editEntity.value.kaikeiSekinnshaJuushoTatemono = sekininshaDtoJimuTantousha1.value.personJuushoTatemono;
}


function recieveTantousha2(dto: InputTantoushaDtoInterface) {
    tantoushaDto2.value = structuredClone(toRaw(dto));
}
function recieveTantousha3(dto: InputTantoushaDtoInterface) {
    tantoushaDto3.value = structuredClone(toRaw(dto));
}


function onChange19Jou7Kou() {
    editEntity.value.kokkaiGiinDantaiKbn = 0;
    if (isKokkaiGiinDantai1Kou.value) {
        editEntity.value.kokkaiGiinDantaiKbn = editEntity.value.kokkaiGiinDantaiKbn + 1;
    }
    if (isKokkaiGiinDantai2Kou.value) {
        editEntity.value.kokkaiGiinDantaiKbn = editEntity.value.kokkaiGiinDantaiKbn + 2;
    }
}

// 複数期間指定コンポーネント
const isVisibleDatePeriod: Ref<boolean> = ref(INIT_BOOLEAN);
const isPointShikinkanriDantai: Ref<boolean> = ref(INIT_BOOLEAN);




function recieveCancelDatePeriod() {
    // 非表示
    isVisibleDatePeriod.value = false;
}

function recieveDateperiodInterface(listPeriod: DatePeriodDtoInterface[]) {
    if (listPeriod.length > 0) {
        if (isPointShikinkanriDantai.value) {
            editEntity.value.kanriDantaiPeriodStart = listPeriod[0].dateStart;
            editEntity.value.kanriDantaiPeriodEnd = listPeriod[0].dateEnd;

            // 2回目以降の変更は略記する(そんなに頻繁に発生しないので、使うかどうかもわからない)
            let periodText: string = BLANK;
            for (let index = 1; index < listPeriod.length; index++) {
                const dto: DatePeriodDtoInterface = listPeriod[index];
                periodText = periodText + getWareki(dto.dateStart) + "～" + getWareki(dto.dateEnd) + "、"
            }
            if (BLANK !== periodText) {
                periodText = periodText.substring(0, periodText.length - 1);
            }
            editEntity.value.kanriDantaiPeriodRest = periodText;

        } else {
            editEntity.value.giinDantantaiTokureiPeriodStart = listPeriod[0].dateStart;
            editEntity.value.giinDantantaiTokureiPeriodEnd = listPeriod[0].dateEnd;

            // 2回目以降の変更は略記する(そんなに頻繁に発生しないので、使うかどうかもわからない)
            let periodText: string = BLANK;
            for (let index = 1; index < listPeriod.length; index++) {
                const dto: DatePeriodDtoInterface = listPeriod[index];
                periodText = periodText + getWareki(dto.dateStart) + "～" + getWareki(dto.dateEnd) + "、"
            }
            if (BLANK !== periodText) {
                periodText = periodText.substring(0, periodText.length - 1);
            }
            editEntity.value.giinDantantaiTokureiPeriodRest = periodText;
        }
    }

    // 非表示
    isVisibleDatePeriod.value = false;
}

function onShikinKanriDantaiPeriod() {
    // 資金管理団体用の期間指定
    isPointShikinkanriDantai.value = true;
    // 表示
    isVisibleDatePeriod.value = true;
}

function onKokkaiGiinDantaiPeriod() {
    // 国会議員団体用の期間指定
    isPointShikinkanriDantai.value = false;
    // 表示
    isVisibleDatePeriod.value = true;
}

const isVisibleArticle: Ref<boolean> = ref(INIT_BOOLEAN);
const minJoubun: number = 11; // 団体規則テンプレート条最初の条数は11条から始まる

function onInputArticle() {

    // 表示
    isVisibleArticle.value = true;
}
function recieveCancelKiyakuArticle() {

    // 非表示
    isVisibleArticle.value = false;
}
function recieveKiyakuArticleInterface(listArticle: ArticleBodyDtoInterface[]) {

    let body = BLANK;
    for (const dto of listArticle) {
        body = body + dto.tohshiNo + "条：" + dto.bodyString + "\n";
    }
    editEntity.value.addArticleContent = body;

    kiyakuJoubunNo.value = minJoubun + listArticle.length;

    // 非表示
    isVisibleArticle.value = false;
}
const kiyakuJoubunNo: Ref<number> = ref(minJoubun); // 何も条文追加のない場合の初期値


const hasBusinessOrgPublish: Ref<boolean> = ref(INIT_BOOLEAN);
const hasBusinessPubRelation: Ref<boolean> = ref(INIT_BOOLEAN);
const hasBusinessHeldParty: Ref<boolean> = ref(INIT_BOOLEAN);
const businessTextOther: Ref<string> = ref(BLANK);

const businessTextKiyaku: ComputedRef<string> = computed(() => {
    let body = BLANK;
    if (hasBusinessOrgPublish.value) {
        body = body + "機関誌発行事業";
    }
    if (hasBusinessPubRelation.value) {
        body = body + (body === BLANK ? BLANK : "・") + "宣伝事業";
    }
    if (hasBusinessHeldParty.value) {
        body = body + (body === BLANK ? BLANK : "・") + "政治資金パーティの開催";
    }
    if (BLANK !== businessTextOther.value && null !== businessTextOther.value && undefined !== businessTextOther.value) {
        body = body + (body === BLANK ? BLANK : "・") + businessTextOther.value;
    }

    editEntity.value.businessTextKiyaku = body;

    return body;
});


</script>
<template>

    <!-- 政治団体コード -->
    <div class="one-line">
        <div class="left-area">
            関連者政治団体コード
        </div>
        <div class="right-area">
            <input type="text" :disabled="true">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            政治団体コード
        </div>
        <div class="right-area">
            <input type="text">
        </div>
    </div>

    <!-- 申請日 -->
    <div class="one-line">
        <div class="left-area">
            申請日
        </div>
        <div class="right-area">
            <input type="date" v-model="editEntity.petitionDateValueString">
        </div>
    </div>

    <!-- 政治団体名称 -->
    <ViewInputOrgName :edit-dto="orgNameDto"></ViewInputOrgName>

    <!-- 政治団体住所入力 -->
    <ViewInputAddress :edit-dto="orgAddressDto"></ViewInputAddress>

    <!-- 政治団体連絡先入力 -->
    <ViewInputAccess :edit-dto="orgAccessDto"></ViewInputAccess>

    <h3>団体代表者</h3>
    <InputSekininsha :edit-dto="sekininshaDtoDaihyousha" @send-sekininsha-interface="recieveSekininshaDaihyousha">
    </InputSekininsha>

    <h3>会計責任者</h3>
    <InputSekininsha :edit-dto="sekininshaDtoKaikeiSekininsha"
        @send-sekininsha-interface="recieveSekininshaKaikeiSekinsha"></InputSekininsha>

    <h3>会計責任者代行</h3>
    <InputSekininsha :edit-dto="sekininshaDtoJimuTantousha1"
        @send-sekininsha-interface="recieveSekininshaJimuTantousha1"></InputSekininsha>

    <h3>事務担当者2</h3>
    <InputTantousha :edit-dto="tantoushaDto2" @send-tantousha-interface="recieveTantousha2"></InputTantousha>

    <h3>事務担当者3</h3>
    <InputTantousha :edit-dto="tantoushaDto3" @send-tantousha-interface="recieveTantousha3"></InputTantousha>

    <!-- 政治団体区分 -->
    <h3>政治団体区分</h3>

    <div class="one-line">
        <div class="left-area">
            一括入力補助
        </div>
        <div class="right-area">
            <button @click="onSelectSeijidantaiKbn">政治団体区分関係一括処理(推奨)</button> <input type="checkbox" class="left-space "
                v-model="isUseInput">一括処理を使用しない<br>
        </div>
    </div>

    <!-- 設立日 -->
    <div class="one-line">
        <div class="left-area">
            設立日
        </div>
        <div class="right-area">
            <input type="date" v-model="editEntity.establishDateValueString">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            提出先
        </div>
        <div class="right-area">
            <InputPref :lg-code="BLANK"></InputPref><span class="left-space">選挙管理員会</span>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            政治団体の区分
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <input type="radio" v-model="editEntity.dantaiKbn" :value=SeijidantaiDantaiKbnConstants.SEITOU
                        :disabled="isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SEITOU)">(政党要件を満たす){{
                            SeijidantaiDantaiKbnConstants.SEITOU_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.SEITOU_SHIBU" :disabled="isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SEITOU_SHIBU)">{{
                            SeijidantaiDantaiKbnConstants.SEITOU_SHIBU_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI" :disabled="isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI)">{{
                            SeijidantaiDantaiKbnConstants.SEIJI_SHIKIN_DANTAI_TEXT
                        }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU" :disabled="isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU)">{{
                            SeijidantaiDantaiKbnConstants.DANTAI_18JOU_2KOU_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn" :value="SeijidantaiDantaiKbnConstants.SONOTA"
                        :disabled="isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === SeijidantaiDantaiKbnConstants.SONOTA)">{{
                            SeijidantaiDantaiKbnConstants.SONOTA_TEXT }}</span><br>
                    <input type="radio" v-model="editEntity.dantaiKbn"
                        :value="SeijidantaiDantaiKbnConstants.SONOTA_SHIBU" :disabled="isUseInput"><span
                        :class="inputSelectDisplayBold(editEntity.dantaiKbn === 'SeijidantaiDantaiKbnConstants.SONOTA_SHIBU')">{{
                            SeijidantaiDantaiKbnConstants.SONOTA_SHIBU_TEXT }}</span><br>
                </div>
                <div>
                    <input type="checkbox" v-model="isKokkaiGiinDantai1Kou" :disabled="isUseInput"
                        @change="onChange19Jou7Kou"><span
                        :class="inputSelectDisplayBold(isKokkaiGiinDantai1Kou)">政治資金規正法第19条の7第1項第1号に係る国会議員関係政治団体</span><br>
                    <input type="checkbox" v-model="isKokkaiGiinDantai2Kou" :disabled="isUseInput"
                        @change="onChange19Jou7Kou"><span
                        :class="inputSelectDisplayBold(isKokkaiGiinDantai2Kou)">政治資金規正法第19条の7第1項第2号に係る国会議員関係政治団体</span><br>
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            活動区域
        </div>
        <div class="right-area">
            <input type="radio" v-model="editEntity.katsudouKuikiKbn"
                :value="ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF" :disabled="isUseInput">{{
                    ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF_TEXT }}
            <input type="radio" v-model="editEntity.katsudouKuikiKbn"
                :value="ShuushiDocV5KatsudouKuikiConstants.DOUITSU" :disabled="isUseInput">{{
                    ShuushiDocV5KatsudouKuikiConstants.DOUITSU_TEXT }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            資金管理団体の有無
        </div>
        <div class="right-area">
            <input type="radio" v-model="editEntity.umuShikinKanrenDantai"
                :value="ShuushiDocV5ShikinKanridantaiUmuConstants.ARI" :disabled="isUseInput">有 <span
                class="left-space"><input type="radio" v-model="editEntity.umuShikinKanrenDantai"
                    :value="ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI" :disabled="isUseInput">無</span>
        </div>
    </div>

    <!-- 資金管理団体詳細表示は該当するときだけ -->
    <div v-if="editEntity.umuShikinKanrenDantai">
        <h3>資金管理団体詳細</h3>

        <div class="one-line">
            <div class="left-area">
                議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.koushokuName" :disabled="isUseInput">
                <select v-model="shikinShubetsu" :disabled="isUseInput" @change="onGiinShubetsu" class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                        }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.koushokuGenKouho" disabled="true">
                <select v-model="shikinKoushoku" :disabled="isUseInput" @change="onKoushokuKbn" class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                        }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.shikinDaihyouName1" :disabled="isUseInput">
                <input type="text" v-model="editEntity.shikinDaihyouName2" :disabled="isUseInput" class="left-space">
            </div>
        </div>


        <div class="one-line">
            <div class="left-area">
                資金管理団体の<br>指定の期間
            </div>
            <div class="right-area">
                <div class="form-group-vertical">
                    <div>
                        <input type="text" v-model="editEntity.kanriDantaiPeriodStart" disabled="true"><span
                            class="left-space">から</span><input type="text" v-model="editEntity.kanriDantaiPeriodEnd"
                            class="left-space" disabled="true"><span class="left-space">まで</span>
                        <button @click="onShikinKanriDantaiPeriod" class="left-space">編集</button>
                    </div>
                    <div>
                        その他の期間<br>
                        <textarea class="max-input" v-model="editEntity.kanriDantaiPeriodRest"
                            disabled="true"></textarea>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- 第19条の7詳細表示は該当するときだけ -->
    <div v-if="0 != editEntity.kokkaiGiinDantaiKbn">
        <h3>第19条の7項団体の詳細</h3>

        <div class="one-line">
            <div class="left-area">
                第19条の7項団体の<br>指定の期間
            </div>
            <div class="right-area">
                <div class="form-group-vertical">
                    <div>
                        <input type="text" v-model="editEntity.giinDantantaiTokureiPeriodStart" disabled="true"><span
                            class="left-space">から</span><input type="text"
                            v-model="editEntity.giinDantantaiTokureiPeriodEnd" class="left-space" disabled="true"><span
                            class="left-space">まで</span>
                        <button @click="onKokkaiGiinDantaiPeriod" class="left-space">編集</button>
                    </div>
                    <div>
                        その他の期間<br>
                        <textarea class="max-input" v-model="editEntity.giinDantantaiTokureiPeriodRest"
                            disabled="true"></textarea>
                    </div>
                </div>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1GiinShubetsuString" :disabled="isUseInput">
                <select v-model="kokkaigiinKoushoku1" :disabled="isUseInput" @change="onGiinShubetsu1"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                        }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1GenshokuKouhoString" disabled="true">
                <select v-model="kokkaigiinShubetsu1" :disabled="isUseInput" @change="onKoushokuKbn1"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                        }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                一人目代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician1Name1" class="short-input" :disabled="isUseInput">
                <input type="text" v-model="editEntity.politician1Name2" class="short-input" :disabled="isUseInput">
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                二人目議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician2GiinShubetsuString" :disabled="isUseInput">
                <select v-model="kokkaigiinKoushoku2" :disabled="isUseInput" @change="onGiinShubetsu2"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                        }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                二人目現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician2GenshokuKouhoString" disabled="true">
                <select v-model="kokkaigiinShubetsu2" :disabled="isUseInput" @change="onKoushokuKbn2"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                        }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                二人目代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician2Name1" class="short-input" :disabled="isUseInput">
                <input type="text" v-model="editEntity.politician2Name2" class="short-input" :disabled="isUseInput">
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                三人目議院名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician3GiinShubetsuString" :disabled="isUseInput">
                <select v-model="kokkaigiinKoushoku3" :disabled="isUseInput" @change="onGiinShubetsu3"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN">{{
                        ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN_TEXT
                        }}</option>
                    <option value="議会のある地方自治体名">議会のある地方自治体名</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                三人目現職・候補者の別
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician3GenshokuKouhoString" disabled="true">
                <select v-model="kokkaigiinShubetsu3" :disabled="isUseInput" @change="onKoushokuKbn3"
                    class="left-space">
                    <option :value="BLANK"> </option>
                    <option :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{ ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT
                        }}</option>
                    <option :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{ ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT
                        }}</option>
                </select>
            </div>
        </div>

        <div class="one-line">
            <div class="left-area">
                三人目代表者の氏名
            </div>
            <div class="right-area">
                <input type="text" v-model="editEntity.politician3Name1" class="short-input" :disabled="isUseInput">
                <input type="text" v-model="editEntity.politician3Name2" class="short-input" :disabled="isUseInput">
            </div>
        </div>

    </div>

    <h3>団体規約</h3>

    <div class="one-line">
        <div class="left-area">
            (名称及び所在地)
        </div>
        <div class="right-area">
            第１条：本会は、&nbsp; {{ editEntity.dantaiName01 }}&nbsp;と称し、主たる事務所を下記住所ににおく。<br>
            {{ editEntity.jimushoJusho + editEntity.jimushoJushoTatemono }}
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (政治団体の目的)
        </div>
        <div class="right-area">
            第２条：本会は、<input type="text" v-model="editEntity.dantaiPurpose" class="max-input"
                :disabled="disablePurposeEdit && isUseInput">を本来の目的とし、あわせて会員相互の親睦を深めることを目的
            とする。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (事業)
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    第３条：本会は、前条の目的を達成するため次の事業を行う。
                </div>

                <div>
                    <textarea v-model="businessTextKiyaku" class="max-input" disabled="true"></textarea>
                </div>
                <div>
                    <input type="checkbox" v-model="hasBusinessOrgPublish">機関誌発行事業
                    <input type="checkbox" v-model="hasBusinessPubRelation" class="left-space">宣伝事業
                    <input type="checkbox" v-model="hasBusinessHeldParty" class="left-space">政治資金パーティ開催
                </div>
                <div>
                    <input type="text" v-model="businessTextOther" placeholder="その他の事業をフリーで入力" class="max-input">
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (会員)
        </div>
        <div class="right-area">
            第４条：本会は、第２条の目的に賛同し、入会の意思(書面・電磁記録)を提出した者をもって会員とする。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (役員)
        </div>
        <div class="right-area">
            第５条：本会に次の役員をおく。<br>
            代表者・会計責任者・会計職務代行者<input type="text" v-model="editEntity.irregularPosts"
                placeholder="規制以上に役職者を追加する場合は自由記述する">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (役員の選出及び任期)
        </div>
        <div class="right-area">
            第６条：
            <ol>
                <li>役員は、総会において選出する。</li>
                <li>役員の任期は１年とする。ただし、再任を妨げない。</li>
            </ol>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (会議)
        </div>
        <div class="right-area">
            第７条：
            <ol>
                <li>会長は、毎年１回の通常総会、その他必要に応じて臨時総会を招集する。</li>
                <li>会長は、必要に応じ役員会を招集する。</li>
            </ol>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (経費)
        </div>
        <div class="right-area">
            第８条：本会の経費は、会費&nbsp;<select v-model="editEntity.paymentCycleKbn">
                <option value="1">1年</option>
                <option value="2">1か月</option>
                <option value="3">半年</option>
                <option value="0">なし</option>
            </select>ごとに<input type="number" v-model="editEntity.membershipFee"
                class="left-space input-number">円を徴収し、寄附金その他の収入をもって当てる。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (会計年度及び会計監査)
        </div>
        <div class="right-area">
            第９条：
            <ol>
                <li>本会の会計年度は、毎年１月１日から１２月３１日までとする。</li>
                <li>会計責任者は、本会の経理につき年１回監事による監査を受け、その監査意見書を付して総会に報告する。</li>
            </ol>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (規約の改廃)
        </div>
        <div class="right-area">
            第10条：本規約の改廃は、総会において決定する。
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (補則)
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <button @click="onInputArticle">条文を追加する</button>
                </div>
                <div>
                    <textarea v-model="editEntity.addArticleContent" placeholder="あればその他追加条文をフリーで入力" class="max-input"
                        disabled="true"></textarea>
                </div>
                <div>
                    第{{ kiyakuJoubunNo }}条：本規約に定めのない事項については、役員会で決定する。
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            (附則)
        </div>
        <div class="right-area">
            本規約は、{{ getWarekiLong(editEntity.establishDateValueString) }}より実施する。
        </div>
    </div>

    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

    <!-- 政治団体区分指定コンポーネント -->
    <div v-if="isVisibleSeijidantaiKbn" class="overBackground"></div>
    <div v-if="isVisibleSeijidantaiKbn" class="overComponent">
        <SelectPoliticalOrgnizationKbn :edit-entity="editEntity"
            @send-cancel-select-political-organization-kbn="recieveCancelSelectSeijidantaiKbn"
            @send-select-political-organization-kbn-interface="recieveSelectSeijidantaiKbnInterface">
        </SelectPoliticalOrgnizationKbn>
    </div>

    <!-- 複数期間指定コンポーネント -->
    <div v-if="isVisibleDatePeriod" class="overBackground"></div>
    <div v-if="isVisibleDatePeriod" class="overComponent">
        <InputMultiplePeriod @send-cancel-date-period="recieveCancelDatePeriod"
            @send-date-period-interface="recieveDateperiodInterface"></InputMultiplePeriod>
    </div>

    <!-- 追加条文入力コンポーネント -->
    <div v-if="isVisibleArticle" class="overBackground"></div>
    <div v-if="isVisibleArticle" class="overComponent">
        <InputArticle @send-cancel-kiyaku-article="recieveCancelKiyakuArticle"
            @send-kiyaku-article-interface="recieveKiyakuArticleInterface"></InputArticle>
    </div>

</template>
<style scoped></style>
