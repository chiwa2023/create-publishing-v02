<script setup lang="ts">
import { computed, onMounted, ref, type ComputedRef, type Ref } from 'vue';
import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from '../../entity/seijidantaiMasterEntity';
import { useRoute } from 'vue-router';
import { IdoutodokeDto, type IdoutodokeDtoInterface } from '../../dto/establish/idoutodokeDto';
import { ShuushiDocV5KatsudouKuikiConstants } from 'seijishikin-jp-normalize';
import getWareki from '../../utils/getWareki';
import getWarekiLong from '../../utils/getWarekiLong';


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


// 格納Dto
const idoutodokeDto: Ref<IdoutodokeDtoInterface> = ref(new IdoutodokeDto());

// 新旧Entity
const viewEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());
const oldEntity: Ref<SeijidantaiMasterEntityInterface> = ref(new SeijidantaiMasterEntity());

// queryを適用
const route = useRoute();
onMounted(() => {
    if (route.query.data) {
        try {
            // 文字列からオブジェクトに復元
            idoutodokeDto.value = JSON.parse(route.query.data as string);
            oldEntity.value = idoutodokeDto.value.previousEntity;
            viewEntity.value = idoutodokeDto.value.editEntity;
        } catch (e) {
            console.error('データのパースに失敗しました', e);
        }
    }
});

const todokedesaki: ComputedRef<string> = computed(() => {
    if (ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF === viewEntity.value.katsudouKuikiKbn) {
        return "総務大臣"; // 総務省管轄
    } else {
        return viewEntity.value.prefName + "選挙管理委員会"; // 県選挙管理委員会
    }
});

const isNameChange: ComputedRef<boolean> = computed(() => {

    if (oldEntity.value.dantaiName01 === viewEntity.value.dantaiName01 && oldEntity.value.dantaiNameKana === viewEntity.value.dantaiNameKana) {
        return false;
    } else {
        return true;
    }
});

</script>
<template>

    <div class="paper">
        <div class="one-line" style="text-align: center;">
            <span style="margin-left: auto;margin-right: auto;font-size: x-large;">
                届出事項等の異動届
            </span>
        </div>

        <!-- 設立年月日和暦 -->
        <div style="text-align: right;">
            <div> {{ viewEntity.petitionDate }}</div>
        </div>


        <div style="text-align: left;">
            <div>{{ todokedesaki }} 　殿</div>
        </div>

        <div style="text-align: right;">
            <div>
                <span>政治団体の名称</span><span class="left-space">{{ viewEntity.dantaiName01 }}</span><br>
                <span>事務所の所在地</span><span class="left-space">{{ viewEntity.jimushoJusho }}　{{
                    viewEntity.jimushoJushoTatemono }}</span><br>
                <span> 代表者の氏名</span><span class="left-space">{{ viewEntity.daihyoushaNameLast }}　{{
                    viewEntity.daihyoushaNameFirst }}</span><br>
            </div>
        </div>

        <div style="text-align: left;">
            <div>に異動があったので、同法第７条の規定により、下記のとおり届け出ます。</div>
        </div>

        <div style="text-align: center;">
            <div>記</div>
        </div>

        <div style="text-align: center;">
            <table>
                <tbody>
                    <tr>
                        <th>異動事項</th>
                        <th colspan="2">異動内容</th>
                        <th>異動年月日</th>
                    </tr>

                    <tr>
                        <td>ふりがな</td>
                        <td rowspan="2">新</td>
                        <td><span v-if="isNameChange"> {{ viewEntity.dantaiNameKana }}</span></td>
                        <td rowspan="2"><span v-if="isNameChange">{{ getWareki(viewEntity.petitionDateValueString)
                                }}</span></td>
                    </tr>
                    <tr>
                        <td rowspan="2">政治団体の名称</td>
                        <td><span v-if="isNameChange">{{ viewEntity.dantaiName01 }}</span></td>
                    </tr>
                    <tr>
                        <td>旧</td>
                        <td><span v-if="isNameChange"> {{ oldEntity.dantaiName01 }}</span></td>
                        <td>&nbsp;</td>
                    </tr>
                </tbody>

            </table>

        </div>
    </div>


</template>
<style scoped>
@import "./paper_a4.css";
</style>
