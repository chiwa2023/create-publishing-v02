<script setup lang="ts">
// import { useRouter } from 'vue-router';
// import RoutePathConstants from '../../routePathConstants';
// import { AllSheet0703JournalAndOtherDto, Row070300JournalAndOtherDto, type AllSheet0703JournalAndOtherDtoInterface, type Row070300JournalAndOtherDtoInterface } from 'seijishikin-jp-normalize';
import { ref, type Ref } from 'vue';
import { BalancesheetIncomeV05BaseEntity, type BalancesheetIncomeV05BaseEntityInterface } from './entity/balancesheetIncomeV05BaseEntity.ts';
// import ViewV05Shito04142 from './common/v5/shito/view/ViewV05Shito04142.vue';
// import ViewV05Youshiki01 from './common/v5/balancesheet/view/ViewV05Youshiki01.vue';
// import SeijidantaiSetsuritsuTdoke from './common/establish/SeijidantaiSetsuritsuTdoke.vue';
// import SelectPoliticalOrgnizationKbn from './common/establish/SelectPoliticalOrgnizationKbn.vue';
// import MockSearchParliamentOrganization from '../test/common/establish/MockSearchParliamentOrganization.vue';
// import InputMultiplePeriod from './common/establish/InputMultiplePeriod.vue';
// import InputArticle from './common/establish/InputArticle.vue';
// import ViewV05Youshiki19 from './common/v5/balancesheet/view/ViewV05Youshiki19.vue';
// import ViewV05Youshiki14 from './common/v5/balancesheet/view/ViewV05Youshiki14.vue';
// import ViewV05Youshiki16 from './common/v5/balancesheet/view/ViewV05Youshiki16.vue';
// import ViewV05Youshiki15 from './common/v5/balancesheet/view/ViewV05Youshiki15.vue';
// import EditViewV05Youshiki03 from './common/v5/balancesheet/view_edit/EditViewV05Youshiki03.vue';
// import ViewV05Youshiki04 from './common/v5/balancesheet/view/ViewV05Youshiki04.vue';
// import ViewV05Youshiki05 from './common/v5/balancesheet/view/ViewV05Youshiki05.vue';
// import ViewV05Youshiki06 from './common/v5/balancesheet/view/ViewV05Youshiki06.vue';
// import ViewV05Youshiki07 from './common/v5/balancesheet/view/ViewV05Youshiki0701.vue/index.js';
// import ViewV05Youshiki08 from './common/v5/balancesheet/view/ViewV05Youshiki0801.vue/index.js';
// import ViewV05Youshiki11 from './common/v5/balancesheet/view/ViewV05Youshiki1101.vue/index.js';
// import ViewV05Youshiki12 from './common/v5/balancesheet/view/ViewV05Youshiki1201.vue/index.js';
// import ViewV05Youshiki03 from './common/v5/balancesheet/view/ViewV05Youshiki03.vue';
// import ViewV05Youshiki09 from './common/v5/balancesheet/view/ViewV05Youshiki09.vue';
// import ViewV05Youshiki10 from './common/v5/balancesheet/view/ViewV05Youshiki10.vue';

// const router = useRouter();
// function onClick() {

//     const viewDto: Ref<AllSheet0703JournalAndOtherDtoInterface> = ref(new AllSheet0703JournalAndOtherDto());
//     viewDto.value.sheet070300JournalAndOtherDto.pageTotal = 12345;

//     const rowDto: Row070300JournalAndOtherDtoInterface = new Row070300JournalAndOtherDto();
//     rowDto.bikou = "備考";
//     rowDto.kingaku = 111
//     rowDto.jigyoNoShurui = "機関誌1";
//     rowDto.ichirenNo = 11;
//     viewDto.value.sheet070300JournalAndOtherDto.list.push(rowDto);

//     const objectString: string = JSON.stringify(viewDto.value);
//     const resolved = router.resolve({
//         path: RoutePathConstants.PAGE_SHUUSHI_V05_03,
//         query: {
//             tab: 'posts',
//             data: objectString
//         },
//     });
//     window.open(resolved.href, '_blank', 'noopener,noreferrer');

// }

const editEntity: Ref<BalancesheetIncomeV05BaseEntityInterface> = ref(new BalancesheetIncomeV05BaseEntity());
editEntity.value.accrualDateValueString = "2026-11-12";
editEntity.value.itemName = "機関誌A";
editEntity.value.bikou = "備考";
editEntity.value.kingaku = 12345;
editEntity.value.kanrenshaKbn = 1;
editEntity.value.kanrenshaId = 12345;
editEntity.value.kanrenshaCode = "99-888-77";
editEntity.value.kanrenshaName = "迂回献金　太郎";

// const isShow: Ref<boolean> = ref(false);
// function onShow() {
//     isShow.value = true;
// }

// function recieveSave() {
//     isShow.value = false;
// }
// function recieveCancel() {
//     isShow.value = false;
// }
</script>
<template>
    <h1>コンポーネントをページと関係なく作成するための台紙</h1>
    <br>
    <!-- ここから作成パーツを記述
    <div class="one-line">
        <button @click="onClick">様式区分3View押す</button>
    </div>
    <div class="one-line">
        <button @click="onShow">様式区分3編集押す</button>
    </div>
    <div v-if="isShow" class="overBackground"></div>
    <div v-if="isShow" class="overComponent">
        <EditViewV05Youshiki03 @send-cancel-shuushi-edit="recieveCancel" @send-save-shuushi-edit="recieveSave"
            :index="0" :entity="editEntity">
        </EditViewV05Youshiki03>
    </div>
    <SeijidantaiSetsuritsuTdoke></SeijidantaiSetsuritsuTdoke>
    <InputMultiplePeriod></InputMultiplePeriod>
    <InputArticle></InputArticle>
 -->

</template>
<style scoped></style>
