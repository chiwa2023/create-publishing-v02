<script setup lang="ts">
import { ref, type Ref } from 'vue';
import { SearchFinancialOrgResultDto, type SearchFinancialOrgResultDtoInterface } from '../../dto/financial_institution/searchFinancialOrgResultDto';
import { getErrorUniqueIdMessage, MessageConstants, MessageView } from 'seijishikin-jp-normalize_common-tool';
import { FinancialOrgDto, type FinancialOrgDtoInterface } from '../../dto/financial_institution/financialOrgDto';


// props,emits
const props = defineProps<{ isRaiseCommponet: boolean }>();
const emits = defineEmits(["sendCancelFinancialOrg", "sendFinancialOrgInterface"]);

// よく使う定数
const BLANK: string = "";
// const INIT_NUMBER: number = 0;
// const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "金融機関検索";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);


// 検索結果
const resultDto: Ref<SearchFinancialOrgResultDtoInterface> = ref(new SearchFinancialOrgResultDto());


function onSearch() {

    const dto: FinancialOrgDtoInterface = new FinancialOrgDto();
    dto.orgCode = "0123";
    dto.orgName = "資金洗浄銀行";
    dto.branchCode = "012";
    dto.branchName = "湖畔町支店";

    resultDto.value.listDto.push(dto);
}



function onSelect(index: number) {

    const tmpDto: undefined | FinancialOrgDtoInterface = resultDto.value.listDto[index];
    if (undefined !== tmpDto) {
        emits("sendFinancialOrgInterface", tmpDto);
    } else {
        infoLevel.value = MessageConstants.LEVEL_ERROR;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = getErrorUniqueIdMessage(index);
    }
}

function onCancel() {
    emits("sendCancelFinancialOrg");
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}
</script>
<template>
    <h3 v-if="props.isRaiseCommponet">金融機関検索</h3><br>

    <h3>検索条件</h3><br>
    <div class="one-line">
        <div class="left-area">検索語</div>
        <div class="right-area">
            <input type="text" class="name-input">
        </div>
    </div>
    <div class="one-line">
        <div class="left-area">検索</div>
        <div class="right-area">
            <button @click="onSearch">検索</button>
        </div>
    </div>

    <h3>検索結果</h3><br>

    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>金融機関</th>
                    <th>支店</th>
                    <th>&nbsp;</th>
                </tr>
                <tr v-for="(dto, index) in resultDto.listDto">
                    <td>({{ dto.orgCode }}) <br> {{ dto.orgName }}</td>
                    <td>({{ dto.branchCode }}) <br> {{ dto.branchName }}</td>
                    <td><button @click="onSelect(index)">選択</button></td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="footer" v-if="props.isRaiseCommponet">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
    </div>


    <!-- メッセージ -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

</template>
<style scoped></style>
