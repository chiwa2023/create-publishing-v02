<script setup lang="ts">
import { ref, watch, type Ref } from 'vue';
import KingakuView from '../kingaku/KingakuView.vue';
import { KeizokuJigyouMeisaiEntity, type KeizokuJigyouMeisaiEntityInterface } from '../../entity/keizokuJigyouMeisaiEntity.ts';
import { ShuushiDocV5YoushikiEdaIncomeConstants } from 'seijishikin-jp-normalize';

//props,emit
const props = defineProps<{ entity: KeizokuJigyouMeisaiEntityInterface, index: number }>();
const emits = defineEmits(["sendCancelKeijokujigyouMeisai", "sendKeijokujigyouMeisaiInterface"]);


// よく使う定数
// const BLANK: string = "";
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


// 編集対象
const editEntity: Ref<KeizokuJigyouMeisaiEntityInterface> = ref(new KeizokuJigyouMeisaiEntity());
const kingaku: Ref<number> = ref(INIT_NUMBER);
function recieveKingaku(kingakuInput: number) {
    kingaku.value = kingakuInput;
}

watch(
    () => props.entity,
    (newVal) => {
        if (newVal) {
            editEntity.value = newVal;
        }
    },
    { immediate: true, deep: true }
);

function onCancel() {
    emits("sendCancelKeijokujigyouMeisai");
}
function onSave() {

    const youshikiNo: string[] = editEntity.value.jigyouType.split("-");

    //  保存前に入出金区分に合わせて金額をセット
    if (1 == editEntity.value.nyuushukkinKbn) {
        editEntity.value.kingakuIncome = kingaku.value;
        editEntity.value.kingakuOutcome = 0;
        // 事業種類から様式番号を設定(ユーザから様式番号を隠蔽)
        editEntity.value.youshikiKbn = parseInt(youshikiNo[0]);
        editEntity.value.youshikiEdaKbn = editEntity.value.kanrenshaKbn;
    } else {
        editEntity.value.kingakuIncome = 0;
        editEntity.value.kingakuOutcome = kingaku.value;
        // 事業種類から様式番号を設定(ユーザから様式番号を隠蔽)
        const youshikiNaiyou: string[] = youshikiNo[0].split("_");
        editEntity.value.youshikiKbn = parseInt(youshikiNaiyou[0]);
        editEntity.value.youshikiEdaKbn = parseInt(youshikiNaiyou[1]);
    }

    emits("sendKeijokujigyouMeisaiInterface", editEntity.value, props.index);
}
</script>
<template>

    <h3>継続事業編集</h3><br>

    <div class="one-line">
        <div class="left-area">
            継続事業
        </div>
        <div class="right-area">
            <input type="text" v-model="editEntity.jigyouCode" class="code-input" disabled="true"> <input type="text"
                v-model="editEntity.jigyouName" class="name-input left-space" disabled="true">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            入出金日付
        </div>
        <div class="right-area">
            <input type="date" v-model="editEntity.accrualDateValueString">
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            入出金区分
        </div>
        <div class="right-area">
            <input type="radio" v-model="editEntity.nyuushukkinKbn" value="1">入金 <span class="left-space"><input
                    type="radio" v-model="editEntity.nyuushukkinKbn" value="2">出金</span>
        </div>
    </div>

    <div class="one-line">
        <div class="left-area">
            金額
        </div>
        <div class="right-area">
            <KingakuView :kingaku="kingaku" :index="0" @send-kingaku="recieveKingaku">
            </KingakuView>
        </div>
    </div>


    <div class="one-line">
        <div class="left-area">
            関連者
        </div>
        <div class="right-area">
            <div class="form-group-vertical">
                <div>{{ ShuushiDocV5YoushikiEdaIncomeConstants.getLabel(editEntity.kanrenshaKbn) }}</div>
                <div>
                    <input type="text" v-model="editEntity.kanrenshaCode" class="code-input" disabled="true"> <input
                        type="text" v-model="editEntity.kanrenshaName" class="name-input left-space" disabled="true">
                </div>
            </div>
        </div>
    </div>

    <div class="footer">
        <button class="footer-button left-space" @click="onCancel">キャンセル</button>
        <button class="footer-button left-space" @click="onSave">送信</button>
    </div>

</template>
<style scoped></style>
