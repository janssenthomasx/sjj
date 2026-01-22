/**
 * Module: Opening
 * Original ID: 86866
 * Exports: Opening_IO, OpeningFaceType, Opening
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
t.Opening_IO = t.OpeningFaceType = t.Opening = void 0;
const n = o(20551),
r = o(24567),
a = o(94828),
s = o(41464),
l = o(37354),
c = o(82625),
d = o(40747),
h = o(82387),
u = o(64144),
g = o(55995),
p = o(59145),
f = o(55256),
m = o(39078),
y = o(62786),
_ = o(97842),
C = o(77181),
S = o(61439),
P = o(56161),
E = o(12239),
M = o(47264),
v = o(40193),
b = o(31345),
T = o(58224),
x = o(9742),
I = o(32441),
w = o(61072),
D = o(41861),
H = o(62266),
O = o(93596);
var L;
! function (e) {

    e.top = "top",
    e.bottom = "bottom",
    e.side = "side"
}(L  ||  (L = {
})),
t.OpeningFaceType = L,
Object.freeze(L);
const F = ["x",
    "y",
    "z",
    "rotation",
    "isOpened",
    "angle",
    "anchor",
    "anchorAxis"],
R = ["profile",
    "XScale",
    "YScale",
    "ZScale",
    "XLength",
    "YLength",
    "ZLength"];
class A extends n.Content_IO {

    dump(e, t, o = !0, i = {
    }) {

    let n = super.dump(e, void 0, o, i);
    const r = n[0];
    e.isOpened  &&  (r.animations = [{

            type: S.AnimationType.rotation,
            angle: e.angle,
            anchor: e.anchor,
            axis: e.anchorAxis
        }]),
r.subCategory = e.subCategory,
r.profile = e.profile,
e.swing  &&  (r.swing = e.swing),
e.doorStoneMaterialEnabled  &&  (r._isDoorStoneMaterialEnabled = e.doorStoneMaterialEnabled),
e.isDefaultAlign  &&  (r._isDefaultAlign = e.isDefaultAlign),
r.thickness = e.__thickness,
r.indent = e.__indent,
r.archHeight = e.archHeight,
r.fP = e.frontProfile.map((e => e.dump()));
const a = e._bottomFaceMaterial;
return a  &&  (r.bottomFaceMaterial = a.id, !o  &&  !this.mustDeepClone(r.bottomFaceMaterial)  ||  i.dumpedEntities  &&  i.dumpedEntities.has(a.id)  ||  (n = n.concat(a.dump(t, o, i)))),
e.getHost() instanceof H.NCustomizedParametricRoof  &&  e.getHostRoofFaceId()  &&  (r.hostRoofFaceId = e.getHostRoofFaceId()),
t  &&  t(n, e),
n
}
load(e, t, o) {

    const i = e;
    super.load(i, t, o);
    const l = n.Content.getAnimationByType(t.animations, S.AnimationType.rotation);
    l ? (i.__isOpened = !0, i.__angle = l.angle, i.__anchor = l.anchor, i.__anchorAxis = l.axis) : (i.__isOpened = !1, i.__angle = 0, i.__anchor = [0, 0, 0], i.__anchorAxis = [0, 0, 1]),
    i.setInternalFields({

        frontProfile: (t.fP  ||  []).map((e => f.Loader.load(e)))
    }),
i.subCategory = t.subCategory  ||  i.subCategory,
i.__profile = t.profile  ||  i.profile,
i.__profile  ||  (i.__profile = i._buildDefaultRectangleProfile()),
void 0  ! ==   t.swing  &&  (i.__swing = t.swing),
i.__doorStoneMaterialEnabled = !!t._isDoorStoneMaterialEnabled,
i._isDefaultAlign = !!t._isDefaultAlign;
const c = t.bottomFaceMaterial  ||  t.doorstoneMaterial;
if (c  &&  (i._bottomFaceMaterial = r.Entity.loadFromDumpById(c, o)), i.__thickness = t.thickness  ||  i.__thickness, t.host) {

    const e = r.Entity.loadFromDumpById(t.host, o);
    u.ContentUtil.isNiche(i)  ||  (e instanceof s.Wall ? i.__thickness = e.width : e instanceof a.Slab  &&  (i.__thickness = e.thickness))
}
i.__indent = t.indent,
i.__archHeight = t.archHeight,
t.hostRoofFaceId  &&  i.setHostRoofFaceId(t.hostRoofFaceId),
i._needUpdateFaces = !0
}
postLoad(e, t) {

    super.postLoad(e, t),
    HSCore.Util.Version.isEarlierThan(t.version, "1.2")  &&  e.supportPM()  &&  this._migratePMOpeningFrontProfile(e)
}
migrateLoad(e, t, o) {

    const i = e;
    for (const e in t.faces) t.faces[e].forEach((e => {

        r.Entity.loadFromDumpById(e, o)
    }));
super.migrateLoad(i, t, o);
const n = t.bottomFaceMaterial  ||  t.doorstoneMaterial;
if (n  &&  (i._bottomFaceMaterial = r.Entity.loadFromDumpById(n, o)), t.pocket) {

    const e = r.Entity.loadFromDumpById(t.pocket, o);
    e ? i.addPocket(e, !1) : log.error(`${
        i.tag
    }: failed to load pocket`, "HSCore.Load.Error")
}
HSCore.Util.Version.isEarlierThan(o.version, "1.0")  &&  (new b.WallUpdateV3).migrationOpeningFaces(e),
i._needUpdateFaces = !0
}
_migratePMOpeningFrontProfile(e) {

    if (4  ! ==   e.frontProfile.length) return;
    const t = e.frontProfile[0];
    if (t instanceof f.Line2d  &&  t.getDirection().equals(f.Vector2.readonlyX())) return;
    const o = e.frontProfile.slice();
    e.refreshFrontProfile();
    const i = e.frontProfile.slice(),
    n = new Map;
    if (o.forEach(((e, t) => {

        let o = -1;
        if (e.isArc2d()) o = i.findIndex((e => e.isArc2d()));
        else if (e.isLine2d()) {

            const t = e.getDirection();
            o = i.findIndex((e => e.isLine2d()  &&  e.getDirection().equals(t)))
        }
    o  >=  0  &&  n.set(t, o)
})), !n.size) return;
const r = e.getUniqueParent();
e.faceIds.forEach((e => {

    const t = r.holeBuilder.faceMap.get(e);
    if (!t  ||  t.type  ! ==   L.side) return;
    const o = t.originKey.split("_");
    if (!o.length) return;
    const i = parseInt(o[o.length - 1]);
    n.has(i)  &&  (o[o.length - 1] = `${
        n.get(i)
    }`, t.originKey = o.join("_"))
}))
}
}
t.Opening_IO = A;
class B {

    constructor(e = []) {

        this.points = e
    }
toPolygon(e = !0) {

    const t = this.points.map((e => Object.assign({
    }, e)));
return t.length ? (e  &&  t.push(Object.assign({
}, this.points[0])), t) : []
}
}
class U extends n.Content {

    get faceList() {

        return this.faceIds.map((e => this.doc.getEntityById(e))).filter((e => void 0  ! ==   e))
    }
get faces() {

    const e = {
    };
return this.faceList.forEach((t => {

    e[t.id] = t
})),
e
}
get linkFaces() {

    const e = this.getUniqueParent();
    let t;
    return e  &&  (t = e.holeBuilder.getHole(this.id)),
    t ? t.linkFaces : []
}
get topFaces() {

    return this.getFaces(L.top)
}
get bottomFaces() {

    return this.getFaces(L.bottom)
}
get sideFaces() {

    return this.getFaces(L.side)
}
getIndentVector() {

    return new THREE.Vector2
}
getIndentNormal2() {

    const e = new f.Vector2(1, 0),
    t = this.getHost();
    if (t instanceof s.Wall  &&  t.direction) {

        const o = t.direction.clone().invert().rotateAround(new THREE.Vector2, Math.PI / 2);
        e.copy(o)
    }
return e
}
getIndentDirection() {

    const e = new p.Vec2(1, 0),
    t = this.getIndentNormal2();
    return e.x = t.x,
    e.y = t.y,
    1  ! ==   this.swing  &&  2  ! ==   this.swing  ||  e.invert(),
    e
}
getIndentNormal3() {

    const e = new f.Vector3(0, 0, 0);
    if (this.getHost() instanceof H.NCustomizedParametricRoof) {

        const t = HSCore.Util.Opening.getHostRoofFaceNoraml(this);
        t  &&  e.copy(t)
    } else {

    const t = this.getIndentNormal2();
    e.x = t.x,
    e.y = t.y,
    e.z = 0
}
return e
}
getIndentDirection3() {

    const e = this.getIndentNormal3();
    return 1  ! ==   this.swing  &&  2  ! ==   this.swing  ||  e.reverse(),
    e
}
getIndentVector3() {

    return new f.Vector3
}
constructor(e = "", t) {

    super(e, t),
    this.__profile = "",
    this.signalValidityChanged = new g.Signal(this),
    this.signalDragChanged = new g.Signal(this),
    this.__swing = 0,
    this.__isOpened = !1,
    this.__angle = 0,
    this.__anchor = [0,
        0,
        0],
    this.__anchorAxis = [0,
        0,
        0],
    this.__thickness = .1,
    this.__archHeight = 0,
    this.__doorStoneMaterialEnabled = !1,
    this.__isDefaultAlign = !1,
    this._faces = {
    },
this.__indent = 0,
this.frontProfile = [],
this.signalPocketAdded = new g.Signal(this),
this.signalPocketRemoved = new g.Signal(this),
this.signalHostChanged = new g.Signal(this),
this._materialSignalHook = new g.SignalHook(this),
this._blockFieldChange = !1,
this._initFaceSets()
}
get YSize() {

    return u.ContentUtil.isWallOpening(this) ? this.thickness : this.YLength * this.YScale
}
get ZSize() {

    return u.ContentUtil.isSlabOpening(this) ? this.thickness : this.ZLength * this.ZScale
}
get _pocket() {

    return Object.values(this.children).find((e => e instanceof l.Pocket))
}
get XTotalSize() {

    let e = this.XSize;
    return this._pocket  &&  (e  +=  this._pocket.XSize),
    e
}
get YTotalSize() {

    let e = u.ContentUtil.isWallOpening(this)  &&  !u.ContentUtil.isWallNiche(this) ? HSConstants.Constants.DEFAULT_WALL_WIDTH : this.YSize;
    const t = this.getHost();
    return t instanceof s.Wall  &&  !u.ContentUtil.isWallNiche(this)  &&  (e = t.width),
    e
}
get baseProfile() {

    if (!this._baseProfile) {

        const e = u.ContentUtil.getOpeningCenterProfile(this);
        THREE.ShapeUtils.isClockWise(e)  &&  e.reverse(),
        this._baseProfile = new B(e.map((e => ({

            x: e.x,
            y: e.y,
            z: 0
        }))))
}
return this._baseProfile
}
canOpen() {

    return !0
}
migrateContentMetaData(e) {

    const t = {

        XSize: this.XSize,
        YSize: this.YSize,
        ZSize: this.ZSize
    };
this.updateContentMetaData(e),
this.resize(t.XSize, t.YSize, t.ZSize),
this.updateProfile(e)
}
supportPM() {

    return void 0  ! ==   this.metadata  &&  this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_AdjustableArch)
}
get shellInfos() {

    return {

        diffs: new E.OpeningHelper(this).getShellInfos(!u.ContentUtil.isSlabHole(this)  &&  !u.ContentUtil.isSlabNiche(this))
    }
}
initByMeta(e, t = void 0, o = !1, i = !1) {

    o  &&  (this._blockFieldChange = !0),
    super.initByMeta(e, t, o, i),
    this.subCategory = e.subCategory;
    let n = E.OpeningHelper.getFixMetaProfile(e.profile);
    o  &&  this.profile  &&  (n = this.profile),
    this.refreshFrontProfile(n),
    o  ||  this.supportPM()  &&  this.updateByPM(),
    o  &&  (this._blockFieldChange = !1)
}
refreshFrontProfile(e) {

    this.frontProfile = new E.OpeningHelper(this).getFrontProfile(e),
    this.profile = E.OpeningHelper.getSvgByCurves(this.frontProfile)
}
get bottomProfile() {

    return new E.OpeningHelper(this).getBottomProfile()
}
updateByPM(e, t, o) {

    const i = Math.min(null  !=  o ? o : this.archHeight, Math.floor((null  !=  e ? e : this.XLength) / 2 * 1e3) / 1e3),
    n = (0, P.getValidParams)({

        width: e  ||  this.XLength,
        height: (t  ||  this.ZLength) - (void 0  ! ==   o ? o : this.archHeight),
        archHeight: i
    });
this._blockFieldChange = !0,
this.XLength  ! ==   n.width  &&  (this.XLength = n.width),
this.ZLength  ! ==   n.height + n.archHeight  &&  (this.ZLength = n.height + n.archHeight),
this.archHeight  ! ==   n.archHeight  &&  (this.archHeight = n.archHeight),
this._blockFieldChange = !1,
this.refreshFrontProfile()
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["subCategory",
        "profile",
        "hasPocket"].forEach((t => {

        e.add(t)
    })),
e
}
_initFaceSets() {

    this._faces[L.top] = {
    },
this._faces[L.side] = {
},
this._faces[L.bottom] = {
}
}
verify() {

    return this._needUpdateFaces  &&  delete this._needUpdateFaces,
    !Object.values(this._faces).some((e => Object.values(e).some((e => e instanceof c.Face ? !this.hasChild(e)  ||  !e.hasParent(this) : (log.error(`${
        this.tag
    }: ${
    e ? e.tag : "entity"
} is not a face.`, "HSCore.Verify.Error", !0), !0)))))  &&  super.verify()
}
destroy() {

    this._disposed  ||  (this._initFaceSets(), this.signalPocketAdded.dispose(), this.signalPocketAdded = void 0, this.signalPocketRemoved.dispose(), this.signalPocketRemoved = void 0, this.signalHostChanged.dispose(), this.signalHostChanged = void 0, this._materialSignalHook.dispose(), this._materialSignalHook = void 0, super.destroy())
}
resize(e, t, o, i) {

    if (this.supportPM()) return this.thickness = t,
    void this.updateByPM(e, o, i);
    this.XScale = e / this.XLength,
    u.ContentUtil.isWallOpening(this) ? (this.thickness = t, this.ZScale = o / this.ZLength) : (this.YScale = t / this.YLength, this.thickness = o)
}
updateProfile(e) {

}
_getAngle() {

    this._validateOpenStatus();
    let e = Math.abs(this.__angle);
    switch (this.swing) {

        case 1:
        case 3:
        e = -e
    }
return e
}
_validateOpenStatus() {

    return !!(this.canOpen()  ||  !this.__isOpened  &&  HSCore.Util.Math.isZero(this.__angle))  ||  (D.Logger.console.assert(!1, `${
        this.tag
    } is not able to be opened!`), this.__isOpened = !1, this.__angle = 0, !1)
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
getFaces(e) {

    return this.faceList.filter((t => this.getFaceType(t)   == =  e))
}
_getFaces(e) {

    return this.getFaces(e).reduce(((e, t) => (e[t.id] = t, e)), {
    })
}
getFaceType(e) {

    const t = e instanceof c.Face ? e.id : e;
    let o = this.getUniqueParent(),
    i = o.holeBuilder.faceMap.get(t);
    for (; !i  &&  o.next;) o = o.next,
    i = o.holeBuilder.faceMap.get(t);
    if ((null  ==  i ? void 0 : i.masterId)   == =  this.id) return i.type
}
setFaces(e, t) {

    D.Logger.console.error("不能使用，已全被holeBuilder接管")
}
_getBottomFaceDefaultMaterial() {

    return this._bottomFaceDefaultMaterial  ||  (this._bottomFaceDefaultMaterial = d.Material.create(h.Manager.instance().getDefaultMaterialData("DEFAULT_WALL_INNER_MATERIAL"))),
    this._bottomFaceDefaultMaterial
}
getThickness() {

    return this.thickness
}
setThickness(e) {

    this.thickness = e
}
_setThickness(e) {

    this.__thickness = e
}
dirtyFaces() {

    this.forEachFace((e => {

        e.dirty()
    }))
}
forEachFace(e, t) {

    if (!e) return;
    const o = [];
    this.sideFaces  &&  Object.values(this.sideFaces).forEach((e => o.push(e))),
    HSCore.Util.Content.isNiche(this)  &&  Object.values(this.bottomFaces).forEach((e => o.push(e))),
    o.forEach((o => e.call(t, o)))
}
getDoorStoneFace() {

    const e = this.getBottomFaces()[0];
    return this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
getBottomFaces() {

    const e = this.getUniqueParent();
    return this.faceIds.reduce(((t, o) => {

        let i = null  ==  e ? void 0 : e.holeBuilder.faceMap.get(o),
        n = null  ==  e ? void 0 : e.next;
        for (; !i  &&  n;) i = n.holeBuilder.faceMap.get(o), n = n.next;
        if (null  ==  i ? void 0 : i.isBottom) {

            const e = this.doc.getEntityById(o);
            e  &&  t.push(e)
        }
    return t
}), [])
}
getBottomFace() {

    return this.getBottomFaces()[0]
}
getZeroHeightBottomFace() {

    const e = this.getBottomFaces()[0];
    return !this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
isDoorStoneMaterialEnabled() {

    return this.doorStoneMaterialEnabled
}
setDoorStoneMaterialStatus(e) {

    this.doorStoneMaterialEnabled = e
}
get _isDoorStoneMaterialEnabled() {

    return D.Logger.console.warn("deprecated, use property doorStoneMaterialEnabled instead."),
    this.doorStoneMaterialEnabled
}
set _isDoorStoneMaterialEnabled(e) {

    D.Logger.console.warn("deprecated, use property doorStoneMaterialEnabled instead."),
    this.doorStoneMaterialEnabled = e
}
_onDoorStoneMaterialStatusChanged() {

    this._applyMaterial(!0, !1),
    this.updateHostFace()
}
toggleDoorStoneAlignSide() {

    this.isDefaultAlign = !this.isDefaultAlign
}
getDoorStoneAlignSideStatus() {

    return this.isDefaultAlign
}
_onDefaultAlignChanged(e, t) {

    this.updateHostFace()
}
getBottomFaceMaterial() {

    return this.bottomFaceMaterial
}
setBottomFaceMaterial(e) {

    this.bottomFaceMaterial = e
}
_setBottomFaceMaterial(e) {

    const t = this.getBottomFaces()[0];
    e  &&  !m.MaterialUtil.isMixPaintMaterial(e)  &&  t  &&  e.createUniquePolygon(I.BackgroundPathUtil.getCurvePath(t), t),
    this._bottomFaceMaterial = e,
    t  &&  (t.material = e)
}
forEachPocket(e, t) {

    e  &&  this.forEachContent((function (o) {

        if (!(o instanceof U)) return;
        const i = o.getPocket();
        i  &&  e.call(t, i)
    }))
}
canAddPocket() {

    return !this.metadata.hasPocket
}
getPocket() {

    if (!this._pocket) return;
    const e = this._pocket.getFirstParentOfType(U);
    return D.Logger.console.assert(e   == =  this, `${
        this.tag
    }: invalid ${
    this._pocket.tag
}!`),
e   == =  this ? this._pocket : void 0
}
getPocketSize() {

    let e = 0,
    t = 0;
    const o = this.getPocket(),
    i = null  ==  o ? void 0 : o.side;
    return "both"  ! ==   i  &&  "inner"  ! ==   i  ||  (e = (null  ==  o ? void 0 : o.XSize) ? o.XSize : 0),
    "both"  ! ==   i  &&  "outer"  ! ==   i  ||  (t = (null  ==  o ? void 0 : o.outerThickness) ? null  ==  o ? void 0 : o.outerThickness : 0),
    {

        aSize: e,
        bSize: t
    }
}
isShowPocket() {

    const e = this.getPocket();
    return !!e  &&  e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden | HSCore.Model.EntityFlagEnum.removed)
}
addPocket(e, t = !0) {

    this._pocket  ! ==   e  &&  (this.removePocket(t), this.addChild(e, t), this.onPocketAdded(), t  &&  (this.signalPocketAdded.dispatch({

        entity: e
    }), this._notifyHost()))
}
removePocket(e = !0) {

    this._pocket  &&  this.removeChild(this._pocket, e)
}
onChildRemoved(e, t = !0) {

    e   == =  this._pocket  &&  (t  &&  (this.signalPocketRemoved.dispatch({

        entity: e
    }), this._notifyHost()), this._applyMaterial(!0, !0), this.onPocketRemoved()),
super.onChildRemoved(e, t)
}
onPocketAdded() {

}
onPocketRemoved() {

}
onPocketSizeChanged() {

}
getIO() {

    return A.instance()
}
onFieldChanged(e, t, o) {

    if (this._blockFieldChange) return;
    const i = this.getPocket();
    "z"   == =  e ? (t   == =  o  ||  HSCore.Util.Math.isZero(o)  ||  (this.doorStoneMaterialEnabled = !1), t  ! ==   o  &&  (HSCore.Util.Math.isZero(t)  ||  HSCore.Util.Math.isZero(o))  &&  this._applyMaterial(!0, !1)) : "swing"   == =  e ? (this.onSwingChanged(), this.dirtyGeometry(), i  &&  i.dirtyGeometry(), this._notifyHost()) : "angle"   == =  e  &&  this.dirtyPosition(),
    R.includes(e) ? (i  &&  i.dirtyGeometry(), this.dirtyGeometry(), this._notifyHost()) : F.includes(e)  &&  (i  &&  i.dirtyPosition(), this.dirtyPosition(), this._notifyHost()),
    super.onFieldChanged(e, t, o)
}
updateMixPaintAndAlignFaces() {

    this.updateFaceMixPaint(),
    this.getPocket() ? this._applyMaterial(!0, !1) : this._applyMaterial(!0, !0)
}
updateFaceMixPaint(e = !1) {

    const t = e ? this.getDoorStoneFace() : void 0;
    this.forEachFace((e => {

        t  &&  t.id   == =  e.id  ||  this._updateFaceMixpaint(e)
    }))
}
onSwingChanged() {

}
_updateFaceMixpaint(e) {

    HSCore.Util.Content.isWallOpening(this)  &&  m.MaterialUtil.isMixPaintMaterial(e.material)  &&  y.PaintsUtil.updateFaceMixpaint(e)
}
_flipSwing(e) {

    const t = e ? [1,
        0,
        3,
        2] : [3,
        2,
        1,
        0];
    this.swing = t[this.swing]
}
mirror(e) {

    const t = e.transLen;
    e.type   == =  S.MirrorType.Horizontal ? (this.ZRotation = -this.ZRotation, this.x = t - this.x) : (this.ZRotation = 180 - this.ZRotation, this.y = t - this.y),
    this._flipSwing(!1),
    this.dirtyGeometry();
    const o = this.getPocket();
    o  &&  o.dirtyGeometry()
}
translate(e) {

    var t;
    this.x  +=  e.x,
    this.y  +=  e.y,
    this.z  +=  e.z,
    this.dirtyGeometry(),
    null   == =  (t = this.getPocket())  ||  void 0   == =  t  ||  t.dirtyGeometry()
}
_notifyHost() {

    const e = this.getHost();
    if (!e) return;
    const t = 1  ==  (!0   == =  this._previewParams)  &&  !0   == =  this._needRefresh() ? {

        dirtyMixPaint: !1
    } : void 0;
if (e instanceof s.Wall) {

    const o = C.OpeningUtil.getHostWalls(this, e),
    i = new Set(o);
    this._hostWalls  &&  this._hostWalls.forEach((e => i.add(e))),
    this._hostWalls = o,
    i.forEach((e => e.dirtyGeometry(t)))
} else e instanceof a.Slab  &&  e.dirtyGeometry(t)
}
_buildDefaultRectangleProfile() {

    const e = this.XLength,
    t = this.ZLength,
    o = function (e) {

        return (0, p.toPersistentPrecision)(e.x) + ", " + (0, p.toPersistentPrecision)(e.y)
    },
i = function (e) {

    return "L" + o(e)
},
n = .5 * e,
r = [{

        x: n,
        y: 0
    },
{

    x: n,
    y: t
},
{

    x: -n,
    y: t
},
{

    x: -n,
    y: 0
}];
r.push(r[0]);
let a = (s = r[0], "M" + o(s));
var s;
for (let e = 1, t = r.length; e < t; e++) a  +=  " " + i(r[e]);
return a
}
_setHost(e) {

    const t = this._host;
    this._notifyHost(),
    super._setHost(e),
    e instanceof H.NCustomizedParametricRoof  ||  (this._hostRoofFaceId = void 0),
    this._notifyHost(),
    this.signalHostChanged.dispatch({

        oldHost: t,
        newHost: e
    });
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
build(e) {

    const t = this.getHost();
    let o = this.getUniqueParent();
    const i = o;
    for (; o  &&  (HSCore.Util.Opening.isOpeningPartialInLayer(this, o)  ||  HSCore.Util.Opening.wasOpeningPartialInLayer(this, o));) o.holeBuilder.buildHole(this.id, e, o  ! ==   i ? [this] : void 0),
    o = o.next;
    t instanceof s.Wall  &&  this.updateMixPaintAndAlignFaces()
}
refreshBoundInternal() {

    const e = {

        x: 0,
        y: 0
    },
t = this.boundInternal;
t.reset();
const o = HSCore.Util.Math.Vec2.fromCoordinate(this),
i = HSCore.Util.Math.rotatePointCW(e, {

    x: -this.XTotalSize / 2,
    y: this.YTotalSize / 2
}, this.rotation).add(this),
n = HSCore.Util.Math.rotatePointCW(e, {

    x: this.XTotalSize / 2,
    y: this.YTotalSize / 2
}, this.rotation).add(this);
this.outline[3] = i,
this.outline[2] = n,
this.outline[1] = {

    x: 2 * o.x - i.x,
    y: 2 * o.y - i.y
},
this.outline[0] = {

    x: 2 * o.x - n.x,
    y: 2 * o.y - n.y
};
for (let e = 0; e < 4; ++e) t.appendPoint(this.outline[e])
}
forEachMaterial(e, t) {

    e  &&  (super.forEachMaterial(e, t), this.bottomFaceMaterial  &&  e.call(t, this.bottomFaceMaterial), this.forEachFace((o => {

        o.material  &&  e.call(t, o.material)
    })))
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
if (u.ContentUtil.isWallNiche(this)) r = Object.assign(Object.assign({
}, i), n),
a = r;
else {

    const {

        wallInfo: o
    } = e;
o  &&  o.outerWallSide   == =  t.left  &&  (r = n, a = i)
}
if ((e => {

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
updateHostFace() {

    if (!u.ContentUtil.isWallOpening(this)) return void (this.hostFace = void 0);
    const e = this.getHost();
    if (!(e  &&  e instanceof s.Wall)) return void (this.hostFace = void 0);
    const t = this._getHostFace(e);
    if (t   == =  this.hostFace) return;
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
n  &&  m.MaterialUtil.alignHoleFaceToHostFace(this, o, r)
}
}
_needRefresh() {

    return !(!(this instanceof HSCore.Model.Hole  ||  this instanceof HSCore.Model.Door  ||  this instanceof HSCore.Model.Window)  ||  !u.ContentUtil.isWallOpening(this))
}
dirty(e) {

    super.dirty(e)
}
isContentInRoom(e, t = !1) {

    return HSCore.Util.Opening.isContentInRoom(this, e)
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

        i instanceof M.Floor  &&  !e.includes(i)  &&  !t.includes(i)  &&  o.some((e => {

            const t = i.worldRawPath2d;
            return [t.outer].concat(t.holes).flat().some((t => [f.MathAlg.CurveCuvePositonType.OVERLAP, f.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(f.MathAlg.PositionJudge.curveCurveOverlap(t, e))))
        }))  &&  t.push(i)
})),
t
}
refreshBothWallFaceGeometry() {

    const e = this.getHost();
    if (!(e  &&  e instanceof s.Wall)) return;
    const t = Object.values(e.getFaces(s.WallFaceType.left)),
    o = Object.values(e.getFaces(s.WallFaceType.right));
    if (this.hostFace  &&  this._needRefresh()) {

        if (t.length > 0)
        for (const e of t) e.dirtyGeometry();
        if (o.length > 0)
        for (const e of o) e.dirtyGeometry()
    }
}
getCorniceCutterInfo(e) {

    return w.UnifyOpeningUtil.getCorniceCutterInfo(e, this.id, this.getFaceHoleBottomProfile())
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
    let n,
    r = 0;
    if (Object.values(this.children).some((e => e instanceof HSCore.Model.Pocket))) {

        n = Object.values(this.children).find((e => e instanceof l.Pocket));
        const t = HSCore.Util.Face.getRoomInfosByFace(e);
        let o = t.length > 0;
        if (t.length > 0) {

            const t = n.parent instanceof HSCore.Model.Opening ? n.parent.host : void 0;
            if (t instanceof HSCore.Model.Wall) {

                const i = T.FaceUtil.getFaceType(e),
                n = Object.values(t.leftFaces),
                r = Object.values(t.rightFaces),
                a = HSCore.Util.Face.getRoomInfosByWall(t).map((e => e.faces)).flat();
                a.some((e => n.includes(e)))  &&  a.some((e => r.includes(e)))  &&  (o = "left"   == =  i)
            }
    }
let i = o ? n.thickness : n.outerThickness  ||  0;
n.parent instanceof HSCore.Model.Hole  &&  (i = n.thickness),
r = i,
n.side  ! ==   x.PocketSideType.Inner  ||  o ? n.side   == =  x.PocketSideType.Outer  &&  o  &&  (r = 0) : r = 0
}
if (0  ! ==   r) {

    if (!(e.surfaceObj.surface instanceof f.Plane)) {

        const t = e.wirePath.outer.filter((e => e instanceof f.Arc3d));
        t.length > 0  &&  (r  /=  t[0].getRadius())
    }
t.cutPath = this.offsetOpeningCutPath(i, r, e)
} else t.cutPath.push(...i);
o.push(t)
}
return o
}
offsetOpeningCutPath(e, t, o) {

    let i,
    n;
    if (e.forEach((e => {

        o.surfaceObj.surface.containsPoint(e.getStartPt())  &&  o.surfaceObj.surface.containsPoint(e.getEndPt()) ? i = e : o.surfaceObj.surface.containsPoint(e.getStartPt())  ||  o.surfaceObj.surface.containsPoint(e.getEndPt())  ||  (n = e)
    })), !i  ||  !n) return [];
i.extendDouble(t),
n.extendDouble(t);
const r = new f.Line3d(i.getEndPt(), n.getStartPt()),
a = new f.Line3d(n.getEndPt(), i.getStartPt());
return [i,
    r,
    n,
    a]
}
getFaceHoleBottomProfile() {

    return this.getBottomFaces().map((e => e.wirePath.outer))
}
setRoofHost(e, t) {

    this._hostRoofFaceId = t,
    this.host = e,
    e  &&  (this.hostFace = void 0)
}
getHostRoofFaceId() {

    return this._hostRoofFaceId
}
setHostRoofFaceId(e) {

    this._hostRoofFaceId = e
}
updateRotationAndPosOnRoof(e, t, o) {

    C.OpeningUtil.updateRoofOpeningRotationAndPos(e, t, this, o),
    this.dirtyGeometry()
}
getLoopInXOY() {

    const e = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(this.id);
    if (!e) return;
    const t = e.getOpeningLoop();
    let o = e.getModelMatrix().clone();
    o = O.TransUtil.revertMatrixUnit(o);
    const i = (new f.Matrix4).fromArray(o.toArray()),
    n = t.map((e => new f.Vector3(e.x, 0, e.y)));
    n.forEach((e => {

        e.transform(i)
    }));
const r = f.Coordinate3.XOY();
return n.map((e => r.getLocalPtAt(e)))
}
getFrontOutlinePointsInWorld(e = !1) {

    const t = HSCore.Doc.getDocManager().geometryManager.getGeometryObject(this.id);
    if (!t) return;
    const o = t.getOpeningLoop(void 0, e),
    i = (new f.Box2).expandByPoint(...o).getCornerPts().map((e => new f.Vector3(e.x, 0, e.y)));
    let n = t.getModelMatrix().clone();
    n = O.TransUtil.revertMatrixUnit(n);
    const r = (new f.Matrix4).fromArray(n.toArray());
    return i.map((e => e.transformed(r)))
}
}
U.SWING_SCALE_TABLE = [{

        x: 1,
        y: 1
    },
{

    x: 1,
    y: -1
},
{

    x: -1,
    y: -1
},
{

    x: -1,
    y: 1
}],
i([(0, _.EntityField)({

        postSet(e, t) {

            this._baseProfile = void 0
        }
})], U.prototype, "profile", void 0),
i([(0, _.EntityField)()], U.prototype, "swing", void 0),
i([(0, _.EntityField)({

        get() {

            return this._validateOpenStatus(), this.__isOpened
        },
    validate(e) {

        return !(e  &&  !this.canOpen()  &&  (D.Logger.console.assert(!e, `${
            this.tag
        } is not able to be opened!`), 1))
}
})], U.prototype, "isOpened", void 0),
i([(0, _.EntityField)({

        get() {

            return this._getAngle()
        },
    partialSet(e) {

        this.__angle = Math.abs(e)
    },
validate(e) {

    return (0, p.isZero)(e)  ||  this.canOpen() ? GeLib.MathUtils.largerOrEqual(e, -90)  &&  GeLib.MathUtils.smallerOrEqual(e, 90) : (D.Logger.console.assert(!1, `${
        this.tag
    } is not able to be opened!`), !1)
}
})], U.prototype, "angle", void 0),
i([(0, _.EntityField)({

        equals(e) {

            const t = this.__anchor;
            return (0, p.isSamePoint3)({

                x: e[0],
                y: e[1],
                z: e[2]
            }, {

            x: t[0],
            y: t[1],
            z: t[2]
        })
}
})], U.prototype, "anchor", void 0),
i([(0, _.EntityField)({

        equals(e) {

            const t = this.__anchorAxis;
            return (0, p.isSamePoint3)({

                x: e[0],
                y: e[1],
                z: e[2]
            }, {

            x: t[0],
            y: t[1],
            z: t[2]
        })
}
})], U.prototype, "anchorAxis", void 0),
i([(0, _.EntityField)({

        partialSet(e) {

            this._setThickness(e)
        },
    postSet(e, t) {

        this.dirtyGeometry()
    }
})], U.prototype, "thickness", void 0),
i([(0, _.EntityField)({

        defaultValue: 0
    })], U.prototype, "archHeight", void 0),
i([(0, _.EntityField)({

        get() {

            return u.ContentUtil.isWallOpening(this) ? this.thickness : this.__YLength
        }
})], U.prototype, "YLength", void 0),
i([(0, _.EntityField)({

        get() {

            return u.ContentUtil.isSlabOpening(this) ? this.thickness : this.__ZLength
        }
})], U.prototype, "ZLength", void 0),
i([(0, _.EntityField)({

        postSet() {

            this._onDoorStoneMaterialStatusChanged();
            const e = this.getBottomFace();
            e  &&  e.dirtyGeometry()
        }
})], U.prototype, "doorStoneMaterialEnabled", void 0),
i([(0, _.EntityField)({

        prefix: "_",
        postSet(e, t) {

            this._onDefaultAlignChanged(e, t)
        }
})], U.prototype, "isDefaultAlign", void 0),
i([(0, _.EntityField)({

        prefix: "_",
        equals: e => !1,
        partialSet(e) {

            this._setBottomFaceMaterial(e)
        }
})], U.prototype, "bottomFaceMaterial", void 0),
i([(0, _.EntityField)({

        fieldValueType: v.FieldValueType.Entity
    })], U.prototype, "hostFace", void 0),
i([(0, _.EntityField)()], U.prototype, "_hostRoofFaceId", void 0),
i([(0, _.EntityField)({

        get() {

            return isNaN(this.metadata.YLength) ? this.__YLength : this.metadata.YLength
        }
})], U.prototype, "frameWidth", void 0),
i([(0, _.EntityField)({

        get() {

            return this.__indent
        },
    partialSet(e) {

        this.__indent = e
    },
postSet(e, t) {

    this.dirtyGeometry()
}
})], U.prototype, "indent", void 0),
i([(0, _.EntityField)({

        noEvent: !0
    })], U.prototype, "frontProfile", void 0),
t.Opening = U,
r.Entity.registerClass(HSConstants.ModelClass.NgOpening, U)
}
