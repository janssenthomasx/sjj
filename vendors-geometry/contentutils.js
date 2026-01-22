/**
 * Module: ContentUtils
 * Original ID: 305014
 * Exports: ContentUtils
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentUtils = void 0;
const o = n(635589),
r = n(225692);
class a {

    static async addContentsToFloor(e) {

        const t = [];
        return e.forEach((e => {

            e instanceof r.ContentGroupConstraintObject ? e.children.forEach((e => {

                t.push(e)
            })) : t.push(e)
    })),
t.map(((e, n) => (e.content.addContentInfo = e, {

    content: e.content,
    tag: t[n].originTag
})))
}
static getTargetContent(e, t, n) {

    e instanceof Array ? e.forEach((e => {

        this.getTargetContent(e, t, n)
    })) : e instanceof o.HSCore.Model.Group ? e.forEachMember((e => {

    this.getTargetContent(e, t, n)
})) : this._isTargetContent(e, n)  &&  t.push(e)
}
static getTargetContentsOnFloor(e) {

    const t = [];
    return e.getUniqueParent().forEachContent((n => {

        a.getTargetContent(n, t, e)
    })),
t
}
static getAllContentsOnFloor(e) {

    const t = [];
    return e.getUniqueParent().forEachContent((n => {

        n instanceof Array ? n.forEach((n => {

            n instanceof o.HSCore.Model.Content  &&  n.isContentInRoom(e)  &&  t.push(n)
        })) : n instanceof o.HSCore.Model.Group ? n.forEachMember((n => {

        n.isContentInRoom(e)  &&  t.push(n)
    })) : n.isContentInRoom(e)  &&  t.push(n)
})),
t
}
static removeContentsOnFloor(e) {

    for (const t of this.getAllContentsOnFloor(e)) o.HSCore.Util.Content.removeContent(t)
}
static isCeilingAttachedLight(e) {

    return e.isTypeOf(o.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)
}
static isValidCeilingAttached(e) {

    const t = [o.HSCatalog.ContentTypeEnum.GeneralAttachToCeiling,
        o.HSCatalog.ContentTypeEnum.AccessoryCeilingAttached,
        o.HSCatalog.ContentTypeEnum.ApplianceCeilingAttached,
        o.HSCatalog.ContentTypeEnum.BathroomAccessoryCeilingAttached,
        o.HSCatalog.ContentTypeEnum.BathroomHeater,
        o.HSCatalog.ContentTypeEnum.CeilingAttachedShowerHead,
        o.HSCatalog.ContentTypeEnum.CeilingAttachedStorageUnit,
        ...o.HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting];
    return e.isTypeOf(t)
}
static _isTargetContent(e, t) {

    return !!e.isFlagOff(o.HSCore.Model.EntityFlagEnum.removed)  &&  (!e.isFlagOn(o.HSCore.Model.EntityFlagEnum.hidden)  &&  (!(!e.contentType  ||  e.contentType.isTypeOf(o.HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  !a.isValidCeilingAttached(e.contentType)  ||  e.contentType.isTypeOf(o.HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)  ||  e instanceof o.HSCore.Model.Opening  ||  e instanceof o.HSCore.Model.CornerWindow  ||  e instanceof o.HSCore.Model.Door  ||  e instanceof o.HSCore.Model.Window  ||  e instanceof o.HSCore.Model.Opening  ||  e instanceof o.HSCore.Model.BayWindow  ||  e instanceof o.HSCore.Model.CornerFlatWindow  ||  e instanceof o.HSCore.Model.POrdinaryWindow  ||  e instanceof o.HSCore.Model.ParametricOpening)  &&  (e.isContentInRoom(t)  &&  !(e instanceof o.HSCore.Model.Group)  &&  !this._isParametricContent(e)  &&  this.isContentInCategoryWhitelist(e, t.roomType))))
}
static isContentInCategoryWhitelist(e, t) {

    return !0
}
static _isParametricContent(e) {

    return e instanceof o.HSCore.Model.NCustomizedStructure  ||  e instanceof o.HSCore.Model.PAssembly  ||  e instanceof o.HSCore.Model.DAssembly  ||  e instanceof o.HSCore.Model.DExtruding  ||  e instanceof o.HSCore.Model.DMolding  ||  e instanceof o.HSCore.Model.MeshContent  ||  e instanceof o.HSCore.Model.WaterJetTile  ||  e instanceof o.HSCore.Model.ParametricContentBase  ||  e instanceof o.HSCore.Model.CustomizedModel  ||  e instanceof o.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof o.HSCore.Model.NCustomizedBeam  ||  e instanceof o.HSCore.Model.ParametricModelContent  ||  e instanceof o.HSCore.Model.Obstacle
}
static async copyContent(e) {

    return e
}
}
t.ContentUtils = a
}
