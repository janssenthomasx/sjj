/**
 * Module: ParametricOpening_IO
 * Original ID: 7325
 * Exports: ParametricOpening, ParametricOpening_IO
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
    },
n = this  &&  this.__awaiter  ||  function (e, t, o, i) {

    return new (o  ||  (o = Promise))((function (n, r) {

        function a(e) {

            try {

                l(i.next(e))
            } catch (e) {

            r(e)
        }
}

function s(e) {

    try {

        l(i.throw(e))
    } catch (e) {

    r(e)
}
}

function l(e) {

    var t;
    e.done ? n(e.value) : (t = e.value, t instanceof o ? t : new o((function (e) {

        e(t)
    }))).then(a, s)
}
l((i = i.apply(e, t  ||  [])).next())
}))
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ParametricOpening = t.ParametricOpening_IO = void 0;
const r = o(67171),
a = o(81711),
s = o(59573),
l = o(55995),
c = o(98307),
d = o(24567),
h = o(55256),
u = o(82625),
g = o(93611),
p = o(41464),
f = o(30325),
m = o(52881),
y = o(39989),
C = o(97842),
S = o(61439),
P = o(65581),
E = o(12137),
M = o(20551),
v = o(47264),
b = o(96736),
T = o(20198),
x = o(62266),
I = o(61072),
w = o(36038),
D = o(28775),
H = o(41861),
O = o(1966),
L = o(77181);
s.PmWindowSDK.onParamsChangedCallback = (e, t, o) => {

    H.Logger.console.log("onParamsChangedCallback");
    const i = HSCore.Doc.getDocManager().activeDocument.entityList[t];
    return !!(i  &&  i instanceof R)  &&  (i.setParams(o), !0)
};
class F extends m.NCustomizedFeatureModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    r.uuid = e.uuid,
    r.eId = e.eId,
    r.wallParam = [],
    e.wallParam.forEach(((e, t) => {

        r.wallParam.push([t, e])
    })),
r.initProperties = [],
e.properties.forEach(((e, t) => {

    r.initProperties.push([t, e])
})),
r.relatedWallIds = e.relatedWalls.map((e => e.ID)),
r.isSplitFace = e.isSplitFace,
r.aFaceMaterialSwitch = e.aFaceMaterialSwitch,
r.bFaceMaterialSwitch = e.bFaceMaterialSwitch;
const a = function (e) {

    var t,
    o,
    n;
    const r = {

        dependentMetaDateIds: [],
        subpartMetaDateIds: [],
        subpartInfos: []
    };
return null   == =  (t = null  ==  e ? void 0 : e.dependentMetaDates)  ||  void 0   == =  t  ||  t.forEach((e => {

    var t;
    e  &&  i.productsMap  &&  (null   == =  (t = i.productsMap)  ||  void 0   == =  t  ||  t.set(e.seekId, e), r.dependentMetaDateIds.push(null  ==  e ? void 0 : e.seekId))
})),
null   == =  (o = null  ==  e ? void 0 : e.subpartMetaDates)  ||  void 0   == =  o  ||  o.forEach((e => {

    var t;
    e  &&  (null   == =  (t = i.productsMap)  ||  void 0   == =  t  ||  t.set(e.seekId, e)), r.subpartMetaDateIds.push(null  ==  e ? void 0 : e.seekId)
})),
null   == =  (n = null  ==  e ? void 0 : e.subpartInfos)  ||  void 0   == =  n  ||  n.forEach(((e, t) => {

    var o;
    null   == =  (o = r.subpartInfos)  ||  void 0   == =  o  ||  o.push([t, a(e)])
})),
r
};
return e.metaInfo  &&  (r.metaInfoDump = a(e.metaInfo)),
e.getHost() instanceof O.NCustomizedParametricRoof  &&  e.getHostRoofFaceId()  &&  (r.hostRoofFaceId = e.getHostRoofFaceId()),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.uuid = t.uuid,
e.eId = t.eId;
let i = t.wallParam,
n = t.initProperties;
if (HSCore.Util.Version.isEarlierThan(o.version, "1.5")) {

    const r = n.find((([e, t]) => "ld"   == =  e));
    r  &&  (e.z = r[1] / 1e3);
    const a = {

        W1: "wallD1",
        W2: "wallD2",
        W3: "wallD3",
        W4: "wallD4"
    };
i = i.map((e => {

    let t = a[e[0]];
    return t  ||  (t = `wall${
        e[0]
    }`), [t, e[1]]
}));
const s = o.productsMap.get(t.seekId),
l = R.getWindowType(s);
let c = w.LChild;
if ("L"   == =  l) s.contentType.isTypeOf("ordinary window") ? c = w.POrdinaryWindow : s.contentType.isTypeOf("floor-based window") ? c = w.FloorBasedWindow : s.contentType.isTypeOf("bay window") ? c = w.BayWindow : s.contentType.isTypeOf("single door") ? c = w.SingleDoor : s.contentType.isTypeOf("door window") ? c = w.DoorWindow : s.contentType.isTypeOf("special-shaped bay window") ? c = w.SpecialShapedWindow : (s.contentType.isTypeOf("component")  ||  s.contentType.isTypeOf("door plate"))  &&  (c = w.LChild);
else if ("LL"   == =  l) {

    if (s.contentType.isTypeOf("corner window")) c = w.CornerWindow;
    else if (s.contentType.isTypeOf("corner bay window")) {

        c = w.CornerBayWindow;
        const t = n.find((([e, t]) => "f"   == =  e));
        t  &&  (e.z = t[1] / 1e3)
    }
s.contentType.isTypeOf("component")  &&  (c = w.LChild)
} else "LLL"   == =  l ? s.contentType.isTypeOf("inner bay window")  &&  (c = w.InnerBayWindow) : "A"   == =  l  &&  s.contentType.isTypeOf("curved bay window")  &&  (c = w.CurvedWindow);
n = n.map((e => [void 0   == =  c[e[0]] ? e[0] : c[e[0]], e[1]]))
}
i.forEach((t => {

    e.wallParam.set(t[0], t[1])
})),
null  ==  n  ||  n.forEach((t => {

    "LD"   == =  t[0]  ||  "ld"   == =  t[0] ? e.storeProperty.set(t[0], 0) : e.storeProperty.set(t[0], t[1])
})),
e.relatedWalls = t.relatedWallIds.map((e => d.Entity.loadFromDumpById(e, o))).filter((e => !!e)),
e.isSplitFace = t.isSplitFace,
e.aFaceMaterialSwitch = t.aFaceMaterialSwitch,
e.bFaceMaterialSwitch = t.bFaceMaterialSwitch;
const a = function (e) {

    var t,
    o,
    i;
    const n = {

        dependentMetaDates: [],
        subpartMetaDates: [],
        subpartInfos: new Map
    };
return n.dependentMetaDates = null   == =  (t = null  ==  e ? void 0 : e.dependentMetaDateIds)  ||  void 0   == =  t ? void 0 : t.map((e => {

    if (e) return r.MetaManager.instance().getBuildingProductMeta(e)
})),
n.subpartMetaDates = null   == =  (o = null  ==  e ? void 0 : e.subpartMetaDateIds)  ||  void 0   == =  o ? void 0 : o.map((e => {

    if (e) return r.MetaManager.instance().getBuildingProductMeta(e)
})),
null   == =  (i = null  ==  e ? void 0 : e.subpartInfos)  ||  void 0   == =  i  ||  i.forEach((e => {

    n.subpartInfos.set(e[0], a(e[1]))
})),
n
};
t.metaInfoDump  &&  (e.metaInfo = a(t.metaInfoDump)),
t.hostRoofFaceId  &&  e.setHostRoofFaceId(t.hostRoofFaceId),
e.buildOpening(e.metadata, e.metaInfo)
}
migrateLoad(e, t, o) {

}
}
t.ParametricOpening_IO = F;
class R extends m.NCustomizedFeatureModel {

    constructor(e = "", t) {

        super(e, t),
        this.storeProperty = new Map,
        this.isSplitFace = !1,
        this.aFaceMaterialSwitch = !0,
        this.bFaceMaterialSwitch = !0,
        this._isInited = !1,
        this.relatedWalls = [],
        this._useDefaultSize = !1,
        this.wallParam = new Map,
        this._diff = [],
        this._union = [],
        this._breps = [],
        this.signalBrepChanged = new l.Signal(this),
        this.signalValidityChanged = new l.Signal(this),
        this._wallType = "L",
        this.z = 0,
        this._boundingBox3D = new f.math.Box3
    }
getCorniceCutterInfo(e) {

    return I.UnifyOpeningUtil.getCorniceCutterInfo(e, this.id, this.getFaceHoleBottomProfile())
}
getPocketLength() {

    return (this.storeProperty.get("xtAkd")  ||  this.storeProperty.get("ctkd")  ||  this.storeProperty.get("CTkd")  ||  0) / 1e3
}
getBaseboardCutterInfo(e) {

    if (0   == =  this.getFaceHoleBottomProfile().length) return [];
    const t = new f.math.Box3;
    this.getChildrenByType(HSCore.Model.ParametricOpening).forEach((e => {

        var o;
        const i = null   == =  (o = this._childrenParts)  ||  void 0   == =  o ? void 0 : o.find((t => e.eId   == =  t.eId));
        e.breps.forEach((e => {

            t.union(e.clone().transform(i.matrix).getBoundingBox())
        }))
}));
let o = t.getSize().x;
o  ! ==   1 / 0  &&  o  ! ==   -1 / 0  &&  0  ! ==   o  ||  (o = this.storeProperty.get(HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth) / 1e3  ||  0);
let i = (this.XLength - o) / 2  ||  0;
if ((this.contentType.isTypeOf("corner window")  ||  this.contentType.isTypeOf("corner bay window"))  &&  (i  *=  2), this.hasPocketInFace(e)) {

    const e = this.getPocketLength();
    let t = 2 * e + o;
    (this.contentType.isTypeOf("corner window")  ||  this.contentType.isTypeOf("corner bay window"))  &&  (t = e + o),
    t > this.XLength  &&  (i = e)
}
return this.getOffsetCutInfo(e, i)
}
getOffsetCutInfo(e, t) {

    const o = this.getFaceHoleBottomProfile(),
    i = [];
    for (let n of o) {

        const o = [];
        n.forEach((e => {

            const t = h.MathAlg.Project.curve3dTo2d(e, f.math.Coordinate3.XOY());
            t  &&  o.push(t)
        })),
    o.length   == =  n.length  &&  new h.Loop(o).isAnticlockwise()  &&  (n = n.map((e => e.reverse())), n.reverse());
    const r = {

        cutPath: [],
        patchLines: []
    };
0  ! ==   t ? r.cutPath = this.offsetOpeningCutPath(n, t, e) : r.cutPath.push(...n),
i.push(r)
}
return i
}
hasPocketInFace(e) {

    var t,
    o;
    const i = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this),
    n = (new h.Matrix4).fromArray(i.toArray());
    return null   == =  (o = null   == =  (t = this._sdkModel)  ||  void 0   == =  t ? void 0 : t.moldings)  ||  void 0   == =  o ? void 0 : o.some((t => "pocket"   == =  t.contentType  &&  t.path.some((t => {

        const o = t.getStartPt().transform(n);
        return !!e.surfaceObj.surface.containsPoint(o)
    }))))
}
offsetOpeningCutPath(e, t, o) {

    let i,
    n;
    if (e.forEach((e => {

        o.surfaceObj.surface.containsPoint(e.getStartPt())  &&  o.surfaceObj.surface.containsPoint(e.getEndPt()) ? i = e : o.surfaceObj.surface.containsPoint(e.getStartPt())  ||  o.surfaceObj.surface.containsPoint(e.getEndPt())  ||  (n = e)
    })), !i  ||  !n) return [];
i.extendDouble(t),
n.extendDouble(t);
const r = new h.Line3d(i.getStartPt(), n.getEndPt()),
a = new h.Line3d(n.getStartPt(), i.getEndPt());
return [i,
    r,
    n,
    a]
}
isDoorStoneMaterialEnabled() {

    return !1
}
getDoorStoneAlignSideStatus() {

    return !1
}
getBottomFace() {

}
getBottomFaceMaterial() {

}
setBottomFaceMaterial(e) {

}
canAddPocket() {

    return !1
}
getPocket() {

}
getPocketSize() {

    const e = this.contentType;
    if (e.isTypeOf("param door")  ||  e.isTypeOf("door window")) {

        let e = 0,
        t = 0;
        return !0   == =  this.storeProperty.get("ACT")  &&  (e = (this.storeProperty.get("ACTKD")  ||  this.storeProperty.get("AKD")  ||  0) / 1e3),
        !0   == =  this.storeProperty.get("BCT")  &&  (t = (this.storeProperty.get("BCTKD")  ||  this.storeProperty.get("BKD")  ||  0) / 1e3),
        {

            aSize: e,
            bSize: t
        }
}
if (e.isTypeOf("corner bay window")  ||  e.isTypeOf("bay window")) return {

    size: this.storeProperty.get("ctkd") ? this.storeProperty.get("ctkd") / 1e3 : 0
};
if (e.isTypeOf("corner window")) return {

    size: this.storeProperty.get("CTkd") ? this.storeProperty.get("CTkd") / 1e3 : 0
};
{

    let e = 0,
    t = 0;
    return !0   == =  this.storeProperty.get("aCt")  &&  (e = this.storeProperty.get("xtAkd") / 1e3),
    !0   == =  this.storeProperty.get("bCt")  &&  (t = this.storeProperty.get("xtBkd") / 1e3),
    {

        aSize: e,
        bSize: t
    }
}
}
getSill() {

    const e = this.contentType;
    let t = !1,
    o = !1;
    return e.isTypeOf("corner bay window")  ||  e.isTypeOf("bay window")  ||  e.isTypeOf("corner window") ? (t = !!this.storeProperty.get("CTS")  ||  !!this.storeProperty.get("cts"), o = !!this.storeProperty.get("CTS")  ||  !!this.storeProperty.get("cts")) : (t = !!this.storeProperty.get("aCts"), o = !!this.storeProperty.get("bCts")),
    {

        aSill: t,
        bSill: o
    }
}
static create(e) {

    if (!e  ||  !e.contentType) return log.error(`Content.create: invalid input metadata '${
        JSON.stringify(e)
    }'.`, "HSCore.CreateEntity.Error"),
null;
const t = new R;
return t.initByMeta(e),
t
}
static getWindowType(e) {

    let t = e.attributes.find((e => "attr-custom-stencil-type"   == =  e.id));
    if (t  ||  (t = e.attributes.find((e => "attr-component-type"   == =  e.id))), t) {

        let e = t.free[0];
        return e  ||  (e = t.values[0].value),
        e
    }
return "L"
}
static preFetchDependentMeta(e) {

    var t,
    o;
    return n(this, void 0, void 0, (function* () {

        const i = {

            dependentMetaDates: [],
            subpartMetaDates: [],
            subpartInfos: new Map
        },
    n = R.getWindowJsonData(e);
    let a = n;
    if (n instanceof Object  ||  (a = f.FileUtil.parse(n)), null   == =  (t = a.dependentSeekIds)  ||  void 0   == =  t ? void 0 : t.length) {

        const e = yield Promise.all(a.dependentSeekIds.map((e => r.MetaManager.instance().buildProductMetaById(e)))).catch((e => {

            H.Logger.console.error(e)
        }));
    e  &&  (i.dependentMetaDates = e)
}
const l = s.PmWindowSDK.parseSubpartSeekIds(a);
if (l.length > 0) {

    const e = yield Promise.all(l.map((e => r.MetaManager.instance().buildProductMetaById(e)))).catch((e => {

        H.Logger.console.error(e)
    }));
if (e) {

    i.subpartMetaDates = e;
    const t = yield Promise.all(null   == =  (o = i.subpartMetaDates)  ||  void 0   == =  o ? void 0 : o.map((e => e ? R.preFetchDependentMeta(e) : null)));
    i.subpartMetaDates.forEach(((e, o) => {

        e  &&  i.subpartInfos.set(e.seekId, t[o])
    }))
}
}
return i
}))
}
static getWindowJsonData(e) {

    var t;
    const i = e.contentType.isTypeOf(/component/)  ||  e.contentType.isTypeOf(/door plate/)  ||  e.contentType.isTypeOf("door roof");
    if (o.g  &&  o.g.ParametricOpeningJson  &&  !i) {

        const e = o.g.ParametricOpeningJson;
        if (e) return JSON.stringify(e)
    }
if (null   == =  (t = null  ==  e ? void 0 : e.userFreeData)  ||  void 0   == =  t ? void 0 : t.docUUID) return e.userFreeData;
const n = e.attributes.find((e => "f2a3114e-400f-4fec-89d7-719e6a228da7"   == =  e.id));
return n ? n.free[0] : ""
}
initByMeta(e, t = void 0, o = !1) {

    e.defaultHeight = void 0,
    super.initByMeta(e, t, o),
    this.storeProperty.clear(),
    this.metadata = e.clone(),
    this._wallType = R.getWindowType(this.metadata)
}
buildOpening(e, t) {

    this._isInited = !0,
    this.metaInfo = t,
    this.metadata.sizeRangeType = e.sizeRangeType,
    this.initParametricDocument()
}
setParams(e) {

    const t = new Map(this.properties);
    for (const o of Object.keys(e)) t.set(o, e[o]);
    this.storeProperty = t,
    this.constructBrep()
}
get bottomProfile() {

    const e = [],
    t = h.Coordinate3.XOY();
    return this.getDiffShellInfos().forEach((o => {

        o.topoFaces.forEach((o => {

            const i = a.alg.BRepCalculateProject.face(o.brepFace, t);
            i instanceof h.Polygon  &&  e.push(i.getLoops()[0].getAllCurves())
        }))
})),
e
}
setFaceMaterial(e, t) {

    const o = this.getFaceTagByMeshKey(e),
    i = this.getShellFaceMaterialData(e);
    if (i  &&  i.refVariable) {

        const e = new HSCore.Material.MaterialDecorator(t).getMaterials().materials[0],
        o = {
        };
    o[i.refVariable.split("#")[1]] = e.seekId,
    this.metaInfo.dependentMetaDates.push(e.meta),
    s.PmWindowSDK.onParamsChangedCallback("", this.id, o),
    this.buildMaterial()
} else this.setFaceMaterialByTag(o, t)
}
buildMaterial() {

    this.refreshFaceMaterial(),
    this.getChildrenByType(R).forEach((e => {

        e.buildMaterial()
    }))
}
build() {

    this.buildMaterial();
    let e = this.getUniqueParent();
    const t = e;
    for (; e  &&  (HSCore.Util.Opening.isOpeningPartialInLayer(this, e)  ||  HSCore.Util.Opening.wasOpeningPartialInLayer(this, e));) e.holeBuilder.buildHole(this.id, void 0, e  ! ==   t ? [this] : void 0),
    e = e.next
}
getWallType() {

    return this._wallType
}
getSDKModel() {

    return this._sdkModel
}
get pathSegments() {

    var e;
    const t = [],
    o = this.get2DMatrix(),
    i = (new h.Matrix3).fromArray(o.toArray());
    return this._topProjection  &&  (null   == =  (e = this._topProjection.outerLoops)  ||  void 0   == =  e  ||  e.forEach((e => {

        e.getAllCurves().forEach((e => {

            t.push(e.transformed(i))
        }))
}))),
t
}
get propertytree() {

    return this.propertyTree
}
get pmData() {

    return this._data
}
getFaceType(e) {

    const t = e instanceof u.Face ? e.id : e;
    let o = this.getUniqueParent(),
    i = o.holeBuilder.faceMap.get(t);
    for (; !i  &&  o.next;) o = o.next,
    i = o.holeBuilder.faceMap.get(t);
    if ((null  ==  i ? void 0 : i.masterId)   == =  this.id) return i.type
}
get shellInfos() {

    const e = this.getDiffShellInfos(),
    t = this.getUnionShellInfos();
    let o;
    if (t.length) {

        const i = !1;
        o = this.getUniqueParent().holeBuilder.getResultShellInfos(t, i ? e : [])
    }
return {

    diffs: e,
    results: o
}
}
getDiffShellInfos() {

    var e;
    const t = [],
    o = this._getDiff(),
    i = null   == =  (e = this.getUniqueParent())  ||  void 0   == =  e ? void 0 : e.holeBuilder;
    return o  &&  i  &&  o.forEach(((e, o) => {

        const n = e.map(((e, t) => ({

            id: `${
                this.id
            }_${
            e.id
        }_diff_${
        o
    }_${
    t
}`,
surface: e.surface,
path: this._getShellPath(e.path),
start: e.start,
end: e.end
})));
1   == =  n.length ? t.push(i.getShell(n[0])) : n.length > 1  &&  t.push(i.getInterShell(n))
})),
i  &&  i.updateBottomByShellInfos(t, !0),
t
}
getUnionShellInfos() {

    var e;
    const t = [],
    o = this._getUnion(),
    i = null   == =  (e = this.getUniqueParent())  ||  void 0   == =  e ? void 0 : e.holeBuilder;
    return o  &&  i  &&  o.forEach(((e, o) => {

        t.push(i.getShell({

            id: `${
                this.id
            }_${
            e.id
        }_union_${
        o
    }`,
surface: e.surface,
path: this._getShellPath(e.path),
start: e.start,
end: e.end
}))
})),
t
}
_getShellPath(e) {

    var t;
    let o = 0;
    const i = {

        outer: [],
        holes: []
    };
return e.outer.forEach((e => {

    i.outer.push({

        curve: e,
        id: o
    }), o++
})),
null   == =  (t = e.holes)  ||  void 0   == =  t  ||  t.forEach((e => {

    const t = [];
    e.forEach((e => {

        t.push({

            curve: e,
            id: o
        }), o++
})), i.holes.push(t)
})),
i
}
isContentInRoom(e, t = !1) {

    return this.parent instanceof R ? HSCore.Util.Opening.isContentInRoom(this.parent, e) : HSCore.Util.Opening.isContentInRoom(this, e)
}
getFaceHoleBottomProfile() {

    if (Math.abs(this.z)  >=  1e-6) return [];
    const e = this.getBottomFaces().map((e => e.wirePath.outer));
    for (let t = 0; t < e.length; t++) {

        const o = e[t];
        for (let e = o.length - 1; e > 0; e--) o[e].getStartTangent().normalize().equals(o[e - 1].getEndTangent().normalize())  &&  (o[e - 1] = new h.Line3d(o[e - 1].getStartPt(), o[e].getEndPt()), o.splice(e, 1))
    }
return e
}
getBottomFaces() {

    const e = this.getUniqueParent();
    return this.holeFaceIds.filter((t => {

        var o;
        return null   == =  (o = e.holeBuilder.faceMap.get(t))  ||  void 0   == =  o ? void 0 : o.isBottom
    })).map((e => this.doc.getEntityById(e))).filter((e => void 0  ! ==   e))
}
getWallInnerFace() {

    const e = this.getHost();
    if (!e) return null;
    const t = e.curve,
    o = t.getTangentAt(t.getParamAt(this)),
    i = new h.Vector2(0, -1);
    return i.vecRotate(-this.rotation * Math.PI / 180),
    (o.cross(i) > 0 ? Object.values(e.leftFaces) : Object.values(e.rightFaces)).find((e => {

        var t, o;
        return null   == =  (o = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve)  ||  void 0   == =  o ? void 0 : o.containsProjectedPt(this)
    }))
}
updateOpeningPos() {

    this.host instanceof p.Wall ? this._updateWallOpeningPos() : this.host instanceof O.NCustomizedParametricRoof  &&  this._updateRoofOpeningPos()
}
_updateWallOpeningPos() {

    var e;
    const t = this.relatedWalls.length;
    let o,
    i;
    if (t % 2  ==  1) o = this.getHost().curve.getProjectedPtBy(this),
    i = HSCore.Util.Opening.getOpeningAngle(this);
    else {

        const n = this.relatedWalls[t / 2 - 1],
        r = this.relatedWalls[t / 2],
        a = Object.values(n.faces.left).find((e => {

            var t, o;
            return null   == =  (o = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve)  ||  void 0   == =  o ? void 0 : o.containsProjectedPt(this)
        })),
    s = Object.values(r.faces.left).find((e => {

        var t, o;
        return null   == =  (o = null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve)  ||  void 0   == =  o ? void 0 : o.containsProjectedPt(this)
    })),
l = {

    curve: a  &&  a.roomInfos  &&  a.roomInfos.length > 0 ? n.curve.reversed() : n.curve,
    width: n.width
},
c = {

    curve: s  &&  s.roomInfos  &&  s.roomInfos.length > 0 ? r.curve : r.curve.reversed(),
    width: r.width
};
o = P.DDBuilder.genJointPoint(l, c, !0, !0),
o  ||  (o = null   == =  (e = f.math.MathAlg.Intersect.curve2ds(n.jointCurve, r.jointCurve)[0])  ||  void 0   == =  e ? void 0 : e.point);
const d = 180 * l.curve.getStartPt().subtracted(l.curve.getEndPt()).angleTo(f.math.Vector2.X(1)) / Math.PI;
i = d  >=  180 ? d - 360 : d
}
o  &&  (this.x = o.x, this.y = o.y),
void 0  ! ==   i  &&  (this.rotation = i),
new E.OpeningSnapHelper(this, void 0).snapToWall()
}
_updateRoofOpeningPos() {

    this.host  &&  O.NCustomizedParametricRoof
}
getBrotherFace(e) {

    const t = this.getUniqueParent(),
    o = t.holeBuilder.faceMap.get(e);
    if (o) {

        const i = o.originKey;
        if (i)
        for (const [o, n] of t.holeBuilder.faceMap)
        if (o  ! ==   e  &&  n.originKey   == =  i) return this.doc.getEntityById(o)
    }
}
get splitFaceList() {

    const e = new Set;
    return this.faceList.forEach((t => {

        if (!e.has(t)) {

            const o = this.getBrotherFace(t.id);
            o  &&  (e.add(t), e.add(o))
        }
})),
Array.from(e)
}
get faceList() {

    return this.holeFaceIds.map((e => this.doc.getEntityById(e))).filter((e => void 0  ! ==   e))
}
get linkFaces() {

    const e = this.getUniqueParent();
    let t;
    return e  &&  (t = e.holeBuilder.getHole(this.id)),
    t ? t.linkFaces : []
}
get holeFaceIds() {

    const e = [];
    let t = this.getUniqueParent();
    for (; t  &&  t instanceof g.Layer;) t.holeBuilder.faceMap.forEach(((t, o) => {

        t.masterId   == =  this.id  &&  e.push(o)
    })),
t = t.next;
return e
}
get faceIds() {

    const e = this.getGraphicsData();
    return e  &&  e.faces  &&  e.faces.size ? Array.from(e.faces.keys()) : []
}
getFinalZRotation() {

    return this.__ZRotation * Math.PI / 180
}
initParametricDocument() {

    const e = R.getWindowJsonData(this.metadata);
    let t = e;
    if (e instanceof Object  ||  (t = f.FileUtil.parse(e)), !t) return;
    const o = s.PmWindowSDK.openDocument(this.seekId, t, this.id, {

        unitScale: .001
    });
o  &&  (this.uuid = o, this.uuid ? this.constructBrep() : H.Logger.console.assert(!1, "PmWindowSDK.openDocument failed!"))
}
buildPartsInfo() {

}
constructBrep(e) {

    if (!this._isInited) return;
    this._graphicsData = void 0,
    H.Logger.console.time("timecalc");
    const t = {
    };
if (this.storeProperty.size > 0  &&  this.storeProperty.forEach(((e, o) => {

    t[o] = this.storeProperty.get(o)
})), e)
for (const o of Object.keys(e)) t[o] = e[o];
this.wallParam.forEach(((e, o) => {

    t[o] = this.wallParam.get(o)
}));
const o = this.getParametricDataFromSDK(t);
H.Logger.console.log(o),
H.Logger.console.timeEnd("timecalc"),
o  &&  (this._data = o, this.rebuildOpening(), this.updateDefaultMaterial(o))
}
hasFaceMaterialByFaceTag(e) {

    return this.facematerialmap.has(e)
}
rebuildOpening() {

    if (!this._data) return;
    const e = this._data,
    t = this._sdkModel = e.dataModel;
    t  &&  (t.brepShells  &&  (this.breps = t.brepShells.map((e => e.shells)).flat()  ||  []), this._defaultWallPath = e.defaultWallPath, this._diff = t.diff, this._union = t.union, this._childrenParts = t.childrenParts, this.propertyTree = e.propertyPanelData, this.storeProperty = this.properties, this._initChild(), this.buildTopProjection(), this.updateBrepSize())
}
updateBrepSize() {

    var e,
    t;
    const o = new f.math.Box3;
    this.breps.forEach((e => {

        o.union(e.getBoundingBox())
    })),
this.getChildrenByType(HSCore.Model.ParametricOpening).forEach((e => {

    var t;
    const i = null   == =  (t = this._childrenParts)  ||  void 0   == =  t ? void 0 : t.find((t => e.eId   == =  t.eId));
    e.breps.forEach((e => {

        o.union(e.clone().transform(i.matrix).getBoundingBox())
    }))
})),
this.getChildrenByType(HSCore.Model.NCustomizedModelMolding).forEach((e => {

    var t;
    const i = null   == =  (t = e.getBrep())  ||  void 0   == =  t ? void 0 : t.getBoundingBox();
    i  &&  o.union(i)
})),
null   == =  (e = this._getOriginDiffShell())  ||  void 0   == =  e  ||  e.forEach((e => {

    e.forEach((e => {

        o.union(e.getBoundingBox())
    }))
})),
null   == =  (t = this._getOriginUnionShell())  ||  void 0   == =  t  ||  t.forEach((e => {

    e.forEach((e => {

        o.union(e.getBoundingBox())
    }))
})),
this.XLength = o.getSize().x,
this.YLength = o.getSize().y,
this.ZLength = o.getSize().z,
this._boundingBox3D = o
}
getCenterPoint() {

    return this._boundingBox3D.getCenter().transformed((new f.math.Matrix4).fromArray(this.get3DMatrix().toArray()))
}
getBoundingBox3D() {

    return this._boundingBox3D
}
setRoofHost(e, t) {

    this._hostRoofFaceId = t,
    this.host = e,
    this.refreshParamByRoofHost()
}
refreshParamByRoofHost() {

    if (this._host  &&  this._host instanceof O.NCustomizedParametricRoof) {

        this.relatedWalls.length = 0,
        this._hostFace = void 0;
        const e = new Map,
        t = this._host.getThickness(this._hostRoofFaceId);
        if (void 0  ! ==   t  &&  t > 0  &&  e.set("wallD1", t), this._hostRoofFaceId) {

            const t = this._host.getFaceByTag(this._hostRoofFaceId);
            if (t) {

                const o = t.calcPolygon().getBoundingBox().getSize();
                e.set("wallL1", 1e3 * o.x),
                e.set("wallH", 1e3 * o.y)
            }
    }
_.isEqual(this.wallParam, e)  ||  (this.wallParam = e, this._useDefaultSize = !0, this.constructBrep())
} else this._hostRoofFaceId = void 0
}
getHostRoofFaceId() {

    return this._hostRoofFaceId
}
setHostRoofFaceId(e) {

    this._hostRoofFaceId = e
}
_setHost(e) {

    super._setHost(e),
    this.refreshParamByRoofHost()
}
setEdgeList(e) {

    const t = new Map;
    e.forEach(((e, o) => {

        t.set(`wallL${
            o + 1
        }`, 1e3 * e.length), t.set(`wallD${
        o + 1
    }`, 1e3 * e.width), e.angle  &&  t.set(`wallA${
    o + 2
}`, e.angle / Math.PI * 180), e.chordHeight  &&  t.set(`wallCH${
o + 1
}`, 1e3 * e.chordHeight)
})),
e.length > 0  &&  t.set("wallH", 1e3 * e[0].wall.height3d);
const o = e.map((e => e.wall));
this.relatedWalls = o,
_.isEqual(this.wallParam, t)  ||  (this.wallParam = t, this._useDefaultSize = !0, this.constructBrep())
}
setWallPara(e) {

    let t = !1;
    const o = new Map;
    Object.keys(e).forEach((i => {

        o.set(i, e[i]), this.wallParam.get(i)  ! ==   e[i]  &&  (t = !0)
    })),
t  &&  (this.wallParam = o, this.constructBrep())
}
getParametricDataFromSDK(e) {

    let t;
    try {

        H.Logger.console.info(`parametricopening seekId: ${
            this.seekId
        } parameter: ${
        JSON.stringify(e)
    }`);
let o = 0;
1   == =  this.relatedWalls.length  &&  this.relatedWalls[0].isArcWall()  &&  (o = this.wallParam.get("CH1") + this.wallParam.get("W1"));
const i = {

    useDefaultValue: this._useDefaultSize
};
1   == =  this._wallType.length  &&  (i.calcGrip = !0),
i.isSubPart = this.parent  &&  this.parent instanceof R,
t = s.PmWindowSDK.getWindowData(this.uuid, this.id, e, !0, o / 1e3, i),
this._useDefaultSize = !1
} catch (e) {

e instanceof Error  &&  H.Logger.console.error(`对象ID: ${
    this.id
} sdk数据读取失败${
e.message
}`)
}
return this.dirtyGeometry(),
this.dirty(),
t
}
dirtyGeometry(e) {

    this.getChildrenByType(R).forEach((t => {

        t.dirtyGeometry(e)
    })),
super.dirtyGeometry(e)
}
refreshMaterial() {

    this.getChildrenByType(R).forEach((e => {

        e.refreshMaterial()
    })),
this.dirtyFaceMaterial([])
}
map2record(e) {

    const t = {
    };
for (const [o, i] of e) t[o] = i;
return t
}
get properties() {

    const e = new Map;
    return this.propertytree ? (this.traversePropertyTree(this.propertytree, e), e) : e
}
getPropertiesNode(e) {

    return this.propertytree ? this.getNodeByName(this.propertytree, e) : null
}
getNodeByName(e, t) {

    let o;
    if (e.name   == =  t  ||  e.friendlyName   == =  t) o = e;
    else if (e.children)
    for (let i = 0; i < e.children.length  &&  !o; i++) {

        const n = e.children[i];
        o = this.getNodeByName(n, t)
    }
return o
}
getHoleZ() {

    return this.z
}
traversePropertyTree(e, t) {

    if (e  &&  !e.readonly) {

        if (void 0  ! ==   e.value  &&  e.eId) {

            const o = e.name,
            i = e.value;
            t.set(o, i)
        } else if (e.boolInputData) {

        const o = e.boolInputData;
        if (void 0  ! ==   o.value  &&  o.eId) {

            const e = o.name,
            i = o.value;
            t.set(e, i)
        }
}
if (e.children)
for (const o of e.children) this.traversePropertyTree(o, t)
}
}
getTowardDirection() {

    return f.math.Vector2.Y(-1).vecRotate(-this.rotation * Math.PI / 180)
}
get breps() {

    return this._breps
}
set breps(e) {

    this._breps = e,
    this.clearProjections(),
    this.signalBrepChanged.dispatch(),
    this.dirtyGeometry()
}
getChildrenPartsPath() {

    var e;
    const t = [];
    if (!this.isSplitFace) return t;
    const o = this.get3DMatrix(),
    i = (new h.Matrix4).fromArray(o.toArray());
    return null   == =  (e = this._childrenParts)  ||  void 0   == =  e  ||  e.forEach((e => {

        var o;
        return null   == =  (o = e.path3d)  ||  void 0   == =  o ? void 0 : o.forEach((e => t.push(e)))
    })),
t.map((e => e.transformed(i)))
}
getChildrenPartsCount() {

    var e;
    return null   == =  (e = this._childrenParts)  ||  void 0   == =  e ? void 0 : e.length
}
get2DMatrix() {

    const e = function (e) {

        let t = e  ||  0;
        return t %= 360,
        t * Math.PI / 180
    }(this.ZRotation);
let t = this.XScale  ||  1;
const o = this.YScale  ||  1;
if (this.flip) {

    const {

        flip: e
    } = this;
1   == =  e  &&  (t  *=  -1)
}
const i = new f.math.Matrix3;
return i.multiply(f.math.Matrix3.makeTranslate(this)),
i.multiply(f.math.Matrix3.makeRotate(f.math.Vector2.O(), -e)),
i.multiply(f.math.Matrix3.makeScale(f.math.Vector2.O(), {

    x: t,
    y: o
})),
i
}
get3DMatrix() {

    const e = function (e) {

        let t = e  ||  0;
        return t %= 360,
        t * Math.PI / 180
    },
t = this.x  ||  0,
o = this.y  ||  0,
i = this.z  ||  0,
n = e(this.XRotation),
r = e(this.YRotation),
a = e(this.ZRotation);
let s = this.XScale  ||  1;
const l = this.YScale  ||  1,
c = this.ZScale  ||  1;
if (this.flip) {

    const {

        flip: e
    } = this;
1   == =  e  &&  (s  *=  -1)
}
const d = new THREE.Matrix4,
h = new THREE.Matrix4;
return d.identity(),
h.multiply(d.makeScale(s, l, c)),
d.identity(),
h.multiply(d.makeTranslation(t, o, i)),
d.identity(),
h.multiply(d.makeRotationX(-n)),
d.identity(),
h.multiply(d.makeRotationY(-r)),
d.identity(),
h.multiply(d.makeRotationZ(-a)),
h
}
getGloble3DMatrix() {

}
getShellFaceMaterialData(e) {

    var t,
    o;
    const i = e.split("/");
    let n;
    i.length > 1  &&  (n = null   == =  (o = null   == =  (t = this._sdkModel)  ||  void 0   == =  t ? void 0 : t.brepShells)  ||  void 0   == =  o ? void 0 : o.find((e => e.eId.toString()   == =  i[1])));
    const r = null  ==  n ? void 0 : n.materials.get("");
    let a;
    return n  &&  i.length > 2  &&  (a = null  ==  n ? void 0 : n.materials.get(i[2])),
    a  ||  r
}
getDefaultMaterialData(e) {

    if (e) {

        const t = this.getShellFaceMaterialData(e);
        if (t) return D.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(t)
    }
return HSCore.Util.Content.isWainscot(this) ? b.MaterialData.create(HSConstants.Constants.DEFAULT_WALL_WHITE_PAINT) : b.MaterialData.create(HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL)
}
_getDiff() {

    var e;
    const t = this.get3DMatrix(),
    o = (new h.Matrix4).fromArray(t.toArray());
    return null   == =  (e = this._diff)  ||  void 0   == =  e ? void 0 : e.map((e => (Array.isArray(e) ? e : [e]).map((e => {

        const t = Object.assign({
        }, e);
    return t.surface = e.surface.clone().transform(o), t
}))))
}
_getOriginDiffShell() {

    var e;
    return null   == =  (e = this._diff)  ||  void 0   == =  e ? void 0 : e.map((e => (Array.isArray(e) ? e : [e]).map((e => {

        const t = Object.assign({
        }, e);
    return t.surface = e.surface.clone(), t
})).map((e => {

var t;
const {

    path: o,
    surface: i,
    start: n,
    end: r
} = e, s = new h.Polygon(new h.Loop(o.outer));
return null   == =  (t = o.holes)  ||  void 0   == =  t  ||  t.map((e => new h.Loop(e))).forEach((e => {

    s.addLoop(e, !1)
})), a.alg.BodyBuilder.extrude(i.getCoord(), s, i.getCoord().getDz(), n, r, !1, [])
}))))
}
_getOriginUnionShell() {

    var e;
    return null   == =  (e = this._union)  ||  void 0   == =  e ? void 0 : e.map((e => (Array.isArray(e) ? e : [e]).map((e => {

        const t = Object.assign({
        }, e);
    return t.surface = e.surface.clone(), t
})).map((e => {

var t;
const {

    path: o,
    surface: i,
    start: n,
    end: r
} = e, s = new h.Polygon(new h.Loop(o.outer));
return null   == =  (t = o.holes)  ||  void 0   == =  t  ||  t.map((e => new h.Loop(e))).forEach((e => {

    s.addLoop(e, !1)
})), a.alg.BodyBuilder.extrude(i.getCoord(), s, i.getCoord().getDz(), n, r, !1, [])
}))))
}
_getUnion() {

    var e;
    const t = this.get3DMatrix(),
    o = (new h.Matrix4).fromArray(t.toArray());
    return null   == =  (e = this._union)  ||  void 0   == =  e ? void 0 : e.map((e => {

        const t = Object.assign({
        }, e);
    return t.surface = e.surface.clone().transform(o), t
}))
}
get2DViewData() {

    return this._topProjection
}
_initChild() {

    var e,
    t;
    (null   == =  (e = this._sdkModel)  ||  void 0   == =  e ? void 0 : e.moldings)  &&  this.metaInfo  &&  this.initMoldings(null   == =  (t = this._sdkModel)  ||  void 0   == =  t ? void 0 : t.moldings, this.metaInfo),
    this.initChildrenContents(),
    this.initChildrenParts(),
    this.getChildrenByType(M.Content).forEach((e => {

        var t, o, i, n;
        let r;
        r = e instanceof R ? null   == =  (o = null   == =  (t = this._sdkModel)  ||  void 0   == =  t ? void 0 : t.childrenParts)  ||  void 0   == =  o ? void 0 : o.find((t => e.eId   == =  t.eId  &&  t.visible)) : null   == =  (n = null   == =  (i = this._sdkModel)  ||  void 0   == =  i ? void 0 : i.contents)  ||  void 0   == =  n ? void 0 : n.find((t => e.variationId   == =  t.eId.toString()  &&  e.seekId   == =  t.seekId  &&  t.visible)), r  ||  this.removeChild(e)
    }))
}
hasFaceMaterial(e) {

    if (!e) return H.Logger.console.assert(!1, "please input meshKey"),
    !1;
    if (-1   == =  e.indexOf("/")) return H.Logger.console.assert("dotMesh"   == =  e, "meshKey is not valid"),
    !1;
    const t = this.getFaceTagByMeshKey(e);
    return this.facematerialmap.has(t)
}
updateDefaultMaterial(e) {

    if (!e  ||  !e.dataModel.brepShells) return;
    const t = e.dataModel.brepShells;
    t.forEach((e => {

        if (!e.materials) return;
        let t;
        if ("string"  !=  typeof e.eId)
        for (const o of e.materials.keys())
        if (o  &&  ""  ! ==   o) {

            let t;
            for (const i of e.shells)
            if (t = i.getFaceByTag(o), t) break;
            const i = !t.tag.includes("s")  &&  t  &&  t.getSurface().getType()   == =  f.math.EN_GEO_ELEMENT_TYPE.EN_PLANE;
            !i  &&  this.setFaceDefaultMaterial(o, e.materials.get(o), i)
        } else t = e.materials.get(o), e.shells.forEach((e => {

        e.getFaces().forEach((e => {

            const o = this.facematerialmap.get(e.tag);
            if (o  &&  o instanceof HSCore.Material.Material  &&  new HSCore.Material.MaterialDecorator(o).getMaterials().materials[0].seekId   == =  t.seekId) return;
            const i = !e.tag.includes("s")  &&  e.getSurface().getType()   == =  f.math.EN_GEO_ELEMENT_TYPE.EN_PLANE;
            !i  &&  this.setFaceDefaultMaterial(e.tag, t, i)
        }))
}));
else {

    const o = e.eId.split("#");
    if (!o  ||  !o.length  ||  "0"  ! ==   o[0]) return;
    for (const o of e.materials.keys()) o  &&  ""  ! ==   o  ||  (t = e.materials.get(o), e.shells.forEach((o => {

        o.getFaces().forEach((o => {

            const i = D.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(t),
            n = o.tag.replace(e.eId + "/", "");
            this.setMaterialData(n, i), D.NCParametricModelMaterialDataUtil.isOldVersion(t)  &&  this._collectOldVerionMaterialData(n)
        }))
})))
}
})),
t.forEach((e => {

    if (!e.materials) return;
    let t;
    if ("string"  !=  typeof e.eId)
    for (const o of e.materials.keys())
    if (o  &&  ""  ! ==   o) {

        let t;
        for (const i of e.shells)
        if (t = i.getFaceByTag(o), t) break;
        const i = !t.tag.includes("s")  &&  t  &&  t.getSurface().getType()   == =  f.math.EN_GEO_ELEMENT_TYPE.EN_PLANE;
        i  &&  this.setFaceDefaultMaterial(o, e.materials.get(o), i)
    } else t = e.materials.get(o), e.shells.forEach((e => {

    e.getFaces().forEach((e => {

        const o = this.facematerialmap.get(e.tag);
        if (o  &&  o instanceof HSCore.Material.Material  &&  new HSCore.Material.MaterialDecorator(o).getMaterials().materials[0].seekId   == =  t.seekId) return;
        const i = !e.tag.includes("s")  &&  e.getSurface().getType()   == =  f.math.EN_GEO_ELEMENT_TYPE.EN_PLANE;
        i  &&  this.setFaceDefaultMaterial(e.tag, t, i)
    }))
}));
else {

    const o = e.eId.split("#");
    if (!o  ||  !o.length  ||  "0"  ! ==   o[0]) return;
    for (const o of e.materials.keys()) o  &&  ""  ! ==   o  ||  (t = e.materials.get(o), e.shells.forEach((o => {

        o.getFaces().forEach((o => {

            const i = D.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(t),
            n = o.tag.replace(e.eId + "/", "");
            this.setMaterialData(n, i), D.NCParametricModelMaterialDataUtil.isOldVersion(t)  &&  this._collectOldVerionMaterialData(n)
        }))
})))
}
}))
}
setHostFace(e) {

    this._hostFace = e,
    this._hostRoofFaceId = void 0
}
get hostFace() {

    return this._hostFace
}
setFaceDefaultMaterial(e, t, o = !0, i) {

    var n;
    if (e  &&  t)
    if (t.pats  &&  t.regions) {

        const o = new T.MixPaveApi,
        i = HSCore.Material.Material.create(HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL),
        n = o.loadMixPave(t).clone();
        i.mixpaint = new x.MixPaint,
        i.mixpaint.mixPave = n,
        this.facematerialmap.set(e, {

            material: i,
            name: i.name,
            tag: i.tag
        })
} else {

const o = null   == =  (n = this.defaultmaterialmap.get(e))  ||  void 0   == =  n ? void 0 : n.material;
if (o  &&  o.seekId   == =  t.seekId) {

    const e = HSCore.Util.NCParametricModelMaterial.getMaterialInfo(o);
    if (e.rotation  ! ==   t.rotation  ||  e.offsetX  ! ==   t.offsetX  ||  e.offsetY  ! ==   t.offsetY  ||  e.scaleX  ! ==   t.scaleX  ||  e.scaleY  ! ==   t.scaleY) return
}
const r = i  &&  (null  ==  i ? void 0 : i.seekId)   == =  t.seekId ? i : D.NCParametricModelMaterialDataUtil.toMaterialDataWithVersion(t);
this.setMaterialData(e, r),
D.NCParametricModelMaterialDataUtil.isOldVersion(t)  &&  this._collectOldVerionMaterialData(e)
}
}
_combineMaterialDataSingleGraphicsFace(e) {

    const t = this.getFaceTagByMeshKey(e.meshKey);
    this.isOldVersionMaterialData(t)  ||  c.ModelGraphicsHelper.getInstance().offsetFaceUVToLeftBottom(e),
    super._combineMaterialDataSingleGraphicsFace(e, t)
}
_collectOldVerionMaterialData(e) {

    this._defaultOldVersionMaterialDataSet  ||  (this._defaultOldVersionMaterialDataSet = new Set),
    this._defaultOldVersionMaterialDataSet.add(e)
}
isOldVersionMaterialData(e) {

    var t;
    return !!(null   == =  (t = this._defaultOldVersionMaterialDataSet)  ||  void 0   == =  t ? void 0 : t.has(e))
}
getMoldingBomData() {

    var e,
    t;
    return null   == =  (t = null   == =  (e = this._sdkModel)  ||  void 0   == =  e ? void 0 : e.moldings)  ||  void 0   == =  t ? void 0 : t.map((e => ({

        path: e.path
    })))
}
getConnectFloors(e = []) {

    const t = [],
    o = [];
    return this.getBottomFaces().forEach((e => e.worldRawPath2d.outer.forEach((e => o.push(e))))),
    this.getUniqueParent().getFaceQuery().forEach((i => {

        i instanceof v.Floor  &&  !e.includes(i)  &&  !t.includes(i)  &&  o.some((e => {

            const t = i.worldRawPath2d;
            return [t.outer].concat(t.holes).flat().some((t => [h.MathAlg.CurveCuvePositonType.OVERLAP, h.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP].includes(h.MathAlg.PositionJudge.curveCurveOverlap(t, e))))
        }))  &&  t.push(i)
})),
t
}
initMoldings(e, t) {

    const o = [];
    if (e  &&  e.length > 0)
    for (const i of e) {

        const e = t.dependentMetaDates.find((e => (null  ==  e ? void 0 : e.seekId)   == =  i.seekId)),
        n = this.generateParametricSelfMolding(i, e);
        o.push(n),
        this.addChild(n)
    }
this.getChildrenByType(y.NCustomizedModelMolding).forEach((e => {

    o.includes(e)  ||  this.removeChild(e)
}))
}
generateParametricSelfMolding(e, t) {

    const o = "parametricCeilingAddMolding-" + e.eId + "-" + this.id,
    i = e.material  ||  HSConstants.Constants.DEFAULT_CUSTOMIZEDMODEL_MATERIAL,
    n = b.MaterialData.create(i),
    r = this.getChildrenByType(y.NCustomizedModelMolding).find((e => e.moldingId   == =  o));
    if (r) return r.parameters = {

        seekId: t.seekId,
        profile: t.profile,
        previewProfile: t.profile,
        relyerId: this.id,
        profileHeight: e.profileHeight,
        profileWidth: e.profileWidth,
        flipHorizontal: e.flipX,
        flipVertical: e.flipY,
        flip: e.flip,
        offsetX: e.offsetX,
        offsetY: e.offsetY,
        pathCoedge3dsTags: e.path,
        faceTag: void 0,
        materialData: n,
        normalTexture: t.normalTexture,
        normalTextureHigh: t.normalTextureHigh,
        iconSmall: t.iconSmallURI,
        contentType: t.contentType.getTypeString(),
        coord: e.coord
    },
r.dirtyGeometry(),
r;
const a = new y.NCustomizedModelMolding,
s = {

    seekId: t.seekId,
    profile: t.profile,
    previewProfile: t.profile,
    relyerId: this.id,
    profileHeight: e.profileHeight,
    profileWidth: e.profileWidth,
    flipHorizontal: e.flipX,
    flipVertical: e.flipY,
    flip: e.flip,
    offsetX: e.offsetX,
    offsetY: e.offsetY,
    pathCoedge3dsTags: e.path,
    faceTag: void 0,
    materialData: n,
    normalTexture: t.normalTexture,
    normalTextureHigh: t.normalTextureHigh,
    iconSmall: t.iconSmallURI,
    contentType: t.contentType.getTypeString(),
    coord: e.coord
};
return a.init(Object.assign(Object.assign({
}, t), {

contentTypeStr: t.contentType.getTypeString()
}), s),
a.moldingId = o,
a
}
initChildrenContents() {

    var e,
    t;
    this.metaInfo  &&  (null   == =  (t = null   == =  (e = this._sdkModel)  ||  void 0   == =  e ? void 0 : e.contents)  ||  void 0   == =  t  ||  t.map(((e, t) => {

        var o;
        let i = this.getChildrenByType(M.Content).find((t => t.variationId   == =  e.eId.toString()  &&  e.seekId   == =  t.seekId));
        const n = null   == =  (o = this.metaInfo)  ||  void 0   == =  o ? void 0 : o.dependentMetaDates.find((t => (null  ==  t ? void 0 : t.seekId)   == =  e.seekId));
        return i  ||  (i = M.Content.create(n), i.initByMeta(n), i.variationId = e.eId.toString(), this.addChild(i)), i.x = e.position.x, i.y = e.position.y, i.z = e.position.z, i.XRotation = -e.rotation.x, i.YRotation = e.rotation.y, i.ZRotation = -e.rotation.z, i.XScale = 1, i.YScale = 1, i.ZScale = 1, i.dirtyPosition(), i
    })))
}
initChildrenParts() {

    var e,
    t;
    const o = new THREE.Vector3,
    i = new THREE.Quaternion,
    n = new THREE.Vector3,
    r = new THREE.Euler,
    a = new THREE.Matrix4;
    this.metaInfo  &&  (null   == =  (t = null   == =  (e = this._sdkModel)  ||  void 0   == =  e ? void 0 : e.childrenParts)  ||  void 0   == =  t  ||  t.map(((e, t) => {

        var s, l;
        let c = this.getChildrenByType(R).find((t => t.eId   == =  e.eId));
        const d = null   == =  (s = this.metaInfo)  ||  void 0   == =  s ? void 0 : s.subpartMetaDates.find((t => (null  ==  t ? void 0 : t.seekId)   == =  e.seekId)),
        h = null   == =  (l = this.metaInfo)  ||  void 0   == =  l ? void 0 : l.subpartInfos.get(e.seekId);
        return c  ||  (c = R.create(d), this.addChild(c), c.initByMeta(d), c.buildOpening(d, h), c.eId = e.eId), c.metadata.seekId  ! ==   e.seekId  &&  (c.initByMeta(d), c.buildOpening(d, h)), a.fromArray(e.matrix.toArray()).decompose(o, i, n), r.setFromQuaternion(i, "YZX"), c.x = o.x, c.y = o.y, c.z = o.z, c.XRotation = -THREE.Math.radToDeg(r.x), c.YRotation = THREE.Math.radToDeg(r.y), c.ZRotation = -THREE.Math.radToDeg(r.z), c.XScale = 1, c.YScale = 1, c.ZScale = 1, c.setWallPara(e.params), c.dirtyPosition(), c
    })))
}
buildTopProjection() {

    var e,
    t,
    o,
    i,
    n,
    r,
    a,
    s,
    l,
    c,
    d,
    u,
    g,
    p,
    m;
    const y = {
    };
this._topProjection = y;
const _ = this.getSDKModel();
if (!_) return y;
if (this._host instanceof O.NCustomizedParametricRoof  &&  this._hostRoofFaceId) {

    const n = this.bottomProfile,
    r = new f.math.Loop(n[0]);
    return y.innerLoops = [r],
    y.dimensionInfos = null   == =  (t = null   == =  (e = this._data)  ||  void 0   == =  e ? void 0 : e.demension)  ||  void 0   == =  t ? void 0 : t.lines,
    y.gripInfos = null   == =  (i = null   == =  (o = this._data)  ||  void 0   == =  o ? void 0 : o.demension)  ||  void 0   == =  i ? void 0 : i.points,
    y
}
const C = _.svgInfo;
if (null   == =  (n = this._data)  ||  void 0   == =  n ? void 0 : n.view2d) {

    const e = [];
    y.innerLoops = [],
    y.lines = [],
    null   == =  (r = this._data)  ||  void 0   == =  r  ||  r.view2d.forEach((t => {

        var o;
        const i = t.geo;
        i instanceof f.math.Loop ? (e.push(i), null   == =  (o = y.innerLoops)  ||  void 0   == =  o  ||  o.push(i)) : Array.isArray(i) ? (e.push(...i), i.forEach((e => {

            var t;
            null   == =  (t = y.innerLoops)  ||  void 0   == =  t  ||  t.push(...e.getLoops())
        }))) : i instanceof f.math.Curve2d  &&  y.lines.push(i)
}));
const t = f.math.MathAlg.Bool2d.boolOperate(e, [], h.MathAlg.Bool2dType.union);
y.outerLoops = t[0].getLoops()
} else if (this._union  &&  this._union.length > 0  &&  !this.contentType.isTypeOf("inner bay window")) {

y.innerLoops = null   == =  (a = C.loop)  ||  void 0   == =  a ? void 0 : a.loops.map((e => e.clone().scale(.001))),
y.innerPath = y.innerLoops.map((e => e.toPath())),
y.wallCurves = null   == =  (s = C.walls)  ||  void 0   == =  s ? void 0 : s.map((e => e.clone().scale(.001))),
y.walls = null   == =  (l = y.wallCurves)  ||  void 0   == =  l ? void 0 : l.map((e => e.toPath()));
const e = h.Plane.XOY();
y.glass = null   == =  (c = _.childrenParts)  ||  void 0   == =  c ? void 0 : c.map((t => {

    const o = {

        outer: [],
        middleLine: [],
        outerLoop: new f.math.Loop,
        middleCurves: []
    },
i = [],
n = t.path.map((t => e.getCurve2d(t.cv))),
r = t.path[0].w / 6,
a = h.MathAlg.Offset.offsetCurve2dList(n, 3 * r);
a.curveList.forEach((e => {

    i.push(e)
}));
const s = a.curveList[0].getStartPt(),
l = a.curveList[a.curveList.length - 1].getEndPt(),
c = h.MathAlg.Offset.offsetCurve2dList(n, 3 * -r),
d = c.curveList[0].getStartPt(),
u = c.curveList[c.curveList.length - 1].getEndPt();
i.push(new f.math.Line2d(l, u)), c.curveList.reverse().forEach((e => {

    i.push(e.reversed())
})), i.push(new f.math.Line2d(d, s)), o.outerLoop = new f.math.Loop(i), o.outer = o.outerLoop.toPath();
const g = h.MathAlg.Offset.offsetCurve2dList(n, r),
p = [];
g.curveList.forEach((e => {

    p.push(...e.discrete())
})), o.middleLine.push(p), o.middleCurves.push(g.curveList);
const m = [],
y = h.MathAlg.Offset.offsetCurve2dList(n, -r);
return y.curveList.forEach((e => {

    m.push(...e.discrete())
})), o.middleLine.push(m), o.middleCurves.push(y.curveList), o
}));
const t = [];
y.innerLoops  &&  t.push(...y.innerLoops),
y.wallCurves  &&  t.push(...y.wallCurves),
y.glass  &&  y.glass.forEach((e => {

    t.push(e.outerLoop)
}));
const o = f.math.MathAlg.Bool2d.boolOperate(t, [], h.MathAlg.Bool2dType.union);
o.length > 0 ? (y.outerLoops = o[0].getLoops(), y.outerPath = y.outerLoops.map((e => e.getAllPoints()))) : (y.outerPath = y.innerPath, y.outerLoops = y.innerLoops)
} else {

const t = this.getHole2D();
if (0   == =  t.length) return;
y.innerLoops = t.map((e => e.getLoops()[0])),
this.contentType.isTypeOf("inner bay window")  &&  (null   == =  (d = C.loop)  ||  void 0   == =  d  ||  d.loops.forEach((e => {

    var t;
    null   == =  (t = y.innerLoops)  ||  void 0   == =  t  ||  t.push(e.clone().scale(.001))
}))),
y.outerLoops = y.innerLoops,
y.outerPath = t.map((e => e.getLoops()[0].toPath())),
y.innerPath = y.outerPath;
const o = (new f.math.Matrix3).fromArray(this.get2DMatrix().toArray()).inversed(),
i = this.relatedWalls.map((e => e.jointCurve.transformed(o)));
try {

    const e = f.math.MathAlg.BoolOperate2d.polylineIntersect(new h.PolyCurve(i), t, !1),
    o = 0   == =  this.relatedWalls.length ? 40 : this.relatedWalls[0].width / 6;
    y.glass = e.map(((e, t) => {

        const i = h.MathAlg.Offset.offsetCurve2dList(e.getAllCurves(), o),
        n = h.MathAlg.Offset.offsetCurve2dList(e.getAllCurves(), -o),
        r = [];
        i.curveList.forEach((e => {

            r.push(...e.discrete())
        }));
    const a = [];
    return n.curveList.forEach((e => {

        a.push(...e.discrete())
    })), {

    outer: y.outerPath[t],
    outerLoop: y.outerLoops[t],
    middleLine: [r, a],
    middleCurves: [i.curveList, n.curveList]
}
}))
} catch (e) {

H.Logger.console.error("topview几何库算法bug"),
H.Logger.console.log(e)
}
}
return y.dimensionInfos = null   == =  (g = null   == =  (u = this._data)  ||  void 0   == =  u ? void 0 : u.demension)  ||  void 0   == =  g ? void 0 : g.lines,
y.gripInfos = null   == =  (m = null   == =  (p = this._data)  ||  void 0   == =  p ? void 0 : p.demension)  ||  void 0   == =  m ? void 0 : m.points,
y
}
getHole2D() {

    var e;
    if (!this._diff) return [];
    if (!PolygontoolLibWrapper) return assert(!1, "The collision detection expected PolygontoolLibWrapper library.", "HSCore.Model"),
    [];
    const t = PolygontoolLibWrapper,
    o = this._diff.map((e => {

        const o = e.map((e => {

            var t;
            const o = [new h.Loop(e.path.outer)];
            if (e.path.holes) {

                const i = null   == =  (t = e.path.holes)  ||  void 0   == =  t ? void 0 : t.map((e => new h.Loop(e)));
                o.push(...i)
            }
        const i = new h.Polygon(o),
        n = f.brep.alg.BodyBuilder.extrude(e.surface.getCoord(), i, e.surface.getNorm(), e.start, e.end, !1);
        return f.brep.alg.BRepCalculateProject.body(n, h.Coordinate3.XOY())
    }));
if (o.length < 1) return [];
let i = [o[0].getLoops().map((e => e.getAllCurves()))];
for (let e = 1; e < o.length; ++e) {

    const n = o[e].getLoops().map((e => e.getAllCurves())),
    r = [];
    i.forEach((e => e.forEach((e => r.push(e))))), i = t.intersect(r, n)
}
return i
}));
if (o) {

    const i = [];
    let n;
    if (o.forEach((e => e.forEach((e => e.forEach((e => i.push(e))))))), !this._defaultWallPath) return [];
    n = null   == =  (e = this._defaultWallPath)  ||  void 0   == =  e ? void 0 : e.getLoops().map((e => e.getAllCurves()));
    const r = t.intersect(n, i).map((e => new h.Polygon(e.map((e => new h.Loop(e))))));
    if (0   == =  r.length  &&  this.relatedWalls.length > 0) {

        const e = (new f.math.Matrix3).fromArray(this.get2DMatrix().toArray()).inversed();
        return n = this.relatedWalls.map((t => t.path.map((t => t.transformed(e))))),
        t.intersect(n, i).map((e => new h.Polygon(e.map((e => new h.Loop(e))))))
    }
return r
}
return []
}
mirror(e) {

    const t = e.transLen;
    e.type   == =  S.MirrorType.Horizontal ? (this.ZRotation = -this.ZRotation, this.x = t - this.x) : (this.ZRotation = 180 - this.ZRotation, this.y = t - this.y),
    this.dirtyPosition(),
    this.rebuildOpening()
}
translate(e) {

    this.x  +=  e.x,
    this.y  +=  e.y,
    this.z  +=  e.z,
    this.dirtyPosition(),
    this.rebuildOpening()
}
updateRotationAndPosOnRoof(e, t, o) {

    L.OpeningUtil.updateRoofOpeningRotationAndPos(e, t, this, o),
    this.dirtyGeometry()
}
getIO() {

    return F.instance()
}
}
i([(0, C.EntityField)()], R.prototype, "wallParam", void 0),
i([(0, C.EntityField)()], R.prototype, "storeProperty", void 0),
i([(0, C.EntityField)()], R.prototype, "isSplitFace", void 0),
i([(0, C.EntityField)()], R.prototype, "aFaceMaterialSwitch", void 0),
i([(0, C.EntityField)()], R.prototype, "bFaceMaterialSwitch", void 0),
i([(0, C.EntityField)()], R.prototype, "_topProjection", void 0),
i([(0, C.EntityField)()], R.prototype, "_data", void 0),
i([(0, C.EntityField)()], R.prototype, "_sdkModel", void 0),
i([(0, C.EntityField)()], R.prototype, "_defaultWallPath", void 0),
i([(0, C.EntityField)()], R.prototype, "_diff", void 0),
i([(0, C.EntityField)()], R.prototype, "_union", void 0),
i([(0, C.EntityField)()], R.prototype, "propertyTree", void 0),
i([(0, C.EntityField)()], R.prototype, "_graphicsData", void 0),
i([(0, C.EntityField)()], R.prototype, "_hostFace", void 0),
i([(0, C.EntityField)()], R.prototype, "_hostRoofFaceId", void 0),
i([(0, C.EntityField)()], R.prototype, "_breps", void 0),
i([(0, C.EntityField)()], R.prototype, "relatedWalls", void 0),
i([(0, C.EntityField)()], R.prototype, "_childrenParts", void 0),
i([(0, C.EntityField)()], R.prototype, "_boundingBox3D", void 0),
t.ParametricOpening = R,
d.Entity.registerClass(HSConstants.ModelClass.ParametricOpening, R)
}
