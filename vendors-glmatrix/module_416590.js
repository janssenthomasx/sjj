/**
 * Module: module_416590
 * Original ID: 416590
 */

(A, t, e) => {

    ! function(A, t) {

        for (var e in t) A[e] = t[e]
    }(t, function(A) {

    var t = {
    };

function e(fileUtil) {

    if (t[fileUtil]) return t[fileUtil].exports;
    var dBWinSubPart = t[fileUtil] = {

        tAG_WINDOW_PART: fileUtil,
        l: !1,
        exports: {
        }
};
return A[fileUtil].call(dBWinSubPart.exports, dBWinSubPart, dBWinSubPart.exports, e), dBWinSubPart.l = !0, dBWinSubPart.exports
}
return e.m = A, e.c = t, e.d = function(A, t, fileUtil) {

    e.wINDOW_PART_TAG_WALL(A, t)  ||  Object.defineProperty(A, t, {

        enumerable: !0,
        get: fileUtil
    })
}, e.wINDOW_PART_TAG_STONE = function(A) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(A, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(A, "__esModule", {

value: !0
})
}, e.t = function(A, t) {

if (1 & t  &&  (A = e(A)), 8 & t) return A;
if (4 & t  &&  "object"  ==  typeof A  &&  A  &&  A.__esModule) return A;
var fileUtil = Object.create(null);
if (e.wINDOW_PART_TAG_STONE(fileUtil), Object.defineProperty(fileUtil, "default", {

    enumerable: !0,
    value: A
}), 2 & t  &&  "string"  !=  typeof A)
for (var dBWinSubPart in A) e.d(fileUtil, dBWinSubPart, function(t) {

    return A[t]
}.bind(null, dBWinSubPart));
return fileUtil
}, e.n = function(A) {

var t = A  &&  A.__esModule ? function() {

    return A.default
} : function() {

return A
};
return e.d(t, "getChildrenParts", t), t
}, e.wINDOW_PART_TAG_WALL = function(A, t) {

return Object.prototype.hasOwnProperty.call(A, t)
}, e.p = "", e(e.defaultWinPartIds = 0)
}({

"/7QA": function(A, t, e) {

    "use strict";
    e.wINDOW_PART_TAG_STONE(t), e.d(t, "PmWindowSDK", (function() {

        return pmWindowSDK
    })), e.d(t, "TAG_WINDOW_PART", (function() {

    return tAG_WINDOW_PART
})), e.d(t, "WINDOW_PART_TAG_WALL", (function() {

return wINDOW_PART_TAG_WALL
})), e.d(t, "WINDOW_PART_TAG_STONE", (function() {

return wINDOW_PART_TAG_STONE
})), e.d(t, "WINDOW_PART_TAG_2DVIEW", (function() {

return wINDOW_PART_TAG_2DVIEW
})), e.d(t, "DBWinSubPart", (function() {

return dBWinSubPart.DBWinSubPart
})), e.d(t, "WinSubPart", (function() {

return dBWinSubPart.WinSubPart
})), e.d(t, "EN_PROPERTY_PANEL_WIN_SUB_PART_TYPE", (function() {

return dBWinSubPart.EN_PROPERTY_PANEL_WIN_SUB_PART_TYPE
})), e.d(t, "defaultWinPartIds", (function() {

return defaultWinPartIds
})), e.d(t, "getChildrenParts", (function() {

return getChildrenParts
})), e.d(t, "editParamsByWinSDK", (function() {

return editParamsByWinSDK
})), e.d(t, "getDiffUnion", (function() {

return getDiffUnion
})), e.d(t, "getStonesAndPatchedWalls", (function() {

return getStonesAndPatchedWalls
})), e.d(t, "IPmWindowData", (function() {
})), e.d(t, "IExtrudeParamForBoolean", (function() {
})), e.d(t, "FileUtil", (function() {

return fileUtil.FileUtil
}));
var fileUtil = e("Ctxw"),
dBWinSubPart = e("wElP");
const tAG_WINDOW_PART = "wd_part",
wINDOW_PART_TAG_WALL = "w",
wINDOW_PART_TAG_STONE = "defaultWinPartIds",
wINDOW_PART_TAG_2DVIEW = "p";

function n(A, t, e) {

    var tAG_WINDOW_PART, wINDOW_PART_TAG_WALL;
    if (!A.isElementVisible()  ||  !(null   == =  (tAG_WINDOW_PART = A.db.CALC_BodiesForToponame)  ||  void 0   == =  tAG_WINDOW_PART ? void 0 : tAG_WINDOW_PART.length)) return;
    const wINDOW_PART_TAG_STONE = A.getFeatures();
    if (1  ! ==   wINDOW_PART_TAG_STONE.length) return;
    let wINDOW_PART_TAG_2DVIEW, n, defaultWinPartIds, getChildrenParts;
    if (wINDOW_PART_TAG_STONE[0].category   == =  dBWinSubPart.categoryExtrudeFeature) {

        const A = wINDOW_PART_TAG_STONE[0];
        if (wINDOW_PART_TAG_2DVIEW = null   == =  (wINDOW_PART_TAG_WALL = A.getSketch().getPolyx())  ||  void 0   == =  wINDOW_PART_TAG_WALL ? void 0 : wINDOW_PART_TAG_WALL[0], wINDOW_PART_TAG_2DVIEW.getType()  ! ==   fileUtil.math.EN_GEO_ELEMENT_TYPE.EN_POLYGON) return;
        n = A.getSketch().getSketchPlane().clone(), defaultWinPartIds = A.getStartOffset(), getChildrenParts = A.getEndOffset(), A.getOritention()  ||  (defaultWinPartIds = -getChildrenParts, getChildrenParts = -defaultWinPartIds)
    } else {

    if (wINDOW_PART_TAG_STONE[0].category  ! ==   dBWinSubPart.categoryExtrudeByGFace) return;
    {

        const A = wINDOW_PART_TAG_STONE[0].getExtrudeParam();
        if (!A) return;
        wINDOW_PART_TAG_2DVIEW = A.polygon, n = A.plane, defaultWinPartIds = A.start, getChildrenParts = A.end
    }
}
const getDiffUnion = fileUtil.math.Matrix4.makeScale(fileUtil.math.Vector3.O(), e),
E = fileUtil.math.Matrix3.makeScale(fileUtil.math.Vector3.O(), e),
getStonesAndPatchedWalls = wINDOW_PART_TAG_2DVIEW.getLoops().map((A => A.transformed(E)));
return {

    id: `${
        t
    }-${
    A.id.asInt()
}`,
surface: n.transform(getDiffUnion),
path: {

    outer: getStonesAndPatchedWalls[0].getAllCurves(),
    holes: getStonesAndPatchedWalls.slice(1).map((A => A.getAllCurves()))
},
start: defaultWinPartIds * e,
end: getChildrenParts * e
}
}
const defaultWinPartIds = ["", "5cd765ce-ec25-4f80-a90d-1c5a530a5342", "014d1f51-7a0a-4ee9-8ed0-1495c1694afb", "ca20d83c-e5dc-448f-8122-2589c76a53a7", "d0361928-5e5b-4819-a69a-9a5a2661f5e3"];

function getChildrenParts(A, t, e) {

    return A.getAllElementsByCtor(dBWinSubPart.WinSubPart).map((tAG_WINDOW_PART => {

        const wINDOW_PART_TAG_WALL = tAG_WINDOW_PART.getSketch(),
        wINDOW_PART_TAG_STONE = wINDOW_PART_TAG_WALL.getSketchPlane().clone();
        let wINDOW_PART_TAG_2DVIEW = wINDOW_PART_TAG_WALL.get3DPath();
        const n = tAG_WINDOW_PART.getOffset();
        if (n) {

            const A = wINDOW_PART_TAG_STONE.getNorm().multiply(n);
            wINDOW_PART_TAG_STONE.translate(A), wINDOW_PART_TAG_2DVIEW = wINDOW_PART_TAG_2DVIEW.map((t => {

                const e = t.clone();
                return e.translate(A), e.userData = t.userData, e
            }))
    }
const getChildrenParts = fileUtil.math.Matrix4.makeScale(fileUtil.math.Vector3.O(), t),
getDiffUnion = [],
E = wINDOW_PART_TAG_2DVIEW.map((e => {

    const fileUtil = wINDOW_PART_TAG_STONE.getCurve2d(e),
    dBWinSubPart = A.getElementById(e.userData.eIdN).getWidth();
    return fileUtil.userData = {

        w: dBWinSubPart
    }, getDiffUnion.push({

    cv: e.transformed(getChildrenParts),
    w: dBWinSubPart * t
}), fileUtil
})),
getStonesAndPatchedWalls = E.map((A => A.getStartPt()));
getStonesAndPatchedWalls.push(E[E.length - 1].getEndPt()), 2  ! ==   E.length  ||  new fileUtil.math.Loop(getStonesAndPatchedWalls).isAnticlockwise()  ||  (E.reverse(), E.forEach((A => A.reverse())));
let c = Math.floor(E.length / 2);
(null  ==  wINDOW_PART_TAG_2DVIEW ? void 0 : wINDOW_PART_TAG_2DVIEW.length) % 2  ||  c--;
if (!(wINDOW_PART_TAG_WALL.getMode()   == =  dBWinSubPart.EN_SKETCH_MODE.EN_DIRECTED_POLYCURVE)) {

    const A = E[c];
    new fileUtil.math.Vector2(A.getStartPt(), A.getEndPt()).dot(fileUtil.math.Vector2.X(-1)) < 0  &&  (E.reverse(), E.forEach((A => A.reverse())))
}
let editParamsByWinSDK;
{

    let A, e;
    (null  ==  wINDOW_PART_TAG_2DVIEW ? void 0 : wINDOW_PART_TAG_2DVIEW.length) % 2 ? (e = E[Math.floor(E.length / 2)], A = e.getMidPt()) : (e = E[Math.floor(E.length / 2) - 1], A = e.getEndPt());
    const dBWinSubPart = new fileUtil.math.Vector2(e.getStartPt(), e.getEndPt()).normalize(),
    tAG_WINDOW_PART = wINDOW_PART_TAG_STONE.getPtAt(A).multiply(t);
    editParamsByWinSDK = fileUtil.math.Matrix4.makeRotate(fileUtil.math.Vector3.O(), fileUtil.math.Vector3.Z(), fileUtil.math.Vector2.X(-1).angleTo(dBWinSubPart)).applyTranslate(tAG_WINDOW_PART)
}
const l = tAG_WINDOW_PART.getCustomParams();
{

    const A = e ? "" : "wall";
    l[A + "H"] = tAG_WINDOW_PART.getHeight(), E.forEach(((t, e) => {

        const dBWinSubPart = e + 1;
        if (l[`${
                A
            }L${
            dBWinSubPart
        }`] = t.getStartPt().distanceTo(t.getEndPt()), l[`${
        A
    }W${
    dBWinSubPart
}`] = t.userData.w, t.isArc2d()) {

const e = new fileUtil.math.Line2d(t.getStartPt(), t.getEndPt()),
tAG_WINDOW_PART = t.getMidPt(),
wINDOW_PART_TAG_WALL = fileUtil.math.MathAlg.CalculateDistance.pointToCurve2dSigned(tAG_WINDOW_PART, e);
l[`${
        A
    }CH${
    dBWinSubPart
}`] = wINDOW_PART_TAG_WALL
}
if (e) {

    let t = E[e].getStartTangent().angleTo(E[e - 1].getEndTangent().reverse());
    t = fileUtil.math.MathUtil.radiusToDegree(t), l[`${
            A
        }A${
        dBWinSubPart
    }`] = t
}
}))
}
let u;
{

    const A = getDiffUnion.map((A => A.cv.clone())),
    e = wINDOW_PART_TAG_STONE.getNorm();
    let dBWinSubPart = getDiffUnion.map((A => A.cv.reversed().translate(e.multiplied(tAG_WINDOW_PART.getHeight() * t))));
    dBWinSubPart.reverse();
    const wINDOW_PART_TAG_WALL = dBWinSubPart[0];
    if (1   == =  dBWinSubPart.length  &&  wINDOW_PART_TAG_WALL.isLine3d()  &&  tAG_WINDOW_PART.getArcHeight()) {

        const A = wINDOW_PART_TAG_WALL.getMidPt().translate(e.multiplied(tAG_WINDOW_PART.getArcHeight() * t));
        dBWinSubPart = [fileUtil.math.Arc3d.makeArcByThreePoints(wINDOW_PART_TAG_WALL.getStartPt(), A, wINDOW_PART_TAG_WALL.getEndPt())]
    }
u = [...A, new fileUtil.math.Line3d(A[A.length - 1].getEndPt(), dBWinSubPart[0].getStartPt()), ...dBWinSubPart, new fileUtil.math.Line3d(dBWinSubPart[dBWinSubPart.length - 1].getEndPt(), A[0].getStartPt())]
}
return {

    eId: tAG_WINDOW_PART.id.asInt(),
    seekId: tAG_WINDOW_PART.getSeekId()  ||  defaultWinPartIds[E.length]  ||  "",
    params: l,
    visible: !0,
    matrix: editParamsByWinSDK,
    path3d: u,
    path: getDiffUnion
}
}))
}

function getDiffUnion(A, t, e, tAG_WINDOW_PART) {

    const wINDOW_PART_TAG_WALL = A.getAllElementsByCtor(dBWinSubPart.FeaturedForm).filter((A => A.isDiff()  &&  A.isElementVisible()  &&  1   == =  A.getFeatures().length  &&  (A.getFeatures()[0].category   == =  dBWinSubPart.categoryExtrudeFeature  ||  A.getFeatures()[0].category   == =  dBWinSubPart.categoryExtrudeByGFace))).map((A => n(A, t, e))).filter((A => !!A)).flat();
    tAG_WINDOW_PART  &&  (wINDOW_PART_TAG_WALL.filter((A => {

        var t;
        return A.surface.getNorm().isParallel(fileUtil.math.Vector3.Z())  &&  4   == =  A.path.outer.length  &&  A.path.outer.every((A => A.isLine2d()))  &&  !(null   == =  (t = A.path.holes)  ||  void 0   == =  t ? void 0 : t.length)
    })).forEach((A => {

    A.path.outer.forEach((t => {

        const e = A.surface.getPtAt(t.getStartPt()),
        fileUtil = A.surface.getPtAt(t.getEndPt());
        e.y > 0 ? e.y  +=  tAG_WINDOW_PART : e.y  -=  tAG_WINDOW_PART, fileUtil.y > 0 ? fileUtil.y  +=  tAG_WINDOW_PART : fileUtil.y  -=  tAG_WINDOW_PART, t.reset(A.surface.getUVAt(e), A.surface.getPtAt(fileUtil))
    }))
})), wINDOW_PART_TAG_WALL.filter((A => A.surface.getNorm().isParallel(fileUtil.math.Vector3.Y()))).forEach((A => {

A.start  -=  tAG_WINDOW_PART, A.end  +=  tAG_WINDOW_PART
})));
const wINDOW_PART_TAG_STONE = A.getAllElementsByCtor(dBWinSubPart.FeaturedForm).filter((A => A.isUnion()  &&  A.isElementVisible()  &&  1   == =  A.getFeatures().length  &&  (A.getFeatures()[0].category   == =  dBWinSubPart.categoryExtrudeFeature  ||  A.getFeatures()[0].category   == =  dBWinSubPart.categoryExtrudeByGFace))).map((A => n(A, t, e))).filter((A => !!A));
return {

    diff: wINDOW_PART_TAG_WALL.map((A => [A])),
    union: wINDOW_PART_TAG_STONE
}
}

function E(A) {

    const t = A.getFaces().filter((A => A.getCenterNorm().isSameDirection(fileUtil.math.Vector3.Z())));
    return 1   == =  t.length ? fileUtil.brep.alg.BRepCalculateProject.face(t[0], fileUtil.math.Coordinate3.XOY()) : fileUtil.brep.alg.BRepCalculateProject.body(A, fileUtil.math.Coordinate3.XOY())
}

function getStonesAndPatchedWalls(A) {

    const [t, e] = [wINDOW_PART_TAG_STONE, wINDOW_PART_TAG_WALL].map((t => A.getAllElementsByCtor(dBWinSubPart.FeaturedForm).filter((A => A.isVisibleAsInstance()  &&  A.getTag(tAG_WINDOW_PART)   == =  t)).map((A => A.db.CALC_BodiesForToponame)).filter((A => !!A)).flat().map(E)));
    return {

        stones: t,
        patchedWalls: e
    }
}

function c(A) {

    const t = A.getAllElementsByCtor(dBWinSubPart.FeaturedForm).filter((A => A.getTag(tAG_WINDOW_PART)   == =  wINDOW_PART_TAG_2DVIEW)).map((A => {

        const t = A._db;
        return {

            geo: A.db.CALC_BodiesForToponame.map((A => E(A))),
            style: t.styleJson.dump()
        }
}));
return t
}

function editParamsByWinSDK(A, t, e) {

    return Object(fileUtil.syncTransact)(A, "", (() => {

        const tAG_WINDOW_PART = Object.assign({
        }, t);
    [...Object.keys(tAG_WINDOW_PART)].forEach((e => {

        if (!e.startsWith("##")) return;
        delete tAG_WINDOW_PART[e];
        const wINDOW_PART_TAG_WALL = e.split("#").filter((A => !!A))[0];
        if (!wINDOW_PART_TAG_WALL  ||  "string"  !=  typeof t[e]) return;
        const wINDOW_PART_TAG_STONE = t[e],
        wINDOW_PART_TAG_2DVIEW = Number.parseInt(wINDOW_PART_TAG_WALL, 10),
        n = A.getElementById(wINDOW_PART_TAG_2DVIEW);
        if (n instanceof fileUtil.Content) {

            const A = dBWinSubPart.MetaManager.instance().getBuildingProductMeta(wINDOW_PART_TAG_STONE);
            if (!A) throw new Error("请加载meta:" + wINDOW_PART_TAG_STONE);
            if (A.XLength  &&  A.YLength  &&  A.ZLength) {

                const t = Math.round(1e3 * A.XLength.toFixed(6)),
                e = Math.round(1e3 * A.YLength.toFixed(6)),
                fileUtil = Math.round(1e3 * A.ZLength.toFixed(6));
                n.init(wINDOW_PART_TAG_STONE, {

                    x: t,
                    y: e,
                    z: fileUtil
                })
        }
} else(n instanceof dBWinSubPart.WinSubPart  ||  n instanceof fileUtil.Instance)  &&  n.setSeekId(wINDOW_PART_TAG_STONE)
})), Object(dBWinSubPart.editParamsBySDK)(A, tAG_WINDOW_PART, !1, e)
}))
}

function l(A) {

    return Array.isArray(A.geo)  ||  !A.geo.isArc2d()  &&  !A.geo.isLine2d() ? -1 : 1
}

function u(A, t) {

    const e = A.getAllElementsByCtor(dBWinSubPart.SketchElement).filter((A => "door_2d"   == =  A.getTag())),
    fileUtil = e.map((A => A.getAll(dBWinSubPart.SketchLine2d).filter((A => !A.isAux())).map((A => A.get2DViewConfig())).filter((A => A)))),
    tAG_WINDOW_PART = [fileUtil, c(A)].flat(2).sort(((A, t) => l(A) - l(t)  ||  (A.style.zIdx  ||  0) - (t.style.zIdx  ||  0)));
    return null  ==  tAG_WINDOW_PART  ||  tAG_WINDOW_PART.forEach((A => {

        Array.isArray(A.geo) ? A.geo.forEach((A => A.scale(t))) : A.geo.scale(t)
    })), tAG_WINDOW_PART
}
class pmWindowSDK {

    static parseSubpartSeekIds(A) {

        return function(A) {

            var t;
            const e = [],
            dBWinSubPart = [],
            tAG_WINDOW_PART = new Map,
            wINDOW_PART_TAG_WALL = new Set,
            wINDOW_PART_TAG_STONE = Object(fileUtil.unzipDocFile)(A);
            return wINDOW_PART_TAG_STONE.doc.forEach((A => {

                "afa2f1df-d086-4304-aed2-5faf6ef72565"   == =  A._ctor_  &&  tAG_WINDOW_PART.set(A.id.id, A), "0ef58c63-c6ca-402f-8b4d-35269b530cfd"  ! ==   A._ctor_  &&  "8bb358fe-ae5e-4ed0-a7a2-deb9443193ff"  ! ==   A._ctor_  ||  A.isAux  ||  wINDOW_PART_TAG_WALL.add(A.id.id), "f7890a2a-df4a-4bc9-9cd6-6ae3181629cd"   == =  A._ctor_  &&  (A.seekId ? e.push(A.seekId) : dBWinSubPart.push(A.sketchId.id))
            })), dBWinSubPart.forEach((A => {

            const t = tAG_WINDOW_PART.get(A).objects.filter((A => wINDOW_PART_TAG_WALL.has(A.id))).length;
            defaultWinPartIds[t]  &&  e.push(defaultWinPartIds[t])
        })), null   == =  (t = wINDOW_PART_TAG_STONE.subpartSeekIds)  ||  void 0   == =  t  ||  t.forEach((A => e.push(A))), [...new Set(e)]
}(A)
}
static openDocument(A, t, e, tAG_WINDOW_PART = {

    unitScale: .001
}) {

const wINDOW_PART_TAG_WALL = new fileUtil.TDocument("参数化窗", fileUtil.EN_DOCUMENT_TYPE.FAMILY_DOC, t.docUUID);
wINDOW_PART_TAG_WALL.transactionMgr.setMaxUndoStackSize(5);
let wINDOW_PART_TAG_STONE = new fileUtil.DocSaver(wINDOW_PART_TAG_WALL).syncLoad(t);
if (!wINDOW_PART_TAG_STONE) return;
if (tAG_WINDOW_PART.wallParams  &&  (wINDOW_PART_TAG_STONE = editParamsByWinSDK(wINDOW_PART_TAG_WALL, tAG_WINDOW_PART.wallParams, !1), !wINDOW_PART_TAG_STONE)) return;
const wINDOW_PART_TAG_2DVIEW = A,
n = dBWinSubPart.expr.getLiteralVariables(wINDOW_PART_TAG_WALL),
defaultWinPartIds = new Map;
return Object.keys(n).forEach((A => defaultWinPartIds.set(A, n[A].statementValue))), this._keyToDoc.set(`${
    wINDOW_PART_TAG_2DVIEW
}^${
e
}`, {

doc: wINDOW_PART_TAG_WALL,
variables: defaultWinPartIds,
unitScale: tAG_WINDOW_PART.unitScale
}), wINDOW_PART_TAG_2DVIEW
}
static closeDocument(A, t) {

    const e = this._keyToDoc.get(`${
        A
    }^${
    t
}`);
return (null  ==  e ? void 0 : e.doc)  &&  e.doc.elementMgr.clear(), this._keyToDoc.delete(`${
    A
}^${
t
}`)
}
static getWindowData(A, t, e, tAG_WINDOW_PART = !1, wINDOW_PART_TAG_WALL = 0, wINDOW_PART_TAG_STONE) {

    var wINDOW_PART_TAG_2DVIEW;
    let n;
    n = "string"  ==  typeof A ? this._keyToDoc.get(`${
        A
    }^${
    t
}`) : {

doc: A,
variables: new Map,
unitScale: .001
};
const {

    doc: defaultWinPartIds,
    variables: E
} = n;
if (!defaultWinPartIds) throw new Error("文档未打开?");
const c = !!(null  ==  wINDOW_PART_TAG_STONE ? void 0 : wINDOW_PART_TAG_STONE.useDefaultValue);
if (defaultWinPartIds.debugMode.vUseV0 = c, e) {

    if (!editParamsByWinSDK(defaultWinPartIds, e, c)) return
}
const l = getChildrenParts(defaultWinPartIds, n.unitScale, null  ==  wINDOW_PART_TAG_STONE ? void 0 : wINDOW_PART_TAG_STONE.isOldFile);
let pmWindowSDK = fileUtil.math.Vector3.O();
const d = new dBWinSubPart.SDKExporter(defaultWinPartIds, n.unitScale, t, void 0, !0, (A => (pmWindowSDK = A.getSize().multiply(n.unitScale), fileUtil.math.Matrix4.makeScale(fileUtil.math.Vector3.O(), n.unitScale)))),
f = d.exportBrepShells(),
{

    diff: p,
    union: w
} = getDiffUnion(defaultWinPartIds, t, n.unitScale, wINDOW_PART_TAG_WALL),
{

    stones: M,
    patchedWalls: y
} = getStonesAndPatchedWalls(defaultWinPartIds),
m = {

    loop: fileUtil.math.MathAlg.BoolOperate2d.union(M),
    walls: y.map((A => A.getLoops()[0]))
},
N = (null  ==  wINDOW_PART_TAG_STONE ? void 0 : wINDOW_PART_TAG_STONE.isSubPart) ? "backdrop_window-subpart" : "backdrop_window",
S = "string"  ==  typeof A ? A : void 0,
R = Object(dBWinSubPart.generatePpPanelSetting)(defaultWinPartIds, t, E, this.onParamsChangedCallback, {

    upgradeMtlNode: !1,
    pmEnvType: N,
    seekId: S,
    addContent: !0,
    addWinSubPart: !0
});
let G = u(defaultWinPartIds, n.unitScale);
G.length  ||  (G = void 0);
const _ = {

    dataModel: {

        brepShells: f,
        diff: p,
        svgInfo: m,
        union: w,
        childrenParts: l,
        contents: d.exportContents(),
        moldings: d.exportNgMoldings()
    },
view2d: G,
meta: {

    xLength: pmWindowSDK.x,
    yLength: pmWindowSDK.y,
    zLength: pmWindowSDK.z
},
propertyPanelData: R
};
if (_.demension = Object(dBWinSubPart.getGripDimensionConfig)(defaultWinPartIds, null  ==  wINDOW_PART_TAG_STONE ? void 0 : wINDOW_PART_TAG_STONE.calcGrip), tAG_WINDOW_PART) {

    const A = defaultWinPartIds.getAllElementsByCtor(dBWinSubPart.FeaturedForm).filter((A => A.isReference())).sort(((A, t) => A.id.asInt() - t.id.asInt()))[0];
    if (A) {

        const t = A.getFeatures()[0];
        if (t.category   == =  dBWinSubPart.categoryExtrudeFeature) {

            const A = t.getSketch().getPolygons()[0];
            _.defaultWallPath = null  ! ==   (wINDOW_PART_TAG_2DVIEW = null  ==  A ? void 0 : A[0].clone().scale(n.unitScale, fileUtil.math.Vector2.O()))  &&  void 0  ! ==   wINDOW_PART_TAG_2DVIEW ? wINDOW_PART_TAG_2DVIEW : void 0
        }
}
}
return defaultWinPartIds.transactionMgr.clear(), _
}
}
pmWindowSDK.version = "0.0.27", pmWindowSDK._keyToDoc = new Map, pmWindowSDK.onParamsChangedCallback = (A, t, e) => (alert("请改写该方法"), !1), pmWindowSDK.version.includes("beta")  &&  pmWindowSDK.version
},
0: function(A, t, e) {

    A.exports = e("/7QA")
},
Ctxw: function(A, t) {

    A.exports = e(379314)
},
wElP: function(A, t) {

    A.exports = e(969029)
}
}))
}
