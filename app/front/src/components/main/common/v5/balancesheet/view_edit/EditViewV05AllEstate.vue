<script setup lang="ts">
import { computed, type ComputedRef } from 'vue';
import { type BalancesheetEstateV05BaseEntityInterface } from '../../../../entity/balancesheetEstateV05BaseEntity.ts';
import { ShuushiDocV5YoushikiEdaShisanConstants } from 'seijishikin-jp-normalize';
import EditViewV05Youshiki1801 from './EditViewV05Youshiki1801.vue';
import EditViewV05Youshiki1802 from './EditViewV05Youshiki1802.vue';
import EditViewV05Youshiki1803 from './EditViewV05Youshiki1803.vue';
import EditViewV05Youshiki1804 from './EditViewV05Youshiki1804.vue';
import EditViewV05Youshiki1805 from './EditViewV05Youshiki1805.vue';
import EditViewV05Youshiki1806 from './EditViewV05Youshiki1806.vue';
import EditViewV05Youshiki1807 from './EditViewV05Youshiki1807.vue';
import EditViewV05Youshiki1808 from './EditViewV05Youshiki1808.vue';
import EditViewV05Youshiki1809 from './EditViewV05Youshiki1809.vue';
import EditViewV05Youshiki1810 from './EditViewV05Youshiki1810.vue';
import EditViewV05Youshiki1811 from './EditViewV05Youshiki1811.vue';
import EditViewV05Youshiki1812 from './EditViewV05Youshiki1812.vue';
// import { ShuushiDocV5YoushikiKbnConstants } from 'seijishikin-jp-normalize';

//props,emit
const props = defineProps<{ entity: BalancesheetEstateV05BaseEntityInterface, index: number }>();
const emits = defineEmits(["sendCancelEstateEdit", "sendSaveEstateEdit"]);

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



/** 土地 */
const isShowYoushiki1801: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.TOCHI === props.entity.youshikiEdaKbn
);
/** 建物 */
const isShowYoushiki1802: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.TATEMONO === props.entity.youshikiEdaKbn
);
/** 地上権または借地権 */
const isShowYoushiki1803: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.CHIJOUKEN === props.entity.youshikiEdaKbn
);
/** 動産 */
const isShowYoushiki1804: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.DOUSAN === props.entity.youshikiEdaKbn
);
/** 預金(貯金) */
const isShowYoushiki1805: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.YOKIN === props.entity.youshikiEdaKbn
);
/** 金銭信託 */
const isShowYoushiki1806: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.SHINTAKU === props.entity.youshikiEdaKbn
);
/** 有価証券 */
const isShowYoushiki1807: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.YUUKA_SHOKEN === props.entity.youshikiEdaKbn
);
/** 出資による権利 */
const isShowYoushiki1808: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.SHUSSHI === props.entity.youshikiEdaKbn
);
/** 貸付 */
const isShowYoushiki1809: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.KASHITSUKE === props.entity.youshikiEdaKbn
);
/** 敷金 */
const isShowYoushiki1810: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.SHIKIKIN === props.entity.youshikiEdaKbn
);
/** 施設利用の権利 */
const isShowYoushiki1811: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.SHISETSU_RIYOU === props.entity.youshikiEdaKbn
);
/** 借入金 */
const isShowYoushiki1812: ComputedRef<boolean> = computed(
    () => ShuushiDocV5YoushikiEdaShisanConstants.SHAKUNYUUKIN === props.entity.youshikiEdaKbn
);

function recieveSave(savedEntity: BalancesheetEstateV05BaseEntityInterface, index: number) {
    emits("sendSaveEstateEdit", savedEntity, index);
}

function recieveCancel() {
    emits("sendCancelEstateEdit");
}
</script>
<template>

    <!-- 収支報告書様式18編集 -->
    <EditViewV05Youshiki1801 v-if="isShowYoushiki1801" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1801>
    <EditViewV05Youshiki1802 v-if="isShowYoushiki1802" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1802>
    <EditViewV05Youshiki1803 v-if="isShowYoushiki1803" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1803>
    <EditViewV05Youshiki1804 v-if="isShowYoushiki1804" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1804>
    <EditViewV05Youshiki1805 v-if="isShowYoushiki1805" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1805>
    <EditViewV05Youshiki1806 v-if="isShowYoushiki1806" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1806>
    <EditViewV05Youshiki1807 v-if="isShowYoushiki1807" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1807>
    <EditViewV05Youshiki1808 v-if="isShowYoushiki1808" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1808>
    <EditViewV05Youshiki1809 v-if="isShowYoushiki1809" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1809>
    <EditViewV05Youshiki1810 v-if="isShowYoushiki1810" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1810>
    <EditViewV05Youshiki1811 v-if="isShowYoushiki1811" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1811>
    <EditViewV05Youshiki1812 v-if="isShowYoushiki1812" @send-cancel-estate-edit="recieveCancel"
        @send-save-estate-edit="recieveSave" :index="props.index" :entity="props.entity">
    </EditViewV05Youshiki1812>

</template>
<style scoped></style>
