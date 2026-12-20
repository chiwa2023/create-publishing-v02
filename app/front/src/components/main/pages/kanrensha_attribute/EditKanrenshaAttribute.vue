<script setup lang="ts">
import { ShuushiDocV5YoushikiEdaIncomeConstants } from 'seijishikin-jp-normalize';
import { KanrenshaKigyouDtMasterEntity, KanrenshaPersonMasterEntity, KanrenshaSeijidantaiMasterEntity, MessageConstants, MessageView, SearchKanrenshaKigyouDt, SearchKanrenshaPerson, SearchKanrenshaSeijidantai, type KanrenshaKigyouDtMasterEntityInterface, type KanrenshaPersonMasterEntityInterface, type KanrenshaSeijidantaiMasterEntityInterface } from 'seijishikin-jp-normalize_common-tool';
import { ref, type Ref } from 'vue';
import ViewFinancialOrg from '../../common/financial_institution/ViewFinancialOrg.vue';
import { FinancialInfoDto, type FinancialInfoDtoInterface } from '../../dto/financial_institution/financialInfoDto.ts';
import { KanrenshaAttributeDto, type KanrenshaAttributeDtoInterface } from '../../dto/kanrensha/kanrenshaAttributeDto.ts';


// よく使う定数
const BLANK: string = "";
// const INIT_NUMBER: number = 0;
const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "関連者文書作成追加属性";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

const mySeijidantaiCode: string = "000001"; // TODO 仮コード、sessionstorageから取得するように修正する

// TODO 仮編集対象
const editEntity: Ref<KanrenshaAttributeDtoInterface> = ref(new KanrenshaAttributeDto());


/* 関連者検索 */
const isSearchKigyouDt: Ref<boolean> = ref(INIT_BOOLEAN);
const isSearchPerson: Ref<boolean> = ref(INIT_BOOLEAN)
const isSearchSeijidantai: Ref<boolean> = ref(INIT_BOOLEAN)

const financialInfoDto: Ref<FinancialInfoDtoInterface> = ref(new FinancialInfoDto());

// const selectedIndex: Ref<number> = ref(INIT_NUMBER);
function onKanrenshaSearch() {

    switch (editEntity.value.kanrenshaKbn) {
        case ShuushiDocV5YoushikiEdaIncomeConstants.PERSON:
            isSearchPerson.value = true;
            break;
        case ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT:
            isSearchKigyouDt.value = true;
            break;
        case ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI:
            isSearchSeijidantai.value = true;
            break;
    }
}


function recieveKigyouDtInterface(entity: KanrenshaKigyouDtMasterEntityInterface) {

    editEntity.value.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT;
    editEntity.value.kanrenshaId = entity.kanrenshaKigyouDtMasterId;
    editEntity.value.kanrenshaCode = entity.kigyouDtKanrenshaCode;
    editEntity.value.kanrenshaName = entity.kanrenshaName;

    editEntity.value.fincailInfoDto = financialInfoDto.value;

    isSearchKigyouDt.value = false;
}

function recievePersonInterface(entity: KanrenshaPersonMasterEntityInterface) {

    editEntity.value.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.PERSON;
    editEntity.value.kanrenshaId = entity.kanrenshaPersonMasterId;
    editEntity.value.kanrenshaCode = entity.personKanrenshaCode;
    editEntity.value.kanrenshaName = entity.kanrenshaName;

    editEntity.value.fincailInfoDto = financialInfoDto.value;

    isSearchPerson.value = false;
}

function recieveSeijidantaiInterface(entity: KanrenshaSeijidantaiMasterEntityInterface) {

    if (mySeijidantaiCode === entity.seijidantaiKanrenshaCode) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = "自団体のは自団体の入出金口座から設定してください(出金専用口座は作成できません)";
        return;
    }

    editEntity.value.kanrenshaId = entity.kanrenshaSeijidantaiMasterId;
    editEntity.value.kanrenshaCode = entity.seijidantaiKanrenshaCode;
    editEntity.value.kanrenshaName = entity.kanrenshaName;

    // 関連者に紐づく出金策口座を呼び出す(Mockデータをセットしておく TODO 修正する)
    const mockDto: FinancialInfoDtoInterface = new FinancialInfoDto();
    mockDto.orgCode = "0001";
    mockDto.orgName = "丸儲け銀行";
    mockDto.branchCode = "0001";
    mockDto.branchName = "支店A";
    mockDto.depositType = 1;
    mockDto.kouzaNo = "1234567";
    mockDto.kouzaNameKanji = "関連者A";
    mockDto.kouzaNameKana = "カンレンシャエー";
    financialInfoDto.value = mockDto;

    editEntity.value.fincailInfoDto = financialInfoDto.value;

    isSearchSeijidantai.value = false;
}

function recieveCancelPerson() {

    // 関連者に接続できるまではキャンセル押下時にMockデータをセットしておく TODO 修正する
    const entity: KanrenshaPersonMasterEntityInterface = new KanrenshaPersonMasterEntity();
    entity.personKanrenshaCode = "000001";
    entity.kanrenshaName = "関連者A";
    entity.allAddress = "東京都千代田区1-1-1";
    entity.personShokugyou = "会社員";

    editEntity.value.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.PERSON;
    editEntity.value.kanrenshaId = entity.kanrenshaPersonMasterId;
    editEntity.value.kanrenshaCode = entity.personKanrenshaCode;
    editEntity.value.kanrenshaName = entity.kanrenshaName;

    // 関連者に紐づく出金策口座を呼び出す(Mockデータをセットしておく TODO 修正する)
    const mockDto: FinancialInfoDtoInterface = new FinancialInfoDto();
    mockDto.orgCode = "0001";
    mockDto.orgName = "丸儲け銀行";
    mockDto.branchCode = "0001";
    mockDto.branchName = "支店A";
    mockDto.depositType = 1;
    mockDto.kouzaNo = "1234567";
    mockDto.kouzaNameKanji = "関連者A";
    mockDto.kouzaNameKana = "カンレンシャエー";
    financialInfoDto.value = mockDto;

    editEntity.value.fincailInfoDto = financialInfoDto.value;

    isSearchPerson.value = false;
}
function recieveCancelKigyouDt() {

    // 関連者に接続できるまではキャンセル押下時にMockデータをセットしておく TODO 修正する
    const entity: KanrenshaKigyouDtMasterEntityInterface = new KanrenshaKigyouDtMasterEntity();
    entity.kigyouDtKanrenshaCode = "000001";
    entity.kanrenshaName = "関連者A";
    entity.allAddress = "東京都千代田区1-1-1";

    editEntity.value.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT;
    editEntity.value.kanrenshaId = entity.kanrenshaKigyouDtMasterId;
    editEntity.value.kanrenshaCode = entity.kigyouDtKanrenshaCode;
    editEntity.value.kanrenshaName = entity.kanrenshaName;

    // 関連者に紐づく出金策口座を呼び出す(Mockデータをセットしておく TODO 修正する)
    const mockDto: FinancialInfoDtoInterface = new FinancialInfoDto();
    mockDto.orgCode = "0001";
    mockDto.orgName = "丸儲け銀行";
    mockDto.branchCode = "0001";
    mockDto.branchName = "支店A";
    mockDto.depositType = 1;
    mockDto.kouzaNo = "1234567";
    mockDto.kouzaNameKanji = "関連者A";
    mockDto.kouzaNameKana = "カンレンシャエー";
    financialInfoDto.value = mockDto;

    editEntity.value.fincailInfoDto = financialInfoDto.value;

    isSearchKigyouDt.value = false;
}
function recieveCancelSeijidantai() {

    // 関連者に接続できるまではキャンセル押下時にMockデータをセットしておく TODO 修正する
    const entity: KanrenshaSeijidantaiMasterEntityInterface = new KanrenshaSeijidantaiMasterEntity();
    entity.seijidantaiKanrenshaCode = "000001";
    entity.kanrenshaName = "関連者A";
    entity.allAddress = "東京都千代田区1-1-1";

    editEntity.value.kanrenshaId = entity.kanrenshaSeijidantaiMasterId;
    editEntity.value.kanrenshaCode = entity.seijidantaiKanrenshaCode;
    editEntity.value.kanrenshaName = entity.kanrenshaName;


    // 関連者に紐づく出金策口座を呼び出す(Mockデータをセットしておく TODO 修正する)
    const mockDto: FinancialInfoDtoInterface = new FinancialInfoDto();
    mockDto.orgCode = "0001";
    mockDto.orgName = "丸儲け銀行";
    mockDto.branchCode = "0001";
    mockDto.branchName = "支店A";
    mockDto.depositType = 1;
    mockDto.kouzaNo = "1234567";
    mockDto.kouzaNameKanji = "関連者A";
    mockDto.kouzaNameKana = "カンレンシャエー";
    financialInfoDto.value = mockDto;

    editEntity.value.fincailInfoDto = financialInfoDto.value;

    isSearchSeijidantai.value = false;
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

function onCancel() {
    history.back();
}
function onSave() {
    alert("保存");
}
</script>
<template>
    <h1>関連者追加属性</h1><br>

    <h3>編集対象指定</h3>
    <div class="one-line">
        <div class="left-area">
            関連者
        </div>
        <div class="right-area">
            <div class="form-group-vertical name-input">
                <div>
                    <select v-model="editEntity.kanrenshaKbn" class="short-input">
                        <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.PERSON">{{
                            ShuushiDocV5YoushikiEdaIncomeConstants.PERSON_TEXT }}</option>
                        <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT">{{
                            ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT_TEXT }}</option>
                        <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI">{{
                            ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI_TEXT }}</option>
                    </select><button class="left-space" @click="onKanrenshaSearch">検索</button>
                </div>
                <div>
                    <input type="text" v-model="editEntity.kanrenshaCode" class="code-input" disabled="true">
                </div>
                <div>
                    <input type="text" v-model="editEntity.kanrenshaName" class="name-input" disabled="true">
                </div>
            </div>
        </div>
    </div>

    <!-- 出金先-->
    <h3>出金先口座指定</h3>
    <ViewFinancialOrg :is-over-view="false" :is-disable-edit="false" :dto="financialInfoDto"></ViewFinancialOrg>

    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>


    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>


    <!-- 個人検索 -->
    <div v-if="isSearchPerson" class="overBackground"></div>
    <div v-if="isSearchPerson" class="overComponent">
        <SearchKanrenshaPerson @send-person-interface="recievePersonInterface" @send-cancel-person="recieveCancelPerson"
            :is-raise-commponet="true">
        </SearchKanrenshaPerson>

    </div>

    <!-- 企業団体検索 -->
    <div v-if="isSearchKigyouDt" class="overBackground"></div>
    <div v-if="isSearchKigyouDt" class="overComponent">
        <SearchKanrenshaKigyouDt @send-kigyou-dt-interface="recieveKigyouDtInterface"
            @send-cancel-kigyou-dt="recieveCancelKigyouDt" :is-raise-commponet="true">
        </SearchKanrenshaKigyouDt>
    </div>

    <!-- 政治団体検索 -->
    <div v-if="isSearchSeijidantai" class="overBackground"></div>
    <div v-if="isSearchSeijidantai" class="overComponent">
        <SearchKanrenshaSeijidantai @send-seijidantai-interface="recieveSeijidantaiInterface"
            @send-cancel-seijidantai="recieveCancelSeijidantai" :is-raise-commponet="true">
        </SearchKanrenshaSeijidantai>
    </div>


</template>
<style scoped></style>
