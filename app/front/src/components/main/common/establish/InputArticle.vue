<script setup lang="ts">
import { ref, type Ref } from 'vue';
import { ArticleBodyDto, type ArticleBodyDtoInterface } from '../../dto/establish/articleBodyDto';
import { MessageConstants, MessageView } from 'seijishikin-jp-normalize_common-tool';

// props,emit
// const props = defineProps<{ editDto: InputSekininshaDtoInterface }>();
const emits = defineEmits(["sendKiyakuArticleInterface", "sendCancelKiyakuArticle"]);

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
const MESS_PAGE_NAME: string = "団体規約上入力補助";
const INIT_CALLER: string = "no branch";
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// Paging
// const pageNumber: Ref<number> = ref(INIT_NUMBER);
// const allCount: Ref<number> = ref(INIT_NUMBER);
// const limit: Ref<number> = ref(SEARCH_LIMIT);

// 編集リスト
const list: Ref<ArticleBodyDtoInterface[]> = ref([]);

const indexEdit: Ref<number> = ref(0);

const minJoubun: number = 11; // 団体規則テンプレート条最初の条数は11条から始まる
const joubunNo: Ref<number | null> = ref(minJoubun);
const joubunBody: Ref<string> = ref(BLANK);

const isProhibitSave: Ref<boolean> = ref(INIT_BOOLEAN);

function createDto(joubunNo: number, body: string): ArticleBodyDtoInterface {
    const dto: ArticleBodyDtoInterface = new ArticleBodyDto();
    dto.tohshiNo = joubunNo;
    dto.bodyString = body;
    return dto;
}


function onSet() {
    const tempDto: ArticleBodyDtoInterface = list.value[indexEdit.value];
    tempDto.bodyString = joubunBody.value;
    isProhibitSave.value = false;
}
function onStop() {
    joubunBody.value = BLANK;
    joubunNo.value = null;
    isProhibitSave.value = false;
}

function onDelete(index: number) {
    list.value.splice(index, 1);
    repairJoubunNo()
}

function onEdit(index: number) {
    // 該当行を編集窓に複写
    const tempDto: ArticleBodyDtoInterface = list.value[index];
    joubunNo.value = tempDto.tohshiNo;
    joubunBody.value = tempDto.bodyString;
    isProhibitSave.value = true;
    indexEdit.value = index;
}

function onAdd() {
    joubunNo.value = minJoubun + list.value.length;
    // 追加してその行を編集
    list.value.push(createDto(joubunNo.value, BLANK));
    onEdit(list.value.length - 1);

    isProhibitSave.value = true;
}


function onCancel() {
    emits("sendCancelKiyakuArticle");
}

function onSave() {

    if (isProhibitSave.value) {
        infoLevel.value = MessageConstants.LEVEL_WARNING;
        messageType.value = MessageConstants.VIEW_OK;
        message.value = "行編集中に親画面への送信はできません";
        return;
    }
    emits("sendKiyakuArticleInterface", list.value);
}

function repairJoubunNo() {
    let count = minJoubun + 0;
    for (const dto of list.value) {
        dto.tohshiNo = count;
        count++;
    }
}

function recieveSubmit() {
    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

// TODO 必要に応じて順番だけ変更機能
</script>
<template>
    <h3>団体規約入力補助</h3>

    <div class="one-line">
        <div class="left-area">
            編集
        </div>

        <div class="right-area">
            第<input type="number" v-model="joubunNo" class="short" disabled="true">条：
            <input type="text" v-model="joubunBody" class="name-input left-space" :disabled="!isProhibitSave">
            <button class="left-space" :disabled="!isProhibitSave" @click="onStop">取り消し</button>
            <button class="left-space" :disabled="!isProhibitSave" @click="onSet">保存</button>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            保存済条文
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>
                    <table>
                        <tbody v-for="dto, index in list">
                            <tr>
                                <td>第{{ dto.tohshiNo }}条：{{ dto.bodyString }}</td>
                                <td><button @click="onDelete(index)" :disabled="isProhibitSave"">削除</button></td>
                                <td><button @click=" onEdit(index)" :disabled="isProhibitSave">編集</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <button @click="onAdd" :disabled="isProhibitSave">追加</button>
                </div>
            </div>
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

</template>
<style scoped></style>
