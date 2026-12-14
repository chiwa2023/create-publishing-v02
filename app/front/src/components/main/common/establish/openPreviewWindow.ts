import type { Router } from 'vue-router';

/**
 * プレビュー画面を別タブで開く
 * @param router ルーター
 * @param path 遷移先パス
 * @param data 送信データ文字列（またはキー）
 */
export default function openPreviewWindow(router: Router, path: string, data: string): void {
    const resolved = router.resolve({
        path,
        query: {
            tab: 'posts',
            data,
        },
    });
    if (typeof window !== 'undefined') {
        window.open(resolved.href, '_blank', 'noopener,noreferrer');
    }
}
