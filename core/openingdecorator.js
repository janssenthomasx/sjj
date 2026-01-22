/**
 * Module: OpeningDecorator
 * Original ID: 31462
 * Exports: OpeningDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningDecorator = void 0;
const i = o(67171),
n = o(20198),
r = o(59145),
a = o(82625),
s = o(47264),
l = o(14269),
c = o(37354),
d = o(45312),
h = o(40747),
u = o(24567),
g = o(62786);
t.OpeningDecorator = class {

    constructor(e) {

        this._entity = e
    }
dump() {

    var e,
    t,
    o,
    i,
    n,
    r,
    a;
    const s = this._entity,
    l = {

        seekId: s.seekId,
        scale: {

            x: s.XScale,
            y: s.YScale,
            z: s.ZScale
        },
    isOpened: s.isOpened,
    swing: s.swing,
    isDefaultAlign: s.isDefaultAlign,
    indent: s.indent,
    openingType: HSConstants.Constants.OpeningType
},
c = s.getBottomFaces()[0];
c  &&  (l.doorStone = {

    enable: s.doorStoneMaterialEnabled,
    materialSeekId: null   == =  (e = c.material)  ||  void 0   == =  e ? void 0 : e.seekId,
    mixPave: null   == =  (i = null   == =  (o = null   == =  (t = c.material)  ||  void 0   == =  t ? void 0 : t.mixpaint)  ||  void 0   == =  o ? void 0 : o.mixPave)  ||  void 0   == =  i ? void 0 : i.dump()
});
const h = s.getPocket();
if (h  &&  (l.pocket = {

    seekId: h.seekId,
    materialSeekId: null   == =  (n = h.material)  ||  void 0   == =  n ? void 0 : n.seekId,
    materialRotataion: null   == =  (r = h.material)  ||  void 0   == =  r ? void 0 : r.rotation,
    side: h.side,
    thickness: h.thickness,
    outerThickness: h.outerThickness,
    height: h.height,
    outerHeight: h.outerHeight
}), s instanceof d.Window) {

const e = s.getWindowSill();
e  &&  (l.windowSill = {

    materialSeekId: null   == =  (a = e.parameters.materialData)  ||  void 0   == =  a ? void 0 : a.seekId,
    extendValue: e.parameters.extendValue,
    secondExtendValue: e.parameters.secondExtendValue,
    side: e.side
})
}
return l
}
static create(e, t) {

    if (!e) return;
    let o;
    if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Door) ? o = u.Entity.getClass(HSConstants.ModelClass.NgDoor) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Window) ? o = u.Entity.getClass(HSConstants.ModelClass.NgWindow) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.WallOpening)  &&  (o = u.Entity.getClass(HSConstants.ModelClass.NgHole)), o) {

        const i = t.getMaster(),
        n = new o;
        if (n.initByMeta(e), n.thickness = i.width, t  &&  t instanceof a.Face  &&  !(t instanceof s.Floor  ||  t instanceof l.Ceiling)) {

            const e = t.faceInfo.curve;
            if (e) {

                const t = e.getStartPt(),
                o = e.getEndPt(),
                i = -(0, r.getAngleHorizontaleCCW)(t, o),
                a = e => ((e %= 360) > 180 ? e  -=  360 : e < -180  &&  (e  +=  360), e);
                n.ZRotation = a(i + 180)
            }
    }
return n
}
}
loadOther(e, t = !1) {

    this._entity.isOpened = e.isOpened,
    this._entity.isDefaultAlign = e.isDefaultAlign,
    this._entity.doorStoneMaterialEnabled = !!e.doorStone  &&  e.doorStone.enable,
    t  ||  (this._entity.XScale = e.scale.x, this._entity.YScale = e.scale.y, this._entity.ZScale = e.scale.z, this._entity.swing = e.swing);
    const o = e.pocket;
    o  &&  this.addPocket(o);
    const n = e.windowSill;
    if (n) {

        const e = this._entity,
        t = e.createWindowSill();
        e.addChild(t);
        const o = n.materialSeekId;
        if (o) {

            const t = i.MetaManager.instance().getBuildingProductMeta(o);
            if (t) {

                const o = h.Material.create(t).getMaterialData(),
                i = e.getWindowSill();
                i  &&  (i.parameters.materialData = o, i.onParametersChanged(), i.dirtyMaterial(), i.parameters.extendValue = n.extendValue, i.parameters.secondExtendValue = n.secondExtendValue, i.parameters.side = n.side)
            }
    }
}
}
loadDoorStone(e) {

    if (!e) return;
    this._entity.setDoorStoneMaterialStatus(e.enable);
    const t = e.materialSeekId;
    if (t  &&  "local"  ! ==   t) {

        const o = i.MetaManager.instance().getBuildingProductMeta(t),
        r = h.Material.create(o);
        this._entity.bottomFaceMaterial = r;
        const a = this._entity.getBottomFaces()[0];
        if (a  &&  g.PaintsUtil.updateFaceMixpaint(a), e.mixPave) {

            const t = n.MixPave.load(e.mixPave);
            this._entity.bottomFaceMaterial.mixpaint  &&  (this._entity.bottomFaceMaterial.mixpaint.mixPave = t)
        }
}
const o = this._entity.getBottomFaces()[0];
if (o) {

    g.PaintsUtil.updateFaceMixpaint(o),
    o.dirtyMaterial();
    const e = new Set;
    this._entity.getRefreshFloors().forEach((t => e.add(t))),
    e.forEach((e => e.dirtyGeometry()))
}
}
addPocket(e) {

    var t,
    o;
    const n = i.MetaManager.instance().getBuildingProductMeta(e.seekId),
    r = c.Pocket.create(n);
    this._entity.addPocket(r);
    const a = this._entity.getPocket();
    e.materialSeekId  &&  e.materialSeekId  ! ==   (null   == =  (t = null  ==  a ? void 0 : a.material)  ||  void 0   == =  t ? void 0 : t.seekId)  &&  this.changePocketMaterial(e.materialSeekId),
    e.materialRotataion  &&  (null   == =  (o = a.material)  ||  void 0   == =  o ? void 0 : o.rotation)  &&  (a.material.rotation = e.materialRotataion),
    a.side = e.side,
    a.thickness = e.thickness,
    a.outerThickness = e.outerThickness,
    a.height = e.height,
    a.outerHeight = e.outerHeight
}
changePocketMaterial(e) {

    const t = this._entity.getPocket();
    if (!t) return;
    let o = i.MetaManager.instance().getBuildingProductMeta(e);
    "local"   == =  e  &&  (o = this.getPocketMaterialMeta()),
    t.material = h.Material.create(o)
}
getPocketMaterialMeta() {

    let e = {
    };
return this._entity.metadata.defaultPocketMaterialUrl  &&  this._entity.metadata.extension  &&  this._entity.metadata.extension.objInfo  &&  this._entity.metadata.extension.objInfo.pocketMaterial  &&  this._entity.metadata.extension.objInfo.pocketMaterial.tileSize ? (e = {

    tileSize_x: this._entity.metadata.extension.objInfo.pocketMaterial.tileSize.x,
    tileSize_y: this._entity.metadata.extension.objInfo.pocketMaterial.tileSize.y,
    textureUrl: this._entity.metadata.defaultPocketMaterialUrl
}, e) : null
}
static getAllSeekIds(e) {

    const {

        pocket: t,
        windowSill: o,
        doorStone: i
    } = e,
n = [];
return (null  ==  i ? void 0 : i.materialSeekId)  &&  "local"  ! ==   (null  ==  i ? void 0 : i.materialSeekId)  &&  n.push(i.materialSeekId),
t  &&  n.push(t.seekId),
(null  ==  t ? void 0 : t.materialSeekId)  &&  "local"  ! ==   (null  ==  t ? void 0 : t.materialSeekId)  &&  n.push(t.materialSeekId),
(null  ==  o ? void 0 : o.materialSeekId)  &&  n.push(o.materialSeekId),
n
}
}
}
