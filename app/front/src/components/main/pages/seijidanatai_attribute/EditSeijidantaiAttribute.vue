<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';
import { SeijidantaiAttributeDto, type SeijidantaiAttributeDtoInterface } from '../../dto/seijidantai_attribute/seijidantaiAttributeDto';
import { FinancialInfoDto } from '../../dto/financial_institution/financialInfoDto';
import { ShuushiDocV5YoushikiEdaIncomeConstants } from 'seijishikin-jp-normalize';
import { MessageConstants, MessageView, PagingControl } from 'seijishikin-jp-normalize_common-tool';
import ViewFinancialOrg from '../../common/financial_institution/ViewFinancialOrg.vue';
import { KeizokuJigyouMasterEntity, type KeizokuJigyouMasterEntityInterface } from '../../entity/keizokuJigyouMasterEntity.ts';
import { ZenginFormatConstantsDeposit } from '../../dto/financial_institution/zenginFormatConstantsDeposit.ts';
import RoutePathConstants from '../../../../routePathConstants.ts';
import router from '../../../../router.ts';


// よく使う定数
const BLANK: string = "";
const INIT_NUMBER: number = 0;
// const INIT_BOOLEAN: boolean = false;
// const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
const SEARCH_LIMIT: number = 20;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "自政治団体追加属性";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
const pageNumber: Ref<number> = ref(INIT_NUMBER);
const allCount: Ref<number> = ref(INIT_NUMBER);
const limit: Ref<number> = ref(SEARCH_LIMIT);

// 編集対象Dto
const editDtoList: Ref<SeijidantaiAttributeDtoInterface[]> = ref([]);
const editDto: Ref<SeijidantaiAttributeDtoInterface> = ref(new SeijidantaiAttributeDto());
const baseDto: Ref<SeijidantaiAttributeDtoInterface> = ref(new SeijidantaiAttributeDto());

// 事業リスト
const bussinessList: Ref<KeizokuJigyouMasterEntityInterface[]> = ref([]);

onMounted(() => {

    // TODO リストが存在しない場合はsessionStorageに存在する自団体の属性を取得して設定する 
    // TODO 属性を呼び出して設定できた体
    editDtoList.value.push(createAttributeDto(1));
    editDtoList.value.push(createAttributeDto(2));
    // 自団体を編集対象Dtoに設定する
    // 実際にはリストのうち最初の行を指定する
    baseDto.value = editDtoList.value[0];


    // TODO 継続事業リストを取得する
    bussinessList.value.push(createJigyouEntity(1));
    bussinessList.value.push(createJigyouEntity(2));
});


function createJigyouEntity(index: number): KeizokuJigyouMasterEntityInterface {

    const entity: KeizokuJigyouMasterEntityInterface = new KeizokuJigyouMasterEntity();
    entity.keizokuJigyouCode = "123456789";
    entity.keizokuJigyouName = "ちゃらんぽらん事業" + index;
    entity.keizokuJigyouType = "10-14_4";
    entity.orgCode = "1234567";
    entity.orgName = "ちゃらんぽらん銀行";
    entity.branchCode = "1234567";
    entity.branchName = "ちゃらんぽらん支店";
    entity.depositType = 1;
    entity.kouzaNameKana = "チャランポランセイジダンタイ";
    entity.kouzaNameKanji = "ちゃらんぽらん政治団体";
    entity.kouzaNo = "1234567";
    return entity;
}

function createAttributeDto(index: number): SeijidantaiAttributeDtoInterface {
    const entity: FinancialInfoDto = new FinancialInfoDto();
    entity.orgCode = "1234567";
    entity.orgName = "ちゃらんぽらん銀行" + index;
    entity.branchCode = "1234567";
    entity.branchName = "ちゃらんぽらん支店";
    entity.depositType = 1;
    entity.kouzaNameKana = "チャランポランセイジダンタイ";
    entity.kouzaNameKanji = "ちゃらんぽらん政治団体";
    entity.kouzaNo = "1234567";

    const dto: SeijidantaiAttributeDtoInterface = new SeijidantaiAttributeDto();
    dto.fincailInfoDto = entity;
    dto.attributeCode = index;
    dto.kanrenshaKbn = ShuushiDocV5YoushikiEdaIncomeConstants.SEIJI_DANTAI;
    dto.kanrenshaId = 0;
    dto.kanrenshaCode = "123456789";
    dto.kanrenshaName = "ちゃらんぽらん政治団体";

    return dto;
}

function onNewLine() {
    editDto.value = new SeijidantaiAttributeDto();
    // 関連者だけは初期値を設定する
    editDto.value.kanrenshaKbn = baseDto.value.kanrenshaKbn;
    editDto.value.kanrenshaId = baseDto.value.kanrenshaId;
    editDto.value.kanrenshaCode = baseDto.value.kanrenshaCode;
    editDto.value.kanrenshaName = baseDto.value.kanrenshaName;
}

function onEdit(dto: SeijidantaiAttributeDtoInterface) {
    editDto.value = dto;
}

function recievePagingNumber(selecteddNumber: number) {
    pageNumber.value = selecteddNumber;
    alert("ページ情報受信");
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

function onKeizokujigyouEdit() {
    router.push(RoutePathConstants.PAGE_EDIT_KEIZOKU_MASTER);
}

function onEditPublishingSetting() {
    router.push(RoutePathConstants.PAGE_EDIT_SEIJIDANTAI_PUBLISHING_SETTING);
}


function onCancel() {
    history.back();
}
function onSave() {
    alert("保存処理");
    // コードが0の時は新規登録、0以外の時は更新処理
}
</script>
<template>
    <h1>政治団体追加属性</h1>

    <h3>編集対象指定</h3>
    <div class="one-line">
        <div class="left-area">
            関連者
        </div>
        <div class="right-area">
            <input type="text" v-model="baseDto.kanrenshaCode" class="left-space code-input" disabled="true">
            <input type="text" v-model="baseDto.kanrenshaName" class="left-space name-input" disabled="true">
        </div>
    </div>

    <h3>継続事業</h3>
    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>事業名</th>
                    <th>金融機関</th>
                    <th>支店名</th>
                    <th>預金種別</th>
                    <th>口座番号</th>
                    <th>口座名カナ</th>
                    <th>口座名漢字</th>
                </tr>
                <tr v-for="(dto, index) in bussinessList" :key="index">
                    <td>{{ dto.keizokuJigyouCode }} <br>{{ dto.keizokuJigyouName }}</td>
                    <td>({{ dto.orgCode }}) <br> {{ dto.orgName }}</td>
                    <td>({{ dto.branchCode }}) <br>{{ dto.branchName }}</td>
                    <td>{{ ZenginFormatConstantsDeposit.getLabel(dto.depositType) }}</td>
                    <td>{{ dto.kouzaNo }} {{ dto.kouzaNoEda }}</td>
                    <td>{{ dto.kouzaNameKana }}</td>
                    <td>{{ dto.kouzaNameKanji }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!-- ページング -->
    <PagingControl :all-count="allCount" :limit="limit" :page-number="pageNumber"
        @send-paging-number="recievePagingNumber"></PagingControl>

    <div class="one-line-scroll">
        <button @click="onKeizokujigyouEdit"> 継続事業編集ページへ</button>
    </div>

    <h3>その他の入出金口座</h3>
    <div class="one-line-scroll">
        <table>
            <tbody>
                <tr>
                    <th>金融機関</th>
                    <th>支店名</th>
                    <th>預金種別</th>
                    <th>口座番号</th>
                    <th>口座名カナ</th>
                    <th>口座名漢字</th>
                    <th>&nbsp;</th>
                </tr>
                <tr v-for="(dto, index) in editDtoList" :key="index">
                    <td>({{ dto.fincailInfoDto.orgCode }}) <br> {{ dto.fincailInfoDto.orgName }}</td>
                    <td>({{ dto.fincailInfoDto.branchCode }}) <br>{{ dto.fincailInfoDto.branchName }}</td>
                    <td>{{ ZenginFormatConstantsDeposit.getLabel(dto.fincailInfoDto.depositType) }}</td>
                    <td>{{ dto.fincailInfoDto.kouzaNo }} {{ dto.fincailInfoDto.kouzaNoEda }}</td>
                    <td>{{ dto.fincailInfoDto.kouzaNameKana }}</td>
                    <td>{{ dto.fincailInfoDto.kouzaNameKanji }}</td>
                    <td> <button @click="onEdit(dto)">編集</button> </td>
                </tr>
            </tbody>
        </table>
    </div>

    <h3>編集入出金口座</h3>

    <div class="one-line">
        <div class="left-area">
            追加／編集
        </div>
        <div class="right-area">
            <input type="text" v-model="editDto.attributeCode" disabled="true">
            <button class="left-space" @click="onNewLine">新規</button>
        </div>
    </div>
    <ViewFinancialOrg :is-over-view="false" :is-disable-edit="false" :dto="editDto.fincailInfoDto"></ViewFinancialOrg>

    <h3>収支報告書表示下限</h3>
    <div class="one-line-scroll">
        <button @click="onEditPublishingSetting">収支報告書表示下限設定ページへ</button>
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


</template>
<style scoped></style>
