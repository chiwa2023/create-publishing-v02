<script setup lang="ts">
import { ref, toRaw, watch, type Ref } from 'vue';
import { FinancialInfoDto, type FinancialInfoDtoInterface } from '../../dto/financial_institution/financialInfoDto';
import { ZenginFormatConstantsDeposit } from '../../dto/financial_institution/zenginFormatConstantsDeposit';
import SearchFinancialOrg from './SearchFinancialOrg.vue';
import { SelectOptionNumberDto, type SelectOptionNumberDtoInterface } from 'seijishikin-jp-normalize_common-tool';

//props,emit
const props = defineProps<{ isOverView: boolean, isDisableEdit: boolean, dto: FinancialInfoDtoInterface }>();
const emits = defineEmits(["sendCancelFinancialInfo", "sendFinancialInfoInterface"]);

// よく使う定数
// const BLANK: string = "";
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

const editDto: Ref<FinancialInfoDtoInterface> = ref(new FinancialInfoDto());

const depositTypeList: Ref<SelectOptionNumberDtoInterface[]> = ref([]);
// 1:普通預金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.ORDINALY));
// 2:当座預金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.CURRENT));
// 6：定期預金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.FIXED));
// 3：納税準備預金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.TAX_RESERVE));
// 4:貯蓄預金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.SAVING));
// 5：通知預金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.NOTICE));
// 7：積立定期預金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.ACCUMULATED_FIXED));
// 8：定期積金
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.REGULAR));
// 9：その他
depositTypeList.value.push(createDto(ZenginFormatConstantsDeposit.OtHER));

function createDto(type: number): SelectOptionNumberDtoInterface {
    const dto: SelectOptionNumberDtoInterface = new SelectOptionNumberDto();
    dto.value = type;
    dto.text = ZenginFormatConstantsDeposit.getLabel(type);
    return dto;
}

// 金融機関検索窓    
const isSearchFinancialOrg: Ref<boolean> = ref(INIT_BOOLEAN);
function searchFinancialOrg() {
    isSearchFinancialOrg.value = true;
}
function recieveCancelFinancialOrg() {
    isSearchFinancialOrg.value = false;
}
function recieveFinancialOrgInterface(selectedDto: FinancialInfoDtoInterface) {

    editDto.value.orgCode = selectedDto.orgCode;
    editDto.value.orgName = selectedDto.orgName;
    editDto.value.branchCode = selectedDto.branchCode;
    editDto.value.branchName = selectedDto.branchName;

    isSearchFinancialOrg.value = false;
}

function onCancel() {
    emits("sendCancelFinancialInfo")
}

watch(
    () => props.dto,
    (newVal) => {
        if (newVal) {
            editDto.value = structuredClone(toRaw(newVal));
        }
    },
    { immediate: true, deep: true }
);

watch(editDto.value, () => {
    emits("sendFinancialInfoInterface", editDto.value);
});
</script>
<template>

    <div class="one-line">
        <div class="left-area">金融機関</div>
        <div class="right-area">
            <input type="text" v-model="editDto.orgCode" class="short-input" disabled="true"><input type="text"
                v-model="editDto.orgName" class="left-space name-input" disabled="true">
            <button class="left-space" @click="searchFinancialOrg">検索</button>
        </div>
    </div>
    <div class="one-line">
        <div class="left-area">支店</div>
        <div class="right-area">
            <input type="text" v-model="editDto.branchCode" class="short-input" disabled="true"><input type="text"
                v-model="editDto.branchName" class="left-space name-input" disabled="true">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">口座</div>
        <div class="right-area">
            <select v-model="editDto.depositType">
                <option v-for="dto in depositTypeList" :value="dto.value">{{ dto.text }}</option>
            </select>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">口座番号</div>
        <div class="right-area">
            <input type="text" v-model="editDto.kouzaNo" class="name-input"><input type="text"
                v-model="editDto.kouzaNoEda" class="left-space short-input">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">口座名義人カナ</div>
        <div class="right-area">
            <input type="text" v-model="editDto.kouzaNameKana" class="name-input">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">口座名義人漢字</div>
        <div class="right-area">
            <input type="text" v-model="editDto.kouzaNameKanji" class="name-input">
        </div>
    </div>

    <div v-if="isSearchFinancialOrg" class="overBackgroundLayer3"></div>
    <div v-if="isSearchFinancialOrg" class="overComponentLayer3">
        <SearchFinancialOrg @send-cancel-financial-org="recieveCancelFinancialOrg"
            @send-financial-org-interface="recieveFinancialOrgInterface" :is-raise-commponet="true">
        </SearchFinancialOrg>
    </div>

    <div class="footer" v-if="props.isOverView">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
    </div>


</template>
<style scoped></style>
