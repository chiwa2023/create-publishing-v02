<script setup lang="ts">
import { getErrorUniqueIdMessage, KanrenshaKigyouDtMasterEntity, KanrenshaPersonMasterEntity, KanrenshaSeijidantaiMasterEntity, MessageConstants, MessageView, SearchKanrenshaKigyouDt, SearchKanrenshaPerson, SearchKanrenshaSeijidantai, type KanrenshaKigyouDtMasterEntityInterface, type KanrenshaPersonMasterEntityInterface, type KanrenshaSeijidantaiMasterEntityInterface } from 'seijishikin-jp-normalize_common-tool';
import { ref, type Ref } from 'vue';
import ViewFinancialOrg from '../../common/financial_institution/ViewFinancialOrg.vue';
import { FinancialInfoDto, type FinancialInfoDtoInterface } from '../../dto/financial_institution/financialInfoDto.ts';
import YoushikiKbnOutcomeSelect from '../../common/v5/balancesheet/parts/YoushikiKbnOutcomeSelect.vue';
import KingakuView from '../../common/kingaku/KingakuView.vue';
import { ShuushiDocV5YoushikiEdaIncomeConstants, ShuushiDocV5YoushikiEdaOutcomeKeihiConstants, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants, ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';
import { PaymentAccountOutputEntity, type PaymentAccountOutputEntityInterface } from '../../entity/paymentAccountOutputEntity.ts';
import getKingakuString from '../../utils/getKingakuString.ts';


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


const listPayment: Ref<PaymentAccountOutputEntityInterface[]> = ref([]);
const editEntity: Ref<PaymentAccountOutputEntityInterface> = ref(new PaymentAccountOutputEntity());

function onEdit(index: number) {
    const tmpEntity: undefined | PaymentAccountOutputEntityInterface = listPayment.value[index];
    if (undefined !== tmpEntity) {
        editEntity.value = tmpEntity;

        youshikiKbnSelected.value = tmpEntity.youshikiKbn;
        youshikiKbnEdaSelected.value = tmpEntity.youshikiEdaKbn;

        financialInfoDto.value.orgCode = tmpEntity.orgCode;
        financialInfoDto.value.orgName = tmpEntity.orgName;
        financialInfoDto.value.branchCode = tmpEntity.branchCode;
        financialInfoDto.value.branchName = tmpEntity.branchName;
        financialInfoDto.value.depositType = tmpEntity.depositType;
        financialInfoDto.value.kouzaNo = tmpEntity.kouzaNo;
        financialInfoDto.value.kouzaNameKanji = tmpEntity.kouzaNameKanji;
        financialInfoDto.value.kouzaNameKana = tmpEntity.kouzaNameKana;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
}


function getYoushikiKbnText(youshikiKbn: number, youshikiKbnEda: number): string {

    switch (youshikiKbn) {
        case ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI:
            return ShuushiDocV5YoushikiKbnConstants.getLabel(youshikiKbn) + "・" + ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.getLabel(youshikiKbnEda);

        case ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI:
            return ShuushiDocV5YoushikiKbnConstants.getLabel(youshikiKbn) + "・" + ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.getLabel(youshikiKbnEda);

        case ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU:
            return ShuushiDocV5YoushikiKbnConstants.getLabel(youshikiKbn);

        default:
            return BLANK;
    }
}

const selectedAccount: Ref<number> = ref(INIT_NUMBER);
const financialInfoDto: Ref<FinancialInfoDtoInterface> = ref(new FinancialInfoDto());

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

const youshikiKbnSelected: Ref<number> = ref(0);
const youshikiKbnEdaSelected: Ref<number> = ref(0);
const disableKanrenshaSelect = (tmpEntity: PaymentAccountOutputEntityInterface): boolean => {
    // 交付金の支出(16)では様式枝区分を使用しない
    return !(ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI === tmpEntity.youshikiKbn
        || ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === tmpEntity.youshikiKbn
    )
}

function recieveYoushikiKbnInterface(youshikiKbn: number, youshikiKbnEda: number) {
    youshikiKbnSelected.value = youshikiKbn;
    youshikiKbnEdaSelected.value = youshikiKbnEda;

    editEntity.value.youshikiKbn = youshikiKbn;
    if (disableKanrenshaSelect(editEntity.value)) {
        editEntity.value.youshikiEdaKbn = 0;
    }
    else {
        editEntity.value.youshikiEdaKbn = youshikiKbnEda;
    }
}

const kingaku: Ref<number> = ref(INIT_NUMBER);
function recieveKingaku(kingakuInput: number) {
    kingaku.value = kingakuInput;
    editEntity.value.kingaku = kingakuInput;
}

const kanrenshaKbn: Ref<number> = ref(1);
const isSearchKigyouDt: Ref<boolean> = ref(INIT_BOOLEAN);
const isSearchPerson: Ref<boolean> = ref(INIT_BOOLEAN)
const isSearchSeijidantai: Ref<boolean> = ref(INIT_BOOLEAN)

const selectedIndex: Ref<number> = ref(INIT_NUMBER);

function onKanrenshaSearch() {

    if (selectedAccount.value === 0) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = "団体所有口座を選択してください";
        return;
    }

    switch (kanrenshaKbn.value) {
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

    const tmpEntity: undefined | PaymentAccountOutputEntityInterface = listPayment.value[selectedIndex.value];
    if (undefined !== tmpEntity) {
        tmpEntity.kanrenshaId = entity.kanrenshaKigyouDtMasterId;
        tmpEntity.kanrenshaCode = entity.kigyouDtKanrenshaCode;
        tmpEntity.kanrenshaName = entity.kanrenshaName;
        tmpEntity.kanrenshaAddress = entity.allAddress;
        tmpEntity.kanrenshaShokugyou = entity.kigyouDtDelegate;
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(selectedIndex.value);
    }

    isSearchKigyouDt.value = false;
}

function recievePersonInterface(entity: KanrenshaPersonMasterEntityInterface) {

    const tmpEntity: undefined | PaymentAccountOutputEntityInterface = listPayment.value[selectedIndex.value];
    if (undefined !== tmpEntity) {
        tmpEntity.kanrenshaId = entity.kanrenshaPersonMasterId;
        tmpEntity.kanrenshaCode = entity.personKanrenshaCode;
        tmpEntity.kanrenshaName = entity.kanrenshaName;
        tmpEntity.kanrenshaAddress = entity.allAddress;
        tmpEntity.kanrenshaShokugyou = entity.personShokugyou;

        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(selectedIndex.value);
    }
    isSearchPerson.value = false;
}

function recieveSeijidantaiInterface(entity: KanrenshaSeijidantaiMasterEntityInterface) {

    const tmpEntity: undefined | PaymentAccountOutputEntityInterface = listPayment.value[selectedIndex.value];
    if (undefined !== tmpEntity) {
        tmpEntity.kanrenshaId = entity.kanrenshaSeijidantaiMasterId;
        tmpEntity.kanrenshaCode = entity.seijidantaiKanrenshaCode;
        tmpEntity.kanrenshaName = entity.kanrenshaName;
        tmpEntity.kanrenshaAddress = entity.allAddress;
        tmpEntity.kanrenshaShokugyou = entity.seijidantaiDelegate;
        tmpEntity.isEditRequire = true;
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(selectedIndex.value);
    }

    isSearchSeijidantai.value = false;
}

function onStpredPaymentData() {
    // 現時点では2行の固定データを表示するだけ TODO 検索ロジック
    listPayment.value = [];
    const dto1: PaymentAccountOutputEntityInterface = new PaymentAccountOutputEntity();
    dto1.paymentAccountOutputCode = 415;
    dto1.processingDate = "2024-06-01";
    dto1.kanrenshaCode = "000001";
    dto1.kanrenshaName = "関連者A";
    dto1.youshikiKbn = 14;
    dto1.youshikiEdaKbn = 2;
    dto1.kingaku = 10000;
    listPayment.value.push(dto1);

    const dto2: PaymentAccountOutputEntityInterface = new PaymentAccountOutputEntity();
    dto2.processingDate = "2024-06-02";
    dto2.kanrenshaCode = "000002";
    dto2.kanrenshaName = "関連者B";
    dto2.youshikiKbn = 14;
    dto2.youshikiEdaKbn = 2;
    dto2.kingaku = 20000;
    listPayment.value.push(dto2);

    // 選択された口座の金融機関に合わせて処理パターンをフィルタする TODO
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
    editEntity.value.kanrenshaAddress = entity.allAddress;
    editEntity.value.kanrenshaShokugyou = entity.personShokugyou;

    // セットに成功したら関連者に紐づく銀行口座情報もセットする TODO 修正する
    financialInfoDto.value.orgCode = "0011";
    financialInfoDto.value.orgName = "○○銀行";
    financialInfoDto.value.branchCode = "001";
    financialInfoDto.value.branchName = "△△支店";
    financialInfoDto.value.depositType = 1;
    financialInfoDto.value.kouzaNo = "1234567";
    financialInfoDto.value.kouzaNameKanji = "関連者A";
    financialInfoDto.value.kouzaNameKana = "カンレンシャエー";

    editEntity.value.isEditRequire = true;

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
    editEntity.value.kanrenshaAddress = entity.allAddress;
    editEntity.value.kanrenshaShokugyou = entity.kigyouDtDelegate;
    editEntity.value.isEditRequire = true;


    // セットに成功したら関連者に紐づく銀行口座情報もセットする TODO 修正する
    financialInfoDto.value.orgCode = "0011";
    financialInfoDto.value.orgName = "○○銀行";
    financialInfoDto.value.branchCode = "001";
    financialInfoDto.value.branchName = "△△支店";
    financialInfoDto.value.depositType = 1;
    financialInfoDto.value.kouzaNo = "1234567";
    financialInfoDto.value.kouzaNameKanji = "関連者A";
    financialInfoDto.value.kouzaNameKana = "カンレンシャエー";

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
    editEntity.value.kanrenshaAddress = entity.allAddress;
    editEntity.value.kanrenshaShokugyou = entity.seijidantaiDelegate;
    editEntity.value.isEditRequire = true;

    // セットに成功したら関連者に紐づく銀行口座情報もセットする TODO 修正する
    financialInfoDto.value.orgCode = "0011";
    financialInfoDto.value.orgName = "○○銀行";
    financialInfoDto.value.branchCode = "001";
    financialInfoDto.value.branchName = "△△支店";
    financialInfoDto.value.depositType = 1;
    financialInfoDto.value.kouzaNo = "1234567";
    financialInfoDto.value.kouzaNameKanji = "関連者A";
    financialInfoDto.value.kouzaNameKana = "カンレンシャエー";

    isSearchSeijidantai.value = false;
}

function onNewData() {
    // 新しいデータに変更する
    editEntity.value = new PaymentAccountOutputEntity();
    financialInfoDto.value = new FinancialInfoDto();
}

function onLineStore() {
    // TODO 行保存処理

    if (0 === youshikiKbnSelected.value) {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = "様式区分を選択してください";
        return;
    }
    // 初期値のままでなければ何らかの形で設定されている
    //  else {
    //     editEntity.value.youshikiKbn = youshikiKbn.value;
    //     editEntity.value.youshikiEdaKbn = youshikiKbnEda.value;
    // }

    if (INIT_NUMBER === editEntity.value.paymentAccountOutputCode) {
        // 新規追加
        listPayment.value.push(editEntity.value);
    } else {
        // 既存更新
        const index: number = listPayment.value.findIndex((dto: PaymentAccountOutputEntityInterface) => {
            return dto.paymentAccountOutputCode === editEntity.value.paymentAccountOutputCode;
        });
        if (INIT_NUMBER !== index) {
            listPayment.value[index] = editEntity.value;
        }
    }
}

function onCancel() {
    history.back();
}
function onSave() {
    alert("全銀または政治団体属性の銀行の取り込み仕様に変換");
}
</script>
<template>
    <h1>支払い処理補助</h1><br>

    <h3>支出対象講座</h3>

    <div class="one-line">
        <div class="left-area">
            団体所有口座
        </div>
        <div class="right-area">
            <select v-model="selectedAccount" @change="onStpredPaymentData">
                <option :value="0">未選択</option>
                <option :value="1">○○銀行△△支店普通****</option>
                <option :value="2">○○銀行△△支店当座****</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            処理パターン
        </div>
        <div class="right-area">
            <select>
                <option>全銀標準</option>
                <option>処理パターン1</option>
                <option>処理パターン2</option>
            </select>
            <span class="left-space"> フィルタ：<input type="text"></span>
            <button class="left-space">実行</button>
        </div>
    </div>

    <h3>処理ファイル未変換リスト</h3><br>

    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>処理日</th>
                    <th>関連者</th>
                    <th>用途</th>
                    <th>金額</th>
                    <th>編集</th>
                </tr>
                <tr v-for="(dto, index) in listPayment">
                    <td>{{ dto.processingDate }}</td>
                    <td>{{ dto.kanrenshaCode }}<br> {{ dto.kanrenshaName }}</td>
                    <td> {{ getYoushikiKbnText(dto.youshikiKbn, dto.youshikiEdaKbn) }} ({{ dto.youshikiKbn }}- {{
                        dto.youshikiEdaKbn }})</td>
                    <td>{{ getKingakuString(dto.kingaku) }}</td>
                    <td><button @click="onEdit(index)">編集</button></td>
                </tr>
            </tbody>
        </table>
    </div>


    <h3>編集内容</h3>

    <div class="one-line">
        <div class="left-area">
            新規
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.paymentAccountOutputCode" class="code-input" disabled="true"><button
                class="left-space" @click="onNewData">新規データ</button>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            処理日
        </div>
        <div class="right-area">
            <input type="date" v-model="editEntity.processingDate" class="short-input">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            出金先
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <!-- 収入と違って関連者は様式枝区分項目と連携しない -->
                    <select v-model="kanrenshaKbn" class="short-input">
                        <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.PERSON">{{
                            ShuushiDocV5YoushikiEdaIncomeConstants.PERSON_TEXT }}</option>
                        <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT">{{
                            ShuushiDocV5YoushikiEdaIncomeConstants.KIGYOU_DT_TEXT }}</option>
                        <option :value="ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI">{{
                            ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI_TEXT }}</option>
                    </select><button class="left-space" @click="onKanrenshaSearch">検索</button>
                </div>
                <div>
                    <input type="text" class="code-input" v-model="editEntity.kanrenshaCode" disabled="true"><input
                        type="text" class="name-input left-space" v-model="editEntity.kanrenshaName" disabled="true">
                </div>
            </div>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            用途
        </div>
        <div class="right-area">
            <YoushikiKbnOutcomeSelect :youshiki-kbn="youshikiKbnSelected" :youshiki-kbn-eda="youshikiKbnEdaSelected"
                :index="-1" @send-youshiki-kbn-interface="recieveYoushikiKbnInterface">
            </YoushikiKbnOutcomeSelect>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            金額
        </div>
        <div class="right-area">
            <KingakuView :kingaku="editEntity.kingaku" :index="0" @send-kingaku="recieveKingaku"></KingakuView>
        </div>
    </div>

    <h3>支出先口座</h3>
    <ViewFinancialOrg :is-over-view="false" :is-disable-edit="false" :dto="financialInfoDto"></ViewFinancialOrg>

    <div class="one-line">
        <div class="left-area">
            保存
        </div>
        <div class="right-area">
            <button @click="onLineStore">保存 </button>
        </div>
    </div>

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

    <!-- 金融機関コンポーネント
    <div v-if="isShowFinancialInfo" class="overBackground"></div>
    <div v-if="isShowFinancialInfo" class="overComponent">
        <ViewFinancialOrg :is-over-view="true" :is-disable-edit="true" :dto="financialInfoDto"
            @send-cancel-financial-info="recieveCancelFinancialInfo"></ViewFinancialOrg>
    </div>
     -->

</template>
<style scoped></style>
