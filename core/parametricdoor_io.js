/**
 * Module: ParametricDoor_IO
 * Original ID: 56405
 * Exports: ParametricDoor, ParametricDoor_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ParametricDoor = t.ParametricDoor_IO = void 0;
const n = o(55256),
r = o(97771),
a = o(32441),
s = o(97842),
l = o(24567),
c = o(47264),
d = o(7325),
h = o(58224);
class u extends d.ParametricOpening_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    let r = super.dump(e, t, o, i);
    const a = r[0];
    if (a.doorStoneMaterialEnabled = e.doorStoneMaterialEnabled, a.swing = e.swing, a.isDefaultAlign = e.isDefaultAlign, e.bottomFaceMaterial) try {

        a.bottomFaceMaterialId = null   == =  (n = e.bottomFaceMaterial)  ||  void 0   == =  n ? void 0 : n.id,
        (o  ||  this.mustDeepClone(e.bottomFaceMaterial.id))  &&  (r = r.concat(e.bottomFaceMaterial.dump(t, o, i)))
    } catch (t) {

    t instanceof Error  &&  e.logger.assert(!1, `failed to dump material of ${
        e.tag
    }: ${
    t.stack
}`)
}
return r
}
load(e, t, o = {
}) {

if (e.doorStoneMaterialEnabled = t.doorStoneMaterialEnabled, e.isDefaultAlign = t.isDefaultAlign, e.swing = t.swing, t.bottomFaceMaterialId) {

    const i = l.Entity.loadFromDumpById(t.bottomFaceMaterialId, o);
    e._bottomFaceMaterial = i,
    e.bottomFaceMaterial  &&  e.bottomFaceMaterial.mixpaint  &&  !e.bottomFaceMaterial.mixpaint.faceEntity  &&  (e.bottomFaceMaterial.mixpaint.faceEntity = e)
}
super.load(e, t, o)
}
}
t.ParametricDoor_IO = u;
class g extends d.ParametricOpening {

    static create(e) {

        if (!e  ||  !e.contentType) return log.error(`Content.create: invalid input metadata '${
            JSON.stringify(e)
        }'.`, "HSCore.CreateEntity.Error"),
    null;
    const t = new g;
    return t.initByMeta(e),
    t
}
constructor(e = "", t) {

    super(e, t),
    this.__doorStoneMaterialEnabled = !1,
    this.__isDefaultAlign = !1,
    this.swing = 0
}
_onDoorStoneMaterialStatusChanged() {

}
getFinalZRotation() {

    let e = 0;
    switch (this.swing) {

        case 1:
        case 2:
        e = this.__ZRotation + 180;
        break;
        default:
        e = this.__ZRotation
    }
return e * Math.PI / 180
}
setBottomFaceMaterial(e) {

    this.bottomFaceMaterial = e
}
getBottomFaceMaterial() {

    return this.bottomFaceMaterial
}
_setBottomFaceMaterial(e) {

    const t = this.getBottomFaces()[0];
    e  &&  !r.MaterialUtil.isMixPaintMaterial(e)  &&  t  &&  e.createUniquePolygon(a.BackgroundPathUtil.getCurvePath(t), t),
    this._bottomFaceMaterial = e,
    t  &&  (t.material = e),
    t.dirtyGeometry()
}
getConnectFloors(e = []) {

    const t = [],
    o = [];
    return this.getBottomFaces().forEach((e => e.worldRawPath2d.outer.forEach((e => o.push(e))))),
    this.getUniqueParent().getFaceQuery().forEach((i => {

        i instanceof c.Floor  &&  !e.includes(i)  &&  !t.includes(i)  &&  o.some((e => {

            const t = i.worldRawPath2d;
            return [t.outer].concat(t.holes).flat().some((t => [n.MathAlg.CurveCuvePositonType.OVERLAP, n.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(n.MathAlg.PositionJudge.curveCurveOverlap(t, e))))
        }))  &&  t.push(i)
})),
t
}
toggleDoorStoneAlignSide() {

    this.isDefaultAlign = !this.isDefaultAlign
}
getDoorStoneAlignSideStatus() {

    return this.isDefaultAlign
}
_onDefaultAlignChanged(e, t) {

}
getBottomFace() {

    return this.getBottomFaces()[0]
}
getDoorStoneFace() {

    const e = this.getBottomFaces()[0];
    return this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
getZeroHeightBottomFace() {

    const e = this.getBottomFaces()[0];
    return this.doorStoneMaterialEnabled ? void 0 : e
}
getRefreshFloors(e = []) {

    const t = this.getWallInnerFace();
    return null  ==  t  ||  t.roomInfos.forEach((t => {

        e.push(...t.floors)
    })),
e
}
isDoorStoneMaterialEnabled() {

    return this.doorStoneMaterialEnabled
}
setDoorStoneMaterialStatus(e) {

    this.doorStoneMaterialEnabled = e
}
updateFaceMixPaint(e = !1) {

    const t = e ? this.getDoorStoneFace() : void 0;
    this.linkFaces.forEach((e => {

        t  &&  t.id   == =  e.id  ||  this._updateFaceMixpaint(e)
    }))
}
getPocket() {

}
offsetOpeningCutPath(e, t, o) {

    let i,
    r;
    if (e.forEach((e => {

        o.surfaceObj.surface.containsPoint(e.getStartPt())  &&  o.surfaceObj.surface.containsPoint(e.getEndPt()) ? i = e : o.surfaceObj.surface.containsPoint(e.getStartPt())  ||  o.surfaceObj.surface.containsPoint(e.getEndPt())  ||  (r = e)
    })), !i  ||  !r) return [];
i.extendDouble(t),
r.extendDouble(t);
const a = new n.Line3d(i.getStartPt(), r.getEndPt()),
s = new n.Line3d(r.getStartPt(), i.getEndPt());
return [i,
    a,
    r,
    s]
}
getFaceHoleBottomProfile() {

    return Math.abs(this.z)  >=  1e-6 ? [] : this.getBottomFaces().map((e => e.wirePath.outer))
}
onSwingChanged() {

}
_updateFaceMixpaint(e) {

    HSCore.Util.Content.isWallOpening(this)  &&  r.MaterialUtil.isMixPaintMaterial(e.material)  &&  r.PaintsUtil.updateFaceMixpaint(e)
}
getPocketWidth(e) {

    var t,
    o,
    i,
    n;
    let r = 0;
    return r = 0   == =  this.swing  ||  3   == =  this.swing ? e ? null  ! ==   (t = this.storeProperty.get("AKD"))  &&  void 0  ! ==   t ? t : this.storeProperty.get("ACTKD") : null  ! ==   (o = this.storeProperty.get("BKD"))  &&  void 0  ! ==   o ? o : this.storeProperty.get("BCTKD") : e ? null  ! ==   (i = this.storeProperty.get("BKD"))  &&  void 0  ! ==   i ? i : this.storeProperty.get("BCTKD") : null  ! ==   (n = this.storeProperty.get("AKD"))  &&  void 0  ! ==   n ? n : this.storeProperty.get("ACTKD"),
    r / 1e3
}
getBaseboardCutterInfo(e) {

    if (0   == =  this.getFaceHoleBottomProfile().length) return [];
    let t = e.roomInfos.length > 0;
    if (e.roomInfos.length > 0) {

        const o = e.getMaster();
        if (o instanceof HSCore.Model.Wall) {

            const i = h.FaceUtil.getFaceType(e),
            n = Object.values(o.leftFaces),
            r = Object.values(o.rightFaces),
            a = o.roomInfos.map((e => e.faces)).flat();
            a.some((e => n.includes(e)))  &&  a.some((e => r.includes(e)))  &&  (t = "left"   == =  i)
        }
}
let o = 0;
const i = this.hasPocketInFace(e);
i  &&  (o = this.getPocketWidth(t));
const n = this.getOffsetCutInfo(e, o);
return !i  &&  this.z < 1e-6  &&  n.forEach((t => {

    t.cutPath.forEach((o => {

        (e.surfaceObj.surface.containsPoint(o.getStartPt())  &&  !e.surfaceObj.surface.containsPoint(o.getEndPt())  ||  !e.surfaceObj.surface.containsPoint(o.getStartPt())  &&  e.surfaceObj.surface.containsPoint(o.getEndPt()))  &&  t.patchLines.push(o)
    }))
})),
n
}
getIO() {

    return u.instance()
}
}
i([(0, s.EntityField)({

        postSet() {

            this._onDoorStoneMaterialStatusChanged();
            const e = this.getBottomFace();
            e  &&  e.dirtyGeometry()
        }
})], g.prototype, "doorStoneMaterialEnabled", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        postSet(e, t) {

            this._onDefaultAlignChanged(e, t)
        }
})], g.prototype, "isDefaultAlign", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        equals: e => !1,
        partialSet(e) {

            this._setBottomFaceMaterial(e)
        }
})], g.prototype, "bottomFaceMaterial", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        postSet() {

            switch (this.swing) {

                case 0:
                case 2:
                this.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.SingleDoorLeftRightDoorOpenDirection, !1);
                break;
                case 1:
                case 3:
                this.storeProperty.set(HSConstants.ParametricDoorWindowSystemVariablesName.SingleDoorLeftRightDoorOpenDirection, !0)
            }
        this.constructBrep()
    }
})], g.prototype, "swing", void 0),
t.ParametricDoor = g,
l.Entity.registerClass(HSConstants.ModelClass.ParametricDoor, g)
}
