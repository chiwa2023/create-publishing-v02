<script setup lang="ts">
import { ref, type Ref } from 'vue';
import MockReadCsv from '../../../test/common/read_csv/MockReadCsv.vue';
import { LeastUserDto, type LeastUserDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { ZenginFormatConstantsFileType } from '../../dto/financial_institution/zenginFormatConstantsFileType.ts';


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

// TODO このユーザは関連者ユーザなので文書作成のユーザに切り替える
const userDto: Ref<LeastUserDtoInterface> = ref(new LeastUserDto);

function onCancel() {
    history.back();
}
function onSave() {
    alert("金融機関一括登録");
}
</script>
<template>
    <h1>金融機関情報一括更新</h1><br>

    <MockReadCsv :user-dto="userDto"></MockReadCsv>

    <div class="one-line">
        <div class="left-area">処理ファイルタイプ</div>
        <div class="right-area">
            <select>
                <option :value="ZenginFormatConstantsFileType.type1">ｋｙｋ１．ｃｓｖ(金融機関００００～０１９９)</option>
                <option :value="ZenginFormatConstantsFileType.type2">ｋｙｋ２．ｃｓｖ(金融機関０２００～０９９９)</option>
                <option :value="ZenginFormatConstantsFileType.type3">ｋｙｋ３．ｃｓｖ(金融機関１０００～２９９９)</option>
                <option :value="ZenginFormatConstantsFileType.type4">ｋｙｋ４．ｃｓｖ(金融機関３０００～９９９９)</option>
            </select>
        </div>
    </div>

    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
