import { describe, it, expect } from 'vitest';
import {
    ShuushiDocV5KatsudouKuikiConstants,
    ShuushiDocV5KokkaiGiinShubestuConstants,
    ShuushiDocV5KoushokuKbn,
    ShuushiDocV5ShikinKanridantaiUmuConstants
} from 'seijishikin-jp-normalize';

// Node環境でのsessionStorageモック
if (typeof globalThis.sessionStorage === 'undefined') {
    const store = new Map<string, string>();
    globalThis.sessionStorage = {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => store.set(key, String(value)),
        removeItem: (key: string) => store.delete(key),
        clear: () => store.clear(),
        key: (index: number) => Array.from(store.keys())[index] ?? null,
        length: 0,
    };
}

describe('applySelectSeijidantaiKbn test', () => {
    it('should handle CNT_PARTY (Q1)', async () => {
        const { default: applySelectSeijidantaiKbn, CNT_PARTY } = await import('../../../../../main/common/v5/balancesheet/view_edit/applySelectSeijidantaiKbn');
        const { SeijidantaiMasterEntity } = await import('../../../../../main/entity/seijidantaiMasterEntity');
        const { SelectSeijidantaiKbnDto } = await import('../../../../../main/dto/establish/selectSeijidantaiKbnDto');
        const { SeijidantaiDantaiKbnConstants } = await import('seijishikin-jp-normalize_common-tool');

        const entity = new SeijidantaiMasterEntity();
        const dto = new SelectSeijidantaiKbnDto();
        dto.organizationKbn = CNT_PARTY;

        const result = applySelectSeijidantaiKbn(entity, dto);

        expect(entity.dantaiKbn).toBe(SeijidantaiDantaiKbnConstants.SEITOU);
        expect(entity.katsudouKuikiKbn).toBe(ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF);
        expect(entity.kokkaiGiinDantaiKbn).toBe(0);
        expect(entity.umuShikinKanrenDantai).toBe(ShuushiDocV5ShikinKanridantaiUmuConstants.NASHI);
        expect(entity.dantaiPurpose).toBe('法の基準を満たす政党としての政治活動');
        expect(result.disablePurposeEdit).toBe(true);
    });

    it('should handle CNT_COUNTRY_PARLIAMENT with isFundsManageOrg (Q4)', async () => {
        const { default: applySelectSeijidantaiKbn, CNT_COUNTRY_PARLIAMENT } = await import('../../../../../main/common/v5/balancesheet/view_edit/applySelectSeijidantaiKbn');
        const { SeijidantaiMasterEntity } = await import('../../../../../main/entity/seijidantaiMasterEntity');
        const { SelectSeijidantaiKbnDto } = await import('../../../../../main/dto/establish/selectSeijidantaiKbnDto');
        const { SeijidantaiDantaiKbnConstants } = await import('seijishikin-jp-normalize_common-tool');

        const entity = new SeijidantaiMasterEntity();
        entity.daihyoushaNameLast = '代表';
        entity.daihyoushaNameFirst = '太郎';

        const dto = new SelectSeijidantaiKbnDto();
        dto.organizationKbn = CNT_COUNTRY_PARLIAMENT;
        dto.isFundsManageOrg = true;
        dto.politician1Name1 = '国会';
        dto.politician1Name2 = '議員';
        dto.politician1GiinShubetsu = ShuushiDocV5KokkaiGiinShubestuConstants.SHUUGIIN;
        dto.politician1GenshokuKouho = ShuushiDocV5KoushokuKbn.GENSHOKU;
        dto.politician1PrefCode = '13';
        dto.politician1PrefName = '東京都';

        const result = applySelectSeijidantaiKbn(entity, dto);

        expect(entity.dantaiKbn).toBe(SeijidantaiDantaiKbnConstants.SONOTA);
        expect(entity.katsudouKuikiKbn).toBe(ShuushiDocV5KatsudouKuikiConstants.COMPLEX_PREF);
        expect(entity.kokkaiGiinDantaiKbn).toBe(1);
        expect(entity.umuShikinKanrenDantai).toBe(ShuushiDocV5ShikinKanridantaiUmuConstants.ARI);
        expect(entity.shikinDaihyouName1).toBe('代表');
        expect(entity.shikinDaihyouName2).toBe('太郎');
        expect(entity.koushokuName).toBe('衆議院議員');
        expect(entity.koushokuGenKouho).toBe('現職');
        expect(result.disablePurposeEdit).toBe(true);
    });

    it('should handle CNT_COUNTRY_PARLIAMENT_SUPPORT (Q5)', async () => {
        const { default: applySelectSeijidantaiKbn, CNT_COUNTRY_PARLIAMENT_SUPPORT } = await import('../../../../../main/common/v5/balancesheet/view_edit/applySelectSeijidantaiKbn');
        const { SeijidantaiMasterEntity } = await import('../../../../../main/entity/seijidantaiMasterEntity');
        const { SelectSeijidantaiKbnDto } = await import('../../../../../main/dto/establish/selectSeijidantaiKbnDto');
        const { SeijidantaiDantaiKbnConstants } = await import('seijishikin-jp-normalize_common-tool');

        const entity = new SeijidantaiMasterEntity();
        const dto = new SelectSeijidantaiKbnDto();
        dto.organizationKbn = CNT_COUNTRY_PARLIAMENT_SUPPORT;
        dto.politician1Name1 = '推薦';
        dto.politician1Name2 = '太郎';
        dto.politician1PrefCode = '13';
        dto.politician1PrefName = '東京都';

        const result = applySelectSeijidantaiKbn(entity, dto);

        expect(entity.dantaiKbn).toBe(SeijidantaiDantaiKbnConstants.SONOTA);
        expect(entity.katsudouKuikiKbn).toBe(ShuushiDocV5KatsudouKuikiConstants.DOUITSU);
        expect(entity.kokkaiGiinDantaiKbn).toBe(2);
        expect(entity.dantaiPurpose).toBe('推薦　太郎を推薦・後援する政治活動');
        expect(result.disablePurposeEdit).toBe(true);
    });

    it('should handle CNT_PURPOSE_ORGANIZATION (Q9)', async () => {
        const { default: applySelectSeijidantaiKbn, CNT_PURPOSE_ORGANIZATION } = await import('../../../../../main/common/v5/balancesheet/view_edit/applySelectSeijidantaiKbn');
        const { SeijidantaiMasterEntity } = await import('../../../../../main/entity/seijidantaiMasterEntity');
        const { SelectSeijidantaiKbnDto } = await import('../../../../../main/dto/establish/selectSeijidantaiKbnDto');
        const { SeijidantaiDantaiKbnConstants } = await import('seijishikin-jp-normalize_common-tool');

        const entity = new SeijidantaiMasterEntity();
        const dto = new SelectSeijidantaiKbnDto();
        dto.organizationKbn = CNT_PURPOSE_ORGANIZATION;

        const result = applySelectSeijidantaiKbn(entity, dto);

        expect(entity.dantaiKbn).toBe(SeijidantaiDantaiKbnConstants.SONOTA);
        expect(entity.katsudouKuikiKbn).toBe(ShuushiDocV5KatsudouKuikiConstants.DOUITSU);
        expect(entity.dantaiPurpose).toBe('');
        expect(result.disablePurposeEdit).toBe(false);
    });
});
