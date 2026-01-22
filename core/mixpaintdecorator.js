/**
 * Module: MixPaintDecorator
 * Original ID: 73196
 * Exports: MixPaintDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintDecorator = void 0;
const i = o(20198),
n = o(55256);
t.MixPaintDecorator = class {

    constructor(e) {

        this.mixpaint = e,
        this.isGussetFreeRegion = function (e) {

            const t = e.pattern.patternUnits[0],
            o = HSCatalog.MetaManager.instance().getBuildingProductMeta(t.materials[0].seekId),
            i = o  &&  o.contentType;
            return !(!i  ||  !i.isTypeOf(HSCatalog.ContentTypeEnum.KitchenCeiling3d))
        }
}
isSimpleMixPaint() {

    return !(this.mixpaint.mixPave  &&  this.mixpaint.mixPave.regions  &&  0  ! ==   this.mixpaint.mixPave.regions.length  &&  (this.mixpaint.mixPave.regions.length > 1  ||  i.ServiceManager.getPaveMiscService().isRegionWithTemplate(this.mixpaint.mixPave.regions[0])))
}
getPaveBoundingBox(e = "") {

    let t = this.mixpaint.faceGroup.getPaveBoundingBox(e);
    if (!t) {

        const e = this.mixpaint.mixPave.BBox;
        t = new THREE.Box2(new THREE.Vector2(e.min.x, e.min.y), new THREE.Vector2(e.max.x, e.max.y))
    }
return t
}
findGussetModelRegions() {

    const e = new Map;
    return i.ServiceManager.getMixPaveService().forEachFreeRegion(this.mixpaint.mixPave, ((t, o) => {

        if (o  &&  this.isGussetFreeRegion(t)) {

            const i = e.get(o);
            i ? i.push(t) : e.set(o, [t])
        }
})),
e
}
hasGussetModelRegions() {

    return !!i.ServiceManager.getMixPaveService().findFreeRegion(this.mixpaint.mixPave, this.isGussetFreeRegion)
}
getFaceGroupOffset(e) {

    if (!this.mixpaint) return;
    if (!this.mixpaint.faceGroup.getFaceIds().includes(e)) return;
    const t = this.mixpaint.faceGroup.faceGroupBoundMapLeftBottom[e];
    if (t) {

        if (t.matrix) return {

            left: t.matrix.data[2][0],
            bottom: t.matrix.data[2][1],
            transform: t.matrix
        }; {

        const e = n.Matrix3.makeTranslate({

            x: t.left,
            y: t.bottom
        });
    return {

        left: t.left,
        bottom: t.bottom,
        transform: e
    }
}
}
}
}
}
