<script setup lang="ts">
import { ref, type Ref } from 'vue';
import { type LeastUserDtoInterface } from 'seijishikin-jp-normalize_common-tool';
import { MessageConstants, MessageView } from 'seijishikin-jp-normalize_common-tool';

// props,emmits
const props = defineProps<{ userDto: LeastUserDtoInterface }>();

// back側アクセス
// const urlBack: string = RoutePathConstants.DOMAIN + RoutePathConstants.BASE_PATH;

// よく使う定数
const BLANK: string = "";
// const INIT_NUMBER: number = 0;
// // const SERVER_STATUS_OK: number = 200;
// const SERVER_STATUS_ERROR: number = 400;
// メッセージ表示定数
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "全ユーザ共通機能ヘッダ";
const INIT_CALLER: string = "no branch";

const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// pinia(タスク)
// const notCompletedTaskInfo = notCompletedTaskStore();

// 権限リスト
// const listMenuRoleOptions: Ref<SelectOptionStringDtoInterface[]> = ref(createListRoleOptions(props.userDto.listRoles));

// const viewMenuRole: Ref<string> = ref(BLANK);
// const isVewAllMenu: Ref<boolean> = ref(false);
// const isVewPersonMenu: Ref<boolean> = ref(false);

// function viewAllMenu() {
//     isVewPersonMenu.value = false;
//     if (BLANK === viewMenuRole.value) {
//         // 非表示
//         isVewAllMenu.value = false;
//     } else {
//         // 表示
//         isVewAllMenu.value = true;
//     }
// }


// 未処理タスク表示
// const resultDtoTask: Ref<TaskListForUserInfoResultDtoInterface> = ref(new TaskListForUserInfoResultDto());
// const optionsThisYear: Ref<SelectOptionStringDtoInterface[]> = ref([]);
// const optionsLastYear: Ref<SelectOptionStringDtoInterface[]> = ref([]);
// const optionsView: ComputedRef<SelectOptionStringDtoInterface[]> = computed(() => {
//     if ("1" === switchYear.value) {
//         return optionsThisYear.value;
//     } else {
//         return optionsLastYear.value;
//     }
// });
// const selectedTask: Ref<string> = ref("");
// const switchYear: Ref<string> = ref("");
// const tansferDisabled: ComputedRef<boolean> = computed(() => BLANK === selectedTask.value);
// onBeforeMount(async () => {
//     // ログインと権限チェック(全ユーザ共通なのでログイン情報格納のみ)
//     if (INIT_NUMBER === props.userDto.userPersonId) {
//         infoLevel.value = MessageConstants.LEVEL_ERROR;
//         messageType.value = MessageConstants.VIEW_OK;
//         message.value = "ログイン状態またはAPIパートナー権限が確認できませんでした。ログアウト処理をします。再度ログイン処理をするかシステム担当者にお問い合わせください";
//     }

//     // 未処理タスクが最新でなければ更新
//     if (notCompletedTaskInfo !== null) {
//         if (!notCompletedTaskInfo.notCompleteTaskDto.isRefreshed) {
//             // 更新処理
//             const capsuleDto: FrameworkCapsuleDtoInterface = new FrameworkCapsuleDto();
//             capsuleDto.userDto = props.userDto;
//             // 検索実行
//             getAuthorizedPromiseArea().then(token => {
//                 const url = urlBack + "/task-plan/get-not-finished";
//                 const method = "POST";
//                 const body = JSON.stringify(capsuleDto);
//                 const headers = {
//                     'Accept': 'application/json',
//                     'Content-Type': 'application/json',
//                     'X-AUTH-TOKEN': 'Bearer ' + token
//                 };
//                 fetch(url, { method, headers, body })
//                     .then(async (response) => {

//                         resultDtoTask.value = await response.json();

//                         if (response.status > SERVER_STATUS_ERROR) {
//                             message.value = getErrorMessage(BLANK, INQUIRE_FLG);
//                             infoLevel.value = MessageConstants.LEVEL_ERROR;
//                             messageType.value = MessageConstants.VIEW_OK;
//                             return;
//                         }

//                         if (resultDtoTask.value.listThisYear.length === 0 && resultDtoTask.value.listLastYear.length === 0) {
//                             infoLevel.value = MessageConstants.LEVEL_INFO;
//                             messageType.value = MessageConstants.VIEW_TOAST;
//                             message.value = "未処理タスクは存在しませんでした";
//                         } else {
//                             notCompletedTaskInfo.notCompleteTaskDto = resultDtoTask.value;
//                             optionsThisYear.value = convertTaskToOption(resultDtoTask.value.listThisYear);
//                             optionsLastYear.value = convertTaskToOption(resultDtoTask.value.listLastYear);
//                             switchYear.value = "1";
//                         }
//                     })
//                     .catch((error) => {
//                         message.value = getErrorMessage(error, ERR_MESS_ONLY);
//                         infoLevel.value = MessageConstants.LEVEL_ERROR;
//                         messageType.value = MessageConstants.VIEW_OK;
//                         return;
//                     });
//             }).catch((e) => {
//                 infoLevel.value = MessageConstants.LEVEL_ERROR;
//                 messageType.value = MessageConstants.VIEW_OK;

//                 // トークン保持または取得に失敗している場合
//                 if (e instanceof AccessTokenNotFoundError || e instanceof TokenRefreshError) {
//                     message.value = e.message;
//                     return;
//                 }

//                 message.value = getErrorMessage(e, INQUIRE_FLG);
//                 return;
//             });
//         } else {
//             optionsThisYear.value = convertTaskToOption(notCompletedTaskInfo.notCompleteTaskDto.listThisYear);
//             optionsLastYear.value = convertTaskToOption(notCompletedTaskInfo.notCompleteTaskDto.listLastYear);
//             notCompletedTaskInfo.notCompleteTaskDto.isRefreshed = true;
//             switchYear.value = "1";
//         }
//     }
// });

// function recieveCanceelAllMenu() {
//     // 非表示
//     viewMenuRole.value = BLANK;
//     isVewAllMenu.value = false;
// }

// function recieveCanceelPersonMenu() {
//     // 非表示
//     isVewPersonMenu.value = false;
// }

// function viewPersonMenu() {
//     // 個人メニュー作成
//     isVewPersonMenu.value = true;
//     isVewAllMenu.value = false;
// }


// メッセージからの反応受け取り
function recieveSubmit() {

    // 非表示
    infoLevel.value = 0;
    messageType.value = 0;
}

// const isShowTask: Ref<Boolean> = ref(false);
// function onTaskView() {
//     isShowTask.value = true;
// }
// function recieveCancelShowTask() {
//     isShowTask.value = false;
// }

// function onTransfer() {
//     // ページ遷移
//     router.push(RoutePathConstants.BASE_PATH + selectedTask.value);
// }

// const notHasDetailInfo: ComputedRef<boolean> = computed(
//     () => props.userDto.kanrenshaCode == "" && props.userDto.riyoushaCode == 0);
</script>
<template>
    <!-- ユーザrole別制御コンポーネント -->
    <div class="user-role-container-all">
        <div class="user-role-content">
            <div class="user-role-title">
                <span class="user-role-text">全ユーザ共通</span><br>
                {{ props.userDto.userPersonName }}さん

            </div>
            <div class="user-role-task left-space">
                タスク予定
            </div>
            <!-- 遷移メニュー -->
            <div class="user-role-menu-wrapper">
                <div class="left-space">
                    遷移メニュー予定
                </div>
            </div>
            <div class="left-space user-role-icon-container">
                <img src="/all_user.png" class="user-role-icon">
            </div>
        </div>
    </div>

    <!-- メッセージ表示    -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

    <!-- メニュー表示
    <div class="overComponentLayer2" v-if="isVewAllMenu">
        <AllMenu :view-role="viewMenuRole" @send-canceel-menu="recieveCanceelAllMenu"></AllMenu>
    </div>
 -->
    <!-- 個人メニュー表示
    <div class="personMenuLayer" v-if="isVewPersonMenu">
        <PersonMenu :view-role="BLANK" :user-dto="props.userDto" @send-canceel-menu="recieveCanceelPersonMenu">
        </PersonMenu>
    </div>
 -->

    <!-- タスク表示
    <div v-if="isShowTask" class="overComponent">
        <ShowTask :is-search-condition="false" :user-dto="userDto" @send-canceel-show-task="recieveCancelShowTask">
        </ShowTask>
    </div>
 -->

</template>
<style scoped></style>
