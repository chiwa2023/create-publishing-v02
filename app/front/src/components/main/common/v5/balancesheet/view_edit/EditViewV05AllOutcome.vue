<script setup lang="ts">
import { computed, onMounted, ref, watch, type ComputedRef, type Ref } from 'vue';
import { BalancesheetOutcomeV05BaseEntity, type BalancesheetOutcomeV05BaseEntityInterface } from '../../../../entity/balancesheetOutcomeV05BaseEntity.ts';
import { ShuushiDocV5YoushikiEdaOutcomeKeihiConstants, ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants, ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';
import EditViewV05Youshiki16 from './EditViewV05Youshiki16.vue';
import EditViewV05Youshiki1400 from './EditViewV05Youshiki1400.vue';
import EditViewV05Youshiki1403 from './EditViewV05Youshiki1403.vue';
import EditViewV05Youshiki1402 from './EditViewV05Youshiki1402.vue';
import EditViewV05Youshiki1401 from './EditViewV05Youshiki1401.vue';
import EditViewV05Youshiki1501 from './EditViewV05Youshiki1501.vue';
import EditViewV05Youshiki1502 from './EditViewV05Youshiki1502.vue';
import EditViewV05Youshiki1503 from './EditViewV05Youshiki1503.vue';
import EditViewV05Youshiki1504 from './EditViewV05Youshiki1504.vue';
import EditViewV05Youshiki1505 from './EditViewV05Youshiki1505.vue';
import EditViewV05Youshiki1506 from './EditViewV05Youshiki1506.vue';
import EditViewV05Youshiki1507 from './EditViewV05Youshiki1507.vue';
import EditViewV05Youshiki1508 from './EditViewV05Youshiki1508.vue';
import EditViewV05Youshiki1509 from './EditViewV05Youshiki1509.vue';


//props,emit
const props = defineProps<{ entity: BalancesheetOutcomeV05BaseEntityInterface, index: number }>();
const emits = defineEmits(["sendCancelShuushiEdit", "sendSaveShuushiEdit"]);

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


// const selectedIndex: Ref<number> = ref(INIT_NUMBER);
// const isShow: Ref<boolean> = ref(true);
const youshikiEntity: Ref<BalancesheetOutcomeV05BaseEntityInterface> = ref(new BalancesheetOutcomeV05BaseEntity());

onMounted(() => {
    youshikiEntity.value = props.entity;
});
watch(props.entity, () => {
    youshikiEntity.value = props.entity;
});


// 様式表示制御(14経常経費)
const isShowYoushiki1401: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI === props.entity.youshikiKbn
        && ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.KOUNETSUSUI === props.entity.youshikiEdaKbn
);
const isShowYoushiki1402: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI === props.entity.youshikiKbn
        && ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.BIHIN_SHOUMOUHIN === props.entity.youshikiEdaKbn
);
const isShowYoushiki1403: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI === props.entity.youshikiKbn
        && ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.JIMUSHO === props.entity.youshikiEdaKbn
);
const isShowYoushiki1400: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.KEIJO_KEIHI === props.entity.youshikiKbn
        && ShuushiDocV5YoushikiEdaOutcomeKeihiConstants.JINKENHI === props.entity.youshikiEdaKbn
);

// 様式表示制御(15政治活動費)
const isShowYoushiki1501: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SOSHIKI_KATSUDOU === props.entity.youshikiEdaKbn
);
const isShowYoushiki1502: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SENKYO_KANKEI === props.entity.youshikiEdaKbn
);
const isShowYoushiki1503: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.KIKANSHI_HAKKOU === props.entity.youshikiEdaKbn
);
const isShowYoushiki1504: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SENDEN === props.entity.youshikiEdaKbn
);
const isShowYoushiki1505: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.PARTY_KAISAI === props.entity.youshikiEdaKbn
);
const isShowYoushiki1506: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.OTHER_JIGYOU === props.entity.youshikiEdaKbn
);
const isShowYoushiki1507: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.CHOUSA_KENKYU === props.entity.youshikiEdaKbn
);
const isShowYoushiki1508: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.KIFU_KOUFUKIN === props.entity.youshikiEdaKbn
);
const isShowYoushiki1509: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.SEIJIKATSUDOUHI === props.entity.youshikiKbn
    && ShuushiDocV5YoushikiEdaOutcomeSeijiKatsudouConstants.SONOTA_KEIHI === props.entity.youshikiEdaKbn
);

// 様式表示制御(16)
const isShowYoushiki16: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiKbnConstants.KOUFUKIN_SHISHUTSU === props.entity.youshikiKbn
);

function recieveSave(savedEntity: BalancesheetOutcomeV05BaseEntityInterface, index: number) {
    emits("sendSaveShuushiEdit", savedEntity, index);
}

function recieveCancel() {
    emits("sendCancelShuushiEdit");
}

</script>
<template>

    <!-- 収支報告書様式14編集 -->
    <EditViewV05Youshiki1401 v-if="isShowYoushiki1401" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1401>
    <EditViewV05Youshiki1402 v-if="isShowYoushiki1402" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1402>
    <EditViewV05Youshiki1403 v-if="isShowYoushiki1403" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1403>
    <EditViewV05Youshiki1400 v-if="isShowYoushiki1400" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1400>


    <!-- 収支報告書様式15編集 -->
    <EditViewV05Youshiki1501 v-if="isShowYoushiki1501" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1501>
    <EditViewV05Youshiki1502 v-if="isShowYoushiki1502" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1502>
    <EditViewV05Youshiki1503 v-if="isShowYoushiki1503" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1503>
    <EditViewV05Youshiki1504 v-if="isShowYoushiki1504" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1504>
    <EditViewV05Youshiki1505 v-if="isShowYoushiki1505" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1505>
    <EditViewV05Youshiki1506 v-if="isShowYoushiki1506" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1506>
    <EditViewV05Youshiki1507 v-if="isShowYoushiki1507" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1507>
    <EditViewV05Youshiki1508 v-if="isShowYoushiki1508" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1508>
    <EditViewV05Youshiki1509 v-if="isShowYoushiki1509" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1509>

    <!-- 収支報告書様式16編集 -->
    <EditViewV05Youshiki16 v-if="isShowYoushiki16" @send-cancel-shuushi-edit="recieveCancel"
        @send-save-shuushi-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki16>

</template>
<style scoped></style>
