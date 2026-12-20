<script setup lang="ts">
import { ref, type Ref } from 'vue';
import { MessageConstants, MessageView, type LeastUserDtoInterface } from 'seijishikin-jp-normalize_common-tool';

//props
const props = defineProps<{ taskPlanCode: number, taskYear: number, userDto: LeastUserDtoInterface }>();


// よく使う定数
const BLANK: string = "";
// const INIT_NUMBER: number = 0;
// const SEARCH_LIMIT: number = 20;
// const SERVER_STATUS_ERROR: number = 400;
// const INQUIRE_FLG: boolean = false;
// const ERR_MESS_ONLY: boolean = true;
const MESS_PAGE_NAME: string = "スタックトレース取得";
const INIT_CALLER: string = "no branch";

// メッセージボックス表示定数
const infoLevel: Ref<number> = ref(MessageConstants.LEVEL_NONE);
const messageType: Ref<number> = ref(MessageConstants.VIEW_NONE);
const caller: Ref<string> = ref(INIT_CALLER);
const message: Ref<string> = ref(BLANK);

// back側アクセス
// const urlBack: string = RoutePathConstants.DOMAIN + RoutePathConstants.BASE_PATH;

// const resultDto: Ref<OneFileBlobResultDtoInterface> = ref(new OneFileBlobResultDto());

/**
 * ファイルダウンロード
 */
async function onDownload() {
    alert("ファイルダウンロード");
    // getAuthorizedPromiseArea().then(token => {
    //     const url = urlBack + "/stack-trace/get-by-code";
    //     const method = "POST";
    //     const body = JSON.stringify(capsuleDto);
    //     const headers = {
    //         'Accept': 'application/json',
    //         'Content-Type': 'application/json',
    //         'X-AUTH-TOKEN': 'Bearer ' + token
    //     };
    //     fetch(url, { method, headers, body })
    //         .then(async (response) => {

    //             resultDto.value = await response.json();

    //             if (response.status > SERVER_STATUS_ERROR) {
    //                 message.value = getErrorMessage(resultDto.value.message, ERR_MESS_ONLY);
    //                 infoLevel.value = MessageConstants.LEVEL_ERROR;
    //                 messageType.value = MessageConstants.VIEW_OK;
    //                 return;
    //             }

    //             if (resultDto.value.isFailure) {
    //                 // メッセージ
    //                 infoLevel.value = MessageConstants.LEVEL_WARNING;
    //                 messageType.value = MessageConstants.VIEW_OK;

    //                 message.value = getErrorMessage(resultDto.value.message, ERR_MESS_ONLY);
    //             } else {
    //                 //Base64文字列からMIMEType不明(=application/octet-stream)Blobに変換
    //                 const bin: string = window.atob(resultDto.value.fileContentBase64);
    //                 const buffer = new Uint8Array(bin.length);
    //                 for (var i = 0; i < bin.length; i++) {
    //                     buffer[i] = bin.charCodeAt(i);
    //                 }
    //                 const blob: Blob = new Blob([buffer.buffer], { "type": "application/octet-stream", });

    //                 //リンクを作成して強制発火
    //                 let anchorElement = document.createElement('a');
    //                 anchorElement.href = URL.createObjectURL(blob);
    //                 anchorElement.download = resultDto.value.fileName;
    //                 document.body.appendChild(anchorElement);
    //                 anchorElement.click();
    //             }
    //         })
    //         .catch((error) => {
    //             message.value = getErrorMessage(error, ERR_MESS_ONLY);
    //             infoLevel.value = MessageConstants.LEVEL_ERROR;
    //             messageType.value = MessageConstants.VIEW_OK;
    //             return;
    //         });
    // }).catch((e) => {
    //     infoLevel.value = MessageConstants.LEVEL_ERROR;
    //     messageType.value = MessageConstants.VIEW_OK;

    //     // トークン保持または取得に失敗している場合
    //     if (e instanceof AccessTokenNotFoundError || e instanceof TokenRefreshError) {
    //         message.value = e.message;
    //         return;
    //     }

    //     message.value = getErrorMessage(e, INQUIRE_FLG);
    //     return;
    // });
}

function recieveSubmit() {
    infoLevel.value = 0;
    messageType.value = 0;
}
</script>
<template>
    <button @click="onDownload">stack trace</button>

    <!-- メッセージ表示    -->
    <div class="overMessage" v-if="messageType !== MessageConstants.VIEW_NONE">
        <MessageView :info-level="infoLevel" :message-type="messageType" :title="MESS_PAGE_NAME" :message="message"
            :caller="caller" @send-submit="recieveSubmit">
        </MessageView>
    </div>

</template>
<style scoped></style>
