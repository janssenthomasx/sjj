/**
 * Module: module_893467
 * Original ID: 893467
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.idGenerator = function() {

    return r++,
    r.toString()
},
t.isTargetContent = i,
t.getTargetContent = function e(t, n) {

    t instanceof Array ? t.forEach((t => {

        e(t, n)
    })) : t instanceof o.HSCore.Model.Group ? t.forEachMember((t => {

    e(t, n)
})) : t instanceof o.HSCore.Model.Content  &&  i(t)  &&  n.push(t)
};
const o = n(635589);
let r = 0;

function a(e) {

    return e.isContentInRoom(this.floor)  &&  !(e instanceof o.HSCore.Model.Group)  &&  !this._isParametricContent(e)  &&  function(e, t) {

        const n = o.HSCore.Model.RoomTypeEnum;
        switch (t) {

            case n.Bedroom:
            case n.SecondBathroom:
            case n.MasterBathroom:
            case n.ElderlyRoom:
            case n.NannyRoom:
            return e.contentType.isTypeOf([o.HSCatalog.ContentTypeEnum.SingleSeatSofa, o.HSCatalog.ContentTypeEnum.Table, o.HSCatalog.ContentTypeEnum.Dresser, "coffee table - round", "coffee table - irregular shape", o.HSCatalog.ContentTypeEnum.CoffeTable, o.HSCatalog.ContentTypeEnum.Chair, "armchair", "single bed", "king-size bed", o.HSCatalog.ContentTypeEnum.StorageUnit, o.HSCatalog.ContentTypeEnum.Armoire, o.HSCatalog.ContentTypeEnum.FloorBasedKitchenCabinet, o.HSCatalog.ContentTypeEnum.NightTable, o.HSCatalog.ContentTypeEnum.MediaUnit, o.HSCatalog.ContentTypeEnum.FloorBasedMediaUnit, o.HSCatalog.ContentTypeEnum.HutchBuffet, "side table", o.HSCatalog.ContentTypeEnum.TelevisionWallAttached, o.HSCatalog.ContentTypeEnum.TelevisionOnTopOfOthers, o.HSCatalog.ContentTypeEnum.Rug]);
            default:
            return !1
        }
}(e, this.floor.roomType)
}

function i(e, t) {

    return !!e.isFlagOff(o.HSCore.Model.EntityFlagEnum.removed)  &&  (!(!e.contentType  ||  e.contentType.isTypeOf(o.HSCatalog.ContentTypeEnum.ext_CeilingAttached)  ||  e.contentType.isTypeOf(o.HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)  ||  e instanceof o.HSCore.Model.Opening  ||  e instanceof o.HSCore.Model.CornerWindow  ||  e instanceof o.HSCore.Model.Door  ||  e instanceof o.HSCore.Model.Window  ||  e instanceof o.HSCore.Model.Opening  ||  e instanceof o.HSCore.Model.BayWindow  ||  e instanceof o.HSCore.Model.CornerFlatWindow  ||  e instanceof o.HSCore.Model.POrdinaryWindow  ||  e instanceof o.HSCore.Model.ParametricOpening)  &&  (!!t  &&  a(e)))
}
}
