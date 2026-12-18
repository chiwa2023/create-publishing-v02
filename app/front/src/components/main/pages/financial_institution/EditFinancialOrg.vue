<script setup lang="ts">
import { ref, type Ref } from 'vue';
import SearchFinancialOrg from '../../common/financial_institution/SearchFinancialOrg.vue';
import { FinancialOrgEntity, type FinancialOrgEntityInterface } from '../../entity/financialOrgEntity';
import type { FinancialOrgDtoInterface } from '../../dto/financial_institution/financialOrgDto';
import { InputAddress, InputAddressDto, type InputAddressDtoInterface } from 'seijishikin-jp-normalize_common-tool';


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

// 編集Entity
const editEntity: Ref<FinancialOrgEntityInterface> = ref(new FinancialOrgEntity());
const inputAddressDto: Ref<InputAddressDtoInterface> = ref(new InputAddressDto());

function recieveFinancialOrgInterface(dto: FinancialOrgDtoInterface) {

    editEntity.value.financialOrgId = dto.financialOrgId;

    editEntity.value.orgCode = dto.orgCode;
    editEntity.value.orgName = dto.orgName;
    editEntity.value.branchCode = dto.branchCode;
    editEntity.value.branchName = dto.branchName;
}


const isAddressSearch: Ref<boolean> = ref(INIT_BOOLEAN);

function onAddressEdit() {
    inputAddressDto.value.addressAll = editEntity.value.address;

    // 表示
    isAddressSearch.value = true;
}

function recieveCancelInputAddress() {
    // 非表示
    isAddressSearch.value = false;
}
function recieveInputAddressInterface(addressDto: InputAddressDtoInterface) {

    editEntity.value.postalcode = addressDto.postalcode1 + "-" + addressDto.postalcode2;
    editEntity.value.address = addressDto.addressAll;

    // 非表示
    isAddressSearch.value = false;
}

// 電話番号
const phon1: Ref<string> = ref(BLANK);
const phon2: Ref<string> = ref(BLANK);
const phon3: Ref<string> = ref(BLANK);

function onCancel() {
    history.back();
}
function onSave() {
    // 電話番号を整形
    editEntity.value.telephone = phon1.value + phon2.value + phon3.value;
    alert("金融機関一括登録");
}
</script>
<template>
    <h1>金融機関情報編集</h1><br>

    <SearchFinancialOrg @send-financial-org-interface="recieveFinancialOrgInterface" :is-raise-commponet="false">
    </SearchFinancialOrg>

    <h3>金融機関編集</h3>

    <!-- 金融機関コード  -->
    <div class="one-line">
        <div class="left-area">金融機関コード</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.orgCode">
        </div>
    </div>

    <!--  金融機関名(カナ)  -->
    <div class="one-line">
        <div class="left-area">金融機関名(カナ)</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.orgNameKana">
        </div>
    </div>

    <!--  金融機関名(漢字)  -->
    <div class="one-line">
        <div class="left-area">金融機関名(漢字)</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.orgName">
        </div>
    </div>

    <!--  店舗コード  -->
    <div class="one-line">
        <div class="left-area">店舗コード</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.branchCode">
        </div>
    </div>

    <!--  店舗名(カナ)  -->
    <div class="one-line">
        <div class="left-area">店舗名(カナ)</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.branchNameKana">
        </div>
    </div>

    <!--  店舗名(漢字)  -->
    <div class="one-line">
        <div class="left-area">店舗名(漢字)</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.branchName">
        </div>
    </div>

    <!--  郵便番号  -->
    <div class="one-line">
        <div class="left-area">郵便番号</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.postalcode">
            <button class="left-space" @click="onAddressEdit">指定</button>
        </div>
    </div>

    <!--  店舗所在地  -->
    <div class="one-line">
        <div class="left-area">店舗所在地</div>
        <div class="right-area">
            <input type="text" v-model="editEntity.address">
        </div>
    </div>

    <!--  電話番号  -->
    <div class="one-line">
        <div class="left-area">電話番号</div>
        <div class="right-area">
            <input type="text" v-model="phon1" class="short-input">
            <input type="text" v-model="phon2" class="short-input left-space">
            <input type="text" v-model="phon3" class="short-input left-space">
        </div>
    </div>

    <!--  手形交換所番号  -->
    <div class="one-line">
        <div class="left-area">手形交換所番号</div>
        <div class="right-area">
            <select v-model="editEntity.billExchangeNumber">
                <option value="5001">手形交換所参加</option>
                <option value="5099">手形交換所不参加</option>
            </select>
        </div>
    </div>

    <!--  並びコード  -->
    <div class="one-line">
        <div class="left-area">並びコード</div>
        <div class="right-area">
            <select v-model="editEntity.orderCode">
                <option value="1">母店</option>
                <option value="2">並び順2</option>
                <option value="3">並び順3</option>
                <option value="4">並び順4</option>
                <option value="5">並び順5</option>
                <option value="6">並び順6</option>
                <option value="7">並び順7</option>
                <option value="8">並び順8</option>
                <option value="9">並び順9</option>
            </select>
        </div>
    </div>

    <!--  内国為替制度加盟 -->
    <div class="one-line">
        <div class="left-area">内国為替制度加盟</div>
        <div class="right-area">
            <select v-model="editEntity.flgNaikokuKawase">
                <option value="0">非加盟</option>
                <option value="1">加盟</option>
            </select>
        </div>
    </div>


    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>


    <!-- 住所検索 -->
    <div v-if="isAddressSearch" class="overBackground"></div>
    <div v-if="isAddressSearch" class="overComponent">
        <InputAddress :edit-dto="inputAddressDto" @send-cancel-input-address="recieveCancelInputAddress"
            @send-input-address-interface="recieveInputAddressInterface"></InputAddress>
    </div>

</template>
<style scoped></style>
