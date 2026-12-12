import { SeijidantaiMasterEntity, type SeijidantaiMasterEntityInterface } from "../../entity/seijidantaiMasterEntity"

interface IdoutodokeDtoInterface {

    /** 編集前Entity */
    previousEntity: SeijidantaiMasterEntityInterface;

    /** 編集中Entity */
    editEntity: SeijidantaiMasterEntityInterface;

}

class IdoutodokeDto implements IdoutodokeDtoInterface {

    /** 編集前Entity */
    previousEntity: SeijidantaiMasterEntityInterface;

    /** 編集中Entity */
    editEntity: SeijidantaiMasterEntityInterface;

    constructor() {
        this.previousEntity = new SeijidantaiMasterEntity();
        this.editEntity = new SeijidantaiMasterEntity();
    }

}

export { type IdoutodokeDtoInterface, IdoutodokeDto }
