<script setup lang="ts">
import { onMounted, ref, toRaw, type Ref } from 'vue';
import EditViewV05Youshiki01 from '../../common/v5/balancesheet/view_edit/EditViewV05Youshiki01.vue';
import { useRouter } from 'vue-router';
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity.ts';
import RoutePathConstants from '../../../../routePathConstants.ts';
import { IdoutodokeDto, type IdoutodokeDtoInterface } from '../../dto/establish/idoutodokeDto.ts';
import getWarekiLong from '../../utils/getWarekiLong.ts';
import { InputAccessDto, InputAddressDto, InputOrgNameDto, type InputAccessDtoInterface, type InputAddressDtoInterface, type InputOrgNameDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import generateSecureRandomString from '../../utils/generateSecureRandomString.ts';
import mockGetSeijidantaiMaster from '../../../test/pages/establish/mockGetSeijidantaiMaster.ts';
import createCoverOrganizationDto from '../../common/establish/createCoverOrganizationDto.ts';
import createKanrenshaSeijidantaiDto from '../../common/establish/createKanrenshaSeijidantaiDto.ts';
import openPreviewWindow from '../../common/establish/openPreviewWindow.ts';


// よく使う定数
// const BLANK: string = "";
// const INIT_NUMBER: number = 0;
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


// 編集Entity
const router = useRouter();
const editEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());
const oldEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

// 団体属性
const orgNameDto: Ref<InputOrgNameDtoInterface> = ref(new InputOrgNameDto());
const orgAddressDto: Ref<InputAddressDtoInterface> = ref(new InputAddressDto())
const orgAccessDto: Ref<InputAccessDtoInterface> = ref(new InputAccessDto())

onMounted(() => {

    // TODO back側から前回データ呼び出し処理
    const mockEntity: SeijidantaiMasterEntityInterface = mockGetSeijidantaiMaster()

    // 異動届には提出前データが必要なのでディープコピーで手元に残す
    editEntity.value = mockEntity;
    oldEntity.value = structuredClone(toRaw(mockEntity));
});

function onPreviewIdoutodoke() {
    const idoutodokeDto: IdoutodokeDtoInterface = new IdoutodokeDto();

    // 日付は和暦正式名称に
    editEntity.value.petitionDate = getWarekiLong(editEntity.value.petitionDateValueString);
    editEntity.value.establishDate = getWarekiLong(editEntity.value.establishDateValueString);

    idoutodokeDto.previousEntity = oldEntity.value;
    idoutodokeDto.editEntity = editEntity.value;

    const key: string = "idoutodoke-" + generateSecureRandomString(8);
    localStorage.setItem(key, JSON.stringify(idoutodokeDto));
    openPreviewWindow(router, RoutePathConstants.PAGE_SEIJIDANTAI_IDOUTODOKE, key);
}

function onPreviewDantaiKiyaku() {
    // 日付は和暦正式名称に
    editEntity.value.petitionDate = getWarekiLong(editEntity.value.petitionDateValueString);
    editEntity.value.establishDate = getWarekiLong(editEntity.value.establishDateValueString);

    openPreviewWindow(router, RoutePathConstants.PAGE_SEIJIDANTAI_DANTAI_KIYAKU, JSON.stringify(editEntity.value));
}


function onPreviewBalancesheet() {
    const editDto = createCoverOrganizationDto(editEntity.value);
    openPreviewWindow(router, RoutePathConstants.PAGE_SHUUSHI_V05_01, JSON.stringify(editDto));
}

function recieveSeijidantaiMasterEntityInterface(entity: SeijidantaiMasterEntityInterface, nameDto: InputOrgNameDtoInterface, addressDto: InputAddressDtoInterface, accessDto: InputAccessDtoInterface) {
    editEntity.value = structuredClone(toRaw(entity));
    orgNameDto.value = nameDto;
    orgAddressDto.value = addressDto;
    orgAccessDto.value = accessDto;
}

function onCancel() {
    history.back();
}
function onSave() {
    alert("政治団体更新");

    // 関連者に変更がある場合は関連者backにも変更を入れる必要がある
    const kanrenshaDto = createKanrenshaSeijidantaiDto(
        editEntity.value,
        orgNameDto.value,
        orgAddressDto.value,
        orgAccessDto.value
    );
    alert(JSON.stringify(kanrenshaDto));

    // その他の報告書作成にはeditEntityを投げて修正

}

</script>
<template>

    <h1>政治団体編集</h1>

    <!-- 政治団体資金報告書表紙編集=設立時情報  -->
    <EditViewV05Youshiki01 :edit-entity="editEntity"
        @send-seijidantai-master-entity-interface="recieveSeijidantaiMasterEntityInterface">
    </EditViewV05Youshiki01>

    <div class="footer">
        <button class="footer-button left-space" @click="onPreviewIdoutodoke">プレビュー(異動届紙形式)</button>
        <button class="footer-button left-space" @click="onPreviewBalancesheet">プレビュー(資金報告書紙形式)</button>
        <button class="footer-button left-space" @click="onPreviewDantaiKiyaku">プレビュー(政治団体規約)</button>
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
