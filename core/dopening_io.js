/**
 * Module: DOpening_IO
 * Original ID: 71077
 * Exports: DOpening, DOpening_IO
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
t.DOpening = t.DOpening_IO = void 0;
const n = o(55995),
r = o(24567),
a = o(12239),
s = o(16481),
l = o(64144),
c = o(97842),
d = o(55256),
h = o(82625),
u = o(41464),
g = o(97771),
p = o(47264),
f = o(32441),
m = o(61072);
var y;
! function (e) {

    e.top = "top",
    e.bottom = "bottom",
    e.side = "side"
}(y  ||  (y = {
})),
Object.freeze(y);
class _ extends s.DAssembly_IO {

    dump(e, t, o, i) {

        let n = super.dump(e, void 0, o, i);
        const r = n[0],
        a = e;
        r.thickness = a.__thickness;
        const s = a._bottomFaceMaterial;
        return s  &&  (r.bottomFaceMaterial = s.id, !i  ||  !o  &&  !this.mustDeepClone(r.bottomFaceMaterial)  ||  i.dumpedEntities  &&  i.dumpedEntities.has(s.id)  ||  (n = n.concat(s.dump(t, o, i)))),
        a.doorStoneMaterialEnabled  &&  (r._isDoorStoneMaterialEnabled = a.doorStoneMaterialEnabled),
        n
    }
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    if (i.__thickness = t.thickness  ||  i.__thickness, t.host) {

        const e = r.Entity.loadFromDumpById(t.host, o);
        e instanceof u.Wall  &&  (i.__thickness = e.width)
    }
i.__doorStoneMaterialEnabled = !!t._isDoorStoneMaterialEnabled;
const n = t.bottomFaceMaterial  ||  t.doorstoneMaterial;
n  &&  (i._bottomFaceMaterial = r.Entity.loadFromDumpById(n, o))
}
}
t.DOpening_IO = _;
class C extends s.DAssembly {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.signalValidityChanged = new n.Signal(this),
        this._materialSignalHook = new n.SignalHook(this),
        this.__thickness = .1,
        this.__profile = "",
        this.__frontProfile = [],
        this.__archHeight = 0,
        this.__doorStoneMaterialEnabled = !1,
        this.__isDefaultAlign = !1,
        this._faces = {
        },
    this._pocketXSize = 0,
    this._pocketYSize = 0,
    this._initFaceSets()
}
_initFaceSets() {

    this._faces[y.top] = {
    },
this._faces[y.side] = {
},
this._faces[y.bottom] = {
}
}
build() {

    const e = this.getHost();
    this.getUniqueParent().holeBuilder.buildHole(this.id),
    e instanceof u.Wall  &&  this.updateMixPaintAndAlignFaces()
}
updateMixPaintAndAlignFaces() {

    this.updateFaceMixPaint(),
    this.getPocket() ? this._applyMaterial(!0, !1) : this._applyMaterial(!0, !0)
}
_setThickness(e) {

    this.__thickness = e
}
get shellInfos() {

    return {

        diffs: new a.OpeningHelper(this).getShellInfos(!0)
    }
}
get bottomProfile() {

    return new a.OpeningHelper(this).getBottomProfile()
}
_onDoorStoneMaterialStatusChanged() {

    this._applyMaterial(!0, !1),
    this.updateHostFace()
}
supportPM() {

    return !1
}
getPocket() {

}
getBottomFace() {

    return this.getBottomFaces()[0]
}
_setHost(e) {

    super._setHost(e);
    try {

        this.onHostChanged()
    } catch (e) {

    e instanceof Error  &&  log.error(`${
        this.tag
    } throws '${
    e.stack
}' when assigning host`, "HSCore.Data.Error")
}
}
onHostChanged() {

    this.updateHostFace()
}
getBottomFaces() {

    const e = this.getUniqueParent();
    return this.faceIds.reduce(((t, o) => {

        if (e.holeBuilder.faceMap.get(o).isBottom) {

            const e = this.doc.getEntityById(o);
            e  &&  t.push(e)
        }
    return t
}), [])
}
get faceIds() {

    const e = [];
    let t = this.getUniqueParent();
    for (; t;) t.holeBuilder.faceMap.forEach(((t, o) => {

        t.masterId   == =  this.id  &&  e.push(o)
    })),
t = t.next;
return e
}
updateHostFace() {

    const e = this.getHost();
    if (!(e  &&  e instanceof u.Wall)) return void (this.hostFace = void 0);
    const t = this._getHostFace(e);
    if (t   == =  this.hostFace) return void this.refreshFloorGeometry();
    const o = () => {

        this._applyMaterial(!HSCore.Util.Math.isZero(this.z), !this.getPocket())
    },
i = () => {

    const e = "material";
    if (this._materialSignalHook.unlistenGroup(e), t) {

        const n = t.material;
        this._materialSignalHook.listen(t.signalDirty, (e => {

            if (e  &&  e.data  &&  e.data.type   == =  HSCore.Model.EntityEventType.Material) {

                if (n   == =  t.material) return;
                i(), o()
            }
    }), e)
}
t  &&  t.material  &&  t.material.signalDirtyForUpdate  &&  this._materialSignalHook.listen(t.material.signalDirtyForUpdate, o, e)
};
i(),
this.hostFace = t,
HSCore.Doc.getDocManager().activeDocument.loading  ||  this._applyMaterial(!HSCore.Util.Math.isZero(this.z), !this.getPocket())
}
_applyMaterial(e = !0, t = !0) {

    const o = this.hostFace;
    if (!o  ||  !this.getUniqueParent()) return;
    const i = this.getBottomFaces(),
    n = Object.values(this._faces.side);
    for (const r of n) {

        let n = !1;
        if (i.includes(r)) {

            if (!e) continue;
            if (this.doorStoneMaterialEnabled) {

                const e = this.bottomFaceMaterial;
                e  &&  (this.bottomFaceMaterial = e)
            } else !HSCore.Util.Math.isZero(this.z)  &&  t  &&  (n = !0)
    } else t  &&  (n = !0);
n  &&  g.MaterialUtil.alignHoleFaceToHostFace(this, o, r)
}
}
_getHostFace(e) {

    const t = HSCore.Model.WallFaceType,
    o = HSCore.Util.Face,
    i = e ? e.getFaces(t.left) : {
    },
n = e ? e.getFaces(t.right) : {
};
let r = i,
a = n;
const {

    wallInfo: s
} = e;
if (s  &&  s.outerWallSide   == =  t.left  &&  (r = n, a = i), (e => {

    if (!e) return !1;
    const {

        wallInfo: t
    } = e;
return t  &&  t.shared
})(e)  &&  this.isDefaultAlign)
for (const e of Object.values(a)) {

    const t = o.getHolesOnWallFace(e);
    if (t  &&  t.includes(this)) return e
}
for (const e of Object.values(r)) {

    const t = o.getHolesOnWallFace(e);
    if (t  &&  t.includes(this)) return e
}
}
_onDefaultAlignChanged(e, t) {

    this.updateHostFace()
}
refreshFloorGeometry() {

    if (this.hostFace) {

        const e = HSCore.Util.Wall.getFloorWallFaceIn(this.hostFace);
        e  &&  e.dirtyGeometry()
    }
}
isDoorStoneMaterialEnabled() {

    return this.doorStoneMaterialEnabled
}
getDoorStoneAlignSideStatus() {

    return this.isDefaultAlign
}
getBottomFaceMaterial() {

    return this.bottomFaceMaterial
}
getZeroHeightBottomFace() {

    const e = this.getBottomFaces()[0];
    return !this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
setBottomFaceMaterial(e) {

    this.bottomFaceMaterial = e
}
_setBottomFaceMaterial(e) {

    const t = this.getBottomFace();
    t  &&  (e  &&  !g.MaterialUtil.isMixPaintMaterial(e)  &&  t  &&  e.createUniquePolygon(f.BackgroundPathUtil.getCurvePath(t), t), this._bottomFaceMaterial = e, t.material = e)
}
migrationBottomFaceMaterial(e) {

    this._bottomFaceMaterial = e
}
setDoorStoneMaterialStatus(e) {

    this.doorStoneMaterialEnabled = e
}
updateFaceMixPaint(e = !1) {

    const t = e ? this.getDoorStoneFace() : void 0;
    this.forEachFace((e => {

        t  &&  t.id   == =  e.id  ||  this._updateFaceMixpaint(e)
    }))
}
getDoorStoneFace() {

    const e = this.getBottomFaces()[0];
    return this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
getRefreshFloors(e = []) {

    const t = e.slice();
    if (this.hostFace  &&  this._needRefresh()  &&  (this.getZeroHeightBottomFace()  ||  this.getDoorStoneFace())) {

        const e = this.getConnectFloors(t);
        t.push(...e)
    }
return t
}
getConnectFloors(e = []) {

    const t = [],
    o = [];
    return this.getBottomFaces().forEach((e => e.worldRawPath2d.outer.forEach((e => o.push(e))))),
    this.getUniqueParent().getFaceQuery().forEach((i => {

        i instanceof p.Floor  &&  !e.includes(i)  &&  !t.includes(i)  &&  o.some((e => {

            const t = i.worldRawPath2d;
            return [t.outer].concat(t.holes).flat().some((t => [d.MathAlg.CurveCuvePositonType.OVERLAP, d.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(d.MathAlg.PositionJudge.curveCurveOverlap(t, e))))
        }))  &&  t.push(i)
})),
t
}
_needRefresh() {

    return !!l.ContentUtil.isWallOpening(this)
}
forEachFace(e, t) {

    if (!e) return;
    const o = [];
    this.sideFaces  &&  Object.values(this.sideFaces).forEach((e => o.push(e))),
    HSCore.Util.Content.isNiche(this)  &&  Object.values(this.bottomFaces).forEach((e => o.push(e))),
    o.forEach((o => e.call(t, o)))
}
get topFaces() {

    return this.getFaces(y.top)
}
get bottomFaces() {

    return this.getFaces(y.bottom)
}
get sideFaces() {

    return this.getFaces(y.side)
}
getFaces(e) {

    return this.faceList.filter((t => this.getFaceType(t)   == =  e))
}
get faceList() {

    return this.faceIds.map((e => this.doc.getEntityById(e))).filter((e => void 0  ! ==   e))
}
getFaceType(e) {

    const t = e instanceof h.Face ? e.id : e,
    o = this.getUniqueParent().holeBuilder.faceMap.get(t);
    if ((null  ==  o ? void 0 : o.masterId)   == =  this.id) return o.type
}
_updateFaceMixpaint(e) {

    g.MaterialUtil.isMixPaintMaterial(e.material)  &&  g.PaintsUtil.updateFaceMixpaint(e)
}
isContentInRoom(e, t = !1) {

    if (!(e  &&  e instanceof HSCore.Model.Face)) return !1;
    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = e.getOuterLoopPolygon();
    if (!o) return !1;
    const i = HSCore.Util.Entity.getRootEntity(this),
    {

        XSize: n,
        YSize: r
    } = i,
a = this.getBottomFace();
if (a) {

    const e = a.worldRawPath2d.outer.map((e => e.getStartPt()));
    if (e) return e.some((e => HSCore.Util.Math.isPointInPolygon(e, o, !0)))
}
const s = HSCore.Util.Content.getContentPosSize(i);
return [{

        x: s.x - n / 2,
        y: s.y + r / 2
    },
{

    x: s.x - n / 2,
    y: s.y - r / 2
},
{

    x: s.x + n / 2,
    y: s.y - r / 2
},
{

    x: s.x + n / 2,
    y: s.y + r / 2
}].some((e => HSCore.Util.Math.isPointInPolygon(e, o, !0)))
}
setPocketSize(e, t) {

    this._pocketXSize = e,
    this._pocketYSize = t
}
getIO() {

    return _.instance()
}
getCorniceCutterInfo(e) {

    return m.UnifyOpeningUtil.getCorniceCutterInfo(e, this.id, this.getFaceHoleBottomProfile())
}
getBaseboardCutterInfo(e) {

    const t = this.getFaceHoleBottomProfile();
    if (0   == =  t.length) return [];
    const o = [];
    for (const i of t) {

        const t = {

            cutPath: [],
            patchLines: []
        };
    0   == =  this._pocketXSize ? t.cutPath.push(...i) : t.cutPath = this.offsetOpeningCutPath(i, this._pocketXSize, e),
    o.push(t)
}
return o
}
getFaceHoleBottomProfile() {

    return Math.abs(this.z)  >=  1e-6 ? [] : this.getBottomFaces().map((e => e.wirePath.outer))
}
offsetOpeningCutPath(e, t, o) {

    let i,
    n;
    if (e.forEach((e => {

        o.surfaceObj.surface.containsPoint(e.getStartPt())  &&  o.surfaceObj.surface.containsPoint(e.getEndPt()) ? i = e : o.surfaceObj.surface.containsPoint(e.getStartPt())  ||  o.surfaceObj.surface.containsPoint(e.getEndPt())  ||  (n = e)
    })), !i  ||  !n) return [];
i.extendDouble(t),
n.extendDouble(t);
const r = new d.Line3d(i.getStartPt(), n.getEndPt()),
a = new d.Line3d(n.getStartPt(), i.getEndPt());
return [i,
    r,
    n,
    a]
}
canAddPocket() {

    return !1
}
get linkFaces() {

    const e = this.getUniqueParent().holeBuilder.getHole(this.id);
    return e ? e.linkFaces : []
}
}
i([(0, c.EntityField)({

        get() {

            if (this.__profile) return this.__profile;
            const e = (this.__XLength / 2).toFixed(4),
            t = this.__ZLength.toFixed(4);
            return `M${
                e
            }, 0 L${
            e
        }, ${
        t
    } L-${
    e
}, ${
t
} L-${
e
}, 0 L${
e
}, 0`
}
})], C.prototype, "profile", void 0),
i([(0, c.EntityField)({

        partialSet(e) {

            this._setThickness(e)
        },
    postSet(e, t) {

        this.dirtyGeometry()
    }
})], C.prototype, "thickness", void 0),
i([(0, c.EntityField)({

        noEvent: !0,
        get() {

            return new a.OpeningHelper(this).getFrontProfile()
        }
})], C.prototype, "frontProfile", void 0),
i([(0, c.EntityField)({

        defaultValue: 0
    })], C.prototype, "archHeight", void 0),
i([(0, c.EntityField)()], C.prototype, "swing", void 0),
i([(0, c.EntityField)({

        postSet() {

            this._onDoorStoneMaterialStatusChanged();
            const e = this.getBottomFace();
            e  &&  e.dirtyGeometry()
        }
})], C.prototype, "doorStoneMaterialEnabled", void 0),
i([(0, c.EntityField)()], C.prototype, "hostFace", void 0),
i([(0, c.EntityField)({

        prefix: "_",
        postSet(e, t) {

            this._onDefaultAlignChanged(e, t)
        }
})], C.prototype, "isDefaultAlign", void 0),
i([(0, c.EntityField)({

        prefix: "_",
        equals: e => !1,
        partialSet(e) {

            this._setBottomFaceMaterial(e)
        }
})], C.prototype, "bottomFaceMaterial", void 0),
t.DOpening = C,
r.Entity.registerClass(HSConstants.ModelClass.DOpening, C)
}
