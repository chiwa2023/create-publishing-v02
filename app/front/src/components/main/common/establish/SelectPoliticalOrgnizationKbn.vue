<script setup lang="ts">
import { computed, ref, watch, type ComputedRef, type Ref } from "vue";
import inputSelectDisplayBold from "./inputSelectDisplayBold";
import { SelectSeijidantaiKbnDto, type SelectSeijidantaiKbnDtoInterface } from "../../dto/establish/selectSeijidantaiKbnDto";
import { SearchKanrenshaPerson, SearchKanrenshaSeijidantai, SearchPoliticalParty, type KanrenshaPersonMasterEntityInterface, type KanrenshaSeijidantaiMasterEntityInterface } from "seijishikin-jp-normalize_common-tool";
import MockSearchParliamentOrganization from "../../../test/common/establish/MockSearchParliamentOrganization.vue";
import type { ParliamentOrganizationDtoInterface } from "../../dto/establish/parliamentOrganizationDto.ts";
import { ShuushiDocV5KokkaiGiinShubestuConstants, ShuushiDocV5KoushokuKbn } from "seijishikin-jp-normalize";
import type { SeijidantaiMasterEntityInterface } from "../../entity/seijidantaiMasterEntity.ts";

// props,emits
const props = defineProps<{ editEntity: SeijidantaiMasterEntityInterface }>();
const emits = defineEmits(["sendCancelSelectPoliticalOrganizationKbn", "sendSelectPoliticalOrganizationKbnInterface"]);

// よく使う定数
const BLANK: string = "";
const INIT_NUMBER: number = 0;
// const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
// const MESS_PAGE_NAME: string = "フロア郵便番号追加";
// const INIT_CALLER: string = "no branch";
// const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
// const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
// const caller: Ref<string> = ref(INIT_CALLER);
// const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);


/** 伝送Dto */
const editDto: Ref<SelectSeijidantaiKbnDtoInterface> = ref(new SelectSeijidantaiKbnDto());

// onMounted(() => {

// });
// watch(
//     () => props.editEntity,
//     (newEntity) => {
//         if (newEntity) {

// editDto.value.politicalPartyId = props.editEntity.;
// editDto.value.politicalPartyCode = props.editEntity.;
// editDto.value.politicalPartyName = props.editEntity.;

// editDto.value.politician1Id = props.editEntity.;
// editDto.value.politician1Code = props.editEntity.;
// editDto.value.politician1Name = props.editEntity.;
// editDto.value.politician1NameKana = props.editEntity.;
// editDto.value.politician1PrefCode = props.editEntity.;
// editDto.value.politician1PrefName = props.editEntity.;
// editDto.value.politician1LocalGovCode = props.editEntity.;
// editDto.value.politician1LocalGovName = props.editEntity.;
// editDto.value.politician1GenshokuKouho = props.editEntity.;
// editDto.value.politician1GiinShubetsu = props.editEntity.;

// editDto.value.seijidantaiId = props.editEntity.pol;
// editDto.value.seijidantaiCode = props.editEntity.;
// editDto.value.seijidantaiName = props.editEntity.;
//         }
//     },
//     { immediate: true, deep: true }
// );

//選択肢選択
const selectedOrganizationKbn: Ref<string> = ref("0");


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

// 該当フラグ
const isParty: ComputedRef<boolean> = computed(() => cntParty === selectedOrganizationKbn.value);
const isPartyManageFunds: ComputedRef<boolean> = computed(() => cntPartyManageFunds === selectedOrganizationKbn.value);
const isPartyBranch: ComputedRef<boolean> = computed(() => cntPartyBranch === selectedOrganizationKbn.value);
const isCountryParliament: ComputedRef<boolean> = computed(() => cntCountryParliament === selectedOrganizationKbn.value);
const isCountryParliamentSupport: ComputedRef<boolean> = computed(() => cntCountryParliamentSupport === selectedOrganizationKbn.value);
const isLocalityParliament: ComputedRef<boolean> = computed(() => cntLocalityParliament === selectedOrganizationKbn.value);
const isLocalityParliamentSupport: ComputedRef<boolean> = computed(() => cntLocalityParliamentSupport === selectedOrganizationKbn.value);
const isSpecialPartyOrgnization: ComputedRef<boolean> = computed(() => cntSpecialPartyOrgnization === selectedOrganizationKbn.value);
const isPurposeOrganization: ComputedRef<boolean> = computed(() => cntPurposeOrganization === selectedOrganizationKbn.value);
const isOrganizationBranch: ComputedRef<boolean> = computed(() => cntOrganizationBranch === selectedOrganizationKbn.value);



const isKokkaiGiin: Ref<boolean> = ref(false);

watch(selectedOrganizationKbn, () => {
    switch (selectedOrganizationKbn.value) {

        // Q1.政党要件を満たす政党である
        case cntParty:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = false;
            break;
        // Q2.(各議員でなく、政党への唯一の資金提供窓口である)政治資金団体である
        case cntPartyManageFunds:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = false;
            break;

        // Q3.政党要件を満たす政党の支部である
        case cntPartyBranch:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = false;
            break;

        // Q4.代表者は国会議員の現職である
        case cntCountryParliament:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            //  本人対象の場合は代表者を複写する
            // editDto.value.politician1Id = props.editEntity.daihyousha;
            editDto.value.politician1Code = props.editEntity.daihyoushaKanrenshaCode;
            editDto.value.politician1Name1 = props.editEntity.daihyoushaNameLast;
            editDto.value.politician1Name2 = props.editEntity.daihyoushaNameFirst;
            editDto.value.politician1NameKana = props.editEntity.daihyoushaNameLastKana + "　" + props.editEntity.daihyoushaNameFirstKana;
            editDto.value.politician1PrefCode = props.editEntity.prefCode;
            editDto.value.politician1PrefName = props.editEntity.prefName;
            editDto.value.politician1LocalGovCode = props.editEntity.localGovCode;
            editDto.value.politician1LocalGovName = props.editEntity.localGovName;
            editDto.value.politician1GenshokuKouho = props.editEntity.politician1GenshokuKouho;
            editDto.value.politician1GiinShubetsu = props.editEntity.politician1GiinShubetsu;

            isKokkaiGiin.value = true;
            break;

        // Q5.国会議員の現職または候補者を後援または推薦している
        case cntCountryParliamentSupport:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = true;
            break;

        //Q6.代表者は地方の首長または地方議会議員の現職である
        case cntLocalityParliament:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            //  本人対象の場合は代表者を複写する
            // editDto.value.politician1Id = props.editEntity.daihyousha;
            editDto.value.politician1Code = props.editEntity.daihyoushaKanrenshaCode;
            editDto.value.politician1Name1 = props.editEntity.daihyoushaNameLast;
            editDto.value.politician1Name2 = props.editEntity.daihyoushaNameFirst;
            editDto.value.politician1NameKana = props.editEntity.daihyoushaNameLastKana + "　" + props.editEntity.daihyoushaNameFirstKana;
            editDto.value.politician1PrefCode = props.editEntity.prefCode;
            editDto.value.politician1PrefName = props.editEntity.prefName;
            editDto.value.politician1LocalGovCode = props.editEntity.localGovCode;
            editDto.value.politician1LocalGovName = props.editEntity.localGovName;
            editDto.value.politician1GenshokuKouho = props.editEntity.politician1GenshokuKouho;
            editDto.value.politician1GiinShubetsu = props.editEntity.politician1GiinShubetsu;

            isKokkaiGiin.value = false;
            break;

        // Q7.地方の首長または地方議会議員の現職または候補者を後援または推薦している
        case cntLocalityParliamentSupport:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = false;
            break;

        // Q8.パーティの収益(の一部)が政治活動に使われ、かつ収入が10,000,000円である団体である
        case cntSpecialPartyOrgnization:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = false;
            break;

        // Q9.議員の後援・推薦はしていないが、政治的主張活動を継続的に行っている
        case cntPurposeOrganization:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = false;
            break;

        //Q10.政治団体の支部である
        case cntOrganizationBranch:
            editDto.value = new SelectSeijidantaiKbnDto();
            editDto.value.organizationKbn = selectedOrganizationKbn.value;

            isKokkaiGiin.value = false;
            break;
    }
});

//政党表示フラグ
const isVisibleSearchPoliticalParty: Ref<boolean> = ref(false);

/**
 * 政党検索コンポーネント表示
 */
function onSearchPoliticalParty() {
    isVisibleSearchPoliticalParty.value = true;
}

/**
 * 政党検索キャンセル
 */
function recieveCancelPoliticalParty() {
    //非表示
    isVisibleSearchPoliticalParty.value = false;
}

/**
 * 政党検索選択
 * @param sendDto 選択Dto
 */
function recievePoliticalPartyInterface(selectedEntity: KanrenshaSeijidantaiMasterEntityInterface) {

    editDto.value.politicalPartyId = selectedEntity.kanrenshaSeijidantaiMasterId;
    editDto.value.politicalPartyCode = selectedEntity.seijidantaiKanrenshaCode;
    editDto.value.politicalPartyName = selectedEntity.kanrenshaName;

    //非表示
    isVisibleSearchPoliticalParty.value = false;
}


//政治団体表示フラグ
const isVisibleSearchSeijidantai: Ref<boolean> = ref(false);
// const searchPoliticalOrganizationCapsuleDto: SearchPoliticalOrganizationCapsuleDto = new SearchPoliticalOrganizationCapsuleDto();

/**
 * 政治団体検索コンポーネント表示
 */
function onSearchSeijidantai() {
    isVisibleSearchSeijidantai.value = true;
}

/**
 * 政治団体検索キャンセル
 */
function recieveCancelSeijidantai() {
    //非表示
    isVisibleSearchSeijidantai.value = false;
}

/**
 * 政治団体検索選択
 * @param sendDto 選択Dto
 */
function recieveSeijidantaiInterface(selectedEntity: KanrenshaSeijidantaiMasterEntityInterface) {

    editDto.value.seijidantaiId = selectedEntity.kanrenshaSeijidantaiMasterId;
    editDto.value.seijidantaiCode = selectedEntity.seijidantaiKanrenshaCode;
    editDto.value.seijidantaiName = selectedEntity.kanrenshaName;

    //非表示
    isVisibleSearchSeijidantai.value = false;
}

//議会表示フラグ
const isVisibleSearchParliamentOrganization: Ref<boolean> = ref(false);
const indexParliamentOrganization: Ref<number> = ref(INIT_NUMBER);
/**
 * 議会検索コンポーネント表示
 */
function onSearchParliamentOrganization(index: number) {
    isVisibleSearchParliamentOrganization.value = true;
    indexParliamentOrganization.value = index;
}

/**
 * 議会検索キャンセル
 */
function recieveCancelParliamentOrganization() {
    //非表示
    isVisibleSearchParliamentOrganization.value = false;
}

/**
 * 議会検索選択
 * @param sendDto 選択Dto
 */
function recieveParliamentOrganizationInterface(sendDto: ParliamentOrganizationDtoInterface) {

    switch (indexParliamentOrganization.value) {
        case 1:
            editDto.value.politician1GiinShubetsu = sendDto.giinShubetsu;
            editDto.value.politician1PrefCode = sendDto.prefCode;
            editDto.value.politician1PrefName = sendDto.prefName;
            editDto.value.politician1LocalGovCode = sendDto.localGovCode;
            editDto.value.politician1LocalGovName = sendDto.localGovName;
            break;
        case 2:
            editDto.value.politician2GiinShubetsu = sendDto.giinShubetsu;
            editDto.value.politician2PrefCode = sendDto.prefCode;
            editDto.value.politician2PrefName = sendDto.prefName;
            editDto.value.politician2LocalGovCode = sendDto.localGovCode;
            editDto.value.politician2LocalGovName = sendDto.localGovName;
            break;
        case 3:
            editDto.value.politician3GiinShubetsu = sendDto.giinShubetsu;
            editDto.value.politician3PrefCode = sendDto.prefCode;
            editDto.value.politician3PrefName = sendDto.prefName;
            editDto.value.politician3LocalGovCode = sendDto.localGovCode;
            editDto.value.politician3LocalGovName = sendDto.localGovName;
            break;
    }

    //非表示
    isVisibleSearchParliamentOrganization.value = false;
}

//政治家表示フラグ
const isVisibleSearchPoliticianAll: Ref<boolean> = ref(false);
const indexPoliticianAll: Ref<number> = ref(INIT_NUMBER);

/**
 * 政治家検索コンポーネント表示
 */
function onSearchPoliticianAll(index: number) {
    isVisibleSearchPoliticianAll.value = true;
    indexPoliticianAll.value = index;
}

/**
 * 政治家検索キャンセル
 */
function recieveCancelPerson() {
    // TODO ダミーデータを取る
    switch (indexPoliticianAll.value) {
        case 1:
            editDto.value.politician1Id = 451;
            editDto.value.politician1Code = "123-abc1";
            editDto.value.politician1Name1 = "迂回献金";
            editDto.value.politician1Name2 = "太郎1";
            break;
        case 2:
            editDto.value.politician2Id = 452;
            editDto.value.politician2Code = "123-abc2";
            editDto.value.politician2Name1 = "迂回献金";
            editDto.value.politician2Name2 = "太郎2";
            break;
        case 3:
            editDto.value.politician3Id = 453;
            editDto.value.politician3Code = "123-abc3";
            editDto.value.politician3Name1 = "迂回献金";
            editDto.value.politician3Name2 = "太郎3";
            break;
    }
    //非表示
    isVisibleSearchPoliticianAll.value = false;
}

/**
 * 政治家検索選択
 * @param sendDto 選択Dto
 */
function recievePersonInterface(selectedEntity: KanrenshaPersonMasterEntityInterface) {

    const name: string[] = selectedEntity.kanrenshaName.split("　");

    switch (indexPoliticianAll.value) {
        case 1:
            editDto.value.politician1Id = selectedEntity.kanrenshaPersonMasterId;
            editDto.value.politician1Code = selectedEntity.personKanrenshaCode;
            editDto.value.politician1Name1 = name[0];
            editDto.value.politician1Name2 = name[1];
            break;
        case 2:
            editDto.value.politician2Id = selectedEntity.kanrenshaPersonMasterId;
            editDto.value.politician2Code = selectedEntity.personKanrenshaCode;
            editDto.value.politician2Name1 = name[0];
            editDto.value.politician2Name2 = name[1];
            break;
        case 3:
            editDto.value.politician3Id = selectedEntity.kanrenshaPersonMasterId;
            editDto.value.politician3Code = selectedEntity.personKanrenshaCode;
            editDto.value.politician3Name1 = name[0];
            editDto.value.politician3Name2 = name[1];
            break;
    }

    //非表示
    isVisibleSearchPoliticianAll.value = false;
}

const shubetsuText1: ComputedRef<string> = computed(() => {
    switch (editDto.value.politician1GiinShubetsu) {
        case ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editDto.value.politician1GiinShubetsu);
        case ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editDto.value.politician1GiinShubetsu);
        case 3:
            return "地方議会";
        default:
            return BLANK;
    }
});

const shubetsuText2: ComputedRef<string> = computed(() => {
    switch (editDto.value.politician2GiinShubetsu) {
        case ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editDto.value.politician2GiinShubetsu);
        case ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editDto.value.politician2GiinShubetsu);
        case 3:
            return "地方議会";
        default:
            return BLANK;
    }
});

const shubetsuText3: ComputedRef<string> = computed(() => {
    switch (editDto.value.politician3GiinShubetsu) {
        case ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editDto.value.politician3GiinShubetsu);
        case ShuushiDocV5KokkaiGiinShubestuConstants.SANGIIN:
            return ShuushiDocV5KokkaiGiinShubestuConstants.getLabel(editDto.value.politician3GiinShubetsu);
        case 3:
            return "地方議会";
        default:
            return BLANK;
    }
});

/** キャンセル */
function onCancel() {
    emits("sendCancelSelectPoliticalOrganizationKbn");
}

/** 保存 */
function onSave() {
    emits("sendSelectPoliticalOrganizationKbnInterface", editDto.value);
}

const isLocal: ComputedRef<boolean> = computed(() => {

    switch (selectedOrganizationKbn.value) {
        case cntLocalityParliament:
            return true;
        case cntLocalityParliamentSupport:
            return true;
        default:
            return false;
    }

});
</script>
<template>

    <h3>政党区分入力補助</h3>

    選択肢01.<input type="radio" v-model="selectedOrganizationKbn" :value="cntParty"><span
        :class="inputSelectDisplayBold(isParty)">政党要件を満たす政党である</span><br>
    <span v-show="isParty">
        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢02.<input type="radio" v-model="selectedOrganizationKbn" :value="cntPartyManageFunds"><span
        :class="inputSelectDisplayBold(isPartyManageFunds)">(各議員でなく、政党への唯一の資金提供窓口である)政治資金団体である</span><br>
    <span v-show="isPartyManageFunds">
        <div class="one-line">
            <input type="text" v-model="editDto.politicalPartyCode" disabled="true" class="code-input">
            <input type="text" v-model="editDto.politicalPartyName" disabled="true" class="left-space name-input">
            <button class="left-space" @click="onSearchPoliticalParty">政党検索</button><br>
        </div>
        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢03.<input type="radio" v-model="selectedOrganizationKbn" :value="cntPartyBranch"><span
        :class="inputSelectDisplayBold(isPartyBranch)">政党要件を満たす政党の支部である</span><br>
    <span v-show="isPartyBranch">
        <input type="number" v-model="editDto.politicalPartyCode" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politicalPartyName" disabled="true" class="left-space name-input">
        <button class="left-space" @click="onSearchPoliticalParty">政党検索</button><br>
        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢04.<input type="radio" v-model="selectedOrganizationKbn" :value="cntCountryParliament"><span
        :class="inputSelectDisplayBold(isCountryParliament)">代表者は国会議員の現職または候補者である</span><br>
    <span v-show="isCountryParliament">
        <br>
        本人:<br>
        <input type="text" v-model="editDto.politician1Code" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politician1Name1" disabled="true" class="left-space short-input">
        <input type="text" v-model="editDto.politician1Name2" disabled="true" class="left-space short-input">
        <button class="left-space" @click="onSearchPoliticianAll(1)">議員(関連者個人)検索</button><br>


        <input type="text" v-model="shubetsuText1" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician1PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician1LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(1)">議会検索</button><br>
        <span>
            現時点で
            <span><input type="radio" v-model="editDto.politician1GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{
                        ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT }}</span>
            <span><input type="radio" v-model="editDto.politician1GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{
                        ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT }}</span>
            である
        </span><br>
        <br>
        2人目(任意):<br>
        <input type="text" v-model="editDto.politician2Code" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politician2Name1" disabled="true" class="left-space short-input">
        <input type="text" v-model="editDto.politician2Name2" disabled="true" class="left-space short-input">
        <button class="left-space" @click="onSearchPoliticianAll(2)">議員(関連者個人)検索</button><br>

        <input type="text" v-model="shubetsuText2" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician2PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician2LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(2)">議会検索</button><br>
        <span>
            現時点で
            <span><input type="radio" v-model="editDto.politician2GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{
                        ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT }}</span>
            <span><input type="radio" v-model="editDto.politician2GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{
                        ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT }}</span>
            である
        </span><br>

        <br>
        3人目(任意):<br>
        <input type="text" v-model="editDto.politician3Code" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politician3Name1" disabled="true" class="left-space short-input">
        <input type="text" v-model="editDto.politician3Name2" disabled="true" class="left-space short-input">
        <button class="left-space" @click="onSearchPoliticianAll(3)">議員(関連者個人)検索</button><br>

        <input type="text" v-model="shubetsuText3" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician3PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician3LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(3)">議会検索</button><br>
        <span>
            現時点で
            <span><input type="radio" v-model="editDto.politician3GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{
                        ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT }}</span>
            <span><input type="radio" v-model="editDto.politician3GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{
                        ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT }}</span>
            である
        </span><br>

        <input type="checkbox" v-model="editDto.isFundsManageOrg">現職または候補者が1団体だけ保持できる資金管理団体である<br>
        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢05.<input type="radio" v-model="selectedOrganizationKbn" :value="cntCountryParliamentSupport"><span
        :class="inputSelectDisplayBold(isCountryParliamentSupport)">国会議員の現職または候補者を後援または推薦している</span><br>
    <span v-show="isCountryParliamentSupport">
        後援または推薦している議員1人目：<br>
        <input type="text" v-model="editDto.politician1Code" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politician1Name1" disabled="true" class="left-space short-input">
        <input type="text" v-model="editDto.politician1Name2" disabled="true" class="left-space short-input">
        <button class="left-space" @click="onSearchPoliticianAll(1)">議員(関連者個人)検索</button><br>

        <input type="text" v-model="shubetsuText1" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician1PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician1LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(1)">議会検索</button><br>
        <span>
            現時点で
            <span><input type="radio" v-model="editDto.politician1GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{
                        ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT }}</span>
            <span><input type="radio" v-model="editDto.politician1GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{
                        ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT }}</span>
            である
        </span><br>

        2人目(任意):<br>
        <input type="text" v-model="editDto.politician2Code" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politician2Name1" disabled="true" class="left-space short-input">
        <input type="text" v-model="editDto.politician2Name2" disabled="true" class="left-space short-input">
        <button class="left-space" @click="onSearchPoliticianAll(2)">議員(関連者個人)検索</button><br>

        <input type="text" v-model="shubetsuText2" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician2PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician2LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(2)">議会検索</button><br>
        <span>
            現時点で
            <span><input type="radio" v-model="editDto.politician2GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{
                        ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT }}</span>
            <span><input type="radio" v-model="editDto.politician2GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{
                        ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT }}</span>
            である
        </span><br>

        <br>
        3人目(任意):<br>
        <input type="text" v-model="editDto.politician3Code" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politician3Name1" disabled="true" class="left-space short-input">
        <input type="text" v-model="editDto.politician3Name2" disabled="true" class="left-space short-input">
        <button class="left-space" @click="onSearchPoliticianAll(3)">議員(関連者個人)検索</button><br>

        <input type="text" v-model="shubetsuText3" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician3PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician3LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(3)">議会検索</button><br>
        <span>
            現時点で
            <span><input type="radio" v-model="editDto.politician3GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{
                        ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT }}</span>
            <span><input type="radio" v-model="editDto.politician3GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{
                        ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT }}</span>
            である
        </span><br>

        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢06.<input type="radio" v-model="selectedOrganizationKbn" :value="cntLocalityParliament"><span
        :class="inputSelectDisplayBold(isLocalityParliament)">代表者は地方の首長または地方議会議員の現職または候補者である</span><br>
    <span v-show="isLocalityParliament">
        本人：<br>
        <input type="text" v-model="shubetsuText1" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician1PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician1LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(1)">議会検索</button><br>
        <span>
            現時点で
            <span><input type="radio" v-model="editDto.politician1GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.GENSHOKU">{{
                        ShuushiDocV5KoushokuKbn.GENSHOKU_TEXT }}</span>
            <span><input type="radio" v-model="editDto.politician1GenshokuKouho"
                    :value="ShuushiDocV5KoushokuKbn.KOUHOSHA">{{
                        ShuushiDocV5KoushokuKbn.KOUHOSHA_TEXT }}</span>
            である
        </span><br>
        <input type="checkbox" v-model="editDto.isFundsManageOrg">現職または候補者が1団体だけ保持できる資金管理団体である<br>
        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢07.<input type="radio" v-model="selectedOrganizationKbn" :value="cntLocalityParliamentSupport"><span
        :class="inputSelectDisplayBold(isLocalityParliamentSupport)">地方の首長または地方議会議員の現職または候補者を後援または推薦している</span><br>
    <span v-show="isLocalityParliamentSupport">
        後援または推薦している議員：
        <input type="text" v-model="editDto.politician1Code" disabled="true" class="code-input">
        <input type="text" v-model="editDto.politician1Name1" disabled="true" class="left-space short-input">
        <input type="text" v-model="editDto.politician1Name2" disabled="true" class="left-space short-input">
        <button class="left-space" @click="onSearchPoliticianAll(1)">議員(関連者個人)検索</button><br>

        <input type="text" v-model="shubetsuText1" disabled="true" class="short-input">
        <input type="text" v-model="editDto.politician1PrefName" disabled="true" class="left-space">
        <input type="text" v-model="editDto.politician1LocalGovName" disabled="true" class="left-space">
        <button class="left-space" @click="onSearchParliamentOrganization(1)">議会検索</button><br>

        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢8.<input type="radio" v-model="selectedOrganizationKbn" :value="cntSpecialPartyOrgnization"><span
        :class="inputSelectDisplayBold(isSpecialPartyOrgnization)">パーティの収益(の一部)が政治活動に使われ、かつ収入が10,000,000円以上である団体である</span><br>
    <span v-show="isSpecialPartyOrgnization">
        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢9.<input type="radio" v-model="selectedOrganizationKbn" :value="cntPurposeOrganization"><span
        :class="inputSelectDisplayBold(isPurposeOrganization)">議員の後援・推薦はしていないが、政治的主張活動を継続的に行っている</span><br>
    <span v-show="isPurposeOrganization">
        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>

    選択肢10.<input type="radio" v-model="selectedOrganizationKbn" :value="cntOrganizationBranch"><span
        :class="inputSelectDisplayBold(isOrganizationBranch)">その他の政治団体(選択肢11)の支部である</span><br>
    <span v-show="isOrganizationBranch">
        <input type="text" v-model="editDto.seijidantaiCode" disabled="true" class="code-input">
        <input type="text" v-model="editDto.seijidantaiName" disabled="true" class="left-space name-input">
        <button class="left-space" @click="onSearchSeijidantai">政治団体検索</button><br>

        <button @click="onSave" style="margin-top: 0.5%;margin-bottom: 1.5%;">政治団体区分決定</button><br>
    </span>


    <!-- 関連者個人コンポーネント -->
    <div v-if="isVisibleSearchPoliticianAll" class="overBackgroundLayer2"></div>
    <div v-if="isVisibleSearchPoliticianAll" class="overComponentLayer2">
        <SearchKanrenshaPerson :is-raise-commponet="true" @send-cancel-person="recieveCancelPerson"
            @send-person-interface="recievePersonInterface"></SearchKanrenshaPerson>
    </div>

    <!-- 議会検索コンポーネント -->
    <div v-if="isVisibleSearchParliamentOrganization" class="overBackgroundLayer2"></div>
    <div v-if="isVisibleSearchParliamentOrganization" class="overComponentLayer2">
        <div>
            <MockSearchParliamentOrganization :is-digit5="false" :is-city="isLocal"
                @send-cancel-parliament-organization="recieveCancelParliamentOrganization"
                @send-parliament-organization-interface="recieveParliamentOrganizationInterface">
            </MockSearchParliamentOrganization>
        </div>
    </div>

    <!-- 政党検索コンポーネント -->
    <div v-if="isVisibleSearchPoliticalParty" class="overBackgroundLayer2"></div>
    <div v-if="isVisibleSearchPoliticalParty" class="overComponentLayer2">
        <SearchPoliticalParty :is-raise-commponet="true" @send-cancel-seijidantai="recieveCancelPoliticalParty"
            @send-seijidantai-interface="recievePoliticalPartyInterface"></SearchPoliticalParty>
    </div>

    <!-- 政治団体検索コンポーネント -->
    <div v-if="isVisibleSearchSeijidantai" class="overBackgroundLayer2"></div>
    <div v-if="isVisibleSearchSeijidantai" class="overComponentLayer2">
        <SearchKanrenshaSeijidantai :is-raise-commponet="true" @send-cancel-seijidantai="recieveCancelSeijidantai"
            @send-seijidantai-interface="recieveSeijidantaiInterface"></SearchKanrenshaSeijidantai>
    </div>

    <div class="footer">
        <button @click="onCancel" class="footer-button">キャンセル</button>
    </div>

</template>
<style scoped>
span.input-selected-true-display-plain {
    font-weight: 150%;
    font-weight: bold;
}
</style>
