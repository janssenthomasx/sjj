/**
 * Module: a
 * Original ID: 132349
 * Exports: a, VERSION, Vertex, Edge, Coedge3d, Face, Wire, Shell, BrepBody, Body, BrepUtil, alg, Continuous, ContinuousEdge, ContinuousFace, ContinuousUtil, ContinuousUVComputor, BrepPositionJudge, PointBodyPositionType, BrepBodyPositionType, BRepCalculateIntersect, BodyUtil, BodyBuilder, BasicBodyBuilder, BRepCalculateProject, BodyEdit, ShellBuilder, ShellEdit, IShellModelingResult, PreviewType, SweepErrorCode, RevolveErrorCode, LoftType, ISweepTopo, IExtrudeTopo, IBool3dTopo, mergeShells, DiagnoseShell, Bool3d, ShellModelingUtil, mergeShellModelingResult
 * Dependencies: F/MM, n+Jb, /7QA
 */

(__unused_webpack_module, exports, __webpack_require__) => {

    ! function(e, t) {

        for (var n in t) e[n] = t[n]
    }(exports, function(e) {

    var t = {
    };

function n(continuous) {

    if (t[continuous]) return t[continuous].exports;
    var alg = t[continuous] = {

        i: continuous,
        brepUtil: !1,
        exports: {
        }
};
return e[continuous].call(alg.exports, alg, alg.exports, n), alg.brepUtil = !0, alg.exports
}
return n.m = e, n.c = t, n.d = function(e, t, continuous) {

    n.continuous(e, t)  ||  Object.defineProperty(e, t, {

        enumerable: !0,
        get: continuous
    })
}, n.r = function(e) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(e, "__esModule", {

value: !0
})
}, n.t = function(e, t) {

if (1 & t  &&  (e = n(e)), 8 & t) return e;
if (4 & t  &&  "object"  ==  typeof e  &&  e  &&  e.__esModule) return e;
var continuous = Object.create(null);
if (n.r(continuous), Object.defineProperty(continuous, "default", {

    enumerable: !0,
    value: e
}), 2 & t  &&  "string"  !=  typeof e)
for (var alg in e) n.d(continuous, alg, function(t) {

    return e[t]
}.bind(null, alg));
return continuous
}, n.n = function(e) {

var t = e  &&  e.__esModule ? function() {

    return e.default
} : function() {

return e
};
return n.d(t, "alg", t), t
}, n.continuous = function(e, t) {

return Object.prototype.hasOwnProperty.call(e, t)
}, n.vertex = "", n(n.s = 0)
}({

"/7QA": function(e, t, n) {

    "use strict";
    n.r(t), n.d(t, "VERSION", (function() {

        return vERSION
    })), n.d(t, "Vertex", (function() {

    return vertex
})), n.d(t, "Edge", (function() {

return edge
})), n.d(t, "Coedge3d", (function() {

return coedge3d
})), n.d(t, "Face", (function() {

return face
})), n.d(t, "Wire", (function() {

return wire
})), n.d(t, "Shell", (function() {

return shell
})), n.d(t, "BrepBody", (function() {

return brepBody
})), n.d(t, "Body", (function() {

return body
})), n.d(t, "BrepUtil", (function() {

return brepUtil
})), n.d(t, "alg", (function() {

return alg
})), n.d(t, "Continuous", (function() {

return continuous
}));
var continuous = {
};
n.r(continuous), n.d(continuous, "ContinuousEdge", (function() {

    return continuousEdge
})), n.d(continuous, "ContinuousFace", (function() {

return continuousFace
})), n.d(continuous, "ContinuousUtil", (function() {

return continuousUtil
})), n.d(continuous, "ContinuousUVComputor", (function() {

return continuousUVComputor
}));
var alg = {
};
n.r(alg), n.d(alg, "BrepPositionJudge", (function() {

    return brepPositionJudge
})), n.d(alg, "PointBodyPositionType", (function() {

return pointBodyPositionType
})), n.d(alg, "BrepBodyPositionType", (function() {

return brepBodyPositionType
})), n.d(alg, "BRepCalculateIntersect", (function() {

return bRepCalculateIntersect
})), n.d(alg, "BodyUtil", (function() {

return bodyUtil
})), n.d(alg, "BodyBuilder", (function() {

return bodyBuilder
})), n.d(alg, "BasicBodyBuilder", (function() {

return basicBodyBuilder
})), n.d(alg, "BRepCalculateProject", (function() {

return bRepCalculateProject
})), n.d(alg, "BodyEdit", (function() {

return bodyEdit
})), n.d(alg, "ShellBuilder", (function() {

return shellBuilder
})), n.d(alg, "ShellEdit", (function() {

return shellEdit
})), n.d(alg, "IShellModelingResult", (function() {
})), n.d(alg, "PreviewType", (function() {

return previewType
})), n.d(alg, "SweepErrorCode", (function() {

return sweepErrorCode
})), n.d(alg, "RevolveErrorCode", (function() {

return revolveErrorCode
})), n.d(alg, "LoftType", (function() {

return loftType
})), n.d(alg, "ISweepTopo", (function() {
})), n.d(alg, "IExtrudeTopo", (function() {
})), n.d(alg, "IBool3dTopo", (function() {
})), n.d(alg, "mergeShells", (function() {

return mergeShells
})), n.d(alg, "DiagnoseShell", (function() {

return diagnoseShell
})), n.d(alg, "Bool3d", (function() {

return bool3d
})), n.d(alg, "ShellModelingUtil", (function() {

return shellModelingUtil
})), n.d(alg, "mergeShellModelingResult", (function() {

return mergeShellModelingResult
}));
var r = n("F/MM");

function i() {

    return (65536 * (1 + Math.random()) | 0).toString(16).substring(1)
}
const s = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",
{

    length: c
} = s;
class brepUtil {

    static generateUUID() {

        return `${
            i()+i()
        }-${
        i()
    }-${
    i()
}-${
i()
}-${
i()
}${
i()
}${
i()
}`
}
static generateShortUUID() {

    const e = [];
    for (let t = 0; t < 8; t++) e.push(s.charAt(Math.floor(Math.random() * c)));
    return e.join("")
}
static dumpMapObj(e) {

    let t;
    if (e) {

        t = {
        };
    for (const n in e) {

        let continuous = e[n];
        try {

            continuous = continuous.dump()
        } catch (e) {
    }
t[n] = continuous
}
}
return t
}
static loadMapObj(e) {

    let t;
    if (e) {

        t = {
        };
    for (const n in e) {

        let continuous = e[n];
        try {

            continuous = r.Loader.load(continuous)
        } catch (e) {
    }
t[n] = continuous
}
}
return t
}
}
class d extends r.GeoElement {

    constructor() {

        super(), this.refId = d._idGenerator++, this.tag = brepUtil.generateShortUUID()
    }
setParent(e) {

    this._parent = e
}
getParent() {

    return this._parent
}
getFlags() {

    return this._flags
}
setFlags(e) {

    this._flags = e
}
getData() {

    return this._data
}
setData(e) {

    this._data = e
}
getDebugTag() {

    var e;
    return (null   == =  (e = this.userData)  ||  void 0   == =  e ? void 0 : e.debugTag)  ||  this._simpleUUID()
}
clone() {

    throw new Error("除了shell和body能clone外，其余topoObject均不可clone")
}
dump() {

    return {

        tag: this.tag,
        flag: this._flags,
        data: brepUtil.dumpMapObj(this._data),
        type: this.getType()
    }
}
load({

    tag: e,
    flag: t,
    data: n
}) {

return this.tag = e, this._flags = t, this._data = brepUtil.loadMapObj(n), this
}
_simpleUUID(e) {

    return e ? e.substr(0, 8) : ("" + this.tag).substr(0, 8)
}
}
d._idGenerator = 1;
let coedge3d = class extends d {

    constructor(e, t, n) {

        super(), void 0  ! ==   e  &&  void 0  ! ==   t  &&  (this.setEdge(e), this._sameDirWithEdge = t, this._pCurve = n)
    }
getEdgeTag() {

    return this._edge ? this._edge.tag : this._edgeTag
}
getSameDirWithEdge() {

    return this._sameDirWithEdge
}
setSameDirWithEdge(e) {

    this._sameDirWithEdge = e
}
setEdge(e) {

    this._edge  &&  this._edge.deleteCoedge3d(this), this._edge = e, this._edgeTag = e.tag, this._edge  &&  this._edge.addCoedge3d(this)
}
getStartVertex() {

    return this._sameDirWithEdge ? this._edge.getStartVertex() : this._edge.getEndVertex()
}
getEndVertex() {

    return this._sameDirWithEdge ? this._edge.getEndVertex() : this._edge.getStartVertex()
}
getCurve() {

    const e = this.getEdge().getCurve().clone();
    return this._sameDirWithEdge ? e : e.reverse()
}
getPCurve() {

    return this._pCurve
}
setPCurve(e) {

    this._pCurve = e
}
reverse() {

    this._sameDirWithEdge = !this._sameDirWithEdge
}
getWire() {

    return this.getParent()
}
getFace() {

    const e = this.getWire();
    if (e  &&  e.getParent()) return e.getParent()
}
getShell() {

    const e = this.getFace();
    if (e  &&  e.getParent()) return e.getParent()
}
getEdge() {

    return this._edge
}
dispose() {

    this._edge  &&  (this._edge.deleteCoedge3d(this), this._edge.getCoedge3ds().length  ||  this._edge.dispose())
}
isEdgeInfoValid() {

    return !!this._edge
}
getIndexInWire() {

    const e = this.getWire();
    return e ? e.getCoedge3ds().findIndex((e => e   == =  this)) : -1
}
getPrevCoedge() {

    const e = this.getWire();
    if (!e) return;
    const t = e.getCoedge3ds().findIndex((e => e   == =  this));
    return 0   == =  t ? e.getCoedge3dByIndex(e.getCoedge3ds().length - 1) : e.getCoedge3dByIndex(t - 1)
}
getNextCoedge() {

    const e = this.getWire();
    if (!e) return;
    const t = e.getCoedge3ds().findIndex((e => e   == =  this));
    return t   == =  e.getCoedge3ds().length - 1 ? e.getCoedge3dByIndex(0) : e.getCoedge3dByIndex(t + 1)
}
getStartTangent() {

    let e;
    return this.getSameDirWithEdge() ? e = this.getEdge().getCurve().getStartTangent() : (e = this.getEdge().getCurve().getEndTangent(), e.reverse()), e
}
getEndTangent() {

    let e;
    return this.getSameDirWithEdge() ? e = this.getEdge().getCurve().getEndTangent() : (e = this.getEdge().getCurve().getStartTangent(), e.reverse()), e
}
getTwin() {

    const e = this.getEdge();
    if (!e) return;
    const t = e.getOtherCoedge3ds(this);
    return 0  ! ==   t.length ? (r.MathAssert.warn(1   == =  t.length, "Multiple twins found"), t[0]) : void 0
}
getTwins() {

    const e = this.getEdge();
    return e ? e.getOtherCoedge3ds(this) : []
}
getBoundingBox() {

    return this.getEdge().getBoundingBox()
}
getType() {

    return r.EN_GEO_ELEMENT_TYPE.EN_BREP_COEDGE
}
dump() {

    const e = super.dump();
    return e.eTag = this.getEdgeTag(), e.dir = this._sameDirWithEdge ? 1 : 0, this._pCurve  &&  (e.pCrv = this._pCurve.dump()), e.tag = void 0, e
}
load({

    tag: e,
    flag: t,
    data: n,
    eTag: continuous,
    dir: alg,
    pCrv: i
}) {

return super.load({

    tag: e,
    flag: t,
    data: n
}), this._edgeTag = continuous, this._sameDirWithEdge = alg > 0, this._pCurve = i ? r.Loader.load(i) : void 0, this
}
tessellate(e, t = r.DiscreteParameter.NORMAL) {

    var n;
    return {

        debugInfo: e ? {

            id: this.refId,
            name: `${
                this._sameDirWithEdge?"+":"-"
            }Edge_${
            null  == = (n=this.getEdge()) || void 0  == = n?void 0:n.getDebugTag()
        }`,
    visible: !0,
    selectedId: this.getEdge().refId
} : void 0
}
}
};
coedge3d = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([r.registerLoader], coedge3d);
let wire = class extends d {

    constructor(e) {

        super(), this._coedge3dList = [], e  &&  e.forEach((e => this.addCoedge3d(e)))
    }
getFace() {

    return this.getParent()
}
deleteCoedge3dAt(e, t = 1) {

    const n = Math.min(this._coedge3dList.length - e, t);
    if (!(n < 0)) {

        for (let t = e; t < e + n; t++) this._coedge3dList[t].setParent(void 0);
        this._coedge3dList.splice(e, n)
    }
}
deleteCoedge3d(e) {

    const t = this._coedge3dList.findIndex((t => t   == =  e));
    t > -1  &&  (this._coedge3dList[t].setParent(void 0), this._coedge3dList.splice(t, 1))
}
deleteCoedge3dByTag(e) {

    const t = this._coedge3dList.findIndex((t => t.tag   == =  e));
    t > -1  &&  (this._coedge3dList[t].setParent(void 0), this._coedge3dList.splice(t, 1))
}
addCoedge3d(e) {

    e.tag  ||  (e.tag = brepUtil.generateShortUUID());
    const t = e.getWire();
    t  &&  t.deleteCoedge3d(e), e.setParent(this), this._coedge3dList.push(e)
}
insertCoedge3d(e, ...t) {

    t.forEach((e => {

        e.tag  ||  (e.tag = brepUtil.generateShortUUID());
        const t = e.getWire();
        t  &&  t.deleteCoedge3d(e), e.setParent(this)
    })), this._coedge3dList.splice(e, 0, ...t)
}
replaceCoedge3d(e, t) {

    if (!(e < 0  ||  e  >=  this._coedge3dList.length)) {

        this._coedge3dList[e].setParent(void 0);
        for (const e of t) e.tag  ||  (e.tag = brepUtil.generateShortUUID()), e.setParent(this);
        this._coedge3dList.splice(e, 1, ...t)
    }
}
getCoedge3ds() {

    return this._coedge3dList
}
getCoedge3dByTag(e) {

    if (!this.getCoedge3ds()) return;
    const t = this.getCoedge3ds().findIndex((t => t.tag   == =  e));
    return t > -1 ? this.getCoedge3ds()[t] : void 0
}
getCoedge3dByIndex(e) {

    if (!(e < 0  ||  e > this.getCoedge3ds().length - 1)) return this.getCoedge3ds()[e];
    r.MathAssert.assert(!1, "Wire getCoedge3dByIndex(): Out of Range!")
}
dispose() {

    for (const e of this._coedge3dList) e.getWire()   == =  this  &&  e.dispose();
    this._coedge3dList = []
}
isEdgeInfoValid() {

    for (const e of this._coedge3dList)
    if (!e.isEdgeInfoValid()) return !1;
    return !0
}
isValid() {

    for (let e = 0; e < this._coedge3dList.length; e++) {

        const t = this._coedge3dList[e],
        n = this._coedge3dList[(e + 1) % this._coedge3dList.length];
        if (t.getEndVertex()  ! ==   n.getStartVertex()) return !1
    }
return !0
}
reverse() {

    this._coedge3dList.reverse(), this._coedge3dList.forEach((e => e.reverse()))
}
toPath() {

    return this.getCoedge3ds().map((e => e.getCurve()))
}
getBoundingBox() {

    const e = new r.Box3;
    return this._coedge3dList.forEach((t => {

        e.union(t.getBoundingBox())
    })), e
}
isFaceOutWire() {

    if (!this.getParent()) return;
    return this   == =  this.getParent().getWires()[0]
}
calcLoop() {

    const e = this.getParent();
    r.MathAssert.assert(e);
    const t = e.getSurface(),
    n = [],
    continuous = new Map;
    for (const e of this.getCoedge3ds()) {

        const alg = e.getPCurve();
        if (alg) {

            n.push(alg);
            continue
        }
    if (t.isSweepSurface()  &&  (t.getPath().isExtendCurve3d()  ||  t.getProfile().isExtendCurve2d())) {

        const alg = t.getCurve2ds(e.getCurve());
        alg.length > 1  &&  continuous.set(alg[0], alg), n.push(alg[0]);
        continue
    }
const r = t.getCurve2d(e.getCurve());
n.push(r)
}
if (continuous.size > 0)
for (let e = 0; e < n.length; e++) {

    const t = n[(e - 1 + n.length) % n.length].getEndPt();
    if (t.equals(n[e].getStartPt())) continue;
    const alg = continuous.get(n[e]);
    if (alg)
    for (const continuous of alg) t.sqDistanceTo(continuous.getStartPt()) < t.sqDistanceTo(n[e].getStartPt())  &&  n.splice(e, 1, continuous)
}
const alg = this.getCoedge3ds().map((e => e.getCurve()));
return r.SurfaceUtil.unifyCurve2dUVBetweenCurves(alg, t, n), new r.Loop(n)
}
tessellate(e, t = r.DiscreteParameter.NORMAL) {

    return {

        debugInfo: e ? {

            id: this.refId,
            name: "wire",
            visible: !0
        } : void 0,
    children: this._coedge3dList.map((n => n.tessellate(e, t)))
}
}
getType() {

    return r.EN_GEO_ELEMENT_TYPE.EN_BREP_WIRE
}
dump() {

    const e = super.dump();
    return e.ces = this._coedge3dList.map((e => {

        const t = e.dump();
        return t.type = void 0, t
    })), e.tag = void 0, e
}
load({

    tag: e,
    flag: t,
    data: n,
    ces: continuous
}) {

return super.load({

    tag: e,
    flag: t,
    data: n
}), this._coedge3dList = [], continuous.forEach((e => {

e.type = r.EN_GEO_ELEMENT_TYPE.EN_BREP_COEDGE, this.addCoedge3d(r.Loader.load(e))
})), this
}
};
wire = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([r.registerLoader], wire);
let vertex = class extends d {

    constructor(e) {

        super(), this._point = r.Vector3.O(), this._edges = new Set, e  &&  (this._point = new r.Vector3(e))
    }
getPoint() {

    return this._point
}
setPoint(e) {

    this._point = e
}
getSmooth() {

    return void 0  ! ==   this._flags  &&  0  !=  (1 & this._flags)
}
setSmooth(e) {

    this._flags = this._flags  ||  0, e ? this._flags |= 1 : this._flags &= -2
}
addEdge(e) {

    this._edges.add(e)
}
deleteEdge(e) {

    this._edges.delete(e)
}
getShell() {

    return this.getParent()
}
getEdges() {

    return Array.from(this._edges)
}
getFaces() {

    const e = this.getEdges(),
    t = new Set;
    for (const n of e) n.getFaces().forEach((e => {

        t.add(e)
    }));
return [...t.values()]
}
getBoundingBox() {

    return new r.Box3([this._point.toXYZ()])
}
tessellate(e, t = r.DiscreteParameter.NORMAL) {

    const n = {

        points: [this._point.toArray3()]
    };
return e  &&  (n.debugInfo = {

    id: this.refId,
    name: "Vertex_" + this.getDebugTag(),
    visible: !1,
    selectedId: this.refId
}), n.children = [], n
}
dump() {

    const e = super.dump();
    return e.vertex = this._point.toArray3(), e
}
load({

    vertex: e,
    tag: t,
    flag: n,
    data: continuous
}) {

return super.load({

    tag: t,
    flag: n,
    data: continuous
}), this._point = new r.Vector3(e), this
}
getType() {

    return r.EN_GEO_ELEMENT_TYPE.EN_BREP_VERTEX
}
};
vertex = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([r.registerLoader], vertex);
let edge = class extends d {

    constructor(e, t, n) {

        super(), this._coedges = [], e  &&  (this._curve = e), t  &&  this.setStartVertex(t), n  &&  this.setEndVertex(n)
    }
getShell() {

    return this.getParent()
}
getCurve() {

    return this._curve
}
get tolerance() {

    return this._tol
}
setCurve(e) {

    this._curve = e
}
getSmooth() {

    return void 0  ! ==   this._flags  &&  0  !=  (1 & this._flags)
}
setSmooth(e) {

    this._flags = this._flags  ||  0, e ? this._flags |= 1 : this._flags &= -2
}
isDegenerate() {

    return void 0  ! ==   this._flags  &&  0  !=  (2 & this._flags)
}
setDegenerateFlag(e = !1) {

    this._flags = this._flags  ||  0, e ? this._flags |= 2 : this._flags &= -3
}
addCoedge3d(e) {

    this._coedges.push(e)
}
deleteCoedge3d(e) {

    const t = this._coedges.indexOf(e);
    t  >=  0  &&  this._coedges.splice(t, 1)
}
deleteAllCoedge3ds() {

    this._coedges = []
}
getBoundedCurve() {

    const e = this._curve.clone(),
    t = e.getParamAt(this._startVertex.getPoint()),
    n = e.getParamAt(this._endVertex.getPoint());
    if (Math.abs(t - n) < r.Tolerance.NUMBER_EPS  &&  this._curve.isPeriodic()) {

        const n = this._curve.getRange();
        e.setRange(t, t + n.period)
    } else e.setRange(t, n);
return e
}
getStartVertexTag() {

    return this._startVertex ? this._startVertex.tag : ""
}
getEndVertexTag() {

    return this._endVertex ? this._endVertex.tag : ""
}
setStartVertex(e) {

    if (this._startVertex) {

        if (this._startVertex   == =  e) return;
        this._endVertex  &&  this._startVertex  ! ==   this._endVertex  &&  this._startVertex.deleteEdge(this)
    }
this._startVertex = e, this._startVertex  &&  this._startVertex.addEdge(this)
}
setEndVertex(e) {

    if (this._endVertex) {

        if (this._endVertex   == =  e) return;
        this._startVertex  &&  this._startVertex  ! ==   this._endVertex  &&  this._endVertex.deleteEdge(this)
    }
this._endVertex = e, this._endVertex  &&  this._endVertex.addEdge(this)
}
getAnotherVertex(e) {

    return r.MathAssert.assert(void 0  ! ==   e  &&  (this._startVertex  &&  this._startVertex.tag   == =  e.tag  ||  this._endVertex  &&  this._endVertex.tag   == =  e.tag), "Edge.getAnotherVertex: unknown vertex"), this._startVertex  &&  this._startVertex.tag   == =  e.tag ? this._endVertex : this._startVertex
}
getOtherCoedge3ds(e) {

    return this.getCoedge3ds().filter((t => t.tag  ! ==   e.tag))
}
getCoedge3ds() {

    return this._coedges
}
getFaces() {

    const e = [];
    for (const t of this._coedges) {

        const n = t.getFace();
        n  &&  e.push(n)
    }
return e
}
getStartVertex() {

    return this._startVertex
}
getEndVertex() {

    return this._endVertex
}
dispose() {

    this.deleteAllCoedge3ds(), this._startVertex  &&  this._startVertex.deleteEdge(this), this._endVertex  &&  this._endVertex.deleteEdge(this)
}
getBoundingBox() {

    return this._curve.isLine3d() ? new r.Box3([this.getStartVertex().getPoint(), this.getEndVertex().getPoint()]) : this._curve.getBoundingBox()
}
updateTolerance() {

    if (this._startVertex  &&  this._endVertex) {

        const e = this._curve.getStartPt().sqDistanceTo(this.getStartVertex().getPoint()),
        t = this._curve.getEndPt().sqDistanceTo(this.getEndVertex().getPoint()),
        n = e > t ? e : t;
        n > r.Tolerance.LENGTH_EPS2  &&  (this._tol = Math.sqrt(n))
    }
}
discrete(e = r.DiscreteParameter.NORMAL) {

    const t = this._curve.discrete(e);
    return this._startVertex  &&  (t[0] = this._startVertex.getPoint().clone()), this._endVertex  &&  (t[t.length - 1] = this._endVertex.getPoint().clone()), t
}
tessellate(e, t = r.DiscreteParameter.NORMAL) {

    var n, continuous, alg, i;
    const s = this._curve.tessellate(e, t);
    return s.debugInfo  &&  (s.debugInfo.color = "#000000", s.debugInfo.selectedId = this.refId), e ? {

        debugInfo: {

            id: this.refId,
            name: "Edge_" + this.getDebugTag(),
            visible: !0
        },
    children: [s, {

            debugInfo: {

                id: -this.refId - 1e3,
                name: "Start_" + (null   == =  (n = this._startVertex)  ||  void 0   == =  n ? void 0 : n.getDebugTag()),
                visible: !0,
                selectedId: null   == =  (continuous = this.getStartVertex())  ||  void 0   == =  continuous ? void 0 : continuous.refId
            }
    }, {

    debugInfo: {

        id: -this.refId - 2e3,
        name: "End_" + (null   == =  (alg = this._endVertex)  ||  void 0   == =  alg ? void 0 : alg.getDebugTag()),
        visible: !0,
        selectedId: null   == =  (i = this.getEndVertex())  ||  void 0   == =  i ? void 0 : i.refId
    }
}, ...this.getFaces().map(((e, t) => ({

debugInfo: {

    id: -this.refId - 1e4 - t,
    name: "Face_" + (null  ==  e ? void 0 : e.getDebugTag()),
    visible: !0,
    selectedId: null  ==  e ? void 0 : e.refId
}
})))]
} : {

debugInfo: void 0,
children: [s]
}
}
dump() {

    const e = super.dump();
    return e.c = this._curve.isLine3d() ? void 0 : this._curve.dump(), e.sVTag = this._startVertex ? this._startVertex.tag : "", e.eVTag = this._endVertex ? this._endVertex.tag : "", e
}
load({

    tag: e,
    flag: t,
    data: n,
    c: continuous
}) {

if (super.load({

    tag: e,
    flag: t,
    data: n
}), continuous) {

const e = r.Loader.load(continuous);
this._curve = e
}
return this
}
getType() {

    return r.EN_GEO_ELEMENT_TYPE.EN_BREP_EDGE
}
};
edge = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([r.registerLoader], edge);
let shell = class extends d {

    constructor() {

        super(...arguments), this._vTagToVertexMap = new Map, this._eTagToEdgeMap = new Map, this._faceList = []
    }
isEmpty() {

    return !this._faceList.length  &&  !this._eTagToEdgeMap.size
}
isOnlyPlane() {

    return this._faceList.every((e => e.getSurface().isPlane()))
}
clear() {

    this._faceList.splice(0), this._vTagToVertexMap.clear(), this._eTagToEdgeMap.clear()
}
getFaces() {

    return this._faceList
}
getEdges() {

    return [...this._eTagToEdgeMap.values()]
}
getVertexs() {

    return [...this._vTagToVertexMap.values()]
}
get tolerance() {

    return this._tol
}
createFace(e, t, n, continuous) {

    const alg = new face(e, t, n);
    return continuous  &&  (alg.tag = continuous), this.addFace(alg), alg
}
addFace(e) {

    e.tag  ||  (e.tag = brepUtil.generateShortUUID()), e.setParent(this), this._faceList.push(e)
}
deleteFace(e) {

    const t = this._faceList.findIndex((t => t.tag   == =  e.tag));
    t < 0  ||  (e.setParent(void 0), this._faceList.splice(t, 1))
}
deleteFaceByTag(e) {

    const t = this._faceList.findIndex((t => e   == =  t.tag));
    t < 0  ||  (this._faceList[t].setParent(void 0), this._faceList.splice(t, 1))
}
getFaceByTag(e) {

    return this._faceList.find((t => e   == =  t.tag))
}
createLineEdge(e, t) {

    let n;
    r.MathAssert.assert(e  &&  t, "Shell createLineEdge()失败，Vertex为空！"), n = e   == =  t ? new r.Line3d(e.getPoint(), r.Vector3.bodyBuilder(), [0, 0]) : new r.Line3d(e.getPoint(), t.getPoint());
    const continuous = new edge(n, e, t);
    return this.addEdge(continuous), continuous
}
createEdge(e, t, n, continuous) {

    const alg = new edge(e, t, n);
    return continuous  &&  (alg.tag = continuous), this.addEdge(alg), alg
}
addEdge(e) {

    e.tag  ||  (e.tag = brepUtil.generateShortUUID()), e.setParent(this), this._eTagToEdgeMap.set(e.tag, e)
}
deleteEdge(e) {

    return this._eTagToEdgeMap.delete(e.tag)
}
getEdgeByTag(e) {

    return this._eTagToEdgeMap.get(e)
}
deleteEdgeByTag(e) {

    return this._eTagToEdgeMap.delete(e)
}
createVertex(e, t) {

    const n = new vertex(e);
    return t  &&  (n.tag = t), this.addVertex(n), n
}
addVertex(e) {

    e.tag  ||  (e.tag = brepUtil.generateShortUUID()), e.setParent(this), this._vTagToVertexMap.set(e.tag, e)
}
deleteVertex(e) {

    this._vTagToVertexMap.delete(e.tag)
}
getVertexByTag(e) {

    return this._vTagToVertexMap.get(e)
}
deleteVertexByTag(e) {

    return this._vTagToVertexMap.delete(e)
}
updateTolerance() {

    for (const e of this._eTagToEdgeMap) e[1].tolerance  &&  e[1].tolerance > 0  &&  (void 0   == =  this._tol  ||  e[1].tolerance > this._tol)  &&  (this._tol = e[1].tolerance)
}
isTopoValid() {

    for (const e of this.getFaces())
    for (const t of e.getWires())
    for (const n of t.getCoedge3ds()) {

        if (n.getShell()  ! ==   this) return !1;
        if (n.getWire()  ! ==   t) return !1;
        if (n.getFace()  ! ==   e) return !1;
        if (!n.getEdge()) return !1
    }
for (const e of this.getEdges()) {

    if (!e.getCoedge3ds()) return !1;
    if (!e.getCoedge3ds().length) return !1;
    for (const t of e.getCoedge3ds()) {

        const e = t.getFace();
        if (this._faceList.findIndex((t => t   == =  e)) < 0) return !1
    }
}
return !0
}
isTopoValidBrepBody() {

    for (const e of this.getFaces()) {

        if (0   == =  e.getWires().length) return !1;
        for (const t of e.getWires()) {

            if (0   == =  t.getCoedge3ds().length) return !1;
            for (const n of t.getCoedge3ds()) {

                if (n.getShell()  ! ==   this) return !1;
                if (n.getWire()  ! ==   t) return !1;
                if (n.getFace()  ! ==   e) return !1;
                if (!n.getEdge()) return !1;
                if (n.getTwins().length < 1) return !1;
                for (const e of n.getTwins())
                if (-1   == =  e.getTwins().findIndex((e => e.tag   == =  n.tag))) return !1
            }
    }
}
for (const e of this.getEdges()) {

    if (e.getParent()  ! ==   this) return !1;
    if (e.getCoedge3ds().length % 2 > 0) return !1;
    if (!e.getStartVertex()) return !1;
    if (!e.getEndVertex()) return !1
}
for (const e of this.getVertexs()) {

    if (e.getParent()  ! ==   this) return !1;
    if (e.getEdges().length < 2  &&  !e.getEdges()[0].getCurve().isPeriodic()) return !1
}
return !0
}
transform(e, t) {

    const n = (null  ==  t ? void 0 : t.svd)  ||  r.Matrix4.make(e, !1).decompose(),
    continuous = r.Matrix4.isSvdMirror(n),
    alg = r.Matrix4.isScaleEqual(n.scale);
    this._vTagToVertexMap.forEach((t => {

        t.getPoint().transform(e)
    }));
const i = (e, t, n) => {

    const continuous = e.getPCurve();
    if (!continuous) return;
    if (t.isSphere()  &&  n.isSphere()) return;
    const alg = t.getDomainU(),
    i = t.getDomainV(),
    s = n.getDomainU(),
    c = n.getDomainV(),
    brepUtil = continuous,
    d = brepUtil.getStartPt(),
    coedge3d = s.getLength() / alg.getLength(),
    wire = c.getLength() / i.getLength(),
    vertex = (d.x - alg.min) * coedge3d + s.min;
    if (t.isCone()) {

        const e = new r.Vector2(vertex, c.max);
        brepUtil.setOrigin(e);
        const t = brepUtil.getRange().getLength() * coedge3d;
        brepUtil.setRange(0, t)
    } else if (t.isSphere()) {

    let e;
    Math.abs(d.y - i.max) < r.Tolerance.NUMBER_EPS ? e = c.max : Math.abs(d.y - i.min) < r.Tolerance.NUMBER_EPS ? e = c.min : (r.MathError.warn(!0, "对于球面，退化点不可能在其他位置"), e = (d.y - i.min) * wire + c.min);
    const t = new r.Vector2(vertex, e);
    brepUtil.setOrigin(t);
    const n = brepUtil.getRange().getLength() * coedge3d;
    brepUtil.setRange(0, n)
} else if (t.isSweepSurface()) {

const e = (d.y - i.min) * wire + c.min,
t = new r.Vector2(vertex, e);
brepUtil.setOrigin(t);
const n = brepUtil.getRange().getLength() * coedge3d;
brepUtil.setRange(0, n)
}
};
if (!alg) {

    const n = new Map;
    for (const e of this._faceList) {

        const t = e.calcPolygon().getBoundingBox();
        t.isValid()  &&  n.set(e.tag, t)
    }
for (const n of this._eTagToEdgeMap) {

    const continuous = n[1].getCurve().transformed(e, t);
    n[1].setCurve(continuous)
}
for (const alg of this._faceList) {

    const r = alg.getSurface(),
    s = r.transformed(e, Object.assign(Object.assign({
    }, t), {

    range: n.get(alg.tag)
}));
alg.setSurface(s);
for (const e of alg.getWires())
for (const t of e.getCoedge3ds()) i(t, r, s);
continuous  &&  alg.getWires().forEach((e => e.reverse()))
}
return this
}
this._eTagToEdgeMap.forEach((n => n.getCurve().transform(e, t)));
for (const alg of this._faceList) {

    const s = alg.getSurface(),
    c = s.clone();
    if (s.transform(e, t), !r.Matrix4.isOnlyTranslateAndRotate(n.scale)) {

        if (s.isCone()) {

            const e = s.getH();
            for (const t of alg.getWires())
            for (const n of t.getCoedge3ds()) {

                const t = n.getPCurve();
                if (!t) continue;
                const continuous = t;
                continuous.setOrigin({

                    x: continuous.getOrigin().x,
                    y: e
                })
        }
} else if (s.isSweepSurface())
for (const e of alg.getWires())
for (const t of e.getCoedge3ds()) i(t, c, s);
continuous  &&  alg.getWires().forEach((e => e.reverse()))
}
}
return this
}
translate(e) {

    const t = r.Matrix4.makeTranslate({

        x: e.x,
        y: e.y,
        z: e.z  ||  0
    });
return this.transform(t)
}
rotate(e, t, n) {

    const continuous = n  ||  {

        x: 0,
        y: 0,
        z: 1
    },
alg = {

    x: t.x,
    y: t.y,
    z: t.z  ||  0
},
i = r.Matrix4.makeRotate(alg, continuous, e);
return this.transform(i)
}
scale(e, t = {

    x: 0,
    y: 0,
    z: 0
}) {

const n = {

    x: t.x,
    y: t.y,
    z: t.z  ||  0
},
continuous = r.Matrix4.makeScale(n, e);
return this.transform(continuous)
}
getBoundingBox() {

    const e = new r.Box3;
    return this._faceList.forEach((t => {

        e.union(t.getBoundingBox())
    })), e
}
tessellate(e, t = r.DiscreteParameter.NORMAL, n = r.Tolerance.DEFAULT) {

    return {

        debugInfo: e ? {

            id: this.refId,
            name: this.getType()   == =  r.EN_GEO_ELEMENT_TYPE.EN_BREP_SHELL ? "Shell_" : "BrepBody_" + this.getDebugTag(),
            visible: !0
        } : void 0,
    children: [{

            debugInfo: e ? {

                id: -this.refId - 1,
                name: "vertexList",
                visible: !0
            } : void 0,
        children: this.getVertexs().map((n => n.tessellate(e, t)))
    }, {

    debugInfo: e ? {

        id: -this.refId - 2,
        name: "edgeList",
        visible: !0
    } : void 0,
children: this.getEdges().filter((e => !e.getSmooth())).map((n => n.tessellate(e, t)))
}, {

debugInfo: e ? {

    id: -this.refId - 3,
    name: "faceList",
    visible: !0
} : void 0,
children: this._faceList.map((continuous => continuous.tessellate(e, t, n)))
}]
}
}
clone(e) {

    const t = JSON.parse(JSON.stringify(this.dump())),
    n = (new this.constructor).load(t);
    return n.userData = this.userData, (null  ==  e ? void 0 : e.copyChildUserData) ? (n._faceList.forEach((e => {

        const t = this.getFaceByTag(e.tag);
        if (!t) throw new Error("not find face by tag!");
        e.userData = t.userData, e.getSurface().userData = t.userData;
        const n = t.getWires();
        e.getWires().forEach(((e, t) => {

            e.userData = n[t].userData, e.getCoedge3ds().forEach(((e, continuous) => {

                const alg = n[t].getCoedge3ds()[continuous];
                e.userData = alg.userData;
                const [r, i] = [e.getPCurve(), e.getEdge()];
                r  &&  (r.userData = alg.getPCurve().userData), i  &&  (i.userData = alg.getEdge().userData, i.getCurve().userData = alg.getEdge().getCurve().userData)
            }))
    }))
})), n.getEdges().forEach((e => {

const t = this.getEdgeByTag(e.tag);
if (!t) throw new Error("not find edge by tag!");
e.userData = t.userData, e.getCurve().userData = t.getCurve().userData
})), n.getVertexs().forEach((e => {

const t = this.getVertexByTag(e.tag);
if (!t) throw new Error("not find vertex by tag!");
e.userData = t.userData
})), n) : n
}
getType() {

    return r.EN_GEO_ELEMENT_TYPE.EN_BREP_SHELL
}
replaceFaceTag(e, t) {

    const n = this.getFaceByTag(e);
    n  &&  (n.tag = t)
}
replaceEdgeTag(e, t) {

    const n = this.getEdgeByTag(e);
    n  &&  (this._eTagToEdgeMap.delete(e), n.tag = t, this._eTagToEdgeMap.set(t, n))
}
replaceVertexTag(e, t) {

    const n = this.getVertexByTag(e);
    n  &&  (this._vTagToVertexMap.delete(e), n.tag = t, this._vTagToVertexMap.set(t, n))
}
dump() {

    const e = super.dump();
    return e.fs = this._faceList.map((e => {

        const t = e.dump();
        return t.type = void 0, t
    })), e.es = this.getEdges().map((e => {

    const t = e.dump();
    return t.type = void 0, t
})), e.vs = this.getVertexs().map((e => {

const t = e.dump();
return t.type = void 0, t
})), e
}
load({

    tag: e,
    flag: t,
    data: n,
    fs: continuous,
    es: alg,
    vs: i
}) {

super.load({

    tag: e,
    flag: t,
    data: n
});
const s = new Map;
for (const e of i) e.type = r.EN_GEO_ELEMENT_TYPE.EN_BREP_VERTEX, this.addVertex(r.Loader.load(e));
for (const e of alg) e.type = r.EN_GEO_ELEMENT_TYPE.EN_BREP_EDGE, this.addEdge(r.Loader.load(e)), s[e.tag] = [e.sVTag, e.eVTag];
for (const e of continuous) e.type = r.EN_GEO_ELEMENT_TYPE.EN_BREP_FACE, this.addFace(r.Loader.load(e));
return this._buildTopoRelation(s), this
}
_buildTopoRelation(e) {

    for (const e of this._faceList) e.getCoedge3ds().forEach((e => {

        const t = e.getEdgeTag(),
        n = this.getEdgeByTag(t);
        n  ||  r.MathError.assert(n, "Edge not found.", r.MathErrorType.Input, t), e.setEdge(n)
    }));
for (const t of this.getEdges()) {

    const n = e[t.tag],
    continuous = this.getVertexByTag(n[0]);
    r.MathError.assert(continuous, "Start vertex not found.", r.MathErrorType.Input, n[0]), t.setStartVertex(continuous);
    const alg = this.getVertexByTag(n[1]);
    r.MathError.assert(alg, "End Vertex not found.", r.MathErrorType.Input, n[1]), t.setEndVertex(alg), t.getCurve()  ||  t.setCurve(new r.Line3d(continuous.getPoint(), alg.getPoint()))
}
}
};
shell = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([r.registerLoader], shell);
var m;
let face = m = class extends d {

    static createPlane(e, t, n) {

        const continuous = [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1]
        ],
    alg = [];
    for (let e = 0; e < continuous.length; e++) {

        const n = continuous[e],
        i = continuous[(e + 1) % continuous.length];
        alg.push(new r.Line2d({

            x: n[0] * t,
            y: n[1] * t
        }, {

        x: i[0] * t,
        y: i[1] * t
    }))
}
const i = new r.Plane(e);
return m.createByBoundary2d(i, [alg], !0, n)
}
static createByBoundary2d(e, t, n, continuous) {

    const alg = t.map((t => t.map((t => e.getCurve3d(t)))));
    return m.createByBoundary(e, t, alg, n, continuous)
}
static createByBoundary3d(e, t, n, continuous) {

    const alg = t.map((e => new Array(e.length)));
    return m.createByBoundary(e, alg, t, n, continuous)
}
static createByBoundary(e, t, n, continuous, alg) {

    r.MathAssert.assert(t.length   == =  n.length, "loop length should equal");
    const i = alg  ||  new shell,
    s = [];
    for (let e = 0; e < n.length; e++) {

        const continuous = new wire,
        alg = n[e],
        r = t[e],
        c = alg.length,
        brepUtil = new Array(c);
        for (let e = 0; e < c; e++) {

            const t = alg[(e + c - 1) % c].getEndPt(),
            n = alg[e].getStartPt();
            brepUtil[e] = i.createVertex(t.midTo(n))
        }
    for (let t = 0; t < n[e].length; t++) {

        const e = i.createEdge(alg[t], brepUtil[t], brepUtil[(t + 1) % c]),
        n = new coedge3d(e, !0);
        n.setPCurve(r[t]), continuous.addCoedge3d(n)
    }
s.push(continuous)
}
return i.createFace(e, continuous, s)
}
constructor(e, t, n) {

    super(), this._wireList = [], this._surface = e, this._sameDirWithSurface = t, n  &&  n.forEach((e => this.addWire(e)))
}
setSurface(e) {

    this._surface = e.clone()
}
getSurface() {

    return this._surface
}
setSameDirWithSurface(e) {

    this._sameDirWithSurface = e
}
getSameDirWithSurface() {

    return this._sameDirWithSurface
}
reverse() {

    this._sameDirWithSurface = !this._sameDirWithSurface
}
getWires() {

    return this._wireList
}
setWires(e) {

    this._wireList.forEach((e => {

        e.setParent(void 0)
    })), this._wireList = e.slice(), this._wireList.forEach((e => {

    e.setParent(this)
}))
}
getNormAt(e) {

    const t = this.getSurface().getNormAt(e);
    return this._sameDirWithSurface ? t : t.reverse()
}
getCenterNorm() {

    if (this.getSurface().isPlane()) return this.getNormAt(r.Vector2.O());
    const e = this.calcPolygon();
    return e.isEmpty() ? (r.MathAssert.assert(!1, "计算Face的中心点法向失败！"), new r.Vector3) : this.getNormAt(e.getCentroidPoint())
}
getCentroidPoint() {

    const e = this.calcPolygon();
    return e.isEmpty() ? (r.MathAssert.assert(!1, "计算Face的中心点失败！"), new r.Vector3) : this._surface.getPtAt(e.getCentroidPoint())
}
addWire(e) {

    e.tag  ||  (e.tag = brepUtil.generateShortUUID());
    const t = e.getFace();
    t  &&  t.deleteWire(e), e.setParent(this), this._wireList.push(e)
}
insertWire(e, ...t) {

    t.forEach((e => {

        e.tag  ||  (e.tag = brepUtil.generateShortUUID());
        const t = e.getFace();
        t  &&  t.deleteWire(e), e.setParent(this)
    })), this._wireList.splice(e, 0, ...t)
}
deleteWire(e) {

    const t = this._wireList.findIndex((t => e.tag   == =  t.tag));
    t > -1  &&  (this._wireList[t].setParent(void 0), this._wireList.splice(t, 1))
}
deleteAllWires() {

    this._wireList = []
}
getWireByTag(e) {

    if (!this._wireList) return;
    const t = this._wireList.findIndex((t => t.tag   == =  e));
    return t > -1 ? this._wireList[t] : void 0
}
deleteWireByTag(e) {

    const t = this._wireList.findIndex((t => t.tag   == =  e));
    t > -1  &&  (this._wireList[t].setParent(void 0), this._wireList.splice(t, 1))
}
getCoedge3ds() {

    if (this._wireList.length < 1) return [];
    const e = [];
    for (const t of this._wireList) e.push(...t.getCoedge3ds());
    return e
}
getEdges() {

    const e = new Set;
    return this.getCoedge3ds().forEach((t => {

        const n = t.getEdge();
        n ? e.add(n) : r.MathAssert.assert(!1, "Coedge3d对应的Edge为空 !")
    })), Array.from(e)
}
getVertexes() {

    const e = this.getEdges(),
    t = new Set;
    for (const n of e) {

        const e = n.getStartVertex(),
        continuous = n.getEndVertex();
        e  &&  t.add(e), continuous  &&  t.add(continuous)
    }
return [...t.values()]
}
getTwinFaces(e = !1) {

    const t = new Set;
    let n = [];
    return n = e  &&  this._wireList.length ? this._wireList[0].getCoedge3ds().slice() : this.getCoedge3ds(), n.forEach((e => {

        const n = e.getTwins();
        for (const e of n) {

            const n = e.getFace();
            n  &&  t.add(n)
        }
})), [...t]
}
getShell() {

    return this.getParent()
}
getTrimmedSurface() {

    const e = this._wireList.map((e => e.getCoedge3ds().map((e => e.getCurve()))));
    let t;
    try {

        t = r.TrimmedSurface.createByBoundary3d(this._surface, e, this._sameDirWithSurface)
    } catch (e) {
}
return t
}
dispose() {

    this._wireList.forEach((e => e.dispose())), this.deleteAllWires()
}
getType() {

    return r.EN_GEO_ELEMENT_TYPE.EN_BREP_FACE
}
isEdgeInfoValid() {

    for (const e of this._wireList)
    if (!e.isEdgeInfoValid()) return !1;
    return !0
}
getBoundingBox(e = r.DiscreteParameter.NORMAL, t = r.Tolerance.DEFAULT) {

    const n = this._surface;
    if (n instanceof r.Plane  ||  n instanceof r.Cone  ||  n instanceof r.Cylinder) return this._wireList[0].getBoundingBox();
    if (n instanceof r.SweepSurface) {

        const e = n.getPath(),
        t = n.getProfile();
        if (e.isLine3d()  ||  t.isLine2d()) return this._wireList[0].getBoundingBox()
    }
if (n instanceof r.NurbsSurface) {

    const e = new r.Box3;
    return n.getControlPoints().forEach((t => e.expandByPoint(...t))), e
}
const continuous = this._getDirectedLoops(),
alg = r.MathAlg.DiscreteUtil.discreteSurfaceIntoPoints(this._surface, continuous, e, t);
return new r.Box3(alg)
}
discrete(e = r.DiscreteParameter.NORMAL, t = r.Tolerance.DEFAULT) {

    const n = this._getDirectedLoops(),
    continuous = r.MathAlg.DiscreteUtil.discreteSurface(this._surface, n, this._sameDirWithSurface, e, t);
    return continuous.uvs = r.UvUtil.parseUvInArcLength(continuous.uvs, this._surface, !1), continuous
}
tessellate(e, t = r.DiscreteParameter.NORMAL, n = r.Tolerance.DEFAULT) {

    const continuous = this.discrete(t, n),
    alg = [{

            debugInfo: {

                id: -this.refId,
                name: "wireList",
                visible: !0
            },
        children: this._wireList.map((t => t.tessellate(e)))
    }, {

    debugInfo: {

        name: this.getSurface().constructor.name,
        visible: !0,
        selectedId: this.refId
    }
}, {

debugInfo: {

    name: this.getSameDirWithSurface() ? "同向" : "反向",
    visible: !0
}
}];
return {

    debugInfo: {

        id: this.refId,
        name: "Face_" + this.getDebugTag(),
        visible: !0
    },
mesh: continuous,
children: e ? alg : []
}
}
calcPolygon() {

    if (this._wireList.length < 1) return new r.Polygon;
    if (!this.isEdgeInfoValid()) return r.MathAssert.assert(!1, "面上有Coedge3d未关联Edge，计算Polygon失败!"), new r.Polygon;
    const e = new r.Polygon;
    for (const t of this._wireList) e.addLoop(t.calcLoop(), !1);
    return e
}
calcArea() {

    const e = this.calcPolygon();
    let t = 0;
    const n = this.getSurface();
    for (const continuous of e.getLoops())
    for (const e of continuous.getAllCurves()) {

        const continuous = t => {

            const continuous = e.getPtAt(t),
            alg = e.getDerivatives(t, 1)[1],
            i = Object(r.gaussIntegration)((e => {

                const t = n.firstFundamentalForm({

                    x: continuous.x,
                    y: e
                }),
            alg = t[0] * t[2] - t[1] * t[1];
            return Math.sqrt(alg)
        }), 0, continuous.y, 1e-6, 1e-6) * alg.x;
    return i
},
alg = e.getRange();
t  +=  Object(r.gaussIntegration)(continuous, alg.min, alg.max, 1e-6, 1e-6)
}
return -t
}
calcAreaForOutWire() {

    if (this.getWires().length < 1) return 0;
    const e = this.getWires()[0].calcLoop();
    let t = 0;
    const n = this.getSurface();
    for (const continuous of e.getAllCurves()) {

        const e = e => {

            const t = continuous.getPtAt(e),
            alg = continuous.getDerivatives(e, 1)[1],
            i = Object(r.gaussIntegration)((e => {

                const continuous = n.firstFundamentalForm({

                    x: t.x,
                    y: e
                }),
            alg = continuous[0] * continuous[2] - continuous[1] * continuous[1];
            return Math.sqrt(alg)
        }), 0, t.y, 1e-6, 1e-6) * alg.x;
    return i
},
alg = continuous.getRange();
t  +=  Object(r.gaussIntegration)(e, alg.min, alg.max, 1e-6, 1e-6)
}
return -t
}
dump() {

    const e = super.dump();
    return e.dir = this._sameDirWithSurface ? 1 : 0, e.s = this._surface.dump(), e.ws = this._wireList.map((e => {

        const t = e.dump();
        return t.type = void 0, t
    })), e
}
load({

    tag: e,
    flag: t,
    data: n,
    dir: continuous,
    s: alg,
    ws: i
}) {

return super.load({

    tag: e,
    flag: t,
    data: n
}), this.setSameDirWithSurface(continuous > 0), this._surface = r.Loader.load(alg), this._wireList = [], i.forEach((e => {

e.type = r.EN_GEO_ELEMENT_TYPE.EN_BREP_WIRE, this.addWire(r.Loader.load(e))
})), this
}
_getDirectedLoops() {

    return this._wireList.map((e => e.getCoedge3ds().map((e => ({

        curve: e.getEdge().getCurve(),
        pCurve: e.getPCurve(),
        isSameDirection: e.getSameDirWithEdge(),
        startPoint: e.getStartVertex().getPoint(),
        endPoint: e.getEndVertex().getPoint()
    })))))
}
};
face = m = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([r.registerLoader], face);
let brepBody = class extends shell {

    isTopoValid() {

        for (const e of this.getFaces()) {

            if (0   == =  e.getWires().length) return !1;
            for (const t of e.getWires()) {

                if (0   == =  t.getCoedge3ds().length) return !1;
                for (const n of t.getCoedge3ds()) {

                    if (n.getShell()  ! ==   this) return !1;
                    if (n.getWire()  ! ==   t) return !1;
                    if (n.getFace()  ! ==   e) return !1;
                    if (!n.getEdge()) return !1;
                    if (n.getTwins().length < 1) return !1;
                    for (const e of n.getTwins())
                    if (-1   == =  e.getTwins().findIndex((e => e.tag   == =  n.tag))) return !1
                }
        }
}
for (const e of this.getEdges()) {

    if (e.getParent()  ! ==   this) return !1;
    if (e.getCoedge3ds().length < 2) return !1;
    for (const t of e.getCoedge3ds())
    if (t.getShell()  ! ==   this) return !1;
    if (!e.getStartVertex()) return !1;
    if (!e.getEndVertex()) return !1
}
for (const e of this.getVertexs()) {

    if (e.getParent()  ! ==   this) return !1;
    if (e.getEdges().length < 2  &&  !e.getEdges()[0].getCurve().isPeriodic()) return !1
}
return !0
}
clone(e) {

    return super.clone(e)
}
getType() {

    return r.EN_GEO_ELEMENT_TYPE.EN_BREP_BODY
}
};
brepBody = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([r.registerLoader], brepBody);
const x = "smooth_poly";
class y {

    static decomposeSmoothPoly(e) {

        const t = [];
        for (const n of e)
        if (n instanceof r.SmoothPoly2d  ||  n instanceof r.SmoothPoly3d) {

            n.getSegments().forEach((e => {

                e.userData = e.userData  ||  {
                }, e.userData[x] = n, t.push(e)
        }))
} else t.push(n);
return t
}
static hasSmoothInfo(e) {

    return !(!e.userData  ||  void 0   == =  e.userData[x])
}
static getSmoothInfo(e) {

    if (e.userData  &&  void 0  ! ==   e.userData[x]) return e.userData[x]
}
static clearSmoothInfo(e) {

    e.userData  &&  (e.userData[x] = void 0)
}
static isSameSmoothPoly(e, t) {

    return !(!e.userData  ||  void 0   == =  e.userData[x]  ||  !t.userData  ||  void 0   == =  t.userData[x])  &&  e.userData[x]   == =  t.userData[x]
}
static copySmoothInfo(e, t) {

    e.userData  &&  void 0  ! ==   e.userData[x]  &&  (t.userData = t.userData  ||  {
    }, t.userData[x] = e.userData[x])
}
static updateSmoothVertex(e) {

    if (!e.getSmooth()) return;
    const t = e.getEdges();
    let n = 0;
    for (let e = 0, continuous = t.length; e < continuous; e++) {

        t[e].getSmooth()  ||  (n  +=  1)
    }
2  ! ==   n  &&  0  ! ==   n  &&  e.setSmooth(!1)
}
static udpateSmoothVertices(e) {

    for (const t of e) this.updateSmoothVertex(t)
}
}
class bodyUtil {

    static getReversedFaces(e, t) {

        const n = e.getFaces(),
        continuous = [t  ||  n[0]],
        alg = new Set(continuous),
        i = new Set;
        for (; continuous.length > 0;) {

            const e = continuous.pop(),
            t = i.has(e);
            for (const n of e.getWires())
            for (const s of n.getCoedge3ds()) {

                const n = s.getTwins();
                if (0   == =  n.length) continue;
                if (n.length > 1) {

                    let t = 1,
                    i = 0;
                    for (const c of n) {

                        const n = c.getFace();
                        n ? (alg.has(n)  ||  (continuous.push(n), alg.add(n)), s.getSameDirWithEdge()   == =  c.getSameDirWithEdge()  ==  (e.getSameDirWithSurface()   == =  n.getSameDirWithSurface()) ? t++ : i++) : r.MathError.warn("getReversedFaces: coedge对应的face为undefined")
                    }(t % 2  ||  i % 2)  &&  r.MathError.warn("getReversedFaces: 非流形且face方向存在错误！");
                continue
            }
        const c = n[0],
        brepUtil = c.getFace();
        brepUtil  &&  !alg.has(brepUtil)  &&  (continuous.push(brepUtil), alg.add(brepUtil), s.getSameDirWithEdge()  ! ==   c.getSameDirWithEdge()  ==  (e.getSameDirWithSurface()   == =  brepUtil.getSameDirWithSurface())   == =  t  &&  i.add(brepUtil))
    }
}
return i
}
static unifyFaceDirectOutside(e) {

    if (1   == =  e.getFaces().length) {

        return void(e.getFaces()[0].getSurface().isSphere()  &&  e.getFaces()[0].setSameDirWithSurface(!0))
    }
const t = e.tolerance  ||  r.Tolerance.LENGTH_EPS,
n = e.getVertexs();
let continuous = [n[0]];
for (const e of n) e.getPoint().z > continuous[0].getPoint().z + t ? continuous = [e] : Math.abs(e.getPoint().z - continuous[0].getPoint().z) < t  &&  continuous.push(e);
const alg = new Set;
for (const e of continuous) e.getEdges().map((e => alg.add(e)));
let i, s = !0;
for (const e of alg)
if (!e.getCurve().isLine3d()) {

    s = !1;
    break
}
let c = new r.Vector3(0, 0, 0);
if (s) {

    const e = continuous[0].getFaces();
    i = e[0], c = i.getSurface().getNormAtPoint(continuous[0].getPoint());
    for (let t = 1; t < e.length; t++) {

        const n = e[t].getSurface().getNormAtPoint(continuous[0].getPoint());
        Math.abs(n.z) > Math.abs(c.z)  &&  (i = e[t], c = n)
    }
} else {

let n, alg = continuous[0].getPoint();
for (const continuous of e.getEdges()) {

    const e = continuous.getCurve();
    if (!e.isLine3d()) {

        const r = e.getMidPt();
        r.z > alg.z + t  &&  (alg = r, n = continuous);
        const i = e.getRange(),
        s = e.getPtAt(i.min + i.getLength() / 4);
        s.z > alg.z + t  &&  (alg = s, n = continuous);
        const c = e.getPtAt(i.min + .75 * i.getLength());
        c.z > alg.z + t  &&  (alg = c, n = continuous)
    }
}
if (n) {

    const e = n.getFaces();
    i = e[0], c = i.getSurface().getNormAtPoint(alg);
    for (let t = 1; t < e.length; t++) {

        const n = e[t].getSurface().getNormAtPoint(alg);
        Math.abs(n.z) > Math.abs(c.z)  &&  (i = e[t], c = n)
    }
} else {

const e = continuous[0].getFaces();
i = e[0], c = i.getSurface().getNormAtPoint(continuous[0].getPoint());
for (let t = 1; t < e.length; t++) {

    const n = e[t].getSurface().getNormAtPoint(continuous[0].getPoint());
    Math.abs(n.z) > Math.abs(c.z)  &&  (i = e[t], c = n)
}
}
}
i.setSameDirWithSurface(c.z > 0);
const brepUtil = bodyUtil.getReversedFaces(e, i);
for (const e of brepUtil) e.setSameDirWithSurface(!e.getSameDirWithSurface())
}
static mergeCoincideVertexAndEdges(e) {

    const t = e.getVertexs();
    t.sort(((e, t) => ((e, t) => {

        const n = e.z - t.z;
        if (n > 1e-6) return 1;
        if (n < -1e-6) return -1;
        const continuous = e.y - t.y;
        return continuous > 1e-6 ? 1 : continuous < -1e-6 ? -1 : e.x - t.x
    })(e.getPoint(), t.getPoint())));
const n = [];
for (let e = 0; e < t.length - 1; e++)
if (t[e].getPoint().equals(t[e + 1].getPoint())) {

    const continuous = n.find((n => n.find((n => n   == =  t[e]))));
    continuous ? continuous.push(t[e + 1]) : n.push([t[e], t[e + 1]])
}
const continuous = new Set;
if (n.length > 0)
for (const t of n) {

    const n = t[0];
    for (const e of n.getEdges()) continuous.add(e);
    for (let alg = 1; alg < t.length; alg++) {

        const r = t[alg].getEdges();
        for (const e of r) continuous.add(e), e.getStartVertex()   == =  t[alg] ? e.setStartVertex(n) : e.setEndVertex(n);
        e.deleteVertex(t[alg])
    }
}
const alg = [...continuous];
for (let t = 0; t < continuous.size; t++)
for (let n = t + 1; n < continuous.size; n++)(alg[t].getStartVertex()   == =  alg[n].getStartVertex()  &&  alg[t].getEndVertex()   == =  alg[n].getEndVertex()  &&  alg[t].getCurve().getMidPt().equals(alg[n].getCurve().getMidPt())  ||  alg[t].getStartVertex()   == =  alg[n].getEndVertex()  &&  alg[t].getEndVertex()   == =  alg[n].getStartVertex()  &&  alg[t].getCurve().getMidPt().equals(alg[n].getCurve().getMidPt()))  &&  (this._replaceEdge(alg[n], alg[t]), alg[n].dispose(), e.deleteEdge(alg[n]))
}
static _replaceEdge(e, t) {

    const n = e.getCoedge3ds();
    for (let e = 0; e < n.length; e++) n[e].setEdge(t), e--
}
}
class b {

    static execute(e, t, n, continuous, alg, i = !0, s = !1, c) {

        let brepUtil = t;
        s  ||  (brepUtil = this._decomposeSmoothPoly(t)), r.MathAssert.assert(n.isSameDirection(e.getDz()), "构造拉伸体：限定拉伸方向和coordinate z轴方向必须同向 \n\n"), r.MathAssert.assert((() => brepUtil.isValid()), "构造拉伸体：输入polygon 不合法\n\n" + brepUtil), r.MathAssert.assert(alg > continuous + r.Tolerance.NUMBER_EPS, "构造拉伸体：endHeight必须大于startHeight \n\n");
        for (const e of brepUtil.getLoops()) {

            const t = e.getAllCurves();
            for (let e = 0; e < t.length; e++) t[e].getEndPt().equals(t[(e + 1) % t.length].getStartPt(), r.Tolerance.LENGTH_EPS)  ||  r.MathAssert.assert(!1, "构造拉伸体：Polygon本身误差过大, 请处理" + brepUtil)
        }
    let d = [brepUtil];
    i  &&  (d = r.MathAlg.SearchGraph.polygonToPolygonExes(brepUtil));
    const coedge3d = new brepBody;
    for (let t = 0; t  <=  d.length - 1; t++) {

        const i = d[t],
        s = {

            topVertexs: [],
            bottomVertexs: [],
            topEdges: [],
            sideEdges: [],
            bottomEdges: [],
            topFace: new face(r.Plane.XOY(), !0),
            sideFaces: [],
            bottomFace: new face(r.Plane.XOY(), !0)
        },
    brepUtil = this.extrudePolygonEx(e, i, n, continuous, alg, s);
    brepUtil.getEdges().forEach((e => {

        coedge3d.addEdge(e)
    })), brepUtil.getFaces().forEach((e => {

    coedge3d.addFace(e)
})), brepUtil.getVertexs().forEach((e => {

coedge3d.addVertex(e)
})), c  &&  c.push(s)
}
return bodyUtil.mergeCoincideVertexAndEdges(coedge3d), coedge3d
}
static extrudePolygonEx(e, t, n, continuous, alg, i) {

    const s = new brepBody,
    c = new r.Plane(e),
    brepUtil = n.clone().normalize(),
    d = c.clone().translate(brepUtil.multiplied(continuous)),
    vertex = c.clone().translate(brepUtil.multiplied(alg)),
    edge = t.getLoops().slice(),
    shell = edge.findIndex((e => e.isAnticlockwise()));
    if (shell > 0) {

        const e = edge[shell];
        edge.splice(shell, 1), edge.unshift(e)
    }
const m = new face(d, !1);
s.addFace(m), i.bottomFace = m;
const x = new face(vertex, !0);
s.addFace(x), i.topFace = x;
const bodyUtil = new Map;
for (const t of edge) {

    const n = new wire;
    x.addWire(n);
    const c = new wire;
    m.addWire(c);
    const edge = [],
    shell = [],
    brepBody = t.getAllCurves();
    for (let e = 0; e < brepBody.length; e++) {

        const t = brepBody[e].getStartPt(),
        n = (e + brepBody.length - 1) % brepBody.length,
        continuous = y.isSameSmoothPoly(brepBody[e], brepBody[n]),
        alg = s.createVertex(d.getPtAt(t));
        continuous  &&  alg.setSmooth(!0), shell.push(alg);
        const r = s.createVertex(vertex.getPtAt(t));
        continuous  &&  r.setSmooth(!0), edge.push(r)
    }
i.topVertexs.push(edge), i.bottomVertexs.push(shell);
const b = [],
_ = [],
previewType = [],
sweepErrorCode = [];
for (let t = 0; t < brepBody.length; t++) {

    const i = brepBody[t],
    vertex = edge[t],
    m = edge[(t + 1) % edge.length],
    x = shell[t],
    y = shell[(t + 1) % shell.length];
    let revolveErrorCode;
    if (i.isArc2d()  &&  i.isEqualAB()) {

        const e = i,
        t = d.getPtAt(e.getCenter()),
        n = e.isCCW() ? brepUtil : brepUtil.clone().reverse(),
        continuous = r.Arc3d.makeArcByStartEndPoints(t, e.getRadius(), n, x.getPoint(), y.getPoint(), !0);
        e.getRange().getLength() < 1e-6  &&  continuous.setRange(continuous.getRange().min, continuous.getRange().min + e.getRange().getLength()), revolveErrorCode = continuous
    } else if (i.isArc2d()) {

    const e = i,
    t = d.getPtAt(e.getCenter()),
    n = r.Arc3d.makeEllipseByFivePoints(t, d.getPtAt(e.getPtAt(0)), d.getPtAt(e.getPtAt(.5 * Math.PI)), d.getPtAt(e.getStartPt()), d.getPtAt(e.getEndPt()));
    n  &&  e.getRange().getLength() < 1e-6  &&  n.setRange(n.getRange().min, n.getRange().min + e.getRange().getLength()), revolveErrorCode = n
} else if (i.isLine2d()) revolveErrorCode = new r.Line3d(x.getPoint(), y.getPoint());
else if (i.isNurbsCurve2d()) revolveErrorCode = r.NurbsCurve3d.makeByControlPoints(i.getControlPoints().map((e => d.getPtAt(e))), i.getDegree(), i.getKnots(), i.getWeights()), revolveErrorCode.setRange(i.getRange());
else {

    const e = i.discrete();
    revolveErrorCode = r.NurbsCurve3d.makeByInterpolationPoints(e.map((e => d.getPtAt(e))))
}
const P = s.createEdge(revolveErrorCode, x, y);
_.push(P);
const loftType = revolveErrorCode.clone().translate(brepUtil.multiplied(alg - continuous)),
T = s.createEdge(loftType, vertex, m);
b.push(T), n.addCoedge3d(new coedge3d(T, !0)), c.addCoedge3d(new coedge3d(P, !0));
let M = bodyUtil.get(x.tag + vertex.tag);
M  ||  (M = s.createLineEdge(x, vertex), x.getSmooth()  &&  M.setSmooth(!0), bodyUtil.set(x.tag + vertex.tag, M)), previewType.push(M);
let F = bodyUtil.get(y.tag + m.tag);
F  ||  (F = s.createLineEdge(y, m), y.getSmooth()  &&  F.setSmooth(!0), bodyUtil.set(y.tag + m.tag, F));
const k = new wire([new coedge3d(P, !0), new coedge3d(F, !0), new coedge3d(T, !1), new coedge3d(M, !1)]);
let V;
if (i.isArc2d()) {

    const e = r.Cylinder.makeCylinderByArc3d(revolveErrorCode);
    i.isCCW() ? V = new face(e, !0, [k]) : (k.reverse(), V = new face(e, !1, [k]))
} else if (i.isLine2d()) {

const e = new r.Plane(x.getPoint(), new r.Vector3(x.getPoint(), y.getPoint()), new r.Vector3(x.getPoint(), vertex.getPoint()));
V = new face(e, !0, [k])
} else {

const t = new r.Line3d(e.getOrigin(), e.getWorldPtAt(new r.Vector3(0, 0, 100)));
V = new face(new r.SweepSurface(t, i, !0, e.getDy()), !0, [k])
}
s.addFace(V), sweepErrorCode.push(V)
}
i.topEdges.push(b), i.bottomEdges.push(_), i.sideEdges.push(previewType), i.sideFaces.push(sweepErrorCode)
}
return s
}
static _decomposeSmoothPoly(e) {

    const t = new r.Polygon;
    return e.getLoops().forEach((e => {

        const n = y.decomposeSmoothPoly(e.getAllCurves());
        t.addLoop(new r.Loop(n), !1)
    })), t
}
}
class _ {

    constructor(e, t, n, continuous = !0, alg = !1, r) {

        this.coordinate = e, this.polygon2d = t, this.path3d = n, this.adjustProfile = continuous, this.adjustPath = alg, this.topoTrack = r, this._pathClosed = !0, this._profile2ds = [], this._profileReverse = !1
    }
execute() {

    const e = new brepBody;
    let t;
    this._init();
    try {

        const e = this._calcSweepCurves();
        t = this._trimSweepCurves(e)
    } catch (t) {

    return e
}
return this._buildSweepBody(t, e), e
}
_init() {

    this.polygon2d.getLoops().length  &&  this.path3d.length  &&  (this._decomposeSmoothPoly(), this._pathClosed = !0, this.path3d[this.path3d.length - 1].getEndPt().equals(this.path3d[0].getStartPt(), r.Tolerance.LENGTH_EPS)  ||  (this._pathClosed = !1), r.MathAssert.assert((() => this._pathIsValid()), "构造扫略体：输入路径中曲线类型不支持\n\n" + this.path3d), r.MathAssert.assert((() => this._profileIsValid()), "构造扫略体：输入轮廓中曲线类型不支持\n\n" + this.polygon2d), this._adjustPath(), this._adjustProfile())
}
_decomposeSmoothPoly() {

    this.path3d = y.decomposeSmoothPoly(this.path3d), this.polygon2d.getLoops().forEach((e => {

        const t = y.decomposeSmoothPoly(e.getAllCurves());
        this._profile2ds.push(t)
    }))
}
_pathIsValid() {

    return this.path3d.every((e => e.isArc3d()  ||  e.isLine3d()))
}
_profileIsValid() {

    for (const e of this._profile2ds)
    for (const t of e)
    if (!t.isLine2d()) return !1;
    return !0
}
_adjustPath() {

    if (!this.adjustPath) return;
    const e = this.coordinate.getWorldPtAt(this.polygon2d.getCentroidPoint()),
    t = this.path3d.map(((t, n) => ({

        d: r.MathAlg.CalculateDistance.pointToCurve3d(e, t),
        i: n
    })));
t.sort(((e, t) => e.d - t.d));
const n = [t.shift()];
let continuous;
for (;;) {

    const e = t.shift();
    if (!e) break;
    if (!this.path3d[n[n.length - 1].i].getStartTangent().isParallel(this.path3d[e.i].getStartTangent())) {

        continuous = e;
        break
    }
n.push(e)
}
if (!continuous) return;
const alg = n[0],
i = continuous;
let s = this.path3d[alg.i].getStartTangent().cross(this.coordinate.getDz()).getLength() < this.path3d[i.i].getStartTangent().cross(this.coordinate.getDz()).getLength() ? alg.i : i.i;
if (this._pathClosed)
for (; s;) this.path3d.push(this.path3d.shift()), s--;
else {

    this.coordinate.translate(new r.Vector3(this.path3d[s].getStartPt(), this.path3d[0].getStartPt()));
    const e = this.path3d[s].getStartTangent(),
    t = this.path3d[0].getStartTangent();
    if (e.isSameDirection(t)) return;
    let n;
    if (e.isParallel(t)) {

        const t = new r.Vector3(this.path3d[s].getStartPt(), this.path3d[0].getStartPt()).normalize();
        n = e.cross(t)
    } else n = e.cross(t);
const continuous = r.Matrix4.makeRotate(this.path3d[0].getStartPt(), n, e.angleTo(t, n));
this.coordinate.transform(continuous)
}
}
_adjustProfile() {

    const e = this.path3d[0],
    t = e.getProjectedPtBy(this.coordinate.getOrigin()),
    n = e.getTangentAt(e.getParamAt(t)),
    continuous = n.dot(this.coordinate.getDz())  >=  0;
    if (!n.isParallel(this.coordinate.getDz())) {

        if (!this.adjustProfile) throw new Error("扫略：轮廓曲线不合法");
        const e = r.Plane.makePlaneByPointNormal(t, n),
        continuous = e.getProjectedPtBy(this.coordinate.getOrigin()),
        alg = e.getProjectedPtBy(this.coordinate.getOrigin().add(this.coordinate.getDx())).subtracted(continuous).normalize(),
        i = new r.Coordinate3(continuous, alg, n.cross(alg)),
        s = new r.Plane(i);
        for (const e of this._profile2ds) {

            const t = e.map((e => {

                const t = e,
                n = s.getUVAt(this.coordinate.getWorldPtAt(t.getStartPt())),
                continuous = s.getUVAt(this.coordinate.getWorldPtAt(t.getEndPt())),
                alg = new r.Line2d(n, continuous);
                return y.copySmoothInfo(t, alg), alg
            }));
        e.splice(0, e.length), e.push(...t)
    }
this.coordinate = i
}
r.MathAlg.LoopArea.areaOfLoop(this._profile2ds[0])  >=  0  ! ==   continuous  &&  (this._profileReverse = !0, this._profile2ds = this._profile2ds.map((e => (e.forEach((e => e.reverse())), e.reverse()))))
}
_calcSweepCurves() {

    const e = [];
    let t = this.coordinate.clone();
    for (let n = 0; n < this.path3d.length; n++) {

        const continuous = new r.Plane(t),
        alg = this._profile2ds.map((e => e.map((e => continuous.getCurve3d(e))))),
        i = this.path3d[n],
        s = i.getProjectedPtBy(continuous.getOrigin()),
        c = i instanceof r.Arc3d ? new r.Plane(i.getCenter(), i.getNormal()) : void 0,
        brepUtil = [];
        for (let e = 0; e < alg.length; e++) {

            const t = alg[e],
            n = [];
            for (let e = 0; e < t.length; e++) {

                const continuous = t[e].getStartPt();
                if (i instanceof r.Arc3d) {

                    const e = c.getProjectedPtBy(continuous);
                    if (r.MathUtil.isNearlySmallerOrEqual(e.subtracted(i.getCenter()).dot(i.getStartPt().subtract(i.getCenter())), 0)) throw new Error("扫略：轮廓曲线计算失败");
                    const t = e.distanceTo(i.getCenter()),
                    alg = i.getCenter().add(i.getEndPt().subtract(i.getCenter()).normalize().multiply(t)),
                    s = r.Arc3d.makeArcByStartEndPoints(i.getCenter(), t, i.getNormal(), e, alg, !0);
                    s.translate(continuous.subtracted(e)), n.push(s)
                } else {

                const e = continuous.subtracted(s);
                n.push(i.clone().translate(e))
            }
    }
brepUtil.push(n)
}
if (e.push(brepUtil), n < this.path3d.length - 1) {

    const e = this.path3d[n + 1];
    let continuous = new r.Matrix4;
    continuous = i instanceof r.Arc3d ? r.Matrix4.makeRotate(i.getCenter(), i.getNormal(), (i.getRange().max - i.getParamAt(s)) / i.getRadius()) : r.Matrix4.makeTranslate(i.getEndPt().subtracted(s)), t = t.transform(continuous);
    const alg = i.getTangentAt(i.getRange().max),
    c = e.getTangentAt(e.getRange().min),
    brepUtil = alg.cross(c);
    if (!brepUtil.isZero()) {

        brepUtil.normalize();
        const n = alg.angleTo(c, brepUtil);
        continuous = r.Matrix4.makeRotate(e.getStartPt(), brepUtil, n), t = t.transform(continuous)
    }
}
}
return e
}
_trimSweepCurves(e) {

    const t = e.map(((e, t) => e.map((e => e.map((e => ({

        path: this.path3d[t],
        originCurve: e,
        extendCurve: this._extendCurve(e)
    })))))));
for (let e = 1; e < t.length; e++)
for (let n = 0; n < t[e].length; n++)
for (let continuous = 0; continuous < t[e][n].length; continuous++) {

    const alg = t[e - 1][n][continuous],
    r = t[e][n][continuous];
    this._calculateTrimedPoint(alg, r)
}
if (this._pathClosed  &&  this.path3d.length > 1)
for (let e = 0; e < t[0].length; e++)
for (let n = 0; n < t[0][e].length; n++) {

    const continuous = t[t.length - 1][e][n],
    alg = t[0][e][n];
    this._calculateTrimedPoint(continuous, alg)
} else
for (let e = 0; e < t[0].length; e++)
for (let n = 0; n < t[0][e].length; n++) {

    const continuous = t[t.length - 1][e][n],
    alg = t[0][e][n];
    continuous.trimedEPt = continuous.originCurve.getEndPt(), alg.trimedSPt = alg.originCurve.getStartPt()
}
for (let e = 0; e < t.length; e++)
for (let n = 0; n < t[e].length; n++)
for (let continuous = 0; continuous < t[e][n].length; continuous++) this._calculateTrimedCurve(t[e][n][continuous]);
return t.map((e => e.map((e => e.map((e => e.trimedCurve))))))
}
_calculateTrimedPoint(e, t) {

    if (e.originCurve.getEndPt().equals(t.originCurve.getStartPt())) return e.trimedEPt = e.originCurve.getEndPt(), void(t.trimedSPt = t.originCurve.getStartPt());
    const n = r.MathAlg.CalculateIntersect.curve3ds(e.extendCurve, t.extendCurve);
    if (!n.length) throw new Error("扫略：裁剪点计算失败");
    if (1   == =  n.length  &&  (e.trimedEPt = n[0].point, t.trimedSPt = n[0].point), n.length > 1)
    if (e.originCurve.isLine3d()  &&  t.originCurve.isArc3d()  ||  e.originCurve.isArc3d()  &&  t.originCurve.isLine3d()) {

        const continuous = e.path.getEndPt();
        n.sort(((e, t) => e.point.distanceTo(continuous) - t.point.distanceTo(continuous)));
        const alg = n[0].point;
        e.trimedEPt = alg, t.trimedSPt = alg
    } else {

    if (!e.originCurve.isArc3d()  ||  !t.originCurve.isArc3d()) throw new Error("扫略：选择裁剪点失败");
    {

        const continuous = e.path.getEndPt();
        n.sort(((e, t) => e.point.distanceTo(continuous) - t.point.distanceTo(continuous)));
        let alg = n[0].point;
        if (r.MathUtil.isNearlyEqual(n[0].point.distanceTo(continuous), n[1].point.distanceTo(continuous))) {

            const t = e.path.getMidPt();
            n[0].point.distanceTo(t) > n[1].point.distanceTo(t)  &&  (alg = n[1].point)
        }
    e.trimedEPt = alg, t.trimedSPt = alg
}
}
}
_calculateTrimedCurve(e) {

    if (e.originCurve.getParamAt(e.trimedSPt) > e.originCurve.getParamAt(e.trimedEPt)) throw new Error("扫略：裁剪点无效");
    if (e.originCurve.isLine3d()) e.trimedCurve = new r.Line3d(e.trimedSPt, e.trimedEPt);
    else {

        if (!e.originCurve.isArc3d()) throw new Error("不支持的曲线类型");
        {

            const t = e.extendCurve,
            n = r.Arc3d.makeArcByCircleAndPts(t, e.trimedSPt, e.trimedEPt, !0);
            e.trimedCurve = n
        }
}
}
_buildSweepBody(e, t) {

    const n = new Map,
    continuous = new Map,
    alg = [];
    for (let t = 0; t < e.length; t++) {

        let e;
        e = !(!this._pathClosed  &&  0   == =  t)  &&  y.isSameSmoothPoly(this.path3d[t], this.path3d[(t + this.path3d.length - 1) % this.path3d.length]), alg.push(e)
    }
const i = [];
for (let t = 0; t < e[0].length; t++) {

    const n = [];
    for (let continuous = 0; continuous < e[0][t].length; continuous++) {

        const alg = y.isSameSmoothPoly(this._profile2ds[t][continuous], this._profile2ds[t][(continuous + e[0][t].length - 1) % e[0][t].length]);
        n.push(alg)
    }
i.push(n)
}
for (let continuous = 0; continuous < e.length; continuous++) {

    let r = 0;
    for (let s = 0; s < e[continuous].length; s++)
    for (let c = 0; c < e[continuous][s].length; c++) {

        const brepUtil = e[continuous][s][c],
        d = t.createVertex(brepUtil.getStartPt());
        n.set(`${
            continuous
        }-${
        r++
    }`, d), (alg[continuous]  ||  i[s][c])  &&  d.setSmooth(!0)
}
if (continuous   == =  e.length - 1  &&  !this._pathClosed) {

    r = 0;
    for (let alg = 0; alg < e[continuous].length; alg++)
    for (let s = 0; s < e[continuous][alg].length; s++) {

        const c = e[continuous][alg][s],
        brepUtil = t.createVertex(c.getEndPt());
        n.set(`${
            continuous+1
        }-${
        r++
    }`, brepUtil), i[alg][s]  &&  brepUtil.setSmooth(!0)
}
}
}
for (let r = 0; r < e.length; r++) {

    let i = 0;
    for (let s = 0; s < e[r].length; s++) {

        const c = e[r][s].length;
        for (let e = 0; e < c; e++) {

            const s = `${
                r
            }-${
            e+i
        }`,
    brepUtil = `${
        r
    }-${
    (e+1)%c+i
}`,
d = t.createLineEdge(n.get(s), n.get(brepUtil));
continuous.set(`${
    s
}>${
brepUtil
}`, d), alg[r]  &&  d.setSmooth(!0)
}
i  +=  c
}
if (r   == =  e.length - 1  &&  !this._pathClosed) {

    i = 0;
    for (let alg = 0; alg < e[r].length; alg++) {

        const s = e[r][alg].length;
        for (let e = 0; e < s; e++) {

            const alg = `${
                r+1
            }-${
            e+i
        }`,
    c = `${
        r+1
    }-${
    (e+1)%s+i
}`,
brepUtil = t.createLineEdge(n.get(alg), n.get(c));
continuous.set(`${
    alg
}>${
c
}`, brepUtil)
}
i  +=  s
}
}
}
const s = this._pathClosed ? this.path3d.length : this.path3d.length + 1;
for (let alg = 0; alg < e.length; alg++) {

    let r = 0;
    for (let c = 0; c < e[alg].length; c++) {

        for (let brepUtil = 0; brepUtil < e[alg][c].length; brepUtil++) {

            const d = `${
                alg
            }-${
            brepUtil+r
        }`,
    coedge3d = `${
        (alg+1)%s
    }-${
    brepUtil+r
}`,
wire = t.createEdge(e[alg][c][brepUtil], n.get(d), n.get(coedge3d));
continuous.set(`${
    d
}>${
coedge3d
}`, wire), i[c][brepUtil]  &&  wire.setSmooth(!0)
}
r  +=  e[alg][c].length
}
}
let c;
if (this.topoTrack) {

    c = [];
    for (let t = 0; t < e[0][0].length; t++) {

        const e = [];
        null  ==  c  ||  c.push(e)
    }
}
for (let n = 0; n < e.length; n++) {

    const alg = (n + 1) % s;
    let i = 0;
    for (let s = 0; s < e[n].length; s++) {

        const brepUtil = e[n][s].length;
        for (let d = 0; d < e[n][s].length; d++) {

            const vertex = (d + 1) % brepUtil,
            edge = `${
                n
            }-${
            d+i
        }`,
    shell = `${
        n
    }-${
    vertex+i
}`,
m = `${
    alg
}-${
d+i
}`,
brepBody = `${
    alg
}-${
vertex+i
}`,
x = [new coedge3d(continuous.get(`${
        edge
    }>${
    shell
}`), !0), new coedge3d(continuous.get(`${
shell
}>${
brepBody
}`), !0), new coedge3d(continuous.get(`${
m
}>${
brepBody
}`), !1), new coedge3d(continuous.get(`${
edge
}>${
m
}`), !1)],
y = e[n][s][d],
bodyUtil = e[n][s][vertex];
let b, _ = !0;
if (this.path3d[n] instanceof r.Arc3d) {

    const e = y,
    t = bodyUtil,
    n = t.getCenter().subtracted(e.getCenter());
    if (n.isZero()) {

        const e = bodyUtil.getStartPt().subtracted(y.getStartPt()).normalize().cross(y.getStartTangent()).normalize();
        b = new r.Plane(y.getStartPt(), e)
    } else r.MathUtil.isNearlyEqual(e.getRadius(), t.getRadius()) ? (b = r.Cylinder.makeCylinderByArc3d(e), n.dot(e.getNormal()) > 0  &&  (_ = !1)) : (b = r.Cone.makeConeByArc3ds(e, t), n.dot(e.getNormal()) > 0  &&  (_ = !1))
} else {

const e = new r.Vector3(y.getStartPt(), bodyUtil.getStartPt()).normalize(),
t = bodyUtil.toVector3().normalized(),
n = e.cross(t).normalize().cross(t);
b = new r.Plane(bodyUtil.getStartPt(), t, n)
}
const previewType = new wire(x);
_  ||  previewType.reverse();
const sweepErrorCode = new face(b, _, [previewType]);
null  ==  c  ||  c[d].push(sweepErrorCode), t.addFace(sweepErrorCode)
}
i  +=  brepUtil
}
}
if (this.topoTrack) {

    const e = this.polygon2d.getAllCurves();
    e.forEach(((t, n) => {

        var continuous;
        const alg = this._profileReverse ? e.length - n - 1 : n;
        null   == =  (continuous = this.topoTrack)  ||  void 0   == =  continuous  ||  continuous.set(e[alg], c[n])
    }))
}
if (!this._pathClosed) {

    {

        const n = 0;
        let alg = 0;
        const i = [];
        for (let t = 0; t < e[n].length; t++) {

            const r = e[n][t].length,
            s = [];
            for (let e = 0; e < r; e++) s.push(new coedge3d(continuous.get(`${
                n
            }-${
            e+alg
        }>${
        n
    }-${
    (e+1)%r+alg
}`), !0));
i.push(new wire(s)), alg  +=  r
}
const s = i[0].getCoedge3ds()[0].getStartVertex().getPoint(),
c = new r.Plane(s, this.coordinate.getDx(), this.coordinate.getDy()),
brepUtil = new face(c, !1, i);
t.addFace(brepUtil), this.topoTrack  &&  this.topoTrack.set(1, [brepUtil])
} {

const n = e.length;
let alg = 0;
const i = [];
for (let t = 0; t < e[n - 1].length; t++) {

    const r = e[n - 1][t].length,
    s = [];
    for (let e = 0; e < r; e++) s.push(new coedge3d(continuous.get(`${
        n
    }-${
    e+alg
}>${
n
}-${
(e+1)%r+alg
}`), !0));
i.push(new wire(s)), alg  +=  r
}
const s = e[e.length - 1][0].map((e => e.getEndPt())),
c = this._getPointsCCWNormal(s);
if (!c) throw new Error("sweep: get normal failed!");
const brepUtil = i[0].getCoedge3ds()[0].getStartVertex().getPoint(),
d = new r.Plane(brepUtil, c),
vertex = new face(d, !0, i);
t.addFace(vertex), this.topoTrack  &&  this.topoTrack.set(0, [vertex])
}
}
}
_extendCurve(e) {

    if (e instanceof r.Line3d) return new r.Line3d(e.getOrigin(), e.getDirection(), [-r.CONST.MODEL_MAX_LENGTH, r.CONST.MODEL_MAX_LENGTH]);
    if (e instanceof r.Arc3d) return e.getCircle();
    throw new Error("不支持的曲线类型")
}
_getPointsCCWNormal(e) {

    const t = this._getNormalOfPtSequence(e);
    if (!t) return;
    const n = new r.Plane(e[0], t),
    continuous = e.map((e => n.getUVAt(e)));
    return new r.Loop(continuous).isAnticlockwise() ? t : t.reverse()
}
_getNormalOfPtSequence(e) {

    let t;
    for (let n = 0, continuous = e.length; n < continuous; n++) {

        const alg = e[n];
        for (let r = n + 1; r < continuous + n; r++) {

            const i = e[r % continuous];
            for (let s = r + 1; s < continuous + n; s++) {

                const n = e[s % continuous];
                if (t = this._getNormalOfThreePoints(alg, i, n), t) break
            }
        if (t) break
    }
if (t) break
}
return t
}
_getNormalOfThreePoints(e, t, n) {

    const continuous = t.subtracted(e),
    alg = n.subtracted(e),
    i = n.subtracted(t);
    if (r.MathUtil.isNearlyZero(continuous.getLength())  ||  r.MathUtil.isNearlyZero(alg.getLength())  ||  r.MathUtil.isNearlyZero(i.getLength())) return;
    const s = continuous.cross(alg);
    return s.isZero() ? void 0 : s.normalize()
}
}
var previewType, sweepErrorCode, revolveErrorCode, P, loftType;

function T(e) {

    if (!e  ||  !e.getShell()) return;
    let t = e.getShell();
    t  &&  t.deleteFace(e);
    for (const n of e.getCoedge3ds()) {

        const e = n.getEdge();
        if (e) {

            const continuous = e.getStartVertex(),
            alg = e.getEndVertex();
            e.deleteCoedge3d(n), e.getCoedge3ds().length  <=  0  &&  (e.dispose(), t = e.getParent()  ||  t, null  ==  t  ||  t.deleteEdge(e)), continuous.getEdges().length  <=  0  &&  (t = continuous.getParent()  ||  t, null  ==  t  ||  t.deleteVertex(continuous)), alg.getEdges().length  <=  0  &&  (t = alg.getParent()  ||  t, null  ==  t  ||  t.deleteVertex(alg))
        }
}
}

function M(e, t = !0) {

    return e.sameDir   == =  t ? e.edge.getEndVertex() : e.edge.getStartVertex()
}

function F(e, t) {

    if (!e  ||  !t) return !1;
    if (M(t, !1)   == =  M(e)  &&  M(t)   == =  M(e, !1)) {

        if (r.MathAlg.PositionJudge.curveCurveOverlap(e.edge.getCurve(), t.edge.getCurve())   == =  r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) return !0
    }
return !1
}

function k(e, t, n) {

    let continuous, alg;
    const i = e.edge.getCurve(),
    s = i.getRange();
    if (!n  ||  n < r.Tolerance.LENGTH_EPS) {

        const n = e.sameDir   == =  t ? s.min : s.max;
        continuous = !0   == =  e.sameDir ? i.getTangentAt(n) : i.getTangentAt(n).reversed()
    } else {

    const r = e.sameDir   == =  t ? e.edge.getStartVertex().getPoint() : e.edge.getEndVertex().getPoint(),
    c = e.sameDir   == =  t ? s.min + n : s.max - n;
    alg = i.getPtAt(c), continuous = !0   == =  t ? alg.subtracted(r) : r.subtracted(alg)
}
return continuous
}

function V(e, t, n, continuous) {

    if (!t.length) return;
    const alg = M(e),
    i = [];
    for (const e of t) e.getStartVertex()   == =  alg  &&  i.push({

        edge: e,
        sameDir: !0
    }), e.getEndVertex()   == =  alg  &&  i.push({

    edge: e,
    sameDir: !1
});
let s, c = -10;
const brepUtil = k(e, !1, 0).reversed(),
d = n.getNormAtPoint(alg.getPoint()),
coedge3d = continuous ? 1 : -1;
for (const t of i) {

    let n = coedge3d * brepUtil.angleTo(k(t, !0, 0), d);
    if (r.MathUtil.isNearlyZero(n)  ||  r.MathUtil.isNearlyEqual(n, 2 * Math.PI)  ||  r.MathUtil.isNearlyEqual(n, -2 * Math.PI))
    if (t.edge   == =  e.edge) n = continuous ? 0 : -2 * Math.PI;
    else {

        const continuous = .1,
        alg = k(t, !0, continuous);
        n = k(e, !1, continuous).reversed().angleTo(alg, d) > Math.PI ? 2 * Math.PI * coedge3d : 0
    }
if (r.MathUtil.isNearlyBigger(n, c)) s = t, c = n;
else if (r.MathUtil.isNearlyEqual(n, c)) {

    const n = .1,
    continuous = k(t, !0, n),
    alg = k(s, !0, n),
    r = k(e, !1, n).reversed();
    coedge3d * r.angleTo(continuous, d) > coedge3d * r.angleTo(alg, d)  &&  (s = t)
}
}
return s
}(function(e) {

e[e.TryGenerate = 0] = "TryGenerate", e[e.GenerateOnly = 1] = "GenerateOnly", e[e.PreviewOnly = 2] = "PreviewOnly"
})(previewType  ||  (previewType = {
})),
function(e) {

    e.CoordinateZUnparallelWithPath = "CoordinateZUnparallelWithPath", e.PathReversedConnection = "PathReversedConnection", e.PathTwistedLoop = "PathTwistedLoop", e.SurfaceDegenerate = "SurfaceDegenerate"
}(sweepErrorCode  ||  (sweepErrorCode = {
})),
function(e) {

    e.InputInvalidLoop = "InputInvalidLoop", e.AllCurveInRevolveLine = "AllCurveInRevolveLine", e.PathProjectError = "PathProjectError", e.InvalidRevolveBody = "InvalidRevolveBody"
}(revolveErrorCode  ||  (revolveErrorCode = {
})),
function(e) {

    e.InputInvalidRadius = "InputInvalidRadius", e.InputInvalidEdges = "InputInvalidEdges", e.FilletSelfIntersect = "FilletSelfIntersect", e.InvalidFilletBody = "InvalidFilletBody"
}(P  ||  (P = {
})),
function(e) {

    e[e.CURVESLOFT = 0] = "CURVESLOFT", e[e.FACESLOFT = 1] = "FACESLOFT"
}(loftType  ||  (loftType = {
}));
class N {

    constructor() {

        this.edges = [], this.bc3ds = []
    }
add(e, t) {

    this.edges.push({

        edge: e,
        bSameDir: t
    });
const n = e.getCurve().clone();
t  ||  n.reverse(), this.bc3ds.push(n)
}
getArea(e) {

    if (void 0   == =  this._area) {

        this.bc2ds = [];
        for (const t of this.bc3ds) this.bc2ds.push(e.getCurve2d(t));
        this._area = r.MathAlg.LoopArea.areaOfLoop(this.bc2ds)
    }
return this._area
}
prepareData(e) {

    this.bc2ds = [], this.box = new r.Box3, this.approxPts = [];
    for (const t of this.bc3ds) this.bc2ds.push(e.getCurve2d(t)), this.approxPts.push(e.getUVAt(t.getStartPt())), this.approxPts.push(e.getUVAt(t.getEndPt())), this.box.union(t.getBoundingBox())
}
reverse() {

    this.edges.forEach((e => {

        e.bSameDir = !e.bSameDir
    })), this.edges.reverse(), this.bc3ds.forEach((e => {

    e.reverse()
})), this.bc3ds.reverse()
}
}
class D {

    constructor(e, t) {

        this.loops = e, this.plane = t
    }
outerLoop() {

    return this.loops[0]
}
addInnerLoop(e) {

    this.loops.push(e)
}
}

function B(e, t, n, continuous, alg) {

    const r = function(e, t, n, continuous, alg) {

        let r = {

            edge: e,
            sameDir: t
        };
    const i = [],
    s = [];
    for (; r;) {

        s.push(r), F(i.length ? i[i.length - 1] : void 0, r) ? i.pop() : i.push(r);
        const e = alg(M(r));
        if (!e) break;
        if (r = V(r, e, n, continuous), !r) break;
        if (s.some((e => e.edge   == =  r.edge  &&  e.sameDir   == =  r.sameDir))) break
    }
let c = [];
for (; i.length  >=  1;) {

    if (M(i[0], !1)   == =  M(i[i.length - 1])) {

        for (; i.length  >=  2  &&  F(i[0], i[i.length - 1]);) i.splice(0, 1), i.pop();
        c = i.slice();
        break
    }
i.shift()
}
if (!c.every((t => t.edge  ! ==   e))) return c
}(e, t, n, continuous, (e => e.getEdges().filter((e => alg ? alg.has(e)  &&  n.containsCurve(e.getCurve()) : n.containsCurve(e.getCurve())))));
if (r  &&  r.length) return function(e) {

    const t = new N;
    for (const n of e) t.add(n.edge, n.sameDir);
    return t
}(r)
}

function R(e, t, n = !1) {

    const continuous = t,
    alg = [];
    class i {

        constructor(e) {

            this.loop = e, this.nesting = [], this.level = 0
        }
}

function s(e, t, n) {

    const continuous = e.loop.getArea(t) > 0,
    r = continuous ? t : function(e) {

        return e.clone().reverse()
    }(t),
i = e.loop,
c = new D([i], r);
alg.push(c), n.set(i, !0);
let brepUtil = -1,
d = 0;
for (const alg of e.nesting)
if (alg.level > brepUtil  &&  (brepUtil = alg.level, d++), !n.get(alg.loop))
if (2   == =  d) s(alg, t, n);
else if (1   == =  d) {

    alg.loop.getArea(t) > 0  ! ==   continuous ? (c.addInnerLoop(alg.loop), n.set(alg.loop, !0)) : s(alg, t, n)
}
}
let c = function(t, n) {

    e.forEach((e => e.prepareData(t)));
    const continuous = n.map((e => new i(e)));

    function alg(e, t) {

        for (const n of t.approxPts)
        if (r.MathAlg.PositionJudge.ptToLoop(n, new r.Loop(e.bc2ds)).type  ! ==   r.MathAlg.PtLoopPositonType.IN) return !1;
        return !0
    }
for (let e = 0; e < continuous.length; ++e) {

    const t = continuous[e];
    for (let n = 0; n < continuous.length; ++n) {

        if (e   == =  n) continue;
        const r = continuous[n];
        alg(t.loop, r.loop)  &&  (t.nesting.push(r), r.level++)
    }
}
for (const e of continuous) e.nesting.sort(((e, t) => e.level - t.level));
return continuous.filter((e => 0   == =  e.level))
}(t, e);
if (n) {

    const e = [];
    c.forEach((t => {

        t.loop.getArea(continuous) > 0 ? e.push(t) : t.nesting.forEach((t => {

            t.level--, e.push(t)
        }))
})), c = e.filter((e => 0   == =  e.level))
}
const brepUtil = new Map;
e.forEach((e => brepUtil.set(e, !1)));
for (const e of c) 0   == =  e.level  &&  s(e, continuous, brepUtil);
return alg
}
class shellModelingUtil {

    static divideFacesIntoCoplanarGroups(e, t = new r.Vector3) {

        const n = (e, t) => {

            if (0   == =  t.length) return !1;
            const n = e.getSurface();
            for (const continuous of t) {

                const t = continuous[0].getSurface();
                if (r.MathAlg.CalculateOverlap.isSurfacesCoplaner(n, t, r.Tolerance.DEFAULT)) return continuous.push(e), !0
            }
        return !1
    },
continuous = e => {

    const n = t.subtracted(e.getOrigin()).dot(e.getNorm());
    return "" + Math.round(1e5 * Math.abs(n))
},
alg = [],
i = new Map;
for (const t of e) {

    let e = alg;
    const r = t.getSurface();
    if (r.isPlane()) {

        const t = continuous(r);
        e = i.get(t), e  ||  (e = [], i.set(t, e))
    }
n(t, e)  ||  e.push([t])
}
return alg.push(...Array.from(i.values()).flat()), alg
}
static divideFacesIntoConnectGroups(e, t = !0) {

    let n;
    n = t ? e => {

        const t = new Set;
        return e.getVertexes().forEach((e => e.getFaces().forEach((e => t.add(e))))), Array.from(t)
    } : e => {

    const t = new Set;
    for (const n of e.getWires()) n.getCoedge3ds().forEach((e => e.getTwins().forEach((e => t.add(e.getFace())))));
    return Array.from(t)
};
const continuous = new Set(e),
alg = [],
r = new Set;
for (const t of e) {

    if (r.has(t)) continue;
    const e = this._getFaceGroup(t, n, continuous);
    e.forEach((e => r.add(e))), alg.push(Array.from(e))
}
return alg
}
static detectFacesFromEdges(e, t) {

    const n = new Set(e),
    continuous = [],
    alg = new Map;
    n.forEach((e => alg.set(e, !0)));
    for (const [e, r] of alg)
    if (r) {

        const r = B(e, !0, t, !0, n);
        if (r  &&  r.edges.every((e => alg.get(e.edge)))) {

            continuous.push(r);
            for (const e of r.edges) alg.get(e.edge)  &&  alg.set(e.edge, !1), n.delete(e.edge)
        }
}
const i = r.MathAlg.ILoopsToPolygonExes.execute(continuous, !0, !1, (e => {

    const n = e.bc3ds.map((e => t.getCurve2d(e)));
    return new r.Loop(n)
}));
return i
}
static getCoplanarPlane(e) {

    let t;
    const n = [];
    for (const t of e)
    if (t instanceof r.Arc3d) {

        const e = t;
        n.push(new r.Plane(e.getCoord()))
    } else t instanceof r.OffsetCurve3d  &&  t.getBaseCurve() instanceof r.Arc3d  &&  n.push(new r.Plane(t.getBaseCurve().getCoord()));
if (n.length) {

    t = n[0];
    for (let e = 1; e < n.length; e++) {

        if (!n[e].isCoplanar(t)) return {

            plane: void 0,
            state: -1
        }
}
}
const continuous = [];
for (const t of e) {

    let e = [];
    e = t.isNurbsCurve3d() ? t.getControlPoints().slice() : t.discrete(), e.forEach((e => {

        continuous.every((t => !t.equals(e)))  &&  continuous.push(e)
    }))
}
if (t  ||  (t = r.Plane.makePlaneByPoints(continuous)), t) {

    return continuous.every((e => t.containsPoint(e))) ? {

        plane: t,
        state: 1
    } : {

    plane: void 0,
    state: -1
}
}
return {

    plane: void 0,
    state: 0
}
}
static _getFaceGroup(e, t, n) {

    const continuous = [],
    alg = new Set;
    let r = 0;
    for (continuous.push(e), alg.add(e); r < continuous.length;) {

        const e = continuous[r];
        for (const r of t(e)) !alg.has(r)  &&  n.has(r)  &&  (continuous.push(r), alg.add(r));
        r++
    }
return alg
}
}

function U(e) {

    if (1   == =  e.length) return e[0];
    const t = e.map((e => e.getSurface()));
    if (!t.every((e => e.isPlane()))) return;
    const n = new Set,
    continuous = new Set;
    for (const t of e)
    for (const e of t.getEdges()) continuous.has(e) ? (continuous.delete(e), n.add(e)) : continuous.add(e);
    if (!n.size) return;
    const alg = t.length ? t[0] : void 0,
    r = shellModelingUtil.detectFacesFromEdges(Array.from(continuous), alg);
    if (1  ! ==   r.length) return;
    let i;
    for (const e of r) {

        const t = e.map((e => {

            const t = e.edges.map((e => new coedge3d(e.edge, e.bSameDir)));
            return new wire(t)
        }));
    i = new face(alg.clone(), !0, t)
}
const s = e[0].getShell();
return i  &&  (s.addFace(i), e.forEach((e => T(e)))), i
}
class O {

    static makeByLoops3d(e, t, n = r.Tolerance.DEFAULT) {

        return new O(e, t, void 0, n)
    }
static makeByLoops2d(e, t, n, continuous = r.Tolerance.DEFAULT) {

    return new O(e, t, n, continuous)
}
static _getStartCoord(e) {

    const t = e[0],
    n = t.getStartPt(),
    continuous = t.getStartTangent(),
    alg = r.CurveUtil.getDzByCurves(e),
    i = e => {

        const t = e.cross(continuous);
        e.dot(alg) < 0  &&  t.reverse();
        const i = continuous.cross(t);
        return new r.Coordinate3(n, t, i)
    };
if (!t.isLineLike()) return i(r.CurveUtil.getDzByCurve(t));
const s = e => {

    const t = continuous.cross(e);
    t.dot(alg) < 0  &&  t.reverse();
    const i = t.cross(continuous);
    return new r.Coordinate3(n, i, t)
},
c = e[e.length - 1];
if (c.getEndPt().equals(t.getStartPt())) {

    if (!c.isLineLike()) return i(r.CurveUtil.getDzByCurve(c));
    const e = c.getEndTangent();
    if (!e.isParallel(continuous)) return s(e)
}
const brepUtil = e[1 % e.length];
{

    if (!(brepUtil instanceof r.Line3d)) return i(r.CurveUtil.getDzByCurve(brepUtil));
    const e = brepUtil.getStartTangent();
    if (!e.isParallel(continuous)) return s(e)
}
return i(alg)
}
static _refineBaseCoord(e, t, n, continuous) {

    const {

        minCurves1: alg
    } = O._findNearestCurves(n, e.getOrigin(), continuous);
let i, s, c = 0,
brepUtil = 0,
d = n[0].getRange().min;
for (const t of alg) {

    const continuous = n[t.pi].getTangentAt(t.t).dot(e.getDz());
    Math.abs(continuous) > Math.abs(c)  &&  (c = continuous, brepUtil = t.pi, d = t.t)
}
if (c > 0) i = e, s = t;
else {

    i = new r.Coordinate3(e.getOrigin(), e.getDx().reverse(), e.getDy());
    const n = r.Matrix3.makeMirror({

        x: 0,
        y: 0
    }, {

    x: 0,
    y: 1
}),
continuous = n.decompose();
t.forEach((e => e.reverse())), t.forEach((e => e.map((e => e.reverse())))), s = t.map((e => e.map((e => e.transformed(n, {

    svd: continuous
})))))
}
for (let e = brepUtil; e  >=  0; e--) {

    const t = n[e],
    continuous = e   == =  brepUtil ? d : t.getRange().max,
    alg = t.getTangentAt(continuous);
    i = O._rotateCoord(i, alg).coord;
    const r = t.getStartTangent();
    i = O._rotateCoord(i, r).coord
}
return i.setOrigin(n[0].getStartPt()), {

    coord: i,
    loops: s
}
}
static _rotateCoord(e, t, n = e.getOrigin(), continuous) {

    const alg = e.getDz();
    if (alg.isParallel(t)) {

        if (alg.dot(t) > 0) {

            const t = e.clone();
            return t.setOrigin(n), {

                coord: t,
                rotateAxis: e.getDy(),
                rotateAngle: 0
            }
    }
r.MathError.assert(continuous, sweepErrorCode.PathReversedConnection, r.MathErrorType.Input, e, e.getDz(), t)
}
const i = continuous  ||  alg.cross(t).normalize(),
s = alg.angleTo(t, i),
c = {

    x: 0,
    y: 0,
    z: 0
},
brepUtil = e.getDx().rotate(c, i, s),
d = e.getDy().rotate(c, i, s);
return {

    coord: new r.Coordinate3(n, brepUtil, d),
    rotateAxis: i,
    rotateAngle: s
}
}
static _findNearestCurves(e, t, n) {

    let continuous = r.CONST.MODEL_MAX_LENGTH,
    alg = [],
    i = r.CONST.MODEL_MAX_LENGTH,
    s = [];
    for (let c = 0; c < e.length; c++) {

        const brepUtil = e[c],
        d = r.MathAlg.CalculateDistance.pointToCurve3dInfo(t, brepUtil),
        coedge3d = d.distance;
        if (coedge3d > i + n) continue;
        const wire = {

            t: d.param,
            pi: c
        };
    coedge3d < continuous - n ? (i = continuous, s = alg, continuous = coedge3d, alg = [wire]) : coedge3d < continuous + n ? alg.push(wire) : coedge3d < i - n ? (i = coedge3d, s = [wire]) : s.push(wire)
}
return {

    minCurves1: alg,
    minCurves2: s
}
}
static _getFrameCurveDirection(e, t, n, continuous) {

    const alg = e.getSurface(),
    r = t.getSurface(),
    i = alg.getNormAt(alg.getUVAt(n)).multiply(e.getSameDirWithSurface() ? 1 : -1),
    s = r.getNormAt(r.getUVAt(n)).multiply(t.getSameDirWithSurface() ? 1 : -1),
    c = i.added(s);
    return continuous.cross(c)
}
static _intersectSurfaces(e, t, n, continuous, alg, i) {

    const s = O._getFrameCurveDirection(e, t, continuous, n),
    c = r.MathAlg.CalculateIntersect.surfacesNearPoint(e.getSurface(), t.getSurface(), continuous, s, i, !0);
    if (!c) return;
    c.getTangentAt(c.getParamAt(continuous)).dot(s) < 0  &&  c.reverse();
    let brepUtil = c.getParamAt(continuous);
    if (Math.abs(brepUtil - c.getRange().max) < r.Tolerance.NUMBER_EPS  &&  c.getStartPt().equals(c.getEndPt(), i.edgeLengthEps)  &&  (brepUtil = c.getRange().min), alg) {

        const e = c.getParamAt(alg);
        if (r.MathUtil.isNearlyBiggerOrEqual(e, brepUtil)) {

            c.setRange(brepUtil, e);
            const t = c.getRange();
            t instanceof r.PeriodInterval  &&  r.MathUtil.isNearlyEqual(brepUtil, e)  &&  c.setRange(brepUtil, brepUtil + t.period)
        } else r.MathError.warn(!1, "wierd frame curve direction"), c.setRange(e, brepUtil), c.reverse()
} else c.setRangeInfinit(brepUtil);
return c
}
static _reduceCurveXResult(e, t) {

    const n = r.CONST.MODEL_MAX_LENGTH,
    continuous = {

        point: new r.Vector3(n, n, n),
        param: n,
        xCoedges: []
    },
alg = t.edgeLengthEps2,
i = e.reduce(((e, t) => e.point.sqDistanceTo(t.xPoint.point) < alg ? (e.xCoedges.push({

    coedge: t.coedge,
    param: t.xPoint.param2
}), e) : t.xPoint.param1 < e.param ? {

point: t.xPoint.point,
param: t.xPoint.param1,
xCoedges: [{

        coedge: t.coedge,
        param: t.xPoint.param2
    }]
} : e), continuous);
return i
}
static _removeGeoms(e, t, n) {

    const continuous = new Set(n);
    let alg = new Set(e),
    r = new Set;
    const i = new Set,
    s = new Set,
    c = (e, t) => {

        if (!i.has(e)) {

            if (t) {

                const n = e.getAnotherVertex(t);
                if (continuous.has(t)  &&  n) return;
                n  &&  !continuous.has(n)  &&  r.add(n)
            }
        for (const t of e.getCoedge3ds()) {

            const e = t.getWire();
            if (e  &&  (e.deleteCoedge3d(t), 0   == =  e.getCoedge3ds().length)) {

                const t = e.getParent();
                t.getShell().deleteFace(t), t.dispose()
            }
    }
e.getShell().deleteEdge(e), e.dispose(), i.add(e)
}
};
for (; alg.size > 0;) {

    for (const e of alg)
    if (!s.has(e)) {

        for (const t of e.getEdges()) c(t, e);
        continuous.has(e)  ||  e.getShell().deleteVertex(e), s.add(e)
    }
alg = r, r = new Set
}
for (const e of t) c(e)
}
static _removeIsolatedVertices(e) {

    const t = new Set;
    for (const n of e.getEdges()) t.add(n.getStartVertex()), t.add(n.getEndVertex());
    for (const n of e.getVertexs()) t.has(n)  ||  e.deleteVertexByTag(n.tag)
}
constructor(e, t, n, continuous = r.Tolerance.DEFAULT) {

    this.paths = e, this.baseCoord = n, this.tol = continuous, this.baseLoops = [], this.baseLoop3ds = [], t[0][0] instanceof r.Curve2d ? this.baseLoops = t : this.baseLoop3ds = t, this.edgeTol = new r.Tolerance(continuous.edgeLengthEps, continuous.edgeLengthEps, .1 * continuous.edgeLengthEps, continuous.edgeLengthEps)
}
execute(e = previewType.TryGenerate, t = !1) {

    if (e   == =  previewType.GenerateOnly) return this.executeGenerate();
    if (e   == =  previewType.PreviewOnly) return this.executePreview(t);
    try {

        return this.executeGenerate()
    } catch (e) {

    return this.executePreview(t)
}
}
executeGenerate() {

    if (this._validateInputs(), this._initPaths(), this._initProfiles(), this._orderPathForRing(), this._initTopo(), this._makeSingleRing()) return this.body;
    if (this._initGeoms(), this.isPathClosed)
    for (let e = 0; e < this.baseLoops.length; e++) {

        const t = this._buildFirstOpenFaces(e);
        let n = t.faces;
        for (let t = 0; t < this.paths.length - 1; t++) n = this._closeOpenFace(e, t, n);
        this._connectLastLoop(e, n, t.faces, t.coedges)
    } else
for (let e = 0; e < this.baseLoops.length; e++) {

    let t = this._buildLoopOnFirstFace(e);
    for (let n = 0; n < this.paths.length - 1; n++) t = this._closeOpenFace(e, n, t);
    this._closeLastLoop(e, t)
}
return O._removeIsolatedVertices(this.body), this._reverseSweepFaces(), this._splitExtendCurves(), this._setSmoothVerticesAndEdges(), this.body
}
executePreview(e = !1) {

    if (this._validateInputs(), this._initPaths(), this._initProfiles(), this.pathIndexOffset = 0, this._initTopo(), this._makeSingleRing()) return this.body;
    this._initGeoms();
    for (let e = 0; e < this.baseLoops.length; e++) {

        const t = this.baseLoops[e].length,
        n = this.paths.length,
        continuous = this.basePointLoops[e],
        alg = continuous.length,
        i = [],
        s = [],
        c = [],
        brepUtil = [];
        for (let t = 0; t < n; t++) i.push(this._buildSweepFaces(e, t)), s.push(this._buildSweepEdges(e, t));
        if (!this.isPathClosed) {

            const t = this.startCoords[0];
            brepUtil.push(this._buildVertices(e, 0, t));
            const n = this.baseLoops[e].map((e => r.MathAlg.CalculateProject.curve2dTo3d(e, t))),
            continuous = this._buildFrameEdges(e, 0, brepUtil[0], n);
            c.push(continuous), this.isProfilesClosed[e]  &&  this.topo.firstFace.addWire(new wire(continuous.map((e => new coedge3d(e, !0)))))
        }
    for (let d = this.isPathClosed ? 0 : 1; d < n; d++) {

        const coedge3d = (d - 1 + n) % n,
        wire = s[coedge3d],
        vertex = s[d],
        edge = [],
        shell = this.midCoordInfos[coedge3d];
        for (let t = 0; t < alg; t++) {

            const n = continuous[t].transformed(shell.mat),
            alg = r.MathAlg.CalculateIntersect.curve3dsNearPoint(wire[t].getCurve(), vertex[t].getCurve(), n, this.tol);
            r.MathError.warn(alg, "No intersect point between curves");
            const i = alg ? alg.point : n,
            s = this._createVertex(i, d, e, t);
            edge.push(s)
        }
    brepUtil.push(edge);
    const m = [],
    face = this.paths[coedge3d].getEndTangent(),
    brepBody = this.paths[d].getStartTangent(),
    x = face.isParallel(brepBody, this.tol.angleEps);
    for (let continuous = 0; continuous < t; continuous++) {

        let t;
        x ? t = r.MathAlg.CalculateProject.curve2dTo3d(this.baseLoops[e][continuous], this.midCoordInfos[coedge3d].coord) : (t = O._intersectSurfaces(i[(d - 1 + n) % n][continuous], i[d][continuous], this.midCoordInfos[coedge3d].coord.getDz(), edge[continuous].getPoint(), edge[(continuous + 1) % alg].getPoint(), this.tol), t  &&  0  ! ==   t.getLength()  ||  (t = new r.Line3d(edge[continuous].getPoint(), edge[(continuous + 1) % alg].getPoint())));
        const s = this._createFrameEdge(t, edge[continuous], edge[(continuous + 1) % alg], d, e, continuous);
        m.push(s)
    }
c.push(m)
}
if (this.isPathClosed) brepUtil.push(brepUtil[0]), c.push(c[0]);
else {

    const t = this.endCoords[n - 1];
    brepUtil.push(this._buildVertices(e, n, t));
    const continuous = this.baseLoops[e].map((e => r.MathAlg.CalculateProject.curve2dTo3d(e, t))),
    alg = this._buildFrameEdges(e, n, brepUtil[n], continuous);
    c.push(alg), this.isProfilesClosed[e]  &&  this.topo.lastFace.addWire(new wire(alg.map((e => new coedge3d(e, !0)))))
}
for (let e = 0; e < n; e++) {

    for (let t = 0; t < alg; t++) {

        const n = s[e][t],
        continuous = brepUtil[e][t],
        alg = brepUtil[e + 1][t],
        i = n.getCurve(),
        c = i.getParamAt(continuous.getPoint()),
        d = i.getParamAt(alg.getPoint());
        c  <=  d  ||  i.getRange() instanceof r.PeriodInterval ? i.setRange(c, d) : (i.setRange(d, c), i.reverse()), n.setStartVertex(continuous), n.setEndVertex(alg)
    }
for (let n = 0; n < t; n++) {

    const t = new coedge3d(c[e][n], !0),
    continuous = new coedge3d(s[e][(n + 1) % alg], !0),
    brepUtil = new coedge3d(c[e + 1][n], !1),
    d = new coedge3d(s[e][n], !1),
    vertex = continuous.getCurve() instanceof r.ExtendCurve3d ? continuous.getEdge().getCurve().getBaseCurve() : continuous.getEdge().getCurve(),
    edge = d.getCurve() instanceof r.ExtendCurve3d ? d.getEdge().getCurve().getBaseCurve() : d.getEdge().getCurve();
    if (r.MathUtil.isNearlyZero(vertex.getLength())  &&  i[e][n].getSurface().isSweepSurface()) {

        const e = t.getEdge().getCurve().getRange().max,
        n = new r.Line2d(new r.Vector2(e, edge.getRange().min), new r.Vector2(e, edge.getRange().max));
        continuous.setPCurve(n)
    }
if (r.MathUtil.isNearlyZero(edge.getLength())  &&  i[e][n].getSurface().isSweepSurface()) {

    const e = brepUtil.getEdge().getCurve().getRange().min,
    t = new r.Line2d(new r.Vector2(e, vertex.getRange().max), new r.Vector2(e, vertex.getRange().min));
    d.setPCurve(t)
}
i[e][n].addWire(new wire([t, continuous, brepUtil, d]))
}
}
}
return this._reverseSweepFaces(), this._splitExtendCurves(), this._setSmoothVerticesAndEdges(), e  &&  this._mergeCoplaneFace(), this.body
}
getTopoTrack(e, t) {

    const n = [];
    for (let e = 0; e < this.baseLoops.length; e++) {

        const t = this.baseLoops[e],
        continuous = this.baseLoopSplitEvos[e],
        alg = [];
        let r, i = -1,
        s = 0;
        for (const e of t) {

            const t = continuous.get(e)[0];
            t   == =  r ? s++ : (i++, s = 0), alg.push({

                mainIdx: i,
                subIdx: s
            }), r = t
    }
n.push(alg)
}
const continuous = this.paths.length;
for (let alg = 0; alg < n.length; alg++) {

    const r = e[alg],
    i = n[alg];
    for (let e = i.length - 1; e  >=  0;) {

        const n = i[e],
        alg = r[n.mainIdx],
        s = new Array(continuous * (n.subIdx + 1)).fill(void 0);
        t.set(alg, s), e  -=  n.subIdx + 1
    }
}
for (const alg of this.body.getFaces()) {

    const r = O._getFaceInfo(alg);
    if (void 0  ! ==   r.isStart) t.set(r.isStart ? 0 : 1, [alg]);
    else {

        const i = n[r.loopIndex][r.edgeIndex];
        t.get(e[r.loopIndex][i.mainIdx])[r.pathIndex + continuous * i.subIdx] = alg
    }
}
return t
}
_validateInputs() {
}
_initPaths() {

    const e = [];
    for (let t = 1; t < this.paths.length; t++)
    if (this.paths[t - 1].isLine()) {

        const n = new r.Line3d(this.paths[t - 1].getStartPt(), this.paths[t].getStartPt());
        e.push(n)
    } else e.push(this.paths[t - 1].clone());
e.push(this.paths[this.paths.length - 1].clone()), this.paths = e;
{

    const e = r.MathAlg.CurveCurveMerge.mergeLoopCurve3ds(this.paths),
    t = r.CurveUtil.simplifyCurves3d(e, {

        smoothPolyToLines: !0,
        splitOffsetCurve: !0
    });
this.paths = t.curves, this.pathSplitEvo = t.evolution, this.isPathClosed = this.edgeTol.areNear(this.paths[0].getStartPt(), this.paths[this.paths.length - 1].getEndPt())
}
let t;
if (this.baseCoord) {

    const e = O._refineBaseCoord(this.baseCoord, this.baseLoops, this.paths, this.tol.edgeLengthEps);
    t = e.coord, this.baseLoops = e.loops
} else t = O._getStartCoord(this.paths);
this.startCoords = [t], this.endCoords = [], this.midCoordInfos = [];
for (let e = 0; e < this.paths.length; e++) {

    const t = this.paths[e],
    n = t.getEndTangent(),
    continuous = t.getEndPt(),
    alg = O._rotateCoord(this.startCoords[e], n, continuous, r.CurveUtil.getDzByCurve(t)).coord;
    if (this.endCoords.push(alg), !this.isPathClosed  &&  e   == =  this.paths.length - 1) break;
    const i = this.paths[(e + 1) % this.paths.length].getStartTangent(),
    s = n.midTo(i).normalize(),
    {

        coord: c,
        rotateAxis: brepUtil,
        rotateAngle: d
    } = O._rotateCoord(alg, s, continuous),
coedge3d = brepUtil.cross(s),
wire = Math.abs(1 / Math.cos(d)),
vertex = new r.Coordinate3(c.getOrigin(), coedge3d, brepUtil),
edge = c.getLocalToWorldMatrix().preMultiply(vertex.getWorldToLocalMatrix()).applyScale({

    x: 0,
    y: 0,
    z: 0
}, {

x: wire,
y: 1,
z: 1
}).preMultiply(vertex.getLocalToWorldMatrix()),
shell = {

    coord: c,
    mat: edge
};
this.midCoordInfos.push(shell);
const m = O._rotateCoord(alg, i).coord;
this.startCoords.push(m)
}
if (this.isPathClosed) {

    const e = this.startCoords.pop();
    r.MathError.assert(this.edgeTol.areNear(this.startCoords[0].getDx(), e.getDx()), sweepErrorCode.CoordinateZUnparallelWithPath, r.MathErrorType.Input, this.startCoords)
}
}
_initProfiles() {

    0   == =  this.baseLoops.length  &&  this._parseBaseLoops3dTo2d();
    const e = this.baseLoops.map((e => r.CurveUtil.simplifyCurves2d(e, {

        smoothPolyToLines: !0,
        splitOffsetCurve: !0
    })));
this.baseLoops = e.map((e => e.curves)), this.baseLoopSplitEvos = e.map((e => e.evolution)), this.isProfilesClosed = this.baseLoops.map((e => e[0].getStartPt().equals(e[e.length - 1].getEndPt())));
for (let e = 0; e < this.baseLoops.length; e++) {

    const t = this.baseLoops[e];
    r.MathAlg.LoopArea.areaOfLoop(t) > 0  !=  (0   == =  e)  &&  (t.forEach((e => e.reverse())), t.reverse())
}
this.basePointLoops = this.baseLoops.map((e => {

    const t = e.length,
    n = e[0].getStartPt(),
    continuous = e[t - 1].getEndPt(),
    alg = n.equals(continuous),
    i = [new r.Vector3((alg ? n.midTo(continuous) : n).toXYZ())];
    for (let n = 1; n < t; n++) {

        const t = e[n - 1].getEndPt(),
        continuous = e[n].getStartPt();
        i.push(new r.Vector3(t.midTo(continuous).toXYZ()))
    }
return alg  ||  i.push(new r.Vector3(continuous.toXYZ())), i
})), this.body = new brepBody
}
_parseBaseLoops3dTo2d() {

    const {

        centroid: e,
        areaNormal: t
    } = r.MathAlg.LoopCentroid.centroidInfoOfCurve3ds(this.baseLoop3ds[0], r.DiscreteParameter.NORMAL), {

    minCurves1: n,
    minCurves2: continuous
} = O._findNearestCurves(this.paths, e, this.tol.lengthEps);
let alg = n.find((e => !this.paths[e.pi].getTangentAt(e.t).isPerpendicular(t)));
if (alg  ||  (alg = continuous.find((e => !this.paths[e.pi].getTangentAt(e.t).isPerpendicular(t)))), !alg) {

    let continuous;
    if (n.length > 0) {

        continuous = this.paths[n[0].pi].getPtAt(n[0].t)
    } else continuous = e;
const alg = new r.Plane(continuous, t);
return void(this.baseLoops = this.baseLoop3ds.map((e => e.map((e => r.MathAlg.CalculateProject.curve3dToPlane(e, alg))).filter((e => e)))))
}
const i = this.startCoords[alg.pi],
s = this.paths[alg.pi],
c = s.getTangentAt(alg.t),
brepUtil = s.getPtAt(alg.t),
d = O._rotateCoord(i, c, brepUtil).coord,
coedge3d = new r.Plane(d);
this.baseLoops = this.baseLoop3ds.map((e => e.map((e => r.MathAlg.CalculateProject.curve3dToPlane(e, coedge3d))).filter((e => e))))
}
_makeSingleRing() {

    if (1  ! ==   this.paths.length) return !1;
    const e = this.paths[0];
    if (e.isLine3d()  ||  e.getStartPt().sqDistanceTo(e.getEndPt()) > this.tol.edgeLengthEps2) return !1;
    for (let t = 0; t < this.baseLoops.length; t++) {

        const n = this.baseLoops[t];
        let continuous, alg, i, s;
        if (e.getStartTangent().equals(e.getEndTangent(), this.tol.edgeLengthEps)) {

            i = this._buildSweepEdges(t, 0), s = this._buildSweepFaces(t, 0), continuous = this._buildVertices(t, 0, this.startCoords[0]);
            const e = new r.Plane(this.startCoords[0]),
            c = n.map((t => e.getCurve3d(t)));
            alg = this._buildFrameEdges(t, 0, continuous, c);
            for (const e of i) e.setCurve(e.getCurve().getBaseCurve())
        } else {

        s = this._buildSweepFaces(t, 0), i = this._buildSingleSweepEdges(t, 0);
        const c = e.getRange(),
        brepUtil = this.midCoordInfos[0];
        continuous = [];
        const d = [];
        for (let e = 0; e < i.length; e++) {

            const n = i[e].getCurve(),
            alg = r.MathAlg.Intersect.curve3dsNearParams(n, n, c.min, c.max, this.tol);
            d.push(alg);
            const s = alg ? alg.point : this.basePointLoops[t][e].transformed(brepUtil.mat),
            coedge3d = this._createVertex(s, 0, t, e);
            continuous.push(coedge3d)
        }
    alg = [];
    const coedge3d = r.Coordinate3.XOY();
    for (let i = 0; i < s.length; i++) {

        const c = s[i].getSurface(),
        d = n[i],
        wire = d.getStartTangent(),
        vertex = new r.Vector3(wire.x, wire.y, 0).vecTransformed(brepUtil.mat),
        edge = d.getRange().min,
        shell = new r.Vector2(edge, e.getRange().min),
        m = new r.Vector2(edge, e.getRange().max),
        face = continuous[i],
        brepBody = continuous[(i + 1) % continuous.length];
        let x = r.MathAlg.Intersect.surfacesSelfIntersect(c, shell, m, vertex, this.tol)  ||  r.MathAlg.Project.curve2dTo3d(d, coedge3d).transformed(brepUtil.mat);
        x.getStartPt().equals(face.getPoint())  &&  x.getEndPt().equals(brepBody.getPoint())  ||  face.getPoint().equals(brepBody.getPoint())  ||  (x = new r.Line3d(face.getPoint(), brepBody.getPoint()));
        const y = this._createFrameEdge(x, face, brepBody, 0, t, i);
        alg.push(y)
    }
for (let e = 0; e < i.length; e++) {

    const t = d[e];
    if (t) {

        const n = i[e].getCurve(),
        [continuous, alg] = t.param1 < t.param2 ? [t.param1, t.param2] : [t.param2, t.param1];
        n.setRange(continuous, alg)
    } else {

    const t = i[e].getCurve(),
    n = continuous[e].getPoint(),
    alg = t.getAllFootParams(n, this.tol.lengthEps),
    s = r.CurveUtil.filterParamsByDistance(alg, n, t, this.tol.lengthEps);
    if (2   == =  s.length) t.setRange(s[0], s[1]);
    else {

        r.MathError.warn(!1, "wierd number of vtx params found");
        const n = t instanceof r.OffsetCurve3d ? t.getBaseCurve() : t,
        continuous = n instanceof r.ExtendCurve3d ? n.getBaseCurve() : n;
        i[e].setCurve(continuous)
    }
}
}
}
for (let e = 0; e < i.length; e++) i[e].setStartVertex(continuous[e]), i[e].setEndVertex(continuous[e]);
for (let e = 0; e < n.length; e++) {

    const t = new coedge3d(alg[e], !0),
    continuous = new coedge3d(i[(e + 1) % i.length], !0),
    c = continuous.getCurve() instanceof r.ExtendCurve3d ? continuous.getEdge().getCurve().getBaseCurve() : continuous.getEdge().getCurve();
    r.MathUtil.isNearlyZero(c.getLength())  &&  continuous.setPCurve(this._getPCurve(i[e].getCurve(), n[e], !1));
    const brepUtil = new coedge3d(alg[e], !1),
    d = new coedge3d(i[e], !1),
    vertex = d.getCurve() instanceof r.ExtendCurve3d ? d.getEdge().getCurve().getBaseCurve() : d.getEdge().getCurve();
    r.MathUtil.isNearlyZero(vertex.getLength())  &&  d.setPCurve(this._getPCurve(i[(e + 1) % i.length].getCurve(), n[e], !0)), s[e].addWire(new wire([t, continuous, brepUtil, d]))
}
}
return this._reverseSweepFaces(), this._splitExtendCurves(), !0
}
_getPCurve(e, t, n) {

    const continuous = e.getRange();
    let alg;
    const i = t.getRange();
    return i.min > i.max  &&  ([i.min, i.max] = [i.max, i.min]), alg = n ? new r.Line2d({

        x: i.min,
        y: continuous.max
    }, {

    x: i.min,
    y: continuous.min
}) : new r.Line2d({

x: i.max,
y: continuous.min
}, {

x: i.max,
y: continuous.max
}), alg
}
_orderPathForRing() {

    if (!this.isPathClosed  ||  1   == =  this.paths.length) return void(this.pathIndexOffset = 0);
    const e = [];
    this.baseLoops.forEach((t => t.forEach((t => {

        e.concat(...t.discrete(r.DiscreteParameter.NORMAL).map((e => r.Vector3.XY(e, 0))))
    }))));
const t = this.paths.length,
n = this.paths.map((e => new r.Line3d(e.getStartPt(), e.getEndPt()))),
continuous = n.map((e => [
    [],
    []
]));
for (let alg = 0; alg < t; alg++) {

    const r = (alg + t - 1) % t,
    i = e.map((e => e.transformed(this.midCoordInfos[r].mat))),
    s = n[alg],
    c = n[r];
    continuous[alg][0] = i.map((e => s.getParamAt(e))), continuous[r][0] = i.map((e => c.getParamAt(e)))
}
const alg = continuous.map((e => {

    let t = r.CONST.MODEL_MAX_LENGTH;
    for (let n = 0; n < e[0].length; n++) {

        const continuous = e[1][n] - e[0][n];
        continuous < t  &&  (t = continuous)
    }
return t
}));
let i = 0,
s = -r.CONST.MODEL_MAX_LENGTH;
for (let e = 0; e < alg.length; e++) {

    const t = Math.min(alg[e], alg[(e + alg.length - 1) % alg.length]);
    t > s  &&  (s = t, i = e)
}
const c = i;
if (c > 0) {

    [this.paths, this.startCoords, this.endCoords, this.midCoordInfos].forEach((e => {

        const t = e.slice(0, c - 1);
        e.splice(0, c - 1), e.push(...t)
    })), this.pathIndexOffset = t - c
} else this.pathIndexOffset = 0
}
_initTopo() {

    const e = new Array(this.paths.length + (this.isPathClosed ? 0 : 1)).fill(0),
    t = [];
    for (let e = 0; e < this.baseLoops.length; e++) {

        const n = this.baseLoops[e].length + (this.isProfilesClosed[e] ? 0 : 1);
        t.push(new Array(n).fill(0))
    }
const n = e.map((e => t.map((e => e.map((e => [])))))),
continuous = this.paths.map((e => t.map((e => e.map((e => [])))))),
alg = e.map((e => this.baseLoops.map((e => e.map((e => [])))))),
r = this.paths.map((e => this.baseLoops.map((e => [])))),
i = O._getSplitCounts(this.paths, this.pathSplitEvo),
s = [];
for (let e = 0; e < this.baseLoops.length; e++) {

    const t = O._getSplitCounts(this.baseLoops[e], this.baseLoopSplitEvos[e]);
    s.push(t)
}
this.topo = {

    vertices: n,
    sweepEdges: continuous,
    frameEdges: alg,
    sideFaces: r,
    pathSplitCounts: i,
    baseLoopSplitCounts: s
}
}
_initGeoms() {

    if (this.startSweepEdges = this.baseLoops.map((e => [])), this.endSweepEdges = this.baseLoops.map((e => [])), !this.isPathClosed  &&  this.isProfilesClosed.findIndex((e => e))  >=  0) {

        const e = new r.Plane(this.startCoords[0]);
        this.topo.firstFace = this._createFace(e, !1, [], 0, -1, 0);
        const t = new r.Plane(this.endCoords[this.paths.length - 1]);
        this.topo.lastFace = this._createFace(t, !0, [], 1, -1, 0)
    }
}
_buildLoopOnFirstFace(e) {

    const t = this.baseLoops[e],
    n = this._buildVertices(e, 0, this.startCoords[0]),
    continuous = t.map((e => r.MathAlg.CalculateProject.curve2dTo3d(e, this.startCoords[0]))),
    alg = this._buildFrameEdges(e, 0, n, continuous);
    if (this.isProfilesClosed[e]) {

        const e = new wire(alg.map((e => new coedge3d(e, !0))));
        this.topo.firstFace.addWire(e)
    }
const i = this._buildSweepEdges(e, 0),
s = t.length,
c = i.length;
for (let e = 0; e < c; e++) {

    const t = n[e],
    continuous = i[e].getCurve(),
    alg = continuous.getParamAt(t.getPoint());
    continuous.setRangeInfinit(alg), i[e].setStartVertex(t)
}
const brepUtil = this._buildSweepFaces(e, 0);
for (let e = 0; e < s; e++) {

    const t = new wire([new coedge3d(i[e], !1), new coedge3d(alg[e], !0), new coedge3d(i[(e + 1) % c], !0)]);
    brepUtil[e].addWire(t)
}
return c > s  &&  (this.startSweepEdges[e].push(i[0]), this.endSweepEdges[e].push(i[s])), brepUtil
}
_closeOpenFace(e, t, n) {

    const continuous = this._buildSweepFaces(e, t + 1),
    alg = this._buildSweepEdges(e, t + 1),
    i = continuous.length,
    s = alg.length,
    c = [],
    brepUtil = [],
    d = [];
    for (let continuous = 0; continuous < i; continuous++) {

        const r = n[continuous].getWires()[0].getCoedge3ds()[0].getEdge(),
        i = this._connectEdges(r, alg[continuous], t + 1, e, continuous);
        i  &&  c.push(i)
    }
const coedge3d = (n, continuous, alg) => {

    for (let r = n.length - 1; r  >=  0; r--) {

        const i = this._connectEdges(n[r], continuous, t + 1, e, alg);
        if (i) {

            const e = n.splice(r + 1, n.length - r, continuous);
            return d.push(...e), void c.push(i)
        }
}
r.MathError.assert(!1, `side sweep edge error: vertex${
    t
}-${
t+1
} brepUtil${
e
} face${
alg
}`)
};
s > i  &&  (coedge3d(this.startSweepEdges[e], alg[0], 0), coedge3d(this.endSweepEdges[e], alg[i], i));
const wire = alg.findIndex((e => e.getStartVertex()));
r.MathError.assert(wire  >=  0, "no clean intersect vtx");
for (let r = wire; r < i;) {

    if (!alg[r].getStartVertex()) continue;
    let coedge3d, vertex = (r + 1) % s;
    for (; !alg[vertex].getStartVertex();) vertex = (vertex + 1) % s;
    if (s > i  &&  0   == =  r) {

        const t = this.startSweepEdges[e];
        coedge3d = t[t.length - 2].getCoedge3ds()[0].getFace()
    } else coedge3d = n[r];
const edge = {

    nextFaceIdx: r,
    curFace: coedge3d,
    curStCoedge: coedge3d.getWires()[0].getCoedge3ds()[0],
    curVtx: alg[r].getStartVertex(),
    curCoedges: [],
    nextCoedges: [],
    barrierVertices: c,
    delVertices: brepUtil,
    delEdges: d
},
shell = alg[vertex].getStartVertex();
let m = 0;
do {

    if (edge.curFace.getSurface().isCoplanar(continuous[edge.nextFaceIdx].getSurface(), this.tol)) {

        const n = this._closeOpenCoplanarFace(e, t, vertex, continuous, alg, edge);
        if (n  >=  0) {

            r = n;
            break
        }
} else {

const n = this._closeOpenNormalFace(e, t, vertex, continuous, alg, edge);
n  >=  0  &&  (r = n)
}
if (m++ > 1e4) break
} while (edge.curVtx  ! ==   shell);
if (++r   == =  wire) break
}
return O._removeGeoms(brepUtil, d, c), continuous
}
_closeOpenCoplanarFace(e, t, n, continuous, alg, i) {

    const {

        nextFaceIdx: s,
        curFace: c,
        nextCoedges: brepUtil,
        barrierVertices: d,
        delVertices: wire
    } = i, vertex = continuous[s], edge = alg[n].getStartVertex(), shell = alg.length, m = continuous.length;
this.body.deleteFace(vertex), vertex.dispose(), continuous[s] = c;
const face = c.getWires()[0];
face.insertCoedge3d(0, new coedge3d(alg[s], !1), ...brepUtil.reverse());
const brepBody = face.getCoedge3ds(),
x = brepBody[brepBody.length - 1],
y = x.getEdge();
if (y.getEndVertex()   == =  edge) return face.addCoedge3d(new coedge3d(alg[n], !0)), s;
const bodyUtil = alg[(s + 1) % shell];
for (let n = brepBody.length - 2; n  >=  0; n--) {

    const continuous = brepBody[n].getEdge(),
    alg = r.MathAlg.CalculateIntersect.curve3ds(bodyUtil.getCurve(), continuous.getCurve(), this.edgeTol).filter((e => !e.isOverlap));
    if (0   == =  alg.length) continue;
    r.MathError.warn(1   == =  alg.length, "Multiple intersection found", r.MathErrorType.Algorithm, c.tag, continuous.tag, bodyUtil.tag), face.deleteCoedge3dAt(n + 1, brepBody.length - n - 1), face.addCoedge3d(new coedge3d(bodyUtil, !0));
    const vertex = alg[0];
    if (vertex.point.equals(edge.getPoint())) return s;
    r.MathError.warn((() => !this.edgeTol.areNear(vertex.point, continuous.getStartVertex().getPoint())  &&  !this.edgeTol.areNear(vertex.point, continuous.getEndVertex().getPoint())), "Intersect at knot not supported yet.", r.MathErrorType.Algorithm, c, continuous, bodyUtil);
    const y = this._createVertex(vertex.point, t + 1, e, (s + 1) % shell);
    return d.push(y), bodyUtil.getCurve().setRangeInfinit(vertex.param1), bodyUtil.setStartVertex(y), x.getSameDirWithEdge() ? (wire.push(continuous.getEndVertex()), continuous.setEndVertex(y), continuous.getCurve().getRange().max = vertex.param2) : (wire.push(continuous.getStartVertex()), continuous.setStartVertex(y), continuous.getCurve().getRange().min = vertex.param2), i.nextFaceIdx = (s + 1) % m, i.curVtx = y, i.curStCoedge = brepBody[n].getTwins()[0], i.curFace = i.curStCoedge.getFace(), brepUtil.splice(0, brepUtil.length), -1
}
i.curVtx = x.getStartVertex(), d.push(i.curVtx);
const b = x.getTwin();
return i.curStCoedge = b.getNextCoedge(), i.curFace = i.curStCoedge.getFace(), face.deleteCoedge3dAt(brepBody.length - 1), b.getWire().deleteCoedge3dAt(0), this.body.deleteEdge(y), y.dispose(), -1
}
_closeOpenNormalFace(e, t, n, continuous, alg, i) {

    const {

        curFace: s,
        nextFaceIdx: c,
        curVtx: brepUtil,
        curCoedges: d,
        nextCoedges: vertex,
        barrierVertices: edge,
        delVertices: shell,
        delEdges: m
    } = i, face = continuous[c], brepBody = alg[n].getStartVertex(), x = alg.length, y = continuous.length;
let bodyUtil, b = -1;
{

    const n = this.midCoordInfos[t].coord.getDz();
    bodyUtil = O._intersectSurfaces(s, face, n, brepUtil.getPoint(), void 0, this.tol)  ||  r.MathAlg.CalculateProject.curve2dTo3d(this.baseLoops[e][c], this.midCoordInfos[t].coord)
}
const _ = bodyUtil.getStartPt().equals(bodyUtil.getEndPt(), this.tol.edgeLengthEps);
let previewType, sweepErrorCode;
{

    const e = [],
    t = [];
    for (const n of s.getWires()[0].getCoedge3ds()) {

        const continuous = n.getEdge().getCurve(),
        alg = r.MathAlg.CalculateIntersect.curve3ds(bodyUtil, continuous, this.edgeTol);
        for (const continuous of alg) {

            if (continuous.isOverlap) continue;
            const alg = {

                xPoint: continuous,
                coedge: n
            };
        if (continuous.point.equals(brepUtil.getPoint(), this.tol.edgeLengthEps)) {

            const e = n.getEndVertex();
            e  &&  continuous.point.equals(e.getPoint(), this.tol.edgeLengthEps)  ||  t.push(alg)
        } else e.push(alg)
}
}
if (_  &&  0   == =  e.length) {

    for (const e of t) e.xPoint.param1 = bodyUtil.getRange().max;
    e.push(...t)
}
r.MathError.assert(e.length > 0, "No edge intersect with xCurve on curFace");
{

    const t = alg[(c + 1) % x],
    n = r.MathAlg.CalculateIntersect.curve3ds(bodyUtil, t.getCurve(), this.edgeTol).filter((e => !e.isOverlap));
    e.push(...n.map((e => ({

        xPoint: e,
        coedge: void 0
    }))))
}
previewType = O._reduceCurveXResult(e, this.edgeTol), r.MathError.assert(previewType.param < r.CONST.MODEL_MAX_LENGTH, "No interseciton point?", r.MathErrorType.Algorithm, s, face, bodyUtil, e)
} {

if (this.edgeTol.areNear(previewType.point, brepBody.getPoint())) sweepErrorCode = brepBody, b = c;
else {

    const n = new Set;
    previewType.xCoedges.forEach((e => {

        if (e.coedge) {

            const t = e.coedge.getEdge().getEndVertex();
            t  &&  this.edgeTol.areNear(previewType.point, t.getPoint())  &&  n.add(t)
        }
})), r.MathError.warn(n.size < 2, "Too many vertices, not supported yet.", r.MathErrorType.Algorithm, n), sweepErrorCode = 0   == =  n.size ? this._createVertex(previewType.point, t + 1, e, c) : n.values().next().value, edge.push(sweepErrorCode)
}
const n = this._createFrameEdge(bodyUtil, brepUtil, sweepErrorCode, t + 1, e, c);
bodyUtil.getRange().max = previewType.param, d.push(new coedge3d(n, !1)), vertex.push(new coedge3d(n, !0))
}
const revolveErrorCode = previewType.xCoedges.filter((e => e.coedge));
if (revolveErrorCode.length > 0) {

    r.MathError.warn(1   == =  revolveErrorCode.length, "Do not suppot multiple edges intersect together", r.MathErrorType.Unimplemented, revolveErrorCode);
    const e = revolveErrorCode[0],
    t = s.getWires()[0];
    let n = t.getCoedge3ds().length;
    if (sweepErrorCode  ! ==   brepBody) {

        const continuous = e.coedge.getEdge();
        let alg = !1;
        if (continuous.getEndVertex()) {

            const s = e.coedge.getEndVertex();
            if (s   == =  sweepErrorCode) {

                const t = e.coedge.getNextCoedge(),
                n = t.getEndVertex();
                n ? shell.push(n) : m.push(t.getEdge()), alg = !0
            } else shell.push(s);
        e.coedge.getSameDirWithEdge() ? (continuous.setEndVertex(sweepErrorCode), continuous.getCurve().getRange().max = e.param) : (continuous.setStartVertex(sweepErrorCode), continuous.getCurve().getRange().min = e.param);
        const c = t.getCoedge3ds(),
        brepUtil = i.curStCoedge,
        d = c.findIndex((e => e   == =  brepUtil)),
        coedge3d = c.findIndex((t => t   == =  e.coedge));
        d < coedge3d ? (t.deleteCoedge3dAt(coedge3d + 1, c.length - coedge3d - 2), t.deleteCoedge3dAt(0, d), n = t.getCoedge3ds().length) : coedge3d < d ? (t.deleteCoedge3dAt(coedge3d + 1, d - coedge3d - 1), n = coedge3d + 1) : r.MathError.warn(!1, "trim on same edge not supported yet", r.MathErrorType.Unimplemented, continuous, sweepErrorCode)
    } else continuous.setEndVertex(sweepErrorCode), continuous.getCurve().getRange().max = e.param;
if (alg) {

    const t = [],
    n = s;
    sweepErrorCode.getEdges().forEach((e => {

        let continuous;
        for (const t of e.getCoedge3ds()) {

            const e = t.getFace();
            if (e   == =  n  ||  void 0   == =  e) return;
            t.getStartVertex()   == =  sweepErrorCode  &&  (continuous = t)
        }
    continuous  &&  t.push(continuous)
})), r.MathError.warn(t.length  <=  1, "Multiple edges intersect at next Vertex", r.MathErrorType.Unimplemented, sweepErrorCode), 0   == =  t.length ? i.curStCoedge = e.coedge.getTwin() : i.curStCoedge = t[0]
} else i.curStCoedge = e.coedge.getTwin();
i.curFace = i.curStCoedge.getFace()
}
t.insertCoedge3d(n, ...d.reverse()), d.length = 0
}
const P = previewType.xCoedges.filter((e => !e.coedge));
if (P.length > 0) {

    if (r.MathError.warn(1   == =  P.length, "wierd number of nextXCoedge found", r.MathErrorType.Algorithm, P), sweepErrorCode  ! ==   brepBody) {

        const e = alg[(c + 1) % x];
        e.setStartVertex(sweepErrorCode);
        const t = e.getCurve().getParamAt(sweepErrorCode.getPoint());
        e.getCurve().setRangeInfinit(t)
    }
if (0   == =  continuous[c].getWires().length) {

    const e = new wire([new coedge3d(alg[c], !1), ...vertex, new coedge3d(alg[(c + 1) % x], !0)]);
    continuous[c].addWire(e)
} else {

const e = continuous[c].getWires()[0];
e.insertCoedge3d(e.getCoedge3ds().length, ...vertex, new coedge3d(alg[(c + 1) % x], !0))
}
vertex.length = 0, i.nextFaceIdx = (c + 1) % y
}
return i.curVtx = sweepErrorCode, b
}
_closeLastLoop(e, t) {

    const n = this.baseLoops[e],
    continuous = n.length,
    alg = this.endCoords[this.endCoords.length - 1],
    i = this._buildVertices(e, this.paths.length, alg),
    s = (e, t) => {

        const n = e.getCurve(),
        continuous = t.getPoint(),
        alg = n.getParamAt(continuous),
        i = n.getPtAt(alg);
        r.MathError.warn((() => this.edgeTol.areNear(continuous, i)), "Weird interseciton point between sweep curve and last plane", r.MathErrorType.Algorithm, e.tag, t.tag), e.setEndVertex(t), n.getRange().max = alg
    };
for (let e = 0; e < continuous; e++) s(t[e].getWires()[0].getCoedge3ds()[0].getEdge(), i[e]);
if (!this.isProfilesClosed[e]) {

    const e = t[continuous - 1].getWires()[0].getCoedge3ds();
    s(e[e.length - 1].getEdge(), i[continuous])
}
const c = n.map((e => r.MathAlg.CalculateProject.curve2dTo3d(e, this.endCoords[this.paths.length - 1]))),
brepUtil = this._buildFrameEdges(e, this.paths.length, i, c);
if (this.isProfilesClosed[e]) {

    const e = new wire(brepUtil.map((e => new coedge3d(e, !0))));
    this.topo.lastFace.addWire(e)
}
for (let e = 0; e < continuous; e++) t[e].getWires()[0].addCoedge3d(new coedge3d(brepUtil[e], !1))
}
_buildFirstOpenFaces(e) {

    const t = this._buildSweepFaces(e, 0),
    n = this._buildSweepEdges(e, 0),
    continuous = t.length,
    alg = n.length,
    r = [];
    for (let e = 0; e < continuous; e++) {

        const continuous = new coedge3d(n[e], !1),
        i = new coedge3d(n[(e + 1) % alg], !0),
        s = new wire([continuous, i]);
        t[e].addWire(s), r.push(continuous)
    }
return alg > continuous  &&  (this.startSweepEdges[e].push(n[0]), this.endSweepEdges[e].push(n[continuous])), {

    faces: t,
    coedges: r
}
}
_connectLastLoop(e, t, n, continuous) {

    const alg = t.length,
    i = this.basePointLoops[e].length,
    s = [],
    c = this.midCoordInfos[this.midCoordInfos.length - 1];
    for (let n = 0; n < alg; n++) {

        const alg = t[n].getWires()[0].getCoedge3ds()[0].getEdge(),
        r = continuous[n].getEdge(),
        i = this._connectEdges(alg, r, 0, e, n);
        s.push(i)
    }
if (!this.isProfilesClosed[e]) {

    const t = this.endSweepEdges[e];
    s.push(this._connectEdges(t[t.length - 1], t[0], 0, e, alg))
}
const brepUtil = c.coord.getDz();
for (let d = 0; d < alg; d++) {

    const alg = t[d].getWires()[0],
    vertex = n[d].getWires()[0],
    edge = vertex.getCoedge3ds().findIndex((e => e   == =  continuous[d]));
    if (r.MathError.assert(edge  >=  0, "init coedge not found", r.MathErrorType.Algorithm, n[d], continuous[d]), t[d].getSurface().isCoplanar(n[d].getSurface(), this.tol))
    if (t[d]   == =  n[d]) {

        const e = new wire(vertex.getCoedge3ds().slice(edge + 1)),
        n = new wire(vertex.getCoedge3ds().slice(0, edge + 1)),
        continuous = t[d].getSurface();
        if (continuous instanceof r.Plane) {

            const alg = e.getCoedge3ds().map((e => e.getCurve())),
            i = n.getCoedge3ds().map((e => e.getCurve())),
            s = continuous.getNorm(),
            c = r.MathAlg.LoopArea.areaVectorOfCurve3ds(alg).dot(s),
            brepUtil = r.MathAlg.LoopArea.areaVectorOfCurve3ds(i).dot(s);
            c > 0  &&  brepUtil  <=  0 ? t[d].setWires([e, n]) : (c  <=  0  &&  brepUtil > 0  ||  r.MathError.warn(!1, "Wierd wire direction", r.MathErrorType.Algorithm, t[d], alg, i, c, brepUtil), t[d].setWires([n, e]))
        } else r.MathError.assert(!1, "Surface type do not support coplanar", r.MathErrorType.Algorithm, t[d])
} else alg.insertCoedge3d(alg.getCoedge3ds().length, ...vertex.getCoedge3ds().slice(edge + 1)), alg.insertCoedge3d(alg.getCoedge3ds().length, ...vertex.getCoedge3ds().slice(0, edge + 1)), n[d].dispose(), this.body.deleteFace(n[d]);
else {

    const continuous = O._intersectSurfaces(t[d], n[d], brepUtil, s[d].getPoint(), s[(d + 1) % i].getPoint(), this.tol)  ||  r.MathAlg.CalculateProject.curve2dTo3d(this.baseLoops[e][d], c.coord),
    wire = this._createFrameEdge(continuous, s[d], s[(d + 1) % i], 0, e, d);
    alg.addCoedge3d(new coedge3d(wire, !1)), vertex.insertCoedge3d(edge + 1, new coedge3d(wire, !0))
}
}
}
_buildVertices(e, t, n) {

    const continuous = this.basePointLoops[e],
    alg = [];
    for (let r = 0; r < continuous.length; r++) {

        const i = n.getWorldPtAt(continuous[r]),
        s = this._createVertex(i, t, e, r);
        alg.push(s)
    }
return alg
}
_buildFrameEdges(e, t, n, continuous) {

    const alg = [],
    r = continuous.length,
    i = n.length;
    for (let s = 0; s < r; s++) {

        const r = this._createFrameEdge(continuous[s], n[s], n[(s + 1) % i], t, e, s);
        alg.push(r)
    }
return alg
}
_buildSweepEdges(e, t) {

    const n = this.basePointLoops[e],
    continuous = this.paths[t],
    alg = [];
    for (let i = 0; i < n.length; i++) {

        const s = r.OffsetCurve3d.makeByTargetPoint(continuous, this.startCoords[t].getWorldPtAt(n[i])),
        c = r.ExtendCurve3d.makeByCurve(s, !1),
        brepUtil = this._createSweepEdge(c, void 0, void 0, t, e, i);
        r.MathError.assert(c.getStartTangent().isParallel(s.getStartTangent())  &&  c.getEndTangent().isParallel(s.getEndTangent()), sweepErrorCode.SurfaceDegenerate, r.MathErrorType.Input, brepUtil.userData.debugTag), alg.push(brepUtil)
    }
return alg
}
_buildSingleSweepEdges(e, t) {

    const n = this.basePointLoops[e],
    continuous = this.baseLoops[e],
    alg = this.paths[t],
    i = this.startCoords[t],
    s = i.getDy(),
    c = r.CurveUtil.getDzByCurve(alg, s),
    brepUtil = c.angleTo(s, i.getDz()),
    d = [];
    for (const e of continuous) {

        const t = r.SweepSurface.make(alg, e.clone().rotate(brepUtil), c, !1);
        d.push(t.surface)
    }
const coedge3d = [];
for (let continuous = 0; continuous < n.length; continuous++) {

    let alg = d[continuous].getIsoCurve(this.baseLoops[0][continuous].getStartParam(), !1);
    if (!d[continuous].isSweepSurface()) {

        const e = 0   == =  continuous ? n.length - 1 : continuous - 1;
        alg = d[e].getIsoCurve(this.baseLoops[0][e].getEndParam(), !1)
    }
const i = r.ExtendCurve3d.makeByCurve(alg, !1),
s = this._createSweepEdge(i, void 0, void 0, t, e, continuous);
coedge3d.push(s)
}
return coedge3d
}
_buildSweepFaces(e, t) {

    const n = this.baseLoops[e],
    continuous = this.paths[t],
    alg = [],
    i = this.startCoords[t],
    s = i.getDy(),
    c = r.CurveUtil.getDzByCurve(continuous, s),
    brepUtil = c.angleTo(s, i.getDz());
    for (let i = 0; i < n.length; i++) {

        const s = n[i].clone().rotate(brepUtil),
        d = r.SweepSurface.make(continuous, s, c, !0),
        coedge3d = this._createFace(d.surface, d.isSameDirection, [], t, e, i);
        alg.push(coedge3d)
    }
return alg
}
_connectEdges(e, t, n, continuous, alg) {

    const i = this.paths.length,
    s = this.midCoordInfos[(n - 1 + i) % i],
    c = this.basePointLoops[continuous][alg].transformed(s.mat),
    brepUtil = e.getCurve(),
    d = t.getCurve();
    let coedge3d, wire;
    if (r.MathAlg.CurveCurveColinear.curve3ds(brepUtil, d, this.tol)) {

        coedge3d = {

            param1: brepUtil.getParamAt(c),
            param2: d.getParamAt(c),
            point: c,
            isOverlap: !1
        }
} else coedge3d = r.MathAlg.CalculateIntersect.curve3dsNearPoint(brepUtil, d, c, this.tol);
if (!coedge3d) return;
if (e.getStartVertex()  &&  e.getStartVertex().getPoint().equals(coedge3d.point)) return;
const vertex = e.getEndVertex();
return wire = vertex  &&  vertex.getPoint().equals(coedge3d.point) ? vertex : this._createVertex(coedge3d.point, n, continuous, alg), e.setEndVertex(wire), t.setStartVertex(wire), e.getCurve().getRange().max = coedge3d.param1, t.getCurve().getRange().min = coedge3d.param2, wire
}
_reverseSweepFaces() {

    this.body.getFaces().forEach((e => {

        if (!e.getSameDirWithSurface()  &&  e  ! ==   this.topo.firstFace)
        for (const t of e.getWires()) t.reverse()
    }))
}
_splitExtendCurves() {

    for (const e of this.body.getEdges()) {

        const t = e.getCurve();
        if (t instanceof r.ExtendCurve3d) {

            const n = t.toSimpleCurves(),
            continuous = e.getStartVertex(),
            alg = e.getEndVertex(),
            i = O._getVertexInfo(continuous),
            s = [continuous];
            for (let e = 1; e < n.length; e++) {

                const t = this._createVertex(n[e].getStartPt(), i.pathIndex, i.loopIndex, i.vertexIndex);
                s.push(t)
            }
        s.push(alg);
        const c = O._getEdgeInfo(e),
        brepUtil = [];
        for (let t = 0; t < n.length; t++) {

            let continuous;
            n[t] instanceof r.Line3d ? continuous = this._createExtendEdge(n[t], s[t], s[t + 1], c, 0   == =  t) : (continuous = e, continuous.setCurve(n[t]), continuous.setStartVertex(s[t]), continuous.setEndVertex(s[t + 1])), brepUtil.push(continuous)
        }
    const d = e.getCoedge3ds();
    e.deleteAllCoedge3ds();
    for (const e of d) {

        const t = e.getWire(),
        n = e.getSameDirWithEdge(),
        continuous = brepUtil.map((t => {

            const continuous = new coedge3d(t, n);
            return continuous.setPCurve(e.getPCurve()), continuous
        }));
    n  ||  continuous.reverse();
    const alg = t.getCoedge3ds().indexOf(e);
    t.replaceCoedge3d(alg, continuous)
}
}
}
}
_setSmoothVerticesAndEdges() {

    const e = O._getSmoothInidces(this.paths, this.pathSplitEvo),
    t = new Set(e),
    n = new Set;
    for (let e = 0; e < this.baseLoops.length; e++) {

        const t = O._getSmoothInidces(this.baseLoops[e], this.baseLoopSplitEvos[e]);
        for (const continuous of t) n.add({

            loopIndex: e,
            edgeIndex: continuous
        })
}
for (const e of t)
for (const t of this.topo.vertices[e])
for (const e of t)
for (const t of e) t.setSmooth(!0);
for (const e of this.topo.vertices)
for (const t of n)
for (const n of e[t.loopIndex][t.edgeIndex]) n.setSmooth(!0);
for (const e of t)
for (const t of this.topo.frameEdges[e])
for (const e of t)
for (const t of e) t.setSmooth(!0);
for (const e of this.topo.sweepEdges)
for (const t of n)
for (const n of e[t.loopIndex][t.edgeIndex]) n.setSmooth(!0)
}
_mergeCoplaneFace() {

    const e = this.topo.sideFaces;
    if (0   == =  e.length) return;
    const t = [];
    for (let n = 0; n < e.length; ++n) {

        let continuous = 0;
        for (let alg = 0; alg < e[n].length; ++alg) {

            for (let r = 0; r < e[n][alg].length; ++r) {

                let i = [];
                0   == =  n ? (i = [], t.push(i)) : i = t[continuous + r], i.push(e[n][alg][r])
            }
        continuous  +=  e[n][alg].length
    }
}
for (const e of t) {

    if (e.length < 2) continue;
    if (!e[0].getSurface().isPlane()) continue;
    let t = !0;
    const n = e[0].getSurface();
    for (let continuous = 1; continuous < e.length; ++continuous) t = n.isCoplanar(e[continuous].getSurface());
    if (!t) continue;
    const continuous = U(e);
    continuous  &&  (continuous.userData = e[0].userData)
}
}
static _getSplitCounts(e, t) {

    const n = new Array(e.length).fill(1);
    let continuous = -1;
    for (const alg of e) {

        const e = t.get(alg),
        r = e ? e[0] : void 0;
        r  &&  undefined   == =  r ? n[continuous]++ : continuous++
    }
return n
}
static _getSmoothInidces(e, t) {

    let n;
    const continuous = [];
    for (let alg = 0; alg < e.length; alg++) {

        const i = e[alg],
        s = t.get(i),
        c = s ? s[0] : void 0;
        (c instanceof r.SmoothPoly3d  ||  c instanceof r.SmoothPoly2d)  &&  (c   == =  n ? continuous.push(alg) : n = c)
    }
return continuous
}
_getLoopTag(e) {

    return this.baseLoops.length > 1 ? "shellModelingUtil" + e : ""
}
_createVertex(e, t, n, continuous) {

    const alg = this._getPathTagIdx(t),
    r = this.topo.vertices[alg][n][continuous],
    i = this.body.createVertex(e),
    s = r.length;
    r.push(i);
    const c = `P${
        alg
    }${
    this._getLoopTag(n)
}V${
continuous
}s${
s
}`;
return i.userData = {

    debugTag: c
}, i
}
_createSweepEdge(e, t, n, continuous, alg, r) {

    const i = this._getPathTagIdx(continuous),
    s = this.topo.sweepEdges[i][alg][r],
    c = this.body.createEdge(e, t, n),
    brepUtil = s.length;
    s.push(c);
    const d = `P${
        i
    }${
    this._getLoopTag(alg)
}revolveErrorCode${
r
}s${
brepUtil
}`;
return c.userData = {

    debugTag: d
}, c
}
_createFrameEdge(e, t, n, continuous, alg, r) {

    const i = this._getPathTagIdx(continuous),
    s = this.topo.frameEdges[i][alg][r],
    c = this.body.createEdge(e, t, n),
    brepUtil = s.length;
    s.push(c);
    const d = `P${
        i
    }${
    this._getLoopTag(alg)
}F${
r
}s${
brepUtil
}`;
return c.userData = {

    debugTag: d
}, c
}
_createExtendEdge(e, t, n, continuous, alg) {

    const r = (continuous.isSweepEdge ? this.topo.sweepEdges : this.topo.frameEdges)[continuous.pathIndex][continuous.loopIndex][continuous.edgeIndex],
    i = this.body.createEdge(e, t, n),
    s = r.findIndex((e => e   == =  i));
    r.splice(s + (alg ? 0 : 1), 0, i);
    const c = continuous.isSweepEdge ? "revolveErrorCode" : "F",
    brepUtil = alg ? "continuousEdge" : "ed",
    d = this._getLoopTag(continuous.loopIndex),
    coedge3d = `P${
        continuous.pathIndex
    }${
    d
}${
c
}${
continuous.edgeIndex
}s${
continuous.subIndex
}${
brepUtil
}`;
return i.userData = {

    debugTag: coedge3d
}, i
}
_createFace(e, t, n, continuous, alg, r) {

    const i = this._getPathTagIdx(continuous),
    s = this.body.createFace(e, t, n);
    let c;
    return alg < 0 ? 0   == =  continuous ? (c = "First", this.topo.firstFace = s) : (c = "Last", this.topo.lastFace = s) : (this.topo.sideFaces[i][alg][r] = s, c = `P${
        i
    }${
    this._getLoopTag(alg)
}brepBody${
r
}`), s.userData = {

debugTag: c
}, s
}
_getPathTagIdx(e) {

    return this.isPathClosed ? (e + this.pathIndexOffset) % this.paths.length : e
}
static _getVertexInfo(e) {

    const t = e.userData.debugTag,
    [, n, continuous, alg, r] = /P(\d+)(shellModelingUtil\d+)?V(\d+)s(\d+)/.exec(t);
    return {

        pathIndex: Number(n),
        loopIndex: continuous ? Number(continuous.substr(1)) : 0,
        vertexIndex: Number(alg),
        subIndex: Number(r)
    }
}
static _getEdgeInfo(e) {

    const t = e.userData.debugTag,
    [, n, continuous, alg, r, i] = /P(\d+)(shellModelingUtil\d+)?([FS])(\d+)s(\d+)/.exec(t),
    s = "revolveErrorCode"   == =  alg;
    return {

        pathIndex: Number(n),
        loopIndex: continuous ? Number(continuous.substr(1)) : 0,
        edgeIndex: Number(r),
        subIndex: Number(i),
        isSweepEdge: s
    }
}
static _getFaceInfo(e) {

    const t = e.userData.debugTag;
    if ("First"   == =  t) return {

        isStart: !0,
        pathIndex: -1,
        loopIndex: -1,
        edgeIndex: -1
    };
if ("Last"   == =  t) return {

    isStart: !1,
    pathIndex: -1,
    loopIndex: -1,
    edgeIndex: -1
};
const [, n, continuous, alg] = /P(\d+)(shellModelingUtil\d+)?brepBody(\d+)/.exec(t);
return {

    pathIndex: Number(n),
    loopIndex: continuous ? Number(continuous.substr(1)) : 0,
    edgeIndex: Number(alg)
}
}
}
class z {

    constructor(e, t, n = 0, continuous = 2 * Math.PI, alg, i = r.Tolerance.DEFAULT) {

        this._baseCoord = e, this._startAngle = n, this._endAngle = continuous, this._loop2dCoord = alg, this._baseLoop = [], this._baseLoop3d = [], this._startIndex = 0, this._startFlag = !0, t[0][0] instanceof r.Curve2d ? this._baseLoop = t : this._baseLoop3d = t, this._body = new brepBody, this._isFullPath = r.MathUtil.isNearlyEqual(continuous - n, 2 * Math.PI), this._edgeTol = new r.Tolerance(i.edgeLengthEps, i.edgeLengthEps, .1 * i.edgeLengthEps, i.edgeLengthEps)
    }
execute() {

    if (this._baseLoop.length < 1  &&  this._baseLoop3d.length < 1) return this._body;
    this._initValid();
    const e = this._preProcessLoop();
    this._initPath(e[0]);
    const t = this._initLoop(e);
    if (this._isFullPath) return this._buildFullRevolveBody(t);
    const n = this._buildBodySideSweepFace(t);
    return this._buildBodySidePlaneFace(n.startSideEdges, n.endSideEdges), this._body
}
_preProcessLoop() {

    const e = new r.Line3d(this._baseCoord.getOrigin(), this._baseCoord.getDz(), [0, 0]);
    if (this._revolveLine = e.toInfiniteLine(), this._baseLoop.length > 0) {

        const e = new r.Plane(this._loop2dCoord);
        this._baseLoop3d = this._baseLoop.map((t => t.map((t => e.getCurve3d(t)))))
    }
const t = this._filterProfile(this._baseLoop3d[0].map((e => e.clone())), this._revolveLine),
n = t.outer;
this._isLoopClosed = n[0].getStartPt().equals(n[n.length - 1].getEndPt()), t.inner.push(n), this._isLoopClosed  ||  (t.inner = t.inner.map(((e, t) => {

    let n = e;
    for (; n.length > 0  &&  n[0] instanceof r.Line3d;) {

        if (!n[0].isPerpendicularTo(this._revolveLine)) break;
        n.shift()
    }
for (; n.length > 0  &&  n[n.length - 1] instanceof r.Line3d;) {

    if (!n[n.length - 1].isPerpendicularTo(this._revolveLine)) break;
    n.pop()
}
0   == =  t  &&  r.MathError.assert(n.length > 0, "不存在合理的回转线段");
return n[n.length - 1].getEndPt().subtracted(n[0].getStartPt()).dot(this._baseCoord.getDz()) > 0  &&  (n.reverse(), n.forEach((e => e.reverse()))), 1   == =  n.length  &&  0   == =  t  &&  this._revolveLine.containsPoint(n[0].getStartPt())  &&  this._revolveLine.containsPoint(n[0].getEndPt())  &&  (n = n[0].split([n[0].getRange().getMid()])), n
})));
const continuous = [];
this._sortInnerHole(n, t.inner).forEach((e => continuous.push(e)));
for (let e = 1; e < this._baseLoop3d.length; ++e) continuous.push(this._baseLoop3d[e].map((e => e.clone())));
return continuous
}
_sortInnerHole(e, t) {

    const n = t.filter((e => e.length > 0)),
    continuous = [],
    alg = this._revolveLine.getClosestPoint(e[0].getStartPt());
    return n.forEach((e => {

        const t = this._revolveLine.getClosestPoint(e[0].getStartPt()),
        n = alg.sqDistanceTo(t);
        continuous.push({

            curve: e,
            dis: n
        })
})), continuous.sort(((e, t) => e.dis - t.dis)), continuous.map((e => e.curve))
}
_initPath(e) {

    var t;
    let n = new r.Vector3,
    continuous = new r.Vector3,
    alg = 0;
    for (let r = 0; r < e.length; ++r) {

        if (continuous = this._baseLoop.length > 0 ? null   == =  (t = this._loop2dCoord)  ||  void 0   == =  t ? void 0 : t.getOrigin() : e[r].getStartPt(), n = this._revolveLine.getClosestPoint(continuous), alg = n.distanceTo(continuous), !this._edgeTol.isLengthZero(alg)) {

            this._startIndex = r;
            break
        }
    if (continuous = e[r].getEndPt(), n = this._revolveLine.getClosestPoint(continuous), alg = n.distanceTo(continuous), !this._edgeTol.isLengthZero(alg)) {

        this._startFlag = !1, this._startIndex = r;
        break
    }
}
r.MathError.assert(!this._edgeTol.isLengthZero(alg), revolveErrorCode.AllCurveInRevolveLine, r.MathErrorType.Input);
const i = r.Arc3d.makeArcByStartEndPoints(n, alg, this._baseCoord.getDz(), continuous, continuous, !0);
i.setRange(this._startAngle, this._endAngle), this._path = i;
const s = n.subtract(continuous),
c = i.getTangentAt(0);
this._revolveCoord = new r.Coordinate3(e[0].getStartPt(), s, c.cross(s))
}
_initLoop(e) {

    const t = new r.Plane(this._revolveCoord);
    let n = e.map((e => e.map((e => r.MathAlg.CalculateProject.curve3dToPlane(e, t)))));
    return n.filter((e => void 0   == =  e)), n.forEach((e => e.filter((e => void 0   == =  e)))), r.MathError.assert(n.length > 0, revolveErrorCode.PathProjectError, r.MathErrorType.Algorithm), n = n.map((e => r.CurveUtil.simplifyCurves2d(e, {

        smoothPolyToLines: !0,
        splitOffsetCurve: !0
    }).curves)), n
}
_initValid() {
}
_buildBodySideSweepFace(e) {

    const t = [],
    n = [];
    for (const continuous of e) {

        const alg = continuous   == =  e[0],
        i = new r.Plane(this._revolveCoord),
        s = continuous.map((e => i.getCurve3d(e))),
        c = s.map((e => e.clone().rotate(this._startAngle, this._baseCoord.getOrigin(), this._baseCoord.getDz()))),
        brepUtil = s.map((e => e.clone().rotate(this._endAngle, this._baseCoord.getOrigin(), this._baseCoord.getDz()))),
        d = this._buildVertexs(c),
        vertex = this._buildVertexs(brepUtil);
        if (r.MathError.assert(d.length   == =  vertex.length, "顶点数据计算错误"), vertex[0].getPoint().equals(d[0].getPoint())) {

            const e = vertex.shift();
            this._body.deleteVertex(e), vertex.unshift(d[0])
        }
    if (vertex[vertex.length - 1].getPoint().equals(d[d.length - 1].getPoint())) {

        const e = vertex.pop();
        this._body.deleteVertex(e), vertex.push(d[d.length - 1])
    }
const edge = this._buildFrameEdge(d, c),
shell = this._buildFrameEdge(vertex, brepUtil),
m = this._buildSweepEdge(d, vertex),
face = this._buildSweepFace(continuous, alg);
alg  ||  face.forEach((e => e.setSameDirWithSurface(!e.getSameDirWithSurface())));
for (let e = 0; e < continuous.length; e++) {

    const t = new coedge3d(edge[e], !0),
    n = new coedge3d(m[(e + 1) % m.length], !0);
    r.MathUtil.isNearlyZero(n.getCurve().getLength())  &&  face[e].getSurface().isSweepSurface()  &&  n.setPCurve(this._getPCurve(m[e].getCurve(), c[e], !1));
    const continuous = new coedge3d(shell[e], !1),
    alg = new coedge3d(m[e], !1);
    r.MathUtil.isNearlyZero(alg.getCurve().getLength())  &&  face[e].getSurface().isSweepSurface()  &&  alg.setPCurve(this._getPCurve(m[(e + 1) % m.length].getCurve(), brepUtil[e], !0));
    let i = [t, n, continuous, alg];
    face[e].getSurface().isPlane()  &&  (i = i.filter((e => !r.MathUtil.isNearlyZero(e.getCurve().getLength())))), face[e].addWire(new wire(i))
}
if (!continuous[0].getStartPt().equals(continuous[continuous.length - 1].getEndPt())) {

    const e = d[0].getPoint(),
    t = this._revolveLine.getClosestPoint(e);
    let n, continuous, i;
    if (t.distanceTo(e) > this._edgeTol.numberEps) {

        const s = this._baseCoord.clone();
        s.setOrigin(t);
        const c = new r.Plane(s);
        n = this._body.createVertex(t), continuous = this._body.createEdge(new r.Line3d(t, e), n, d[0]), i = this._body.createEdge(new r.Line3d(t, vertex[0].getPoint()), n, vertex[0]), edge.unshift(continuous), shell.unshift(i);
        const brepUtil = new wire([new coedge3d(continuous, !0), new coedge3d(m[0], !0), new coedge3d(i, !1)]);
        this._body.createFace(c, !!alg, [brepUtil])
    }
const s = d.length - 1,
c = d[s].getPoint(),
brepUtil = this._revolveLine.getClosestPoint(c);
let face, brepBody, x;
if (brepUtil.distanceTo(c) > this._edgeTol.numberEps) {

    const e = this._baseCoord.clone();
    e.setOrigin(brepUtil), e.reverseZDir();
    const t = new r.Plane(e);
    face = this._body.createVertex(brepUtil), brepBody = this._body.createEdge(new r.Line3d(c, brepUtil), d[s], face), x = this._body.createEdge(new r.Line3d(vertex[s].getPoint(), brepUtil), vertex[s], face), edge.push(brepBody), shell.push(x);
    const n = new wire([new coedge3d(x, !1), new coedge3d(m[m.length - 1], !1), new coedge3d(brepBody, !0)]);
    this._body.createFace(t, !!alg, [n])
}
}
t.push(edge), n.push(shell)
}
return {

    startSideEdges: t,
    endSideEdges: n
}
}
_buildBodySidePlaneFace(e, t) {

    r.MathError.assert(e.length   == =  t.length, "计算错误");
    const n = this._revolveCoord.clone(),
    continuous = this._revolveCoord.clone(),
    alg = n.getDx(),
    i = new r.Vector3(0, 0, 0);
    alg.rotate(this._baseCoord.getOrigin(), this._baseCoord.getDz(), this._startAngle), alg.subtract(i.rotated(this._baseCoord.getOrigin(), this._baseCoord.getDz(), this._startAngle)), n.setXYDirs(alg, n.getDy()), n.setOrigin(this._baseCoord.getOrigin()), n.reverseZDir();
    const s = new r.Plane(n),
    c = continuous.getDx();
    c.rotate(this._baseCoord.getOrigin(), this._baseCoord.getDz(), this._endAngle), c.subtract(i.rotated(this._baseCoord.getOrigin(), this._baseCoord.getDz(), this._endAngle)), continuous.setXYDirs(c, continuous.getDy()), continuous.setOrigin(this._baseCoord.getOrigin());
    const brepUtil = new r.Plane(continuous);
    if (this._isLoopClosed) {

        const n = [];
        e.forEach((e => {

            const t = [];
            e.forEach((e => t.push(new coedge3d(e, !0)))), n.push(new wire(t))
        })), this._body.createFace(s, !0, n);
    const continuous = [];
    return t.forEach((e => {

        const t = [];
        for (let n = e.length - 1; n  >=  0; --n) t.push(new coedge3d(e[n], !1));
        continuous.push(new wire(t))
    })), void this._body.createFace(brepUtil, !0, continuous)
}
if (r.MathUtil.isNearlyEqual(this._endAngle - this._startAngle, Math.PI)) {

    const n = [];
    e.forEach(((e, continuous) => {

        const alg = 0   == =  continuous;
        let r = [];
        if (!this._isEdgeLoopClosed(e)  &&  alg) {

            t[continuous].forEach((e => r.push(new coedge3d(e, !0))));
            for (let t = e.length - 1; t  >=  0; --t) r.push(new coedge3d(e[t], !1))
        } else if (this._isEdgeLoopClosed(e)) {

        e.forEach((e => r.push(new coedge3d(e, !0)))), n.push(new wire(r)), r = [];
        for (let e = t[continuous].length - 1; e  >=  0; --e) r.push(new coedge3d(t[continuous][e], !1))
    } else {

    e.forEach((e => r.push(new coedge3d(e, !0))));
    for (let e = t[continuous].length - 1; e  >=  0; --e) r.push(new coedge3d(t[continuous][e], !1))
}
n.push(new wire(r))
})), this._body.createFace(s, !0, n)
} else {

const n = [],
continuous = [];
for (let alg = 1; alg < e.length; ++alg) this._isEdgeLoopClosed(e[alg])  ||  (n.push({

    start: e[alg],
    end: t[alg]
}), continuous.push(e[alg]));
continuous.push(e[0]);
const alg = [];
let i = e[0][0].getStartVertex();
for (let e = 0; e < continuous.length; ++e) {

    const t = e   == =  continuous.length - 1 ? continuous[e][continuous[e].length - 1].getEndVertex() : continuous[e][0].getStartVertex(),
    n = this._body.createEdge(new r.Line3d(i.getPoint(), t.getPoint()), i, t);
    i = continuous[e][continuous[e].length - 1].getEndVertex(), alg.push(n)
}
const c = [],
d = [];
for (let t = e[0].length - 1; t  >=  0; --t) d.push(new coedge3d(e[0][t], !1));
r.MathError.assert(alg.length   == =  n.length + 1, "旋转剖面不符合要求"), d.push(new coedge3d(alg[0], !0));
for (let e = 0; e < n.length; ++e) n[e].start.forEach((e => d.push(new coedge3d(e, !0)))), d.push(new coedge3d(alg[e + 1], !0));
c.push(new wire(d));
for (const t of e)
if (this._isEdgeLoopClosed(t)) {

    const e = [];
    t.forEach((t => e.push(new coedge3d(t, !0)))), c.push(new wire(e))
}
this._body.createFace(s, !0, c);
const vertex = [],
edge = [];
t[0].forEach((e => edge.push(new coedge3d(e, !0))));
for (let e = n.length - 1; e  >=  0; --e) {

    edge.push(new coedge3d(alg[e + 1], !1));
    for (let t = n[e].end.length - 1; t  >=  0; --t) edge.push(new coedge3d(n[e].end[t], !1))
}
edge.push(new coedge3d(alg[0], !1)), vertex.push(new wire(edge));
for (const e of t)
if (this._isEdgeLoopClosed(e)) {

    const t = [];
    e.reverse(), e.forEach((e => t.push(new coedge3d(e, !1)))), vertex.push(new wire(t))
}
this._body.createFace(brepUtil, !0, vertex)
}
}
_isEdgeLoopClosed(e) {

    return r.MathError.assert(void 0  ! ==   e, "算法流程错误"), e[0].getStartVertex().getPoint().equals(e[e.length - 1].getEndVertex().getPoint())
}
_buildFullRevolveBody(e) {

    const t = e[0],
    n = new r.Plane(this._revolveCoord),
    continuous = t.map((e => n.getCurve3d(e))),
    alg = this._buildVertexs(continuous),
    i = this._buildFrameEdge(alg, continuous),
    s = this._buildRevolveEdge(alg, t),
    c = this._buildSweepFace(t, !0);
    for (let e = 0; e < t.length; e++) {

        const t = new coedge3d(i[e], !0),
        n = new coedge3d(s[(e + 1) % s.length], !0);
        r.MathUtil.isNearlyZero(n.getCurve().getLength())  &&  c[e].getSurface().isSweepSurface()  &&  n.setPCurve(this._getPCurve(s[e].getCurve(), continuous[e], !1));
        const alg = new coedge3d(i[e], !1),
        brepUtil = new coedge3d(s[e], !1);
        r.MathUtil.isNearlyZero(brepUtil.getCurve().getLength())  &&  c[e].getSurface().isSweepSurface()  &&  brepUtil.setPCurve(this._getPCurve(s[(e + 1) % s.length].getCurve(), continuous[e], !0));
        let d = [t, n, alg, brepUtil];
        c[e].getSurface().isPlane()  &&  (d = d.filter((e => !r.MathUtil.isNearlyZero(e.getCurve().getLength())))), c[e].addWire(new wire(d))
    }
if (!this._isLoopClosed) {

    const e = alg[0].getPoint(),
    t = this._revolveLine.getClosestPoint(e);
    if (t.distanceTo(e) > this._edgeTol.numberEps) {

        const e = this._baseCoord.clone();
        e.setOrigin(t);
        const n = new r.Plane(e),
        continuous = new wire([new coedge3d(s[0], !0)]);
        this._body.createFace(n, !0, [continuous])
    }
const n = alg[alg.length - 1].getPoint(),
continuous = this._revolveLine.getClosestPoint(n);
if (continuous.distanceTo(n) > this._edgeTol.numberEps) {

    const e = this._baseCoord.clone();
    e.setOrigin(continuous), e.reverseZDir();
    const t = new r.Plane(e),
    n = new wire([new coedge3d(s[s.length - 1], !1)]);
    this._body.createFace(t, !0, [n])
}
}
return this._body
}
_buildVertexs(e) {

    const t = [],
    n = e.length;
    for (let continuous = 0; continuous < n; ++continuous) {

        const n = e[continuous].getStartPt(),
        alg = this._body.createVertex(n),
        r = "V" + continuous;
        alg.userData = {

            debugTag: r
        }, t.push(alg)
}
if (e.length > 0  &&  !e[0].getStartPt().equals(e[e.length - 1].getEndPt())) {

    const continuous = e[n - 1].getEndPt(),
    alg = this._body.createVertex(continuous),
    r = "V" + (n - 1);
    alg.userData = {

        debugTag: r
    }, t.push(alg)
}
return t
}
_buildFrameEdge(e, t) {

    const n = [],
    continuous = t.length,
    alg = e.length;
    for (let r = 0; r < continuous; r++) {

        const continuous = this._body.createEdge(t[r], e[r], e[(r + 1) % alg]),
        i = "EF" + r;
        continuous.userData = {

            debugTag: i
        }, n.push(continuous)
}
return n
}
_buildSweepEdge(e, t) {

    const n = e.length,
    continuous = [];
    for (let alg = 0; alg < n; alg++) {

        const n = e[alg].getPoint(),
        i = r.OffsetCurve3d.makeByTargetPoint(this._path, n),
        s = this._body.createEdge(i, e[alg], t[alg]),
        c = "ES" + alg;
        s.userData = {

            debugTag: c
        }, continuous.push(s)
}
return continuous
}
_buildRevolveEdge(e, t) {

    const n = e.length,
    continuous = [];
    for (let t = 0; t < n; t++) {

        const n = r.OffsetCurve3d.makeByTargetPoint(this._path, e[t].getPoint()),
        alg = this._body.createEdge(n, e[t], e[t]),
        i = "ES" + t;
        alg.userData = {

            debugTag: i
        }, continuous.push(alg)
}
return continuous
}
_buildSweepFace(e, t) {

    const n = e.length,
    continuous = [];
    if (t) {

        const t = e[0].getStartPt().subtracted(this._startFlag ? e[this._startIndex].getStartPt() : e[this._startIndex].getEndPt());
        e.forEach((e => e.translate(t)))
    } else {

    const t = this._revolveCoord.getLocalPtAt(this._path.getStartPt()).reverse();
    e.forEach((e => e.translate(t)))
}
for (let t = 0; t < n; t++) {

    const n = r.SweepSurface.make(this._path, e[t], this._revolveCoord.getDy(), !0),
    alg = this._body.createFace(n.surface, n.isSameDirection, []),
    i = "F" + t;
    alg.userData = {

        debugTag: i
    }, continuous.push(alg)
}
return continuous
}
_filterProfile(e, t) {

    const n = e.filter((e => !(e instanceof r.Line3d  &&  e.isColinearWith(t)))),
    continuous = [];
    if (n.length   == =  e.length) return {

        outer: n,
        inner: continuous
    };
const alg = [];
let i = [];
if (n.length > 0) {

    i.push(n[0]);
    let e = n[0];
    for (n.shift(), n.length < 1  &&  alg.push(i); n.length > 0;) e.getEndPt().equals(n[0].getStartPt()) ? i.push(n[0]) : (alg.push(i), i = [n[0]]), e = n[0], n.shift(), n.length < 1  &&  alg.push(i)
}
if (alg.length > 1) {

    const e = alg[0],
    t = alg[alg.length - 1];
    if (t[t.length - 1].getEndPt().equals(e[0].getStartPt())) {

        const n = t.concat(e);
        alg.shift(), alg.pop(), alg.push(n)
    }
}
let s = [],
c = 0;
return alg.forEach((e => {

    const t = e[0].getStartPt().sqDistanceTo(e[e.length - 1].getEndPt());
    t > c  &&  (s = e, c = t)
})), alg.forEach((e => {

e  ! ==   s  &&  continuous.push(e)
})), {

outer: s,
inner: continuous
}
}
_getPCurve(e, t, n) {

    const continuous = e.getRange();
    let alg;
    const i = t.getRange();
    return i.min > i.max  &&  ([i.min, i.max] = [i.max, i.min]), alg = n ? new r.Line2d({

        x: i.min,
        y: continuous.max
    }, {

    x: i.min,
    y: continuous.min
}) : new r.Line2d({

x: i.max,
y: continuous.min
}, {

x: i.max,
y: continuous.max
}), alg
}
}
class W {

    static orderCurves(e, t) {

        const n = (e, t) => {

            const n = [];
            for (const continuous of e) {

                const e = r.MathAlg.Project.curve3dToPlane(continuous, t);
                e  &&  n.push(e)
            }
        r.MathAlg.LoopArea.areaOfLoop(n) > 0  ||  (n.forEach((e => e.reverse())), n.reverse(), e.forEach((e => e.reverse())), e.reverse());
        const continuous = r.MathAlg.LoopCentroid.centroidOfLoop(n),
        alg = t.getPtAt(continuous),
        i = r.Matrix3.makeTranslate(continuous.reversed());
        return n.forEach((e => e.transform(i))), {

            curve3ds: e.slice(),
            curve2ds: n,
            plane: t.translate(alg.subtracted(t.getOrigin()))
        }
},
continuous = (e, t, n) => {

    const continuous = t.curve2ds[0].getStartPt(),
    alg = e.curve3ds[0];
    if (1   == =  e.curve3ds.length  &&  alg instanceof r.Arc3d  &&  alg.isEqualAB()) {

        const t = e.plane.getPtAt(continuous).subtracted(alg.getCenter()).normalize(),
        n = alg.getCenter().added(t.multiplied(alg.getRadius())),
        i = r.Arc3d.makeArcByStartEndPoints(alg.getCenter(), alg.getRadius(), alg.getNormal(), n, n, !0);
        e.curve3ds = [i], e.curve2ds = [r.MathAlg.Project.curve3dToPlane(i, e.plane)]
    }
let i = 0,
s = r.CONST.MAX_INTEGER;
e.curve2ds.forEach(((e, t) => {

    const n = e.getStartPt().sqDistanceTo(continuous);
    s > n  &&  (i = t, s = n)
}));
let c = [];
const brepUtil = [];
for (let t = 0; t < e.curve3ds.length; ++t) c.push(e.curve3ds[(t + i) % e.curve3ds.length]), brepUtil.push(e.curve2ds[(t + i) % e.curve2ds.length]);
if (e.curve3ds = c, e.curve2ds = brepUtil, n   == =  e.curve3ds.length) return;
c = [];
const d = t.curve3ds.map((e => e.getLength()));
let coedge3d = 0;
d.forEach(((e, t) => {

    d[t] = e + coedge3d, coedge3d = d[t]
}));
const wire = d.map((e => e / coedge3d));
wire.unshift(0);
const vertex = e.curve3ds.map((e => e.getLength()));
let edge = 0;
vertex.forEach(((e, t) => {

    vertex[t] = e + edge, edge = vertex[t]
}));
const shell = vertex.map((e => e / edge));
shell.unshift(0);
let m = 0;
for (let t = 0; t < e.curve3ds.length; t++) {

    const n = shell[t + 1];
    let continuous = m + 1;
    s = r.CONST.MAX_INTEGER;
    for (let e = m + 1; e  <=  wire.length - (shell.length - t - 1); e++) Math.abs(n - wire[e]) < s  &&  (s = Math.abs(n - wire[e]), continuous = e);
    const alg = wire.slice(m, continuous + 1),
    i = alg[alg.length - 1] - alg[0],
    brepUtil = [],
    d = e.curve3ds[t];
    for (let e = 1; e < alg.length - 1; e++) {

        const t = d.getStartParam() + d.getRange().getLength() * ((alg[e] - alg[0]) / i);
        brepUtil.push(t)
    }
let coedge3d = d.split(brepUtil);
coedge3d.length  ||  (coedge3d = [d]), c.push(...coedge3d), m = continuous
}
e.curve3ds = c, e.curve2ds = c.map((t => r.MathAlg.Project.curve3dToPlane(t, e.plane)))
},
alg = (e, t) => {

    let n = e.getNorm();
    t.getNorm().dot(n) < 0  &&  (n = n.reversed());
    const continuous = n.cross(t.getCoord().getDx()).normalize(),
    alg = continuous.cross(n);
    return new r.Plane(e.getOrigin(), alg, continuous)
};
let i = 0,
s = 0;
for (let t = 0; t < e.length; ++t) e[t].length > s  &&  (i = t, s = e[0].length);
const c = e[i].length,
brepUtil = [n(e[i], t[i])],
d = brepUtil[0];
let coedge3d = d;
for (let r = i + 1; r < e.length; r++) {

    const i = alg(t[r], coedge3d.plane),
    s = n(e[r], i);
    continuous(s, coedge3d, c), brepUtil.push(s), coedge3d = s
}
coedge3d = d;
for (let r = i - 1; r  >=  0; r--) {

    const i = alg(t[r], coedge3d.plane),
    s = n(e[r], i);
    continuous(s, coedge3d, c), brepUtil.unshift(s), coedge3d = s
}
return {

    loops: brepUtil.map((e => e.curve3ds)),
    planes: brepUtil.map((e => e.plane))
}
}
constructor(e, t, n = !0) {

    this._body = new brepBody, this._iLoops = e, t  &&  (this._surfaces = t), this._reorderCurves = n
}
execute(e) {

    return e   == =  loftType.CURVESLOFT ? this.curvesExecute() : this.facesExecute()
}
facesExecute() {

    this._checkData(this._iLoops);
    let e = this._iLoops,
    t = this._surfaces;
    if (this._reorderCurves) {

        const n = W.orderCurves(e, t);
        e = n.loops, t = n.planes
    }
const n = t[1].getOrigin().subtracted(t[0].getOrigin()).dot(t[0].getNorm()) > 0,
continuous = [];
for (let t = 0; t < e[0].length; ++t) {

    const n = [];
    for (let continuous = 0; continuous < e.length; ++continuous) n.push(e[continuous][t]);
    continuous.push(n)
}
const alg = this._buildPlaneFace(e[0], t[0], !n),
r = this._buildPlaneFace(e[e.length - 1], t[t.length - 1], n);
return this._buildSideFace(continuous, alg.vertices, alg.edges, r.vertices, r.edges, n), this._body
}
curvesExecute() {

    const e = this._iLoops.map((e => e[0]));
    if (!e  ||  e.length < 2) return this._body;
    const t = this._body.createVertex(e[0].getStartPt());
    let n;
    n = e[0].getStartPt().equals(e[0].getEndPt()) ? t : this._body.createVertex(e[0].getEndPt());
    const continuous = this._body.createVertex(e[e.length - 1].getEndPt());
    let alg;
    alg = e[e.length - 1].getStartPt().equals(e[e.length - 1].getEndPt()) ? continuous : this._body.createVertex(e[e.length - 1].getStartPt());
    const i = r.NurbsCurve3d.makeByInterpolationPoints(e.map((e => e.getStartPt()))),
    s = r.NurbsCurve3d.makeByInterpolationPoints(e.map((e => e.getEndPt()))),
    c = this._body.createEdge(e[0], t, n),
    brepUtil = this._body.createEdge(s, n, continuous),
    d = this._body.createEdge(e[e.length - 1], alg, continuous);
    let vertex;
    vertex = i.equals(s) ? brepUtil : this._body.createEdge(i, t, alg);
    const edge = [new coedge3d(c, !0), new coedge3d(brepUtil, !0), new coedge3d(d, !1), new coedge3d(vertex, !1)],
    shell = r.NurbsSurface.byLoftingCurves(e);
    return this._body.createFace(shell, !0, [new wire(edge)]), this._body
}
_buildPlaneFace(e, t, n) {

    const continuous = [];
    e.forEach((e => {

        const t = this._body.createVertex(e.getStartPt());
        continuous.push(t)
    }));
const alg = [];
e.forEach(((e, t) => {

    const n = this._body.createEdge(e, continuous[t], continuous[(t + 1) % continuous.length]);
    alg.push(n)
}));
const r = alg.map((e => new coedge3d(e, !0)));
return this._body.createFace(t, n, [new wire(r)]), {

    vertices: continuous,
    edges: alg
}
}
_buildSideFace(e, t, n, continuous, alg, i) {

    const s = [];
    for (let n = 0; n < e.length; ++n) {

        const alg = e[n],
        i = r.NurbsCurve3d.makeByInterpolationPoints(alg.map((e => e.getStartPt()))),
        c = this._body.createEdge(i, t[n], continuous[n]);
        s.push(c)
    }
for (let t = 0; t < e.length; ++t) {

    const continuous = e[t],
    c = r.NurbsSurface.byLoftingCurves(continuous),
    brepUtil = [new coedge3d(n[t], !0), new coedge3d(s[(t + 1) % s.length], !0), new coedge3d(alg[t], !1), new coedge3d(s[t], !1)];
    this._body.createFace(c, i, [new wire(brepUtil)])
}
}
_checkData(e) {

    this._iLoops.length < 2  &&  r.MathError.assert(!1, "曲线不满足放样数量");
    for (const t of e)
    for (let e = 0; e < t.length; e++) r.MathError.assert(t[e].getEndPt().equals(t[(e + 1) % t.length].getStartPt()), "面放样存在不封闭面，放样失败");
    r.MathError.assert(this._surfaces  &&  e.length   == =  this._surfaces.length, "面放样缺少面数据，放样失败");
    for (const e of this._surfaces) r.MathError.assert(e.isPlane(), "面放样存在暂不支持的曲面类型，放样失败")
}
}
var j = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
};
class basicBodyBuilder {

    static makeCubic(e, t, n = t, continuous = t) {

        const alg = new r.Line3d(e.getOrigin(), e.getDz(), [0, continuous]),
        i = r.CurveUtil.makeRectangleByXY(0, t, 0, n);
        return O.makeByLoops2d([alg], [i], e).executePreview()
    }
static makeCone(e, t, n, continuous, alg = continuous, i = [0, r.CONST.PI2]) {

    const s = alg > continuous ? continuous : alg,
    c = s   == =  continuous,
    brepUtil = new r.PeriodInterval(i[0], i[1]).isClosed(),
    d = new r.Arc3d(e, t, n, i),
    vertex = e.clone();
    vertex.setOrigin(e.getWorldPtAt({

        x: 0,
        y: 0,
        z: s
    }));
const edge = c ? 1 : 1 - s / continuous,
shell = new r.Arc3d(vertex, t * edge, n * edge, i),
m = [
    [],
    []
],
face = [
    [],
    []
],
x = new brepBody,
y = x.createVertex(d.getStartPt());
m[0].push(y);
const bodyUtil = c ? vertex.getOrigin() : shell.getStartPt(),
b = x.createVertex(bodyUtil);
if (m[1].push(b), brepUtil) {

    const e = x.createEdge(d, y, y);
    if (face[0].push(e), c) {

        const e = x.createLineEdge(b, b);
        e.setDegenerateFlag(!0), face[1].push(e)
    } else {

    const e = x.createEdge(shell, b, b);
    face[1].push(e)
}
} else {

const e = x.createVertex(d.getEndPt()),
t = x.createVertex(d.getCenter());
m[0].push(e), m[0].push(t);
const n = x.createEdge(d, y, e),
continuous = x.createLineEdge(e, t),
alg = x.createLineEdge(t, y);
if (face[0].push(n), face[0].push(continuous), face[0].push(alg), c) {

    m[1].push(b), m[1].push(b);
    const e = x.createLineEdge(b, b);
    e.setDegenerateFlag(!0), face[1].push(e)
} else {

const e = x.createVertex(shell.getEndPt()),
t = x.createVertex(shell.getCenter());
m[1].push(e), m[1].push(t);
const n = x.createEdge(shell, b, e),
continuous = x.createLineEdge(e, t),
alg = x.createLineEdge(t, b);
face[1].push(n), face[1].push(continuous), face[1].push(alg)
}
}
const _ = [],
previewType = x.createLineEdge(m[0][0], m[1][0]);
if (_.push(previewType), !brepUtil) {

    const e = x.createLineEdge(m[0][1], m[1][1]),
    t = x.createLineEdge(m[0][2], m[1][2]);
    _.push(e), _.push(t)
}
const sweepErrorCode = new r.Plane(e),
revolveErrorCode = new wire;
for (const e of face[0]) revolveErrorCode.addCoedge3d(new coedge3d(e, !0));
x.createFace(sweepErrorCode, !1, [revolveErrorCode], "bottom");
const P = new wire,
loftType = continuous < r.CONST.MODEL_MAX_LENGTH ? new r.Cone(e, t, n, continuous) : new r.Cylinder(e, t, n),
T = new coedge3d(face[1][0], !1);
if (P.addCoedge3d(T), c) {

    const e = new r.Vector2(i[1], s),
    t = new r.Vector2(i[0], s),
    n = e.midTo(t),
    continuous = new r.Line2d(e, n);
    T.setPCurve(continuous);
    const alg = new coedge3d(face[1][0], !0);
    P.addCoedge3d(alg);
    const c = new r.Line2d(n, t);
    alg.setPCurve(c)
}
const M = new coedge3d(_[0], !1),
F = new coedge3d(face[0][0], !0),
k = brepUtil ? _[0] : _[1],
V = new coedge3d(k, !0);
if (P.addCoedge3d(M), P.addCoedge3d(F), P.addCoedge3d(V), x.createFace(loftType, !0, [P], "side"), !c) {

    const e = new r.Plane(vertex),
    t = new wire;
    for (const e of face[1]) t.addCoedge3d(new coedge3d(e, !0));
    x.createFace(e, !0, [t], "top")
}
if (!brepUtil) {

    const t = new r.Plane(d.getCenter(), m[0][1].getPoint().subtracted(d.getCenter()), e.getDz().reversed()),
    n = new r.Plane(d.getCenter(), m[0][0].getPoint().subtracted(d.getCenter()), e.getDz()),
    continuous = new wire([new coedge3d(_[1], !1), new coedge3d(face[0][1], !0), new coedge3d(_[2], !0)]);
    c  ||  continuous.addCoedge3d(new coedge3d(face[1][1], !1)), x.createFace(t, !0, [continuous], "planeEd");
    const alg = new wire([new coedge3d(_[2], !1), new coedge3d(face[0][2], !0), new coedge3d(_[0], !0)]);
    c  ||  alg.addCoedge3d(new coedge3d(face[1][2], !1)), x.createFace(n, !0, [alg], "planeSt")
}
return x
}
static makeSphere(e, t, n, continuous, alg = [0, r.CONST.PI2], i = [-r.CONST.PI_2, r.CONST.PI_2]) {

    const s = i[0] < -r.CONST.PI_2 ? -continuous : continuous * Math.sin(i[0]),
    c = Math.abs(s + continuous) < r.Tolerance.LENGTH_EPS,
    brepUtil = i[1] > r.CONST.PI_2 ? continuous : continuous * Math.sin(i[1]),
    d = Math.abs(brepUtil - continuous) < r.Tolerance.LENGTH_EPS,
    shell = new r.PeriodInterval(alg[0], alg[1]).isClosed(),
    m = continuous * continuous,
    x = [Math.sqrt(1 - s * s / m), Math.sqrt(1 - brepUtil * brepUtil / m)],
    y = new brepBody,
    bodyUtil = [
        [],
        []
    ],
b = [
    [],
    []
],
_ = (continuous, i) => {

    const s = e.clone();
    s.setOrigin(e.getWorldPtAt({

        x: 0,
        y: 0,
        z: i
    }));
const c = new r.Arc3d(s, t * x[continuous], n * x[continuous], alg),
brepUtil = new vertex(c.getStartPt());
if (y.addVertex(brepUtil), shell) {

    const e = new edge(c, brepUtil, brepUtil);
    y.addEdge(e), bodyUtil[continuous].push(brepUtil), b[continuous].push(e)
} else {

const e = new vertex(c.getEndPt());
y.addVertex(e);
const t = new edge(c, brepUtil, e);
y.addEdge(t), bodyUtil[continuous].push(brepUtil), bodyUtil[continuous].push(e), b[continuous].push(t);
const n = s.getOrigin(),
alg = new vertex(n);
y.addVertex(alg);
const i = new r.Line3d(c.getEndPt(), n),
d = new edge(i, e, alg),
coedge3d = new r.Line3d(n, c.getStartPt()),
wire = new edge(coedge3d, alg, brepUtil);
y.addEdge(d), y.addEdge(wire), bodyUtil[continuous].push(alg), b[continuous].push(d), b[continuous].push(wire)
}
const d = continuous > 0 ? s.clone() : s.clone().reverseZDir(),
m = new r.Plane(d),
brepBody = new face(m, !0),
_ = new wire;
if (continuous > 0)
for (const e of b[continuous]) {

    const t = new coedge3d(e, !0);
    _.addCoedge3d(t)
} else
for (let e = b[continuous].length - 1; e  >=  0; e--) {

    const t = new coedge3d(b[continuous][e], !1);
    _.addCoedge3d(t)
}
brepBody.setWires([_]), y.addFace(brepBody)
};
if (c) {

    const t = e.getWorldPtAt({

        x: 0,
        y: 0,
        z: -continuous
    }),
n = new vertex(t);
y.addVertex(n), bodyUtil[0].push(n);
const alg = new r.Line3d(t, e.getDz(), [0, 0]),
i = new edge(alg, n, n);
i.setDegenerateFlag(!0), y.addEdge(i), b[0].push(i)
} else _(0, s);
if (d) {

    const t = e.getWorldPtAt({

        x: 0,
        y: 0,
        z: continuous
    }),
n = new vertex(t);
y.addVertex(n), bodyUtil[1].push(n);
const alg = new r.Line3d(t, e.getDz(), [0, 0]),
i = new edge(alg, n, n);
i.setDegenerateFlag(!0), y.addEdge(i), b[1].push(i)
} else _(1, brepUtil);
const previewType = new r.Sphere(e, t, n, continuous),
sweepErrorCode = new face(previewType, !0),
revolveErrorCode = new wire;
sweepErrorCode.setWires([revolveErrorCode]), y.addFace(sweepErrorCode);
const P = new coedge3d(b[1][0], !1);
if (revolveErrorCode.addCoedge3d(P), d) {

    const e = new r.Vector2(alg[1], i[1]),
    t = new r.Vector2(alg[0], i[1]),
    n = e.midTo(t),
    continuous = new r.Line2d(e, n);
    P.setPCurve(continuous);
    const s = new coedge3d(b[1][0], !0);
    revolveErrorCode.addCoedge3d(s);
    const c = new r.Line2d(n, t);
    s.setPCurve(c)
}
const loftType = previewType.getPtAt(new r.Vector2(alg[0], 0)),
T = new r.Coordinate3(e.getOrigin().clone(), loftType.subtracted(e.getOrigin()), e.getDz()),
M = Math.cos(alg[0]),
F = Math.sin(alg[0]),
k = Math.sqrt(t * t * M * M + n * n * F * F),
V = new r.Arc3d(T, k, continuous, i),
N = new edge(V, bodyUtil[0][0], bodyUtil[1][0]);
y.addEdge(N);
const D = new coedge3d(N, !1);
revolveErrorCode.addCoedge3d(D);
const B = new coedge3d(b[0][0], !0);
if (revolveErrorCode.addCoedge3d(B), c) {

    const e = new r.Vector2(alg[0], i[0]),
    t = new r.Vector2(alg[1], i[0]),
    n = e.midTo(t),
    continuous = new r.Line2d(e, n);
    B.setPCurve(continuous);
    const s = new coedge3d(b[0][0], !1);
    revolveErrorCode.addCoedge3d(s);
    const c = new r.Line2d(n, t);
    s.setPCurve(c)
}
if (shell) {

    const e = new coedge3d(N, !0);
    revolveErrorCode.addCoedge3d(e)
} else {

const vertex = previewType.getPtAt(new r.Vector2(alg[1], 0)),
shell = new r.Coordinate3(e.getOrigin().clone(), vertex.subtracted(e.getOrigin()), e.getDz().reversed()),
m = Math.cos(alg[1]),
brepBody = Math.sin(alg[1]),
x = Math.sqrt(t * t * m * m + n * n * brepBody * brepBody),
_ = new r.Arc3d(shell, x, continuous, [-i[1], -i[0]]),
sweepErrorCode = c ? bodyUtil[1][0] : bodyUtil[1][1],
P = d ? bodyUtil[0][0] : bodyUtil[0][1],
loftType = new edge(_, sweepErrorCode, P);
y.addEdge(loftType);
const M = new coedge3d(loftType, !1);
revolveErrorCode.addCoedge3d(M);
const F = new r.Line3d(e.getWorldPtAt({

    x: 0,
    y: 0,
    z: s
}), e.getWorldPtAt({

x: 0,
y: 0,
z: brepUtil
})),
k = c ? bodyUtil[0][0] : bodyUtil[0][2],
V = d ? bodyUtil[1][0] : bodyUtil[1][2],
D = new edge(F, k, V);
y.addEdge(D);
const B = new r.Plane(shell),
R = new face(B, !0),
shellModelingUtil = new wire;
R.setWires([shellModelingUtil]);
const U = new coedge3d(D, !0);
if (shellModelingUtil.addCoedge3d(U), !c) {

    const e = new coedge3d(b[1][1], !1);
    shellModelingUtil.addCoedge3d(e)
}
const O = new coedge3d(loftType, !0);
if (shellModelingUtil.addCoedge3d(O), !c) {

    const e = new coedge3d(b[0][1], !0);
    shellModelingUtil.addCoedge3d(e)
}
y.addFace(R);
const z = new r.Plane(T),
W = new face(z, !0),
j = new wire;
W.setWires([j]);
const basicBodyBuilder = new coedge3d(D, !1);
if (j.addCoedge3d(basicBodyBuilder), !c) {

    const e = new coedge3d(b[0][2], !0);
    j.addCoedge3d(e)
}
const H = new coedge3d(N, !0);
if (j.addCoedge3d(H), !c) {

    const e = new coedge3d(b[1][2], !1);
    j.addCoedge3d(e)
}
y.addFace(W)
}
return y
}
static makeTorus(e, t, n, continuous, alg) {

    const i = new r.Arc2d(r.Coordinate2.XOY(), continuous, alg, !0, [0, r.CONST.PI2]),
    s = new r.Arc3d(e, t, n, [0, r.CONST.PI2]);
    return O.makeByLoops2d([s], [
        [i]
    ]).execute()
}
}
j([Object(r.LogCall)()], basicBodyBuilder, "makeCone", null), j([Object(r.LogCall)()], basicBodyBuilder, "makeSphere", null), j([Object(r.LogCall)()], basicBodyBuilder, "makeTorus", null);
class H {

    static execute(e, t, n, continuous, alg, i = !0, s = !1, c) {

        let brepUtil = t;
        s  ||  (brepUtil = this._decomposeSmoothPoly(t)), r.MathAssert.assert(!r.MathUtil.isNearlyEqual(continuous.getNorm().dot(n), 0)  ||  !r.MathUtil.isNearlyEqual(alg.getNorm().dot(n), 0), "通过起止平面拉伸体：限定起止平面不能和拉伸方向平行 \n\n"), r.MathAssert.assert((() => brepUtil.isValid()), "构造拉伸体：输入polygon 不合法\n\n" + brepUtil);
        for (const e of brepUtil.getLoops()) {

            const t = e.getAllCurves();
            for (let e = 0; e < t.length; e++) t[e].getEndPt().equals(t[(e + 1) % t.length].getStartPt(), r.Tolerance.LENGTH_EPS)  ||  r.MathAssert.assert(!1, "构造拉伸体：Polygon本身误差过大, 请处理" + brepUtil)
        }
    let d = [brepUtil];
    i  &&  (d = r.MathAlg.SearchGraph.polygonToPolygonExes(brepUtil));
    const coedge3d = new brepBody;
    for (let t = 0; t  <=  d.length - 1; t++) {

        const r = d[t],
        i = {

            topVertexs: [],
            bottomVertexs: [],
            topEdges: [],
            sideEdges: [],
            bottomEdges: [],
            topFace: new face(continuous, !0),
            sideFaces: [],
            bottomFace: new face(alg, !0)
        },
    s = this._extrudePolygonEx(e, r, n, continuous, alg, i);
    s.getEdges().forEach((e => {

        coedge3d.addEdge(e)
    })), s.getFaces().forEach((e => {

    coedge3d.addFace(e)
})), s.getVertexs().forEach((e => {

coedge3d.addVertex(e)
})), c  &&  c.push(i)
}
return bodyUtil.mergeCoincideVertexAndEdges(coedge3d), coedge3d
}
static _extrudePolygonEx(e, t, n, continuous, alg, i) {

    const s = new brepBody,
    c = new r.Plane(e),
    brepUtil = n.clone().normalize(),
    d = continuous.clone(),
    vertex = alg.clone(),
    edge = t.getLoops().slice(),
    shell = edge.findIndex((e => e.isAnticlockwise()));
    if (shell > 0) {

        const e = edge[shell];
        edge.splice(shell, 1), edge.unshift(e)
    }
const m = new face(d, !1);
s.addFace(m), i.bottomFace = m;
const x = new face(vertex, !0);
s.addFace(x), i.topFace = x;
const bodyUtil = new Map;
for (const t of edge) {

    const n = new wire;
    x.addWire(n);
    const continuous = new wire;
    m.addWire(continuous);
    const alg = [],
    edge = [],
    shell = t.getAllCurves();
    for (let e = 0; e < shell.length; e++) {

        const t = shell[e].getStartPt(),
        n = (e + shell.length - 1) % shell.length,
        continuous = y.isSameSmoothPoly(shell[e], shell[n]),
        r = c.getPtAt(t),
        i = this._getPointToPlaneByDirection(r, d, brepUtil),
        coedge3d = s.createVertex(i);
        continuous  &&  coedge3d.setSmooth(!0), edge.push(coedge3d);
        const wire = this._getPointToPlaneByDirection(r, vertex, brepUtil),
        m = s.createVertex(wire);
        continuous  &&  m.setSmooth(!0), alg.push(m)
    }
i.topVertexs.push(alg), i.bottomVertexs.push(edge);
const brepBody = [],
b = [],
_ = [],
previewType = [];
for (let t = 0; t < shell.length; t++) {

    const i = shell[t],
    m = alg[t],
    x = alg[(t + 1) % alg.length],
    y = edge[t],
    sweepErrorCode = edge[(t + 1) % edge.length],
    revolveErrorCode = this._calcCurve3dByPlane(c, d, i, y, sweepErrorCode, brepUtil),
    P = s.createEdge(revolveErrorCode, y, sweepErrorCode);
    b.push(P);
    const loftType = this._calcCurve3dByPlane(c, vertex, i, m, x, brepUtil),
    T = s.createEdge(loftType, m, x);
    brepBody.push(T), n.addCoedge3d(new coedge3d(T, !0)), continuous.addCoedge3d(new coedge3d(P, !0));
    let M = bodyUtil.get(y.tag + m.tag);
    M  ||  (M = s.createLineEdge(y, m), y.getSmooth()  &&  M.setSmooth(!0), bodyUtil.set(y.tag + m.tag, M)), _.push(M);
    let F = bodyUtil.get(sweepErrorCode.tag + x.tag);
    F  ||  (F = s.createLineEdge(sweepErrorCode, x), sweepErrorCode.getSmooth()  &&  F.setSmooth(!0), bodyUtil.set(sweepErrorCode.tag + x.tag, F));
    const k = new wire([new coedge3d(P, !0), new coedge3d(F, !0), new coedge3d(T, !1), new coedge3d(M, !1)]);
    let V;
    if (i.isArc2d()) {

        const e = this._calcDownCurve3dForCylinderSideFace(i, c),
        t = r.Cylinder.makeCylinderByArc3d(e  ||  revolveErrorCode);
        i.isCCW() ? V = new face(t, !0, [k]) : (k.reverse(), V = new face(t, !1, [k]))
    } else if (i.isLine2d()) {

    const e = new r.Plane(y.getPoint(), new r.Vector3(y.getPoint(), sweepErrorCode.getPoint()).cross(new r.Vector3(y.getPoint(), m.getPoint())));
    V = new face(e, !0, [k])
} else {

const t = new r.Line3d(e.getOrigin(), e.getWorldPtAt(new r.Vector3(0, 0, 100)));
V = new face(new r.SweepSurface(t, i, !0, e.getDy()), !0, [k])
}
s.addFace(V), previewType.push(V)
}
i.topEdges.push(brepBody), i.bottomEdges.push(b), i.sideEdges.push(_), i.sideFaces.push(previewType)
}
return s
}
static _decomposeSmoothPoly(e) {

    const t = new r.Polygon;
    return e.getLoops().forEach((e => {

        const n = y.decomposeSmoothPoly(e.getAllCurves());
        t.addLoop(new r.Loop(n), !1)
    })), t
}
static _getPointToPlaneByDirection(e, t, n) {

    const continuous = t.getNorm(),
    alg = n.dot(continuous);
    if (r.MathUtil.isNearlyEqual(alg, 0)) return t.getPtAt(e);
    const i = t.getOrigin(),
    s = ((i.x - e.x) * continuous.x + (i.y - e.y) * continuous.y + (i.z - e.z) * continuous.z) / alg;
    return new r.Vector3(e.x + n.x * s, e.y + n.y * s, e.z + n.z * s)
}
static _calcCurve3dByPlane(e, t, n, continuous, alg, i) {

    let s;
    if (n.isArc2d()) {

        const continuous = n,
        alg = continuous.getCenter(),
        c = this._getPointToPlaneByDirection(e.getPtAt(alg), t, i),
        brepUtil = this._getPointToPlaneByDirection(e.getPtAt(continuous.getStartPt()), t, i),
        d = this._getPointToPlaneByDirection(e.getPtAt(continuous.getEndPt()), t, i),
        coedge3d = continuous.getPtAt(0),
        wire = this._getPointToPlaneByDirection(e.getPtAt(coedge3d), t, i),
        vertex = continuous.getPtAt(.5 * Math.PI);
        let edge = wire,
        shell = this._getPointToPlaneByDirection(e.getPtAt(vertex), t, i);
        const m = e.getNorm(),
        face = t.getNorm();
        if (!m.isParallel(face)) {

            const r = coedge3d.subtracted(alg).angleTo(e.getUVAt(this._getPointToPlaneByDirection(face, e, m))) * (n.isCCW() ? 1 : -1),
            s = continuous.getPtAt(r),
            brepUtil = this._getPointToPlaneByDirection(e.getPtAt(s), t, i);
            if (brepUtil.subtracted(c).getSqLength() > edge.subtracted(c).getSqLength()) {

                const n = continuous.getPtAt((r + .5 * Math.PI) % (2 * Math.PI));
                edge = brepUtil, shell = this._getPointToPlaneByDirection(e.getPtAt(n), t, i)
            }
    }
const brepBody = r.Arc3d.makeEllipseByFivePoints(c, edge, shell, brepUtil, d);
brepBody  &&  continuous.getRange().getLength() < 1e-6  &&  brepBody.setRange(brepBody.getRange().min, brepBody.getRange().min + continuous.getRange().getLength()), s = brepBody
} else if (n.isLine2d()) s = new r.Line3d(continuous.getPoint(), alg.getPoint());
else if (n.isNurbsCurve2d()) s = r.NurbsCurve3d.makeByControlPoints(n.getControlPoints().map((n => this._getPointToPlaneByDirection(e.getPtAt(n), t, i))), n.getDegree(), n.getKnots(), n.getWeights()), s.setRange(n.getRange());
else {

    const continuous = n.discrete();
    s = r.NurbsCurve3d.makeByInterpolationPoints(continuous.map((n => this._getPointToPlaneByDirection(e.getPtAt(n), t, i))))
}
return s
}
static _calcDownCurve3dForCylinderSideFace(e, t) {

    const n = t.getNorm();
    let continuous;
    if (e.isArc2d()  &&  e.isEqualAB()) {

        const alg = e,
        i = t.getPtAt(alg.getCenter()),
        s = alg.isCCW() ? n : n.clone().reverse(),
        c = r.Arc3d.makeArcByStartEndPoints(i, alg.getRadius(), s, t.getPtAt(alg.getStartPt()), t.getPtAt(alg.getEndPt()), !0);
        alg.getRange().getLength() < 1e-6  &&  c.setRange(c.getRange().min, c.getRange().min + alg.getRange().getLength()), continuous = c
    } else if (e.isArc2d()) {

    const n = e,
    alg = t.getPtAt(n.getCenter()),
    i = r.Arc3d.makeEllipseByFivePoints(alg, t.getPtAt(n.getPtAt(0)), t.getPtAt(n.getPtAt(.5 * Math.PI)), t.getPtAt(n.getStartPt()), t.getPtAt(n.getEndPt()));
    i  &&  n.getRange().getLength() < 1e-6  &&  i.setRange(i.getRange().min, i.getRange().min + n.getRange().getLength()), continuous = i
}
return continuous
}
}
var pointBodyPositionType, brepBodyPositionType, q, Y = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
};
class bodyBuilder {

    static createCubic(e, t, n = t, continuous = t) {

        return basicBodyBuilder.makeCubic(e, t, n, continuous)
    }
static createCone(e, t, n, continuous, alg = continuous, i = [0, r.CONST.PI2]) {

    return basicBodyBuilder.makeCone(e, t, n, continuous, alg, i)
}
static createSphere(e, t, n, continuous, alg = [0, r.CONST.PI2], i = [-r.CONST.PI_2, r.CONST.PI_2]) {

    return basicBodyBuilder.makeSphere(e, t, n, continuous, alg, i)
}
static createTorus(e, t, n, continuous, alg) {

    return basicBodyBuilder.makeTorus(e, t, n, continuous, alg)
}
static extrude(e, t, n, continuous, alg, r = !0, i) {

    return b.execute(e, t, n, continuous, alg, r, !1, i)
}
static extrudeByPlane(e, t, n, continuous, alg, r = !0, i) {

    return H.execute(e, t, n, continuous, alg, r, !1, i)
}
static sweep(e, t, n, continuous = !0, alg = !1, r) {

    return new _(e.clone(), t, n, continuous, alg, r).execute()
}
static sweepByCurve2ds(e, t, n, continuous = previewType.TryGenerate, alg, i = r.Tolerance.DEFAULT, s, c = !1, brepUtil = r.UnitType.MM) {

    if (brepUtil  ! ==   r.UnitType.MM) {

        const d = new r.Vector3(0, 0, 0),
        coedge3d = r.UnitsConversion.getScale(brepUtil);
        e.map((e => e.scale(coedge3d, d))), t.map((e => e.map((e => e.scale(coedge3d, d)))));
        const wire = O.makeByLoops2d(e, t, n, i),
        vertex = wire.execute(continuous, c);
        if (vertex.scale(1 / coedge3d, d), alg  &&  wire.getTopoTrack(t, alg), s)
        for (const e of Object.keys(wire.topo)) s[e] = wire.topo[e];
        return e.map((e => e.scale(1 / coedge3d, d))), t.map((e => e.map((e => e.scale(1 / coedge3d, d))))), vertex
    }
const d = O.makeByLoops2d(e, t, n, i),
coedge3d = d.execute(continuous, c);
if (alg  &&  d.getTopoTrack(t, alg), s)
for (const e of Object.keys(d.topo)) s[e] = d.topo[e];
return coedge3d
}
static sweepByCurve3ds(e, t, n = previewType.TryGenerate, continuous, alg = r.Tolerance.DEFAULT, i, s = !1, c = r.UnitType.MM) {

    if (c  ! ==   r.UnitType.MM) {

        const brepUtil = new r.Vector3(0, 0, 0),
        d = r.UnitsConversion.getScale(c);
        e.map((e => e.scale(d, brepUtil))), t.map((e => e.map((e => e.scale(d, brepUtil)))));
        const coedge3d = O.makeByLoops3d(e, t, alg),
        wire = coedge3d.execute(n, s);
        if (wire.scale(1 / d, brepUtil), continuous  &&  coedge3d.getTopoTrack(t, continuous), i)
        for (const e of Object.keys(coedge3d.topo)) i[e] = coedge3d.topo[e];
        return e.map((e => e.scale(1 / d, brepUtil))), t.map((e => e.map((e => e.scale(1 / d, brepUtil))))), wire
    }
const brepUtil = O.makeByLoops3d(e, t, alg),
d = brepUtil.execute(n, s);
if (continuous  &&  brepUtil.getTopoTrack(t, continuous), i)
for (const e of Object.keys(brepUtil.topo)) i[e] = brepUtil.topo[e];
return d
}
static revolve(e, t, n = 0, continuous = 2 * Math.PI, alg, i = r.Tolerance.DEFAULT) {

    let s;
    if (t[0] instanceof r.Curve2d) {

        s = new z(e, [t], n, continuous, alg, i).execute()
    } else {

    s = new z(e, [t], n, continuous, alg, i).execute()
}
return s
}
static loftShell(e, t, n, continuous = !0) {

    return new W(e, n, continuous).execute(t)
}
static loftShellOrderCurves(e, t) {

    return W.orderCurves(e, t)
}
}
Y([Object(r.LogCall)()], bodyBuilder, "createCone", null), Y([Object(r.LogCall)()], bodyBuilder, "createSphere", null), Y([Object(r.LogCall)()], bodyBuilder, "createTorus", null), Y([Object(r.LogCall)()], bodyBuilder, "extrude", null), Y([Object(r.LogCall)()], bodyBuilder, "extrudeByPlane", null), Y([Object(r.LogCall)()], bodyBuilder, "sweep", null), Y([Object(r.LogCall)()], bodyBuilder, "sweepByCurve2ds", null), Y([Object(r.LogCall)()], bodyBuilder, "sweepByCurve3ds", null), Y([Object(r.LogCall)()], bodyBuilder, "revolve", null), Y([Object(r.LogCall)()], bodyBuilder, "loftShell", null), Y([Object(r.LogCall)()], bodyBuilder, "loftShellOrderCurves", null),
function(e) {

    e[e.INSIDE = 0] = "INSIDE", e[e.OUTSIDE = 1] = "OUTSIDE", e[e.ON_VERTEX = 2] = "ON_VERTEX", e[e.ON_EDGE = 3] = "ON_EDGE", e[e.ON_FACE = 4] = "ON_FACE"
}(pointBodyPositionType  ||  (pointBodyPositionType = {
}));
class J {

    static PositionJudge(e, t, n = r.Tolerance.DEFAULT.lengthEps, continuous = !1, alg) {

        const i = alg ? alg.bodyBox : t.getBoundingBox();
        if (!i.containsPoint(e, n)) return pointBodyPositionType.OUTSIDE;
        if (continuous) {

            const t = i.getSquareDistanceTo(e);
            return r.MathUtil.isNearlyZero(t, n) ? pointBodyPositionType.ON_FACE : pointBodyPositionType.INSIDE
        }
    const s = new r.Line3d(e, new r.Vector3(i.max.x, e.y, e.z));
    let c = [];
    const brepUtil = null  ==  alg ? void 0 : alg.faceBoxMap;
    for (const e of t.getFaces()) {

        const t = (null  ==  brepUtil ? void 0 : brepUtil.get(e))  ||  e.getBoundingBox();
        this._isIntersectBox(s, t, n)  &&  c.push(e)
    }
const d = new Set,
coedge3d = new Set;
for (const e of c) {

    for (const t of e.getVertexes()) d.has(t)  ||  d.add(t);
    for (const t of e.getEdges()) coedge3d.has(t)  ||  coedge3d.add(t)
}
for (const t of d)
if (t.getPoint().equals(e, n)) return pointBodyPositionType.ON_VERTEX;
for (const t of coedge3d)
if (t.getCurve().containsPoint(e, n)) return pointBodyPositionType.ON_EDGE;
let wire = !1,
vertex = [],
edge = 0;
for (; !wire;) {

    wire = !1;
    let continuous = [];
    for (const t of c) {

        const alg = t.getSurface();
        if (alg.containsPoint(e, n)  &&  alg.isPlane()  &&  alg.getNorm().isPerpendicular(s.getDirection(), n)) {

            wire = !0, continuous = [];
            break
        }
    const i = new r.Tolerance(n),
    c = r.MathAlg.CalculateIntersect.curveSurfaceAll(s, alg, i),
    brepUtil = new r.Polygon(t.getWires().map((e => e.calcLoop())));
    for (const e of c) {

        if (e.overlapRange) {

            wire = !0;
            continue
        }
    const t = e.surfaceUV;
    this._calUVPosition(new r.Vector2(t), brepUtil, alg, n)  ! ==   r.MathAlg.PtLoopPositonType.OUT  &&  continuous.push(e.point)
}
}
vertex = continuous;
for (let t = 0; t < vertex.length; ++t) {

    if (e.equals(vertex[t], n)) return pointBodyPositionType.ON_FACE;
    for (let e = t + 1; e < vertex.length; ++e)
    if (vertex[t].equals(vertex[e], n)) {

        wire = !0;
        break
    }
if (wire) break
}
if (wire) {

    vertex = [], c = t.getFaces().map((e => e));
    const n = this._farthestDis(e, i);
    s.setDirection({

        x: Math.random(),
        y: Math.random(),
        z: Math.random()
    }), s.setRange(0, n), wire = !1
}
if (edge > 10) {

    wire = !0;
    break
}
edge++
}
return vertex.length % 2  ==  0 ? pointBodyPositionType.OUTSIDE : pointBodyPositionType.INSIDE
}
static _isIntersectBox(e, t, n) {

    const continuous = t.min,
    alg = t.max,
    i = e.getStartPt(),
    s = e.getEndPt();
    return !(r.MathUtil.isNearlyBigger(i.x, alg.x, n)  ||  r.MathUtil.isNearlySmaller(s.x, continuous.x, n)  ||  r.MathUtil.isNearlySmaller(i.y, continuous.y, n)  ||  r.MathUtil.isNearlyBigger(i.y, alg.y, n)  ||  r.MathUtil.isNearlySmaller(i.z, continuous.z, n)  ||  r.MathUtil.isNearlyBigger(i.z, alg.z, n))
}
static _calUVPosition(e, t, n, continuous) {

    if (n.isCylinder()) {

        const n = t.getAllCurves().map((e => e.getStartPt()));
        let continuous = r.CONST.MAX_INTEGER,
        alg = -r.CONST.MAX_INTEGER;
        for (const e of n) continuous > e.x  &&  (continuous = e.x), alg < e.x  &&  (alg = e.x);
        for (; e.x > alg;) e.x  -=  2 * Math.PI;
        for (; e.x < continuous;) e.x  +=  2 * Math.PI
    }
n.isSweepSurface()  &&  ([e.x, e.y] = [e.y, e.x]);
const alg = [];
for (const e of t.getLoops()) {

    const t = new r.Loop(e.getAllCurves().map((e => e.discrete())).flat());
    alg.push(t)
}
return r.MathAlg.PositionJudge.ptToPolygon(e, new r.Polygon(alg), continuous)
}
static _farthestDis(e, t) {

    const n = t.getCornerPts();
    let continuous = 0;
    for (const t of n) {

        const n = e.distanceTo(t);
        continuous < n  &&  (continuous = n)
    }
return continuous
}
}! function(e) {

e.INTERSECT = "INTERSECT", e.OUTSIDE = "OUTSIDE", e.INSIDE = "INSIDE", e.CONTAIN = "CONTAIN", e.EQUAL = "EQUAL", e.INSIDE_AND_TANGENCY = "INSIDE_AND_TANGENCY", e.OUTSIDE_AND_TANGENCY = "OUTSIDE_AND_TANGENCY", e.CONTAIN_AND_TANGENCY = "CONTAIN_AND_TANGENCY"
}(brepBodyPositionType  ||  (brepBodyPositionType = {
}));
class Z {

    static PositionJudge(e, t, n = r.Tolerance.DEFAULT.lengthEps, continuous = !1, alg = !1) {

        let i = e;
        if (continuous) {

            const t = e.getBoundingBox(),
            n = t.getSize();
            i = bodyBuilder.createCubic(new r.Coordinate3(t.getCenter()), n.x / 2, n.y / 2, n.z / 2)
        }
    let s = t;
    if (alg) {

        const e = t.getBoundingBox(),
        n = e.getSize();
        s = bodyBuilder.createCubic(new r.Coordinate3(e.getCenter()), n.x / 2, n.y / 2, n.z / 2)
    }
return Z.PositionJudgeComplex(i, s, n)
}
static PositionJudgeSimple(e, t, n = r.Tolerance.DEFAULT.lengthEps, continuous = !1, alg = !1) {

    const i = e.getBoundingBox(),
    s = t.getBoundingBox();
    if (!i.intersectsBox(s, n)) return brepBodyPositionType.OUTSIDE;
    if (continuous  &&  alg) return i.containsBox(s, n) ? brepBodyPositionType.CONTAIN : s.containsBox(i, n) ? brepBodyPositionType.INSIDE : brepBodyPositionType.INTERSECT;
    if (continuous) {

        const e = i.getCornerPts();
        let continuous = !1,
        alg = !1;
        for (const r of e) {

            const e = J.PositionJudge(r, t, n);
            if (e   == =  pointBodyPositionType.INSIDE  &&  (continuous = !0), e   == =  pointBodyPositionType.OUTSIDE  &&  (alg = !0), continuous  &&  alg) return brepBodyPositionType.INTERSECT
        }
    return continuous  &&  !alg ? brepBodyPositionType.INSIDE : !continuous  &&  alg ? brepBodyPositionType.CONTAIN : brepBodyPositionType.INSIDE
}
if (alg) {

    const t = s.getCornerPts();
    let continuous = !1,
    alg = !1;
    for (const r of t) {

        const t = J.PositionJudge(r, e, n);
        if (t   == =  pointBodyPositionType.INSIDE  &&  (continuous = !0), t   == =  pointBodyPositionType.OUTSIDE  &&  (alg = !0), continuous  &&  alg) return brepBodyPositionType.INTERSECT
    }
return continuous  &&  !alg ? brepBodyPositionType.CONTAIN : !continuous  &&  alg ? brepBodyPositionType.INSIDE : brepBodyPositionType.CONTAIN
}
return this._generalBodyPositionJudge(e, t, n)
}
static PositionJudgeComplex(e, t, n = r.Tolerance.DEFAULT.lengthEps) {

    const continuous = new r.Box3,
    alg = new Map;
    t.getFaces().forEach((e => {

        const t = e.getBoundingBox();
        continuous.union(t), alg.set(e, t)
    }));
const i = new r.Box3,
s = new Map,
c = {

    in: 0,
    out: 0,
    on: 0
};
let brepUtil = e.getFaces();
brepUtil.length > r.CONST.MAX_ITER_NUM  &&  (brepUtil = brepUtil.slice().sort(((e, t) => Math.random() > .5 ? -1 : 1)));
let d = 0;
for (const e of brepUtil) {

    const brepUtil = e.getBoundingBox();
    if (i.union(brepUtil), s.set(e, brepUtil), !brepUtil.intersectsBox(continuous)) {

        if (c.out++, c.in > 0) return brepBodyPositionType.INTERSECT;
        continue
    }
let coedge3d = !1;
for (const e of alg)
if (brepUtil.intersectsBox(e[1])) {

    coedge3d = !0;
    break
}
let wire = [e.getEdges()[0].getStartVertex().getPoint()];
coedge3d  &&  (wire = [e.getCentroidPoint(), ...e.discrete().vertices.map((e => new r.Vector3(e)))], wire.length > r.CONST.MAX_ITER_NUM  &&  wire.sort(((e, t) => Math.random() > .5 ? -1 : 1)));
const vertex = {

    in: 0,
    out: 0,
    on: 0
};
let edge = !1;
for (const e of wire) {

    const i = J.PositionJudge(e, t, n, !1, {

        bodyBox: continuous,
        faceBoxMap: alg
    });
if (i   == =  pointBodyPositionType.INSIDE ? vertex.in++ : i   == =  pointBodyPositionType.OUTSIDE ? vertex.out++ : vertex.on++, vertex.in > 0  &&  vertex.out > 0) return brepBodyPositionType.INTERSECT;
if (vertex.on > 5  &&  0   == =  vertex.in  &&  0   == =  vertex.out) break;
if (d++, d > r.CONST.MAX_ITER_NUM) {

    edge = !0;
    break
}
}
if (vertex.in > 0 ? c.in++ : vertex.out > 0  &&  c.out++, vertex.on > 0  &&  c.on++, c.in > 0  &&  c.out > 0) return brepBodyPositionType.INTERSECT;
if (c.on > r.CONST.NORMAL_ITER_NUM  &&  i.equals(continuous)) return brepBodyPositionType.EQUAL;
if (edge) break
}
if (0   == =  c.in  &&  0   == =  c.out) return brepBodyPositionType.EQUAL;
if (c.in > 0) return 0   == =  c.on ? brepBodyPositionType.INSIDE : brepBodyPositionType.INSIDE_AND_TANGENCY;
if (0   == =  c.on) {

    const continuous = t.getFaces()[0].getEdges()[0].getStartVertex().getPoint();
    return J.PositionJudge(continuous, e, n)   == =  pointBodyPositionType.INSIDE ? brepBodyPositionType.CONTAIN : brepBodyPositionType.OUTSIDE
}
let coedge3d = t.getVertexs().map((e => e.getPoint()));
coedge3d.length < c.on + c.out  &&  (coedge3d = t.getEdges().flatMap((e => e.discrete())));
const wire = coedge3d.some((t => J.PositionJudge(t, e, n, !1, {

    bodyBox: i,
    faceBoxMap: s
})   == =  pointBodyPositionType.INSIDE));
return wire ? brepBodyPositionType.CONTAIN_AND_TANGENCY : brepBodyPositionType.OUTSIDE_AND_TANGENCY
}
static _generalBodyPositionJudge(e, t, n = r.Tolerance.DEFAULT.lengthEps) {

    const continuous = e.getVertexs(),
    alg = t.getVertexs(),
    i = continuous > alg ? alg : continuous,
    s = continuous > alg ? e : t;
    let c = !1,
    brepUtil = !1;
    for (const e of i) {

        const t = J.PositionJudge(e.getPoint(), s, n);
        if (t   == =  pointBodyPositionType.INSIDE  &&  (c = !0), t   == =  pointBodyPositionType.OUTSIDE  &&  (brepUtil = !0), c  &&  brepUtil) return brepBodyPositionType.INTERSECT
    }
const d = e.getBoundingBox(),
coedge3d = t.getBoundingBox();
return d.containsBox(coedge3d, n) ? brepBodyPositionType.CONTAIN : coedge3d.containsBox(d, n) ? brepBodyPositionType.INSIDE : d.intersectsBox(coedge3d) ? brepBodyPositionType.INTERSECT : brepBodyPositionType.OUTSIDE
}
}

function $(e) {

    const t = e.getSize();
    return {

        center: e.getCenter(),
        xVt: r.Vector2.bodyBuilder(t.x / 2),
        yVt: r.Vector2.Y(t.y / 2)
    }
}

function ee(e, t, n) {

    const continuous = t.center.subtracted(e.center),
    alg = [e.xVt, e.yVt, t.xVt, t.yVt],
    r = (e, t) => Math.abs(t.dot(e)) / e.getLength();
    return alg.some((alg => r(alg, continuous) - r(alg, e.xVt) - r(alg, e.yVt) - r(alg, t.xVt) - r(alg, t.yVt) > n))
}

function te(e) {

    var t;
    if (e.getLoops().length > 1) return !1;
    const n = null   == =  (t = e.getLoops()[0])  ||  void 0   == =  t ? void 0 : t.getAllCurves().flatMap((e => {

        if (e.isLine()) return [e.getStartPt()];
        if (e.isArc()) {

            const t = e.getRange(),
            n = t.getLength() / 10;
            return [t.min, t.min + n, t.max - n].map((t => e.getPtAt(t)))
        }
    const t = e.discrete(r.DiscreteParameter.LOW);
    return t.slice(0, t.length - 1)
}));
if (!n  ||  n.length  <=  3) throw new Error("invalid loop!");
for (let e = 0; e < n.length; e++) {

    const [t, continuous, alg] = [0, 1, 2].map((t => n[e + t]  ||  n[e + t - n.length]));
    if (continuous.subtracted(t).cross(alg.subtracted(continuous)) < 0) return !1
}
return !0
}

function ne(e, t) {

    if (0   == =  t.getLength()) throw new Error("getLeftRightInVector: input invalid!");
    const n = new r.Line2d(r.Vector2.readonlyO(), {

        x: t.y,
        y: -t.x
    });
let continuous, alg, i = 1 / 0,
s = -1 / 0;
const c = e => {

    const t = n.getParamAt(e);
    t > s  &&  (s = t, alg = e), t < i  &&  (i = t, continuous = e)
};
if (e.forEach((e => {

    e.isArc2d() ? (c(e.getStartPt()), [t, t.reversed()].forEach((t => {

        const n = function(e, t) {

            const [n, continuous] = [e.getA(), e.getB()];
            let alg = new r.Vector2;
            if (0   == =  t.x) alg = new r.Vector2(n, 0);
            else if (0   == =  t.y) alg = new r.Vector2(0, continuous);
            else {

                const e = n * n,
                i = continuous * continuous,
                s = t.y / t.x,
                c = i / Math.sqrt(s * s * e + i),
                brepUtil = -s * e * c / i;
                alg = new r.Vector2(brepUtil, c)
            }
        let i = e.isCCW() ? 1 : -1;
        0   == =  t.x ? i  *=  t.y > 0 ? 1 : -1 : i  *=  t.x < 0 ? 1 : -1, alg.multiply(i);
        const s = e.getCoord().getWorldPtAt(alg);
        if (e.getRange().containsPoint(e.getParamAt(s))) return s
    }(e, t);
n  &&  c(n)
}))) : e.discrete().map(c)
})), !alg  ||  !continuous) throw new Error("invalid input!");
return {

    left: continuous,
    right: alg
}
}

function oe(e, t, n) {

    const continuous = e.dir.cross(t.dir),
    alg = new r.Plane(r.Vector3.readonlyO(), continuous),
    [i, s] = [e, t].map((e => {

        const {

            x: t,
            y: n
        } = e.coordinate.getLocalVectorAt(continuous), {

        left: i,
        right: s
    } = ne(e.polygon.getAllCurves(), new r.Vector2(t, n)), c = [i, s].map((t => e.coordinate.getWorldPtAt(t))), brepUtil = e.dir.normalized(), [
    [d, coedge3d],
    [wire, vertex]
] = c.map((t => [e.startHeight, e.endHeight].map((e => {

const n = t.added(brepUtil.multiplied(e));
return alg.getUVAt(n)
}))));
return {

    obb: {

        center: d.midTo(vertex),
        xVt: wire.subtracted(d).multiply(.5),
        yVt: coedge3d.subtracted(d).multiply(.5)
    },
points: [d, coedge3d, wire, vertex]
}
}));
if (ee(i.obb, s.obb, n.tol.lengthEps)) return brepBodyPositionType.OUTSIDE, brepBodyPositionType.OUTSIDE;
const c = new r.Coordinate2(s.obb.center, s.obb.xVt),
brepUtil = new r.Box2(i.points.map((e => c.getLocalPtAt(e)))),
d = new r.Box2(s.points);
return brepUtil.containsBox(d) ? brepBodyPositionType.CONTAIN : (d.containsBox(brepUtil)  &&  brepBodyPositionType.INSIDE, brepBodyPositionType.INTERSECT)
}

function ae(e, t, n) {

    const continuous = ie(e, t),
    alg = continuous[0],
    i = t.coordinate.getLocalVectorAt(e.dir.normalized()),
    [s, c] = [e.startHeight, e.endHeight].map((e => i.multiplied(e))),
    brepUtil = new r.Vector2(t.coordinate.getLocalVectorAt(e.dir));
    let {

        left: d,
        right: coedge3d
    } = ne(alg, brepUtil), {

    left: wire,
    right: vertex
} = ne(alg, new r.Vector2(brepUtil.y, -brepUtil.x));
const edge = [d, coedge3d, wire, vertex].flatMap((e => [s, c].map((t => e.added(t))))),
shell = function(e, t = r.Vector2.readonlyX()) {

    const n = t.angleTo(r.Vector2.readonlyX()),
    continuous = new r.Box2(e.map((e => e.vecRotated(n)))),
    alg = $(continuous),
    [i, s, c] = [alg.center, alg.xVt, alg.yVt].map((e => e.vecRotate(-n)));
    return {

        center: i,
        xVt: s,
        yVt: c
    }
}(edge, brepUtil),
{

    lengthEps: m
} = n.tol;
if (ee(shell, $(t.polygon.getBoundingBox()), m)) return brepBodyPositionType.OUTSIDE;
const face = new r.Polygon,
[brepBody, x, y, bodyUtil] = edge;
if (e.dir.isPerpendicular(t.dir)) face.addLoop(new r.Loop([brepBody, y, bodyUtil, x]));
else {

    [d, coedge3d].forEach((e => {

        const t = alg.findIndex((t => t.containsPoint(e, m)  &&  !t.isStartPt(e, m)  &&  !t.isEndPt(e, m)));
        if (t > 0) {

            const n = alg[t],
            continuous = n.split([n.getParamAt(e)]);
            alg.splice(t, 1, ...continuous)
        }
}));
const [e, t] = [d, coedge3d].map((e => alg.findIndex((t => t.isStartPt(e)))));
if (e < 0  ||  t < 0) throw new Error("split loop error!");
const [i, brepUtil] = [e, t].map(((n, continuous) => {

    const r = continuous ? e : t;
    return n < r ? alg.slice(n, r) : alg.slice(n, alg.length - 1).concat(alg.slice(0, n - 1))
}));
if (face.addLoop(new r.Loop([...i, new r.Line2d(y, bodyUtil), ...brepUtil, new r.Line2d(x, brepBody)])), continuous.length > 1) {

    const e = continuous.slice(1),
    [t, alg] = [s, c].map((t => e.map((e => new r.Loop(e).translate(t)))));
    r.MathAlg.Bool2d.boolOperate(t, alg, r.MathAlg.Bool2dType.intersect, m, n.tol.angleEps).forEach((e => face.addLoop(e.loops[0])))
}
}
return re(face, t.polygon, n)
}

function re(e, t, n) {

    const [continuous, alg] = [e, t].map((e => e.getAllCurves())), i = continuous.some((e => alg.some((t => r.MathAlg.PositionJudge.curveToCurve(e, t, n.tol.lengthEps, n.tol.angleEps)  ! ==   r.MathAlg.CurveCuvePositonType.NOT_INTERSECT))));
    if (i) return brepBodyPositionType.INTERSECT;
    const [s, c] = [e, t].map(((n, continuous) => {

        var alg;
        const i = null   == =  (alg = n.getLoops()[0])  ||  void 0   == =  alg ? void 0 : alg.getAllPoints()[0];
        if (!i.isVector2()) throw new Error("invalid polygon!");
        const s = continuous ? e : t;
        return r.MathAlg.PositionJudge.ptToPolygon(i, s)
    }));
if (s   == =  r.MathAlg.PtLoopPositonType.OUT  &&  c   == =  r.MathAlg.PtLoopPositonType.OUT) return brepBodyPositionType.OUTSIDE;
if (s   == =  r.MathAlg.PtLoopPositonType.OUT  &&  c   == =  r.MathAlg.PtLoopPositonType.IN) return brepBodyPositionType.CONTAIN;
if (s   == =  r.MathAlg.PtLoopPositonType.IN  &&  c   == =  r.MathAlg.PtLoopPositonType.OUT) return brepBodyPositionType.INSIDE;
throw new Error("polygon position judge error!")
}

function ie(e, t) {

    const [n, continuous] = [e, t].map((e => new r.Plane(e.coordinate)));
    if (e.dir.isPerpendicular(t.dir)) {

        const n = e.coordinate.getLocalVectorAt(t.dir);
        let {

            left: continuous,
            right: alg
        } = ne(e.polygon.loops[0].getAllCurves(), new r.Vector2(n));
    const [i, s] = [continuous, alg].map((n => t.coordinate.getLocalPtAt(e.coordinate.getWorldPtAt(n))));
    return [
        [new r.Line2d(i, s)]
    ]
}
return e.polygon.loops.map((e => {

    const t = e.getAllCurves().map((e => n.getCurve3d(e))).map((e => {

        const t = r.MathAlg.CalculateProject.curve3dToPlane(e, continuous);
        if (!t) throw new Error("project curve to plane error!");
        return t
    }));
return t
}))
}
class se {

    static PositionJudge(e, t, n = {
    }) {

    const continuous = n.tol  ||  r.Tolerance.DEFAULT,
    alg = {

        tol: continuous
    },
i = [e, t].every((e => e.coordinate.getDz().isSameDirection(e.dir, continuous.angleEps)));
if (!i) throw new Error("invalid input: dir is not equal with dz!");
if (e.dir.isSameDirection(t.dir, continuous.angleEps)) return se._sameDirectionJudeg(e, t, alg);
if (!n.ignoreOBBJudge) {

    const [n, alg] = [e, t].map((e => {

        const t = $(e.polygon.getBoundingBox()),
        n = e.dir.normalized(),
        continuous = (e.endHeight - e.startHeight) / 2;
        return {

            center: e.coordinate.getWorldPtAt(t.center).add(n.multiplied(e.startHeight + continuous)),
            xVt: e.coordinate.getWorldVectorAt(t.xVt),
            yVt: e.coordinate.getWorldVectorAt(t.yVt),
            zVt: n.multiplied(continuous)
        }
}));
if (function(e, t, n) {

    const continuous = t.center.subtracted(e.center),
    alg = [e.xVt, e.yVt, e.zVt],
    r = [e.xVt, e.yVt, e.zVt],
    i = alg.reduce(((e, t, n) => (r.forEach(((continuous, alg) => {

        n  ! ==   alg  &&  e.push(t.cross(continuous))
    })), e)), []),
s = (e, t) => Math.abs(t.dot(e)) / e.getLength();
return [...alg, ...r, ...i].some((alg => s(alg, continuous) - s(alg, e.xVt) - s(alg, e.yVt) - s(alg, e.zVt) - s(alg, t.xVt) - s(alg, t.yVt) - s(alg, t.zVt) > n))
}(n, alg, continuous.lengthEps)) return brepBodyPositionType.OUTSIDE
}
const s = se._projectionJudge(e, t, alg);
if (s   == =  brepBodyPositionType.OUTSIDE) return brepBodyPositionType.OUTSIDE;
if (e.dir.isPerpendicular(t.dir, continuous.angleEps)  ||  te(e.polygon)  &&  te(t.polygon)) return s;
const c = [e, t].map((e => b.execute(e.coordinate, e.polygon, e.dir, e.startHeight, e.endHeight)));
return Z.PositionJudge(c[0], c[1], continuous.lengthEps)
}
static _sameDirectionJudeg(e, t, n) {

    const continuous = new r.Line3d(e.coordinate.getOrigin(), e.dir, [0, 1]).getParamAt(t.coordinate.getOrigin()),
    alg = new r.Interval(e.startHeight, e.endHeight),
    i = new r.Interval(t.startHeight + continuous, t.endHeight + continuous),
    {

        lengthEps: s
    } = n.tol;
if (0   == =  alg.intersected(i, s).length) return brepBodyPositionType.OUTSIDE;
alg.equals(i, s);
const c = re(new r.Polygon(ie(e, t).map((e => new r.Loop(e)))), t.polygon, n);
return c   == =  brepBodyPositionType.INTERSECT  ||  c   == =  brepBodyPositionType.OUTSIDE ? c : alg.containsInterval(i)  &&  c   == =  brepBodyPositionType.CONTAIN ? brepBodyPositionType.CONTAIN : i.containsInterval(alg)  &&  c   == =  brepBodyPositionType.INSIDE ? brepBodyPositionType.INSIDE : brepBodyPositionType.INTERSECT
}
static _projectionJudge(e, t, n) {

    const continuous = ae(e, t, n);
    if (continuous   == =  brepBodyPositionType.OUTSIDE) return brepBodyPositionType.OUTSIDE;
    const alg = ae(t, e, n);
    if (alg   == =  brepBodyPositionType.OUTSIDE) return brepBodyPositionType.OUTSIDE;
    const r = oe(e, t, n);
    if (r   == =  brepBodyPositionType.OUTSIDE) return brepBodyPositionType.OUTSIDE;
    const i = [continuous, alg, r];
    return i.every((e => e   == =  brepBodyPositionType.CONTAIN))  &&  brepBodyPositionType.CONTAIN, i.every((e => e   == =  brepBodyPositionType.INSIDE))  &&  brepBodyPositionType.INSIDE, brepBodyPositionType.INTERSECT
}
}
class brepPositionJudge {

    static isPtInFace(e, t, n = r.Tolerance.LENGTH_EPS) {

        const continuous = t.getSurface(),
        alg = continuous.getUVAt(e);
        if (!continuous.getPtAt(alg).equals(e, n)) return !1;
        const i = t.calcPolygon(),
        s = i.getBoundingBox(),
        c = (e, t, n, continuous) => {

            const alg = continuous.getLength();
            return r.MathUtil.isNearlyBigger(n, continuous.max) ? [e, e + alg] : r.MathUtil.isNearlySmaller(t, continuous.min) ? [e, e - alg] : [e]
        },
    brepUtil = continuous.isUPeriodic() ? c(alg.x, s.min.x, s.max.x, continuous.getDomainU()) : [alg.x],
    d = continuous.isVPeriodic() ? c(alg.y, s.min.y, s.max.y, continuous.getDomainV()) : [alg.y];
    for (const e of brepUtil)
    for (const t of d)
    if (r.MathAlg.PtLoopPositonType.OUT  ! ==   r.MathAlg.PositionJudge.ptToPolygon(new r.Vector2(e, t), i, n)) return !0;
    return !1
}
static isPtAboveFace(e, t) {

    const n = t.getSurface().clone();
    return t.getSurface().isPlane() ? (t.getSameDirWithSurface()  ||  n.reverse(), r.MathAlg.PositionJudge.isPtAbovePlane(e, n)) : (r.MathError.warn("只支持平面"), !1)
}
static pointBrepBodyPositionJudge(e, t, n = r.Tolerance.DEFAULT.lengthEps, continuous = !1) {

    return J.PositionJudge(e, t, n, continuous)
}
static BrepBodiesPositionJudge(e, t, n = r.Tolerance.DEFAULT.lengthEps, continuous = !1, alg = !1) {

    return Z.PositionJudge(e, t, n, continuous, alg)
}
static ExtrudeBodiesPositionJudge(e, t, n) {

    return se.PositionJudge(e, t, n)
}
}
class le {

    static execute(e, t, n = r.Tolerance.NUMBER_EPS) {

        if (e.isPlane()  &&  t.isPlane()  &&  e.getCenterNorm().isParallel(t.getCenterNorm())) return [];
        const continuous = e.getBoundingBox(),
        alg = t.getBoundingBox();
        if (!continuous.intersectsBox(alg, n)) return [];
        const i = e.getSurface(),
        s = t.getSurface(),
        c = r.MathAlg.CalculateIntersect.surfacesSimplified(i, s, i.getDomainU(), i.getDomainV(), s.getDomainU(), s.getDomainV());
        (i.isSweepSurface()  ||  s.isSweepSurface())  &&  c.forEach(((e, t) => {

            if (!e.isLine3d()  ||  e.getLength() < 1e6) return;
            const n = c[t + 1]  ||  c[t - 1],
            continuous = r.MathAlg.CalculateIntersect.curve3ds(e, n);
            if (!continuous[0]) return;
            let alg = r.Tolerance.EDGE_LENGTH_EPS;
            const brepUtil = () => {

                const t = e.getPtAt(continuous[0].param1 + alg);
                return i.containsPoint(t)  &&  s.containsPoint(t)
            };
        let d = 0;
        for (; brepUtil()  &&  d < 1e4;) alg  *=  -2, d++;
        const coedge3d = e.getRange();
        alg > 0 ? coedge3d.max = continuous[0].param1 : coedge3d.min = continuous[0].param1, e.setRange(coedge3d)
    }));
const brepUtil = [];
return c.forEach((n => {

    let continuous = n;
    n instanceof r.IntersectCurve3d  &&  (continuous = n.toNurbs());
    const alg = le._getInterRanges(continuous, e),
    i = le._getInterRanges(continuous, t),
    s = [];
    let c = 0,
    d = 0;
    for (; c < alg.length  &&  d < i.length;) {

        const e = Math.max(alg[c].min, i[d].min),
        t = Math.min(alg[c].max, i[d].max);
        r.MathUtil.isNearlySmaller(e, t)  &&  s.push(continuous.clone().setRange(e, t)), alg[c].max < i[d].max ? c++ : d++
    }
if (continuous.isArc3d()  &&  s.length > 1  &&  s[0].getStartPt().equals(s[s.length - 1].getEndPt())) {

    const e = s[s.length - 1],
    t = e.getParamAt(s[0].getEndPt());
    e.setRange(e.getRange().min, t), s.shift()
}
if (continuous.isNurbsCurve3d()  &&  s.length > 1  &&  s[0].getStartPt().equals(s[s.length - 1].getEndPt())) {

    const e = s[s.length - 1],
    t = e.getParamAt(s[0].getEndPt());
    e.setRange(e.getRange().min, t), s.shift()
}
if (s.length > 1  &&  s[0].getStartPt().equals(s[s.length - 1].getEndPt())) {

    if (continuous.isArc3d()) {

        const e = s[s.length - 1],
        t = e.getParamAt(s[0].getEndPt());
        e.setRange(e.getRange().min, t), s.shift()
    }
if (continuous.isNurbsCurve3d()  &&  continuous.isPeriodic()) {

    const e = s[s.length - 1];
    e.setRange(e.getRange().min, s[0].getRange().max + 1), s.shift()
}
}
brepUtil.push(...s)
})), brepUtil
}
static _getInterRanges(e, t) {

    const n = new r.Tolerance(r.Tolerance.EDGE_LENGTH_EPS),
    continuous = [];
    t.getWires().forEach((t => t.getCoedge3ds().forEach((t => {

        const alg = t.getCurve();
        (alg.isSmoothPoly3d() ? alg.getSegments() : [alg]).forEach((t => {

            const alg = r.MathAlg.CalculateIntersect.curve3ds(e, t, n);
            continuous.push(...alg.map((t => e.getParamAt(t.point))))
        }))
}))));
const alg = e.getRange();
if (0   == =  continuous.length) return [alg];
continuous.sort(((e, t) => e - t)), r.MathUtil.isNearlyEqual(continuous[0], alg.min) ? continuous[0] = alg.min : continuous.unshift(alg.min), r.MathUtil.isNearlyEqual(continuous[continuous.length - 1], alg.max) ? continuous[continuous.length - 1] = alg.max : continuous.push(alg.max);
const i = [];
return continuous.forEach(((n, alg) => {

    const s = continuous[alg + 1];
    void 0  ! ==   s  &&  n  ! ==   s  &&  brepPositionJudge.isPtInFace(e.getPtAt((n + s) / 2), t, r.Tolerance.EDGE_LENGTH_EPS)  &&  (i.length  &&  i[i.length - 1].max   == =  n ? i[i.length - 1].max = s : i.push({

        min: n,
        max: s
    }))
})), i
}
}
class de {

    static execute(e, t, n = r.Tolerance.NUMBER_EPS) {

        r.MathAssert.assert(e.getSurface().isPlane(), "just suport plane type");
        const continuous = e.getSurface(),
        alg = [];
        for (const i of t) {

            const t = bRepCalculateIntersect.faceFace(e, i, n);
            t.length < 1  ||  t.forEach((e => {

                r.MathAssert.assert(e.isLine3d(), "just suport line3d type");
                const t = continuous.getLine2D(e);
                t  &&  alg.push(t)
            }))
    }
return r.MathAlg.SearchGraph.simpleLoop(alg)
}
}
class ge {

    static execute(e, t, n = r.Tolerance.DEFAULT) {

        const continuous = t.calcPolygon(),
        alg = continuous.getLoops()[0].getBoundingBox(),
        i = t.getSurface(),
        s = i.getDomainU().set(alg.min.x, alg.max.x),
        c = i.getDomainV().set(alg.min.y, alg.max.y),
        brepUtil = r.MathAlg.CalculateIntersect.curveSurfaceAll(e, i, n, [s, c]),
        d = [];
        for (const e of brepUtil) {

            r.MathAlg.PositionJudge.ptToPolygon(new r.Vector2(e.surfaceUV), continuous, n.numberEps)  ! ==   r.MathAlg.PtLoopPositonType.OUT  &&  d.push(e.point)
        }
    return d
}
static hasIntersect(e, t, n = r.Tolerance.DEFAULT) {

    const continuous = t.calcPolygon(),
    alg = t.getSurface();
    return r.MathAlg.CalculateIntersect.isIntersectCurveSurface(e, alg, continuous, n)
}
}
class bRepCalculateIntersect {

    static faceFace(e, t, n = r.Tolerance.NUMBER_EPS) {

        return le.execute(e, t, n)
    }
static faceFaces(e, t, n = r.Tolerance.NUMBER_EPS) {

    return de.execute(e, t, n)
}
static line3dFace(e, t, n = r.Tolerance.DEFAULT) {

    return ge.execute(e, t, n)
}
static isIntersectLine3dFace(e, t, n = r.Tolerance.DEFAULT) {

    return ge.hasIntersect(e, t, n)
}
}
class pe {

    static execute(e, t) {

        const n = new r.Plane(t),
        continuous = e.getSurface();
        if (continuous.isPlane()  &&  continuous.getNormAt(r.Vector2.O()).isPerpendicular(t.getDz(), r.Tolerance.ANGLE_EPS)) {

            const t = e.getSurface(),
            continuous = e.calcPolygon();
            r.MathAssert.assert(!continuous.isEmpty(), "polygon不能为空");
            const alg = continuous.getLoops().map((e => r.MathAlg.DiscreteTopology.discretePolyline(e, r.DiscreteParameter.HIGH).map((e => t.getPtAt(e))).map((e => n.getUVAt(e)))));
            return pe.mergeLines(alg)
        }
    if (continuous.isCylinder()  &&  continuous.getCoord().getDz().isParallel(t.getDz())) {

        const t = [];
        return e.getWires().forEach((e => {

            e.getCoedge3ds().forEach((e => t.push(r.MathAlg.CalculateProject.curve3dToPlane(e.getCurve(), n))))
        })), this._makeArc2d(continuous, t, n)
}
const alg = new r.Polygon;
let i = !1;
return e.getWires().forEach(((e, t) => {

    const continuous = new r.Loop,
    s = [];
    e.getCoedge3ds().forEach((e => s.push(r.MathAlg.CalculateProject.curve3dToPlane(e.getCurve(), n)))), s.forEach((e => {

        e instanceof r.Curve2d  &&  continuous.addCurve(e)
    })), continuous.makeStartEndConnected(), alg.addLoop(continuous, !1), 0   == =  t  &&  (i = continuous.calcArea() < 0)
})), i  &&  alg.reverse(), alg
}
static toDiscretePolygons(e, t) {

    const n = new r.Plane(t),
    continuous = e.getSurface();
    if (continuous.isPlane()) {

        const alg = [];
        for (const t of e.getWires()) {

            const e = [];
            for (const continuous of t.getCoedge3ds()) {

                const t = continuous.getEdge().getCurve().discrete().map((e => n.getUVAt(e)));
                continuous.getSameDirWithEdge()  ||  t.reverse(), e.push(...t)
            }
        alg.push(e)
    }
if (continuous.getNormAt(r.Vector2.O()).isPerpendicular(t.getDz(), r.Tolerance.ANGLE_EPS)) return [];
const i = alg.map((e => new r.Loop(e)));
i[0].calcArea() < -r.Tolerance.LENGTH_EPS  &&  i.map((e => e.reverse()));
return [new r.Polygon(i)]
}
if (continuous.isCylinder()  &&  continuous.getCoord().getDz().isParallel(t.getDz())) return [];
if (continuous.isSweepSurface()) {

    const e = continuous.getPath();
    if (e.isLine3d()  &&  e.getDirection().isParallel(t.getDz())) return [];
    const n = continuous.getProfile();
    if (n.isLine2d()  &&  continuous.getPathDz().isParallel(t.getDz())  &&  n.getDirection().isParallel(r.Vector2.Y())) return []
}
const alg = {

    vertices: [],
    faces: [],
    normals: [],
    uvs: []
},
i = e.tessellate(void 0, r.DiscreteParameter.LOW).mesh;
if (!i) return [];
i.vertices.forEach((e => {

    alg.vertices.push(e[0]), alg.vertices.push(e[1]), alg.vertices.push(e[2])
})), i.faces.forEach((e => {

alg.faces.push(e[0]), alg.faces.push(e[1]), alg.faces.push(e[2])
})), i.normals.forEach((e => {

alg.normals.push(e[0]), alg.normals.push(e[1]), alg.normals.push(e[2])
})), i.uvs.forEach((e => {

alg.uvs.push(e[0]), alg.uvs.push(e[1])
}));
const s = r.MathAlg.MeshUtil.getContour(alg);
let c = new r.Matrix3(r.MatrixUtil.convertToMatrix3(n.getCoord().getWorldToLocalMatrix()));
c.isIdentity()  &&  (c = void 0);
const brepUtil = [];
return s.forEach((e => {

    const t = c ? e.map((e => e.map((e => new r.Vector2(e).transform(c))))) : e;
    brepUtil.push(new r.Polygon(t))
})), brepUtil
}
static mergeLines(e) {

    let t;
    const n = [];
    for (const continuous of e)
    for (let e = 0; e < continuous.length; e++) {

        if (continuous[e].equals(continuous[e   == =  continuous.length - 1 ? 0 : e + 1])) continue;
        const alg = new r.Line2d(continuous[e], continuous[e   == =  continuous.length - 1 ? 0 : e + 1]);
        if (!t) {

            t = alg, n.push(t.getRange());
            continue
        }
    const i = r.MathAlg.CalculateProject.line1ToLine2(alg, t);
    n.push(i)
}
if (!t) return [];
r.MathAssert.assert(t, "line0?");
return r.Interval.merge(n).map((e => {

    const n = t.clone().setRange(e),
    continuous = new r.PolyCurve;
    return continuous.addCurve(n), continuous
}))
}
static _makeArc2d(e, t, n) {

    const continuous = [],
    alg = n.getCoord().getLocalPtAt(e.getCoord().getOrigin()),
    i = n.getCoord().getLocalPtAt(e.getPtAt(new r.Vector2(0, 0))),
    s = n.getCoord().getLocalPtAt(e.getPtAt(new r.Vector2(.5 * Math.PI, 0))),
    c = r.Arc2d.makeEllipseByFivePoints(alg, i, s, i, i);
    if (void 0   == =  c) return continuous;
    let brepUtil = r.CONST.MAX_INTEGER,
    d = -r.CONST.MAX_INTEGER;
    return t.forEach((e => {

        if (void 0  ! ==   e) {

            let t = c.getParamAt(e.getStartPt()),
            n = c.getParamAt(e.getEndPt());
            t > n  &&  ([t, n] = [n, t]);
            const continuous = c.getParamAt(e.getMidPt());
            continuous > t  &&  continuous < n  ||  ([t, n] = [n - 2 * Math.PI, t]), brepUtil > t  &&  (brepUtil = t), d < n  &&  (d = n)
        }
})), r.MathUtil.isNearlySmaller(d - brepUtil, 2 * Math.PI)  &&  c.setRange(brepUtil, d), continuous.push(new r.PolyCurve([c])), continuous
}
}
class he {

    static execute(e, t) {

        const n = [];
        for (const continuous of e.getFaces()) {

            if (continuous.getNormAt({

                x: 0,
                y: 0
            }).isPerpendicular(t.getDz())) continue;
        const e = pe.execute(continuous, t);
        e instanceof r.Polygon  &&  n.push(e)
    }
const continuous = r.MathAlg.BoolOperate2d.polygonExUnion(n);
return r.Polygon.fromPolygonEx(continuous)
}
}! function(e) {

e[e.UP = 0] = "UP", e[e.ON = 1] = "ON", e[e.DOWN = 2] = "DOWN"
}(q  ||  (q = {
}));
const fe = 6 / 180 * r.CONST.PI;
class me {

    constructor(e, t, n) {

        this._projectFace = e, this._projectedBodies = n, this._canProjectedBody = [], this._onPlaneBody = new Set, this._tol = new r.Tolerance(r.Tolerance.LENGTH_EPS, r.Tolerance.ANGLE_EPS, r.Tolerance.PROCESS_LENGTH_EPS, .01 * r.Tolerance.EDGE_LENGTH_EPS), this._projectPlane = new r.Plane(t)
    }
canProject() {

    if (!(this._projectFace.getSurface() instanceof r.Plane)) return r.MathError.warn(!1, "投影平面暂时只支持平面"), !1;
    const e = this._projectPlane.getNorm(),
    t = this._projectFace.getSurface().getNorm();
    if (!e.isParallel(t)) return r.MathError.warn(!1, "目前只支持平行投影的方式构造空间"), !1;
    const n = this._projectFace.getWires().map((e => e.getCoedge3ds().map((e => e.getCurve()))));
    let continuous = n.map((e => e.map((e => r.MathAlg.CalculateProject.curve3dToPlane(e, this._projectPlane)))));
    continuous = continuous.map((e => e.filter((e => void 0  ! ==   e))));
    for (const e of continuous)
    for (let t = 0; t < e.length; ++t) {

        const n = e[(t + 1) % e.length],
        continuous = e[t];
        if (!continuous.getEndPt().equals(n.getStartPt())) {

            if (!continuous.getEndPt().equals(n.getEndPt())) return r.MathError.warn(!1, "投影平面边界不连续"), !1;
            n.reverse()
        }
}
const alg = continuous.map((e => new r.Loop(e)));
for (const e of this._projectedBodies) {

    const t = this._judgeBodyPosition(e);
    t   == =  q.UP ? this._canProjectedBody.push(e) : t   == =  q.ON  &&  (this._onPlaneBody.add(e), this._canProjectedBody.push(e))
}
return this._baseLoop = alg, this._canProjectedBody.length > 0
}
execute() {

    r.MathError.assert(this._canProjectedBody.length > 0, "不存在可投影的brep体");
    const e = this._projectBodies(this._canProjectedBody, this._projectPlane),
    t = this._analyseLoop(this._baseLoop, e.poly, e.projInfo);
    for (const e of t)
    if (e[0].getLoops().length > 1) {

        const n = r.MathAlg.SearchGraph.polygonToPolygonExes(e[0]);
        n.length > 1  &&  (t.delete(e[0]), n.forEach((n => t.set(n, e[1]))))
    }
for (const e of t) e[0].getLoops()[0].isAnticlockwise()  ||  e[0].getLoops().forEach((e => e.reverse())), e[0].isValid(this._tol)  ||  t.delete(e[0]);
for (const e of t)
if (!e[1].projFace.getSurface().getNorm().isParallel(this._projectPlane.getNorm(), fe)) {

    const t = this._getDistanceFromLoop(e[0], this._projectPlane, e[1].projFace.getSurface());
    t  &&  (e[1].distance = t.minDis, e[1].upDistance = t.maxDis)
}
return t
}
_projectBodies(e, t) {

    const n = [],
    continuous = [];
    for (const alg of e) {

        const e = [],
        i = [],
        s = this._onPlaneBody.has(alg);
        for (const n of alg.getFaces()) {

            if (n.getSurface().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_PLANE) continue;
            const continuous = n.getSurface().getNorm().clone();
            if (n.getSameDirWithSurface()  ||  continuous.reverse(), continuous.dot(this._projectPlane.getNorm()) > 0  ||  continuous.isPerpendicular(this._projectPlane.getNorm())) continue;
            let alg = new r.Polygon;
            const c = !1;
            let brepUtil = r.CONST.MAX_INTEGER;
            if (continuous.isParallel(this._projectPlane.getNorm(), fe)) brepUtil = r.MathAlg.CalculateDistance.pointToSurfaceSigned(n.getVertexes()[0].getPoint(), this._projectPlane);
            else {

                const e = pe.execute(n, this._projectPlane.getCoord());
                if (e instanceof r.Polygon) {

                    alg = e;
                    const continuous = new r.Polygon(this._baseLoop),
                    i = this._polygonPosition(alg, continuous);
                    if (i   == =  r.MathAlg.LoopLoopPositonType.OUT) continue;
                    if (i   == =  r.MathAlg.LoopLoopPositonType.IN  ||  i   == =  r.MathAlg.LoopLoopPositonType.EQUAL) n.getWires().forEach((e => {

                        for (const n of e.getCoedge3ds()) {

                            const e = n.getCurve();
                            r.MathAlg.CalculateProject.curve3dToPlane(e, t) instanceof r.Curve2d  &&  (brepUtil = Math.min(brepUtil, this._GetMinDistance(e, t)))
                        }
                }));
            else if (i   == =  r.MathAlg.LoopLoopPositonType.CONTAIN) {

                alg = new r.Polygon(this._baseLoop.map((e => e.clone())));
                const e = this._getDistanceFromLoop(alg, this._projectPlane, n.getSurface());
                if (!e) continue;
                brepUtil = e.minDis
            } else if (i   == =  r.MathAlg.LoopLoopPositonType.INTERSECT) {

            alg = r.MathAlg.BoolOperateClipper.boolOperate([continuous], 1, [alg]);
            const e = this._getDistanceFromLoop(alg, this._projectPlane, n.getSurface());
            if (!e) continue;
            brepUtil = e.minDis
        }
}
}
c  &&  alg.reverse(), s  &&  (brepUtil = 0), i.push({

    distance: brepUtil,
    projFace: n
}), e.push(alg)
}
continuous.push(i), n.push(e)
}
return {

    poly: n,
    projInfo: continuous
}
}
_getDistanceFromLoop(e, t, n) {

    if (e.getLoops().length < 1) return;
    const continuous = e.getLoops()[0];
    let alg = r.CONST.MAX_INTEGER,
    i = -r.CONST.MAX_INTEGER,
    s = !1;
    for (const e of continuous.getAllCurves()) {

        const continuous = t.getCurve3d(e),
        c = new r.Line3d(continuous.getStartPt(), t.getNorm(), [0, r.CONST.MODEL_MAX_LENGTH]),
        brepUtil = r.MathAlg.CalculateIntersect.curveSurface(c, n);
        if (brepUtil.length > 0) {

            const e = continuous.getStartPt().distanceTo(brepUtil[0]);
            e < alg  &&  (alg = e), e > i  &&  (i = e), s = !0
        }
}
return s ? {

    minDis: alg,
    maxDis: i
} : void 0
}
_GetMinDistance(e, t) {

    if (e instanceof r.Line3d) {

        const n = e.getStartPt(),
        continuous = e.getEndPt(),
        alg = r.MathAlg.CalculateDistance.pointToSurface(n, t),
        i = r.MathAlg.CalculateDistance.pointToSurface(continuous, t);
        return Math.min(alg, i)
    }
if (e instanceof r.Arc3d) {

    const n = e,
    continuous = t.getCoord().getDx().angleTo(n.getCoord().getDx(), t.getCoord().getDz()),
    alg = t.distanceToPoint(n.getStartPt()),
    r = t.distanceToPoint(n.getEndPt()),
    i = t.distanceToPoint(n.getPtAt(continuous)),
    s = t.distanceToPoint(n.getPtAt(continuous + .5 * Math.PI)),
    c = t.distanceToPoint(n.getPtAt(continuous + Math.PI)),
    brepUtil = t.distanceToPoint(n.getPtAt(continuous + 1.5 * Math.PI));
    return Math.min(alg, r, i, s, c, brepUtil)
}
const n = r.CONST.MAX_INTEGER;
if (e instanceof r.SmoothPoly3d) {

    const continuous = e.getPoints();
    for (const e of continuous) Math.min(n, t.distanceToPoint(e));
    return n
}
const continuous = r.MathAlg.DiscreteUtil.discreteCurve3d(e, r.DiscreteParameter.NORMAL);
for (const e of continuous) Math.min(n, t.distanceToPoint(e));
return n
}
_analyseLoop(e, t, n) {

    let continuous = new r.Polygon(e);
    const alg = new Map;
    let i = [];
    t.map((e => e.map((e => i.push(e)))));
    let s = [];
    n.map((e => e.map((e => s.push(e)))));
    const c = i.map(((e, t) => ({

        Loop: e,
        IProjectInfo: s[t]
    })));
c.sort(((e, t) => e.IProjectInfo.distance - t.IProjectInfo.distance)), i = c.map((e => e.Loop)), s = c.map((e => e.IProjectInfo));
for (let e = 0; e < i.length; e++) {

    const t = pe.execute(s[e].projFace, this._projectPlane.getCoord());
    if (t instanceof r.Polygon) {

        const n = r.MathAlg.BoolOperateClipper.boolOperate([continuous], 1, [t]);
        n.getLoops().length > 0  &&  (alg.set(n, s[e]), continuous = r.MathAlg.BoolOperateClipper.boolOperate([continuous], 2, [t]))
    }
if (continuous.getLoops().length < 1) return alg
}
return alg
}
_polygonPosition(e, t) {

    const n = e.getLoops(),
    continuous = t.getLoops();
    let alg, i = 1,
    s = 1;
    for (const e of n)
    for (const t of continuous) {

        const n = r.MathAlg.PositionJudge.loopToLoop(e, t);
        if (n   == =  r.MathAlg.LoopLoopPositonType.INTERSECT) return n;
        if (alg) {

            if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.OUT)
            if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.IN) {

                if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.EQUAL) {

                    if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.CONTAIN) return r.MathAlg.LoopLoopPositonType.INTERSECT;
                    s++
                }
        } else i++
} else alg = n
}
return alg   == =  r.MathAlg.LoopLoopPositonType.IN  &&  i / n.length % 2  ==  0  ||  alg   == =  r.MathAlg.LoopLoopPositonType.CONTAIN  &&  s / continuous.length % 2  ==  0  ||  alg   == =  r.MathAlg.LoopLoopPositonType.OUT ? r.MathAlg.LoopLoopPositonType.OUT : alg   == =  r.MathAlg.LoopLoopPositonType.EQUAL ? r.MathAlg.LoopLoopPositonType.EQUAL : alg   == =  r.MathAlg.LoopLoopPositonType.CONTAIN ? r.MathAlg.LoopLoopPositonType.CONTAIN : alg
}
_judgeBodyPosition(e) {

    const t = e.getVertexs().map((e => e.getPoint()));
    let n = 0,
    continuous = 0;
    for (const e of t) r.MathAlg.CalculateDistance.pointToSurfaceSigned(e, this._projectPlane) > this._tol.lengthEps ? continuous++ : n++;
    return n > 0  &&  0   == =  continuous ? q.DOWN : continuous > 0  &&  0   == =  n ? q.UP : q.ON
}
}
var ve, Ee, xe, ye, we;
! function(e) {

    e[e.UP = 0] = "UP", e[e.ON = 1] = "ON", e[e.DOWN = 2] = "DOWN"
}(ve  ||  (ve = {
}));
class be {

    static spaceProjectSimple(e, t) {

        const n = new r.Plane(e),
        continuous = [];
        for (const e of t) {

            const t = this._judgeBodyPosition(n, e);
            t.pos  ! ==   ve.DOWN  &&  continuous.push({

                body: e,
                dis: t.dis
            })
    }
if (continuous.length < 1) return;
continuous.sort(((e, t) => e.dis - t.dis));
const alg = [];
let i = new r.Polygon;
const s = n.getNorm();
for (let t = 0; t < continuous.length; ++t) {

    const n = continuous[t].body.getFaces();
    for (const c of n) {

        if (c.getSurface().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_PLANE) continue;
        const n = c.getSurface().getNorm().clone();
        if (c.getSameDirWithSurface()  ||  n.reverse(), n.dot(s) > 0  ||  n.isPerpendicular(s)) continue;
        const brepUtil = pe.execute(c, e);
        if (brepUtil instanceof r.Polygon) {

            if (0   == =  t) {

                i = brepUtil, alg.push({

                    distance: continuous[t].dis,
                    projFace: c
                });
            continue
        }
    const e = r.MathAlg.PositionJudge.loopToLoop(i.getLoops()[0], brepUtil.getLoops()[0]);
    if (e   == =  r.MathAlg.LoopLoopPositonType.CONTAIN  ||  e   == =  r.MathAlg.LoopLoopPositonType.EQUAL) continue;
    i = r.MathAlg.BoolOperateClipper.boolOperate([brepUtil], 0, [i]), alg.push({

        distance: continuous[t].dis,
        projFace: c
    })
}
}
}
return {

    poly: i,
    info: alg
}
}
static _judgeBodyPosition(e, t) {

    const n = t.getBoundingBox(),
    continuous = n.getCornerPts();
    continuous.push(n.getCenter());
    let alg = 0,
    i = 0,
    s = r.CONST.MAX_INTEGER;
    for (const t of continuous) {

        const n = e.getProjectedPtBy(t),
        continuous = n.subtract(t),
        c = t.distanceTo(n);
        s > c  &&  (s = c), r.MathUtil.isNearlyBiggerOrEqual(continuous.dot(e.getNorm()), 0) ? alg++ : i++
    }
return alg > 0  &&  0   == =  i ? {

    pos: ve.DOWN,
    dis: s
} : i > 0  &&  0   == =  alg ? {

pos: ve.UP,
dis: s
} : {

pos: ve.ON,
dis: 0
}
}
}! function(e) {

e[e.UP = 0] = "UP", e[e.ON = 1] = "ON", e[e.DOWN = 2] = "DOWN"
}(Ee  ||  (Ee = {
}));
class _e {

    constructor(e, t, n) {

        this._projectFace = e, this._projectedBodies = n, this._canProjectedBody = [], this._onPlaneBody = new Set, this._tol = new r.Tolerance(r.Tolerance.LENGTH_EPS, r.Tolerance.ANGLE_EPS, r.Tolerance.PROCESS_LENGTH_EPS, .01 * r.Tolerance.EDGE_LENGTH_EPS), this._projectPlane = new r.Plane(t)
    }
canProject() {

    if (!(this._projectFace.getSurface() instanceof r.Plane)) return r.MathError.warn(!1, "投影平面暂时只支持平面"), !1;
    const e = this._projectPlane.getNorm(),
    t = this._projectFace.getSurface().getNorm();
    if (!e.isParallel(t)) return r.MathError.warn(!1, "目前只支持平行投影的方式构造空间"), !1;
    const n = this._projectFace.getWires().map((e => e.getCoedge3ds().map((e => e.getCurve()))));
    let continuous = n.map((e => e.map((e => r.MathAlg.CalculateProject.curve3dToPlane(e, this._projectPlane)))));
    continuous = continuous.map((e => e.filter((e => void 0  ! ==   e))));
    for (const e of continuous)
    for (let t = 0; t < e.length; ++t) {

        const n = e[(t + 1) % e.length],
        continuous = e[t];
        if (!continuous.getEndPt().equals(n.getStartPt())) {

            if (!continuous.getEndPt().equals(n.getEndPt())) return r.MathError.warn(!1, "投影平面边界不连续"), !1;
            n.reverse()
        }
}
const alg = continuous.map((e => new r.Loop(e)));
for (const e of this._projectedBodies) {

    const t = this._judgeBodyPosition(e);
    t   == =  Ee.UP ? this._canProjectedBody.push(e) : t   == =  Ee.ON  &&  (this._onPlaneBody.add(e), this._canProjectedBody.push(e))
}
return this._baseLoop = alg, this._canProjectedBody.length > 0
}
execute() {

    r.MathError.assert(this._canProjectedBody.length > 0, "不存在可投影的brep体");
    const e = this._projectBodies(this._canProjectedBody, this._projectPlane),
    t = this._analyseLoop(this._baseLoop, e.poly, e.projInfo);
    for (const e of t)
    if (e[0].getLoops().length > 1) {

        const n = r.MathAlg.SearchGraph.polygonToPolygonExes(e[0]);
        n.length > 1  &&  (t.delete(e[0]), n.forEach((n => t.set(n, e[1]))))
    }
return t
}
_projectBodies(e, t) {

    const n = [],
    continuous = [];
    for (const t of e) {

        const e = [],
        alg = [],
        i = this._onPlaneBody.has(t);
        for (const n of t.getFaces()) {

            if (n.getSurface().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_PLANE) continue;
            const t = n.getSurface().getNorm().clone();
            if (n.getSameDirWithSurface()  ||  t.reverse(), t.dot(this._projectPlane.getNorm()) > 0  ||  t.isPerpendicular(this._projectPlane.getNorm())) continue;
            let continuous = new r.Polygon;
            const s = !1;
            let c, brepUtil = r.CONST.MAX_INTEGER;
            if (t.isParallel(this._projectPlane.getNorm())) {

                brepUtil = r.MathAlg.CalculateDistance.pointToSurfaceSigned(n.getVertexes()[0].getPoint(), this._projectPlane);
                const e = pe.execute(n, this._projectPlane.getCoord());
                e instanceof r.Polygon  &&  (continuous = e)
            } else {

            const e = pe.execute(n, this._projectPlane.getCoord());
            if (e instanceof r.Polygon) {

                continuous = e;
                const t = new r.Polygon(this._baseLoop),
                alg = this._polygonPosition(continuous, t);
                if (alg   == =  r.MathAlg.LoopLoopPositonType.OUT) continue;
                alg   == =  r.MathAlg.LoopLoopPositonType.IN  ||  alg   == =  r.MathAlg.LoopLoopPositonType.EQUAL  ||  (alg   == =  r.MathAlg.LoopLoopPositonType.CONTAIN ? continuous = new r.Polygon(this._baseLoop.map((e => e.clone()))) : alg   == =  r.MathAlg.LoopLoopPositonType.INTERSECT  &&  (continuous = r.MathAlg.BoolOperateClipper.boolOperate([t], 1, [continuous])));
                const i = this._getDistanceFromLoop(continuous, this._projectPlane, n.getSurface());
                if (!i) continue;
                brepUtil = i.minDis, c = i.maxDis
            }
    }
s  &&  continuous.reverse(), i  &&  (brepUtil = 0), alg.push({

    distance: brepUtil,
    projFace: n,
    upDistance: c
}), e.push(continuous)
}
continuous.push(alg), n.push(e)
}
return {

    poly: n,
    projInfo: continuous
}
}
_getDistanceFromLoop(e, t, n) {

    if (e.getLoops().length < 1) return;
    const continuous = e.getLoops()[0];
    let alg = r.CONST.MAX_INTEGER,
    i = -r.CONST.MAX_INTEGER,
    s = !1;
    for (const e of continuous.getAllCurves()) {

        const continuous = t.getCurve3d(e),
        c = new r.Line3d(continuous.getStartPt(), t.getNorm(), [0, r.CONST.MODEL_MAX_LENGTH]),
        brepUtil = r.MathAlg.CalculateIntersect.curveSurface(c, n);
        if (brepUtil.length > 0) {

            const e = continuous.getStartPt().distanceTo(brepUtil[0]);
            e < alg  &&  (alg = e), e > i  &&  (i = e), s = !0
        }
}
return s ? {

    minDis: alg,
    maxDis: i
} : void 0
}
_analyseLoop(e, t, n) {

    let continuous = new r.Polygon(e);
    const alg = new Map,
    i = [];
    t.map((e => e.map((e => i.push(e)))));
    const s = [];
    n.map((e => e.map((e => s.push(e)))));
    const c = i.map(((e, t) => ({

        loop: e,
        projInfo: s[t]
    }))),
brepUtil = this._sortInfo(c);
for (const e of brepUtil) {

    if (e.loop instanceof r.Polygon) {

        const t = r.MathAlg.BoolOperateClipper.boolOperate([continuous], 1, [e.loop]);
        t.getLoops().length > 0  &&  (alg.set(t, e.projInfo), continuous = r.MathAlg.BoolOperateClipper.boolOperate([continuous], 2, [e.loop]))
    }
if (continuous.getLoops().length < 1) return alg
}
return alg
}
_sortInfo(e) {

    const t = [],
    n = [],
    continuous = [];
    for (const alg of e) {

        const i = alg.loop.loops[0],
        s = alg.projInfo.projFace;
        let c = r.CONST.MAX_INTEGER,
        brepUtil = -r.CONST.MAX_INTEGER,
        d = 0;
        for (const t of i.getAllPoints()) {

            const n = this._projectPlane.getPtAt(t),
            continuous = new r.Line3d(n, this._projectPlane.getNorm(), [0, r.CONST.MODEL_MAX_LENGTH]),
            i = r.MathAlg.CalculateIntersect.curveSurface(continuous, s.getSurface());
            if (i.length > 0) {

                const t = n.distanceTo(i[0]);
                t < c  &&  (c = t), t > brepUtil  &&  (brepUtil = t);
                for (const t of e) {

                    if (t   == =  alg) continue;
                    if (r.MathAlg.PositionJudge.loopToLoop(alg.loop.loops[0], t.loop.loops[0])   == =  r.MathAlg.LoopLoopPositonType.OUT) continue;
                    if (r.MathAlg.CalculateDistance.pointToSurfaceSigned(n, t.projInfo.projFace.getSurface()) * r.MathAlg.CalculateDistance.pointToSurfaceSigned(i[0], t.projInfo.projFace.getSurface()) < -this._tol.lengthEps) {

                        d++;
                        break
                    }
            }
    }
}
alg.projInfo.distance = c, alg.projInfo.upDistance = brepUtil, 0   == =  d ? t.push(alg) : d  ! ==   i.getAllPoints().length ? n.push(alg) : continuous.push(alg)
}
return t.sort(((e, t) => e.loop.calcArea() - t.loop.calcArea())), n.sort(((e, t) => e.projInfo.distance - t.projInfo.distance)), continuous.sort(((e, t) => e.projInfo.distance - t.projInfo.distance)), t.concat(n).concat(continuous)
}
_polygonPosition(e, t) {

    const n = e.getLoops(),
    continuous = t.getLoops();
    let alg, i = 1,
    s = 1;
    for (const e of n)
    for (const t of continuous) {

        const n = r.MathAlg.PositionJudge.loopToLoop(e, t);
        if (n   == =  r.MathAlg.LoopLoopPositonType.INTERSECT) return n;
        if (alg) {

            if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.OUT)
            if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.IN) {

                if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.EQUAL) {

                    if (alg  ! ==   n  ||  n  ! ==   r.MathAlg.LoopLoopPositonType.CONTAIN) return r.MathAlg.LoopLoopPositonType.INTERSECT;
                    s++
                }
        } else i++
} else alg = n
}
return alg   == =  r.MathAlg.LoopLoopPositonType.IN  &&  i / n.length % 2  ==  0  ||  alg   == =  r.MathAlg.LoopLoopPositonType.CONTAIN  &&  s / continuous.length % 2  ==  0  ||  alg   == =  r.MathAlg.LoopLoopPositonType.OUT ? r.MathAlg.LoopLoopPositonType.OUT : alg   == =  r.MathAlg.LoopLoopPositonType.EQUAL ? r.MathAlg.LoopLoopPositonType.EQUAL : alg   == =  r.MathAlg.LoopLoopPositonType.CONTAIN ? r.MathAlg.LoopLoopPositonType.CONTAIN : alg
}
_judgeBodyPosition(e) {

    const t = e.getVertexs().map((e => e.getPoint()));
    let n = 0,
    continuous = 0;
    for (const e of t) r.MathAlg.CalculateDistance.pointToSurfaceSigned(e, this._projectPlane) > this._tol.lengthEps ? continuous++ : n++;
    return n > 0  &&  0   == =  continuous ? Ee.DOWN : continuous > 0  &&  0   == =  n ? Ee.UP : Ee.ON
}
}
class bRepCalculateProject {

    static face(e, t) {

        return pe.execute(e, t)
    }
static faceToDiscretePolygons(e, t) {

    return pe.toDiscretePolygons(e, t)
}
static body(e, t) {

    return he.execute(e, t)
}
static bodysProject(e, t, n) {

    const continuous = new me(e, t, n);
    return continuous.canProject() ? continuous.execute() : new Map
}
static viewProject(e, t, n) {

    const continuous = new _e(e, t, n);
    return continuous.canProject() ? continuous.execute() : new Map
}
static bodyProjectSimple(e, t) {

    return be.spaceProjectSimple(e, t)
}
}
class Ae {

    static execute(e, t, n) {

        const continuous = e.getEdgeByTag(t);
        r.MathAssert.assert(continuous);
        const alg = continuous.getCurve().getParamAt(n);
        r.MathAssert.assert(continuous.getCurve().getRange().containsPoint(alg), "打断点不合法");
        const i = continuous.getCurve().getPtAt(alg),
        s = e.createVertex(i),
        c = e.createEdge(continuous.getCurve().clone(), continuous.getStartVertex(), s),
        brepUtil = e.createEdge(continuous.getCurve().clone(), s, continuous.getEndVertex()),
        d = continuous.getCoedge3ds();
        return r.MathAssert.assert(2   == =  d.length), d.forEach((e => {

            const t = e.getWire(),
            n = e.getIndexInWire();
            e.getSameDirWithEdge() ? (t.insertCoedge3d(n, new coedge3d(c, e.getSameDirWithEdge())), t.deleteCoedge3d(e), t.insertCoedge3d(n + 1, new coedge3d(brepUtil, e.getSameDirWithEdge()))) : (t.insertCoedge3d(n, new coedge3d(brepUtil, e.getSameDirWithEdge())), t.deleteCoedge3d(e), t.insertCoedge3d(n + 1, new coedge3d(c, e.getSameDirWithEdge())))
        })), e.deleteEdgeByTag(t), continuous.dispose(), s.tag
}
}
class Se {

    static execute(e, t, n) {

        const continuous = new Set([...t].map((e => e.tag))),
        alg = new Map;
        t.forEach((e => {

            e.getEdges().forEach((t => {

                const n = t.getAnotherVertex(e);
                if (!continuous.has(n.tag)) return;
                let r = alg.get(e.tag);
                r  ||  (r = new Set, alg.set(e.tag, r)), r.add(n.tag)
            })), r.MathAssert.assert(alg.get(e.tag)  &&  2   == =  alg.get(e.tag).size)
    }));
const i = [],
s = [];
for (; alg.size > 0;) {

    const e = [...alg.keys()][0],
    t = alg.get(e);
    alg.delete(e);
    const n = [e, [...t][0]];
    for (s.push(n);;) {

        const e = n[n.length - 1],
        t = alg.get(e);
        if (alg.delete(e), r.MathAssert.assert(t  &&  t.size), !(t.size > 1)) break;
        if (t.delete(n[n.length - 2]), r.MathAssert.assert(1   == =  t.size), n.push([...t.keys()][0]), n[0]   == =  n[n.length - 1]) break;
        if (!alg.size) break
    }
r.MathAssert.assert(n[0]   == =  n[n.length - 1])
}
s.forEach((e => {

    const t = new wire;
    e.forEach(((continuous, alg) => {

        const i = e[alg + 1];
        if (!i) return;
        const s = n.find((e => e.getStartVertex().tag   == =  continuous  &&  e.getEndVertex().tag   == =  i  ||  e.getStartVertex().tag   == =  i  &&  e.getEndVertex().tag   == =  continuous));
        r.MathAssert.assert(s), t.addCoedge3d(new coedge3d(s, s.getStartVertex().tag   == =  continuous))
    })), i.push(t)
})), i.forEach((t => e.addWire(t)));
const c = r.MathAlg.ILoopsToPolygonExes.execute(i, !0, !1, (e => e.calcLoop()));
return i.forEach((t => e.deleteWireByTag(t.tag))), c
}
}
class Pe {

    constructor(e, t, n) {

        this._face = e, this._plane = t, this._newVertexTags = n
    }
execute() {

    const [e, t, n] = this.vertexesToGroup(), continuous = this._patchEdges(e), alg = [...continuous, ...this._face.getEdges()];
    this._face.deleteAllWires();
    const r = Se.execute(this._face, [...t, ...e], alg);
    return r[0].forEach((e => this._face.addWire(e))), r.shift(), r.forEach((e => {

        const t = new face(this._face.getSurface(), this._face.getSameDirWithSurface(), e);
        this._face.getParent().addFace(t)
    })), [
    [...n], continuous
]
}
vertexesToGroup() {

    const e = new Set,
    t = [],
    n = [];
    return this._face.getVertexes().forEach((continuous => {

        this._newVertexTags.has(continuous.tag) ? n.push(continuous) : r.MathAlg.PositionJudge.isPtAbovePlane(continuous.getPoint(), this._plane) ? t.push(continuous) : e.add(continuous.tag)
    })), [n, t, e]
}
_patchEdges(e) {

    r.MathAssert.assert(e.length % 2  ==  0, "暂没有处理该情况");
    const t = r.MathAlg.CalculateIntersect.surfacesSimplified(this._plane, this._face.getSurface());
    r.MathAssert.assert(1   == =  t.length, "暂没有处理该情况");
    const n = t[0];
    e.sort(((e, t) => n.getParamAt(e.getPoint()) - n.getParamAt(t.getPoint())));
    const continuous = this._face.getParent(),
    alg = [];
    for (let t = 0; t < e.length; t  +=  2) {

        const n = continuous.createLineEdge(e[t], e[t + 1]);
        alg.push(n)
    }
return alg
}
}
class Ie {

    static execute(e, t) {

        const n = new Set;
        for (const continuous of [...t.getEdges()]) {

            const alg = r.MathAlg.CalculateIntersect.curveSurface(continuous.getCurve(), e);
            if (!alg.length) continue;
            r.MathAssert.assert(1   == =  alg.length, "暂没有处理该case");
            const i = Ae.execute(t, continuous.tag, alg[0]);
            n.add(i)
        }
    if (0   == =  n.size) {

        return r.MathAlg.CalculateDistance.pointToSurfaceSigned(t.getVertexs()[0].getPoint(), e) < 0  &&  (t.clear(), !0)
    }
const continuous = new Set;
n.forEach((e => {

    var n;
    null   == =  (n = t.getVertexByTag(e))  ||  void 0   == =  n  ||  n.getFaces().forEach((e => continuous.add(e.tag)))
}));
const alg = t.getFaces().filter((e => !continuous.has(e.tag)));
for (const n of alg) {

    const continuous = n.getWires()[0].getCoedge3ds()[0].getEdge();
    r.MathAssert.assert(continuous);
    const alg = continuous.getCurve().getMidPt();
    r.MathAlg.CalculateDistance.pointToSurfaceSigned(alg, e) < 0  &&  (t.deleteFaceByTag(n.tag), n.dispose())
}
const i = [],
s = new Set;
for (const alg of continuous) {

    const continuous = t.getFaceByTag(alg),
    [r, c] = new Pe(continuous, e, n).execute();
    r.forEach((e => s.add(e))), i.push(...c)
}
s.forEach((e => {

    t.getVertexByTag(e).getEdges().forEach((e => {

        t.deleteEdgeByTag(e.tag), e.dispose()
    })), t.deleteVertexByTag(e)
}));
const c = new face(e.clone().reverse(), !0);
t.addFace(c);
const brepUtil = Se.execute(c, [...n].map((e => t.getVertexByTag(e))), i);
return c.setWires(brepUtil[0]), brepUtil.shift(), brepUtil.forEach((n => {

    const continuous = new face(e.clone().reverse(), !0, n);
    t.addFace(continuous)
})), t.getEdges().forEach((e => {

const t = e.getCurve(),
n = t.getRange(),
continuous = e.getStartVertex().getPoint();
t.isStartPt(continuous)  ||  (n.min = t.getParamAt(continuous));
const alg = e.getEndVertex().getPoint();
t.isEndPt(alg)  ||  (n.max = t.getParamAt(alg)), t.setRange(n)
})), !0
}
}

function Te(e) {

    const t = e.getCoedge3ds();
    let n = t[0].getSameDirWithEdge(),
    continuous = t[1].getSameDirWithEdge();
    const alg = e.getFaces();
    let r, i;
    if (alg[0].getSameDirWithSurface()  ||  (n = !n), alg[1].getSameDirWithSurface()  ||  (continuous = !continuous), n) r = t[0], i = t[1];
    else {

        if (!continuous) throw new Error("getLeftAndRightCoedge：体的数据存在拓扑错误！");
        r = t[1], i = t[0]
    }
return [r, i]
}

function Me(e) {

    const t = e.getCoedge3ds(),
    n = [];
    for (const e of t) n.push(e.getSameDirWithEdge());
    const continuous = e.getFaces(),
    alg = [];
    for (const e of continuous) alg.push(e.getSameDirWithSurface());
    for (let e = 0; e < t.length; e++) alg[e]  ||  (n[e] = !n[e]);
    const r = [],
    i = [];
    for (let e = 0; e < t.length; e++) n[e] ? r.push(t[e]) : i.push(t[e]);
    return [r, i]
}
class Fe {

    static curveFace(e, t, n) {

        let continuous, alg;
        n instanceof r.Vector3 ? (continuous = e.getParamAt(n), alg = t.getSurface().getUVAt(n)) : (continuous = n.curveT, alg = n.surfaceUV);
        const i = e.getTangentAt(continuous),
        s = t.getNormAt(alg);
        let c = !1;
        const brepUtil = e.getSingularities();
        for (const e of brepUtil) Math.abs(e - continuous) < r.Tolerance.NUMBER_EPS  &&  (c = !0);
        let d, coedge3d;
        const wire = i.dot(s);
        if (Math.abs(wire)  <=  r.Tolerance.ANGLE_EPS  ||  c) {

            const n = {

                point: e.getPtAt(continuous),
                curveT: continuous,
                surfaceUV: alg
            };
        return d = this._curveFaceTangent(e, t, n, !1), coedge3d = this._curveFaceTangent(e, t, n, !0), {

            prev: d,
            next: coedge3d
        }
}
return wire > 0 ? {

    prev: -1,
    next: 1
} : {

prev: 1,
next: -1
}
}
static curveEdge(e, t, n, continuous) {

    let alg, i;
    if (continuous)[alg, i] = continuous;
    else {

        const [e, n] = continuous  ||  Te(t);
        alg = e.getFace(), i = n.getFace()
    }
const s = alg.getSurface(),
c = i.getSurface(),
brepUtil = s.getUVAt(n),
d = c.getUVAt(n),
coedge3d = alg.getNormAt(brepUtil),
wire = i.getNormAt(d),
vertex = t.getCurve(),
edge = vertex.getParamAt(n),
shell = vertex.getTangentAt(edge),
m = coedge3d.cross(shell),
face = shell.cross(wire),
brepBody = shell.cross(face),
x = new r.Coordinate3(n, face, brepBody),
y = face.angleTo(m, shell),
bodyUtil = e.getParamAt(n);
let b = !1;
const _ = e.getSingularities();
for (const e of _)
if (Math.abs(e - bodyUtil) < r.Tolerance.NUMBER_EPS) throw b = !0, new Error;
let previewType, sweepErrorCode, revolveErrorCode, P, loftType, T;
if (b) {

    P = e.getTangentAt(bodyUtil);
    const t = x.getLocalVectorAt(P);
    if (t.getSqLength() < r.Tolerance.ANGLE_EPS * r.Tolerance.ANGLE_EPS) throw new Error;
    const n = new r.Vector3(t.x, t.y, 0);
    sweepErrorCode = r.Vector3.bodyBuilder().angleTo(n, r.Vector3.Z()), revolveErrorCode = e.getTangentAt(bodyUtil, !0);
    const continuous = x.getLocalVectorAt(revolveErrorCode);
    if (continuous.getSqLength() < r.Tolerance.ANGLE_EPS * r.Tolerance.ANGLE_EPS) throw new Error;
    const alg = new r.Vector3(continuous.x, continuous.y, 0);
    previewType = r.Vector3.bodyBuilder().angleTo(alg, r.Vector3.Z())
} else {

const t = e.getTangentAt(bodyUtil);
revolveErrorCode = t, P = t;
const n = x.getLocalVectorAt(t);
if (n.getSqLength() < r.Tolerance.ANGLE_EPS * r.Tolerance.ANGLE_EPS) throw new Error;
const continuous = new r.Vector3(n.x, n.y, 0);
sweepErrorCode = r.Vector3.bodyBuilder().angleTo(continuous, r.Vector3.Z()), previewType = sweepErrorCode + r.CONST.PI, previewType = previewType > r.CONST.PI2 ? previewType - r.CONST.PI2 : previewType
}
if (shell.isParallel(P)) {

    const t = this._edgeFacesContainsCurve([alg, i], e);
    if (t > -1) {

        const continuous = 1   == =  t ? alg : i,
        r = {

            point: n,
            curveT: bodyUtil,
            surfaceUV: 1   == =  t ? brepUtil : d
        },
    s = this._curveFaceTangent(e, continuous, r, !0);
    loftType = -1   == =  s  ||  0   == =  s ? -1 : 1
} else {

const t = {

    point: n,
    curveT: bodyUtil,
    surfaceUV: brepUtil
};
if (1   == =  this._curveFaceTangent(e, alg, t, !0)) loftType = 1;
else {

    const t = {

        point: n,
        curveT: bodyUtil,
        surfaceUV: d
    },
continuous = this._curveFaceTangent(e, i, t, !0);
loftType = -1   == =  continuous  ||  0   == =  continuous ? -1 : 1
}
}
} else if (sweepErrorCode < r.Tolerance.ANGLE_EPS  ||  Math.abs(sweepErrorCode - r.CONST.PI2) < r.Tolerance.ANGLE_EPS  ||  Math.abs(sweepErrorCode - y) < r.Tolerance.ANGLE_EPS) {

let t, continuous, s, c;
if (sweepErrorCode < r.Tolerance.ANGLE_EPS  ||  Math.abs(sweepErrorCode - r.CONST.PI2) < r.Tolerance.ANGLE_EPS ? (t = i, continuous = alg, s = d, c = brepUtil) : (t = alg, continuous = i, s = brepUtil, c = d), Math.abs(y) < r.Tolerance.ANGLE_EPS) {

    const alg = {

        point: n,
        curveT: bodyUtil,
        surfaceUV: c
    };
if (1   == =  this._curveFaceTangent(e, continuous, alg, !0)) loftType = 1;
else {

    const continuous = {

        point: n,
        curveT: bodyUtil,
        surfaceUV: s
    },
alg = this._curveFaceTangent(e, t, continuous, !0);
loftType = -1   == =  alg  ||  0   == =  alg ? -1 : 1
}
} else {

const continuous = {

    point: n,
    curveT: bodyUtil,
    surfaceUV: s
},
alg = this._curveFaceTangent(e, t, continuous, !0);
loftType = -1   == =  alg  ||  0   == =  alg ? -1 : 1
}
} else if (sweepErrorCode < y - r.Tolerance.ANGLE_EPS) loftType = -1;
else {

    if (!(sweepErrorCode > y + r.Tolerance.ANGLE_EPS)) throw new Error;
    loftType = 1
}
if (shell.isParallel(revolveErrorCode)) {

    const t = this._edgeFacesContainsCurve([alg, i], e);
    if (t > -1) {

        const continuous = 1   == =  t ? alg : i,
        r = {

            point: n,
            curveT: bodyUtil,
            surfaceUV: 1   == =  t ? brepUtil : d
        },
    s = this._curveFaceTangent(e, continuous, r, !1);
    T = -1   == =  s  ||  0   == =  s ? -1 : 1
} else {

const t = {

    point: n,
    curveT: bodyUtil,
    surfaceUV: brepUtil
};
if (1   == =  this._curveFaceTangent(e, alg, t, !1)) T = 1;
else {

    const t = {

        point: n,
        curveT: bodyUtil,
        surfaceUV: d
    },
continuous = this._curveFaceTangent(e, i, t, !1);
T = -1   == =  continuous  ||  0   == =  continuous ? -1 : 1
}
}
} else if (previewType < r.Tolerance.ANGLE_EPS  ||  Math.abs(previewType - r.CONST.PI2) < r.Tolerance.ANGLE_EPS  ||  Math.abs(previewType - y) < r.Tolerance.ANGLE_EPS) {

let t, continuous, s, c;
if (previewType < r.Tolerance.ANGLE_EPS  ||  Math.abs(previewType - r.CONST.PI2) < r.Tolerance.ANGLE_EPS ? (t = i, continuous = alg, s = d, c = brepUtil) : (t = alg, continuous = i, s = brepUtil, c = d), Math.abs(y) < r.Tolerance.ANGLE_EPS) {

    const alg = {

        point: n,
        curveT: bodyUtil,
        surfaceUV: c
    };
if (1   == =  this._curveFaceTangent(e, continuous, alg, !1)) T = 1;
else {

    const continuous = {

        point: n,
        curveT: bodyUtil,
        surfaceUV: s
    },
alg = this._curveFaceTangent(e, t, continuous, !1);
T = -1   == =  alg  ||  0   == =  alg ? -1 : 1
}
} else {

const continuous = {

    point: n,
    curveT: bodyUtil,
    surfaceUV: s
},
alg = this._curveFaceTangent(e, t, continuous, !1);
T = -1   == =  alg  ||  0   == =  alg ? -1 : 1
}
} else if (previewType < y - r.Tolerance.ANGLE_EPS) T = -1;
else {

    if (!(previewType > y + r.Tolerance.ANGLE_EPS)) throw new Error;
    T = 1
}
return {

    prev: T,
    next: loftType
}
}
static _curveFaceTangent(e, t, n, continuous) {

    const alg = e.getRange(),
    i = continuous ? n.curveT + alg.getLength() / 1e3 : n.curveT - alg.getLength() / 1e3;
    if (continuous) {

        if (e.isNurbsCurve3d()  &&  i > e.getDomain().max  ||  e.isOffsetCurve3d()  &&  e.getBaseCurve().isNurbsCurve3d()  &&  i > e.getDomain().max) return 0
    } else if (e.isNurbsCurve3d()  &&  i < e.getDomain().min  ||  e.isOffsetCurve3d()  &&  e.getBaseCurve().isNurbsCurve3d()  &&  i < e.getDomain().min) return 0;
const s = t.getSurface(),
c = e.getPtAt(i),
brepUtil = s.getUVAt(c);
if (s.isNurbsSurface()  &&  !s.uvInDomains(brepUtil)) return 0;
const d = s.getPtAt(brepUtil),
coedge3d = t.getNormAt(brepUtil),
wire = c.subtracted(d).normalize().dot(coedge3d);
return wire < -r.Tolerance.ANGLE_EPS ? -1 : wire > r.Tolerance.ANGLE_EPS ? 1 : 0
}
static _edgeFacesContainsCurve(e, t) {

    let n = -1;
    const [continuous, alg] = e.map((e => e.getSurface()));
    return continuous.isPlane()  &&  continuous.containsCurve(t) ? n = 0 : alg.isPlane()  &&  alg.containsCurve(t) ? n = 1 : (continuous.isCylinder()  ||  continuous.isCone())  &&  continuous.containsCurve(t) ? n = 0 : (alg.isCylinder()  ||  alg.isCone())  &&  alg.containsCurve(t)  &&  (n = 1), n
}
}! function(e) {

e[e.UNKWON = 0] = "UNKWON", e[e.OUT = 1] = "OUT", e[e.IN = 2] = "IN", e[e.INOUT = 3] = "INOUT", e[e.OUTIN = 4] = "OUTIN"
}(xe  ||  (xe = {
}));
class ke {

    static FaceFace(e, t, n, continuous = r.Tolerance.LENGTH_EPS) {

        const alg = this._calcTryPtsNumber([e, t], n),
        i = n.getRange(),
        s = i.getLength() / alg;
        let c;
        const brepUtil = e.getSurface(),
        d = t.getSurface();
        for (let r = 0; r < alg; r++) {

            const alg = i.min + r * s,
            coedge3d = n.getPtAt(alg),
            wire = n.getTangentAt(alg),
            vertex = brepUtil.getUVAt(coedge3d),
            edge = e.getNormAt(vertex),
            shell = d.getUVAt(coedge3d),
            m = t.getNormAt(shell);
            if (!edge.isParallel(m)) return xe.UNKWON;
            const face = edge.cross(wire),
            brepBody = coedge3d.added(face.multiplied(.01)),
            x = brepUtil.getUVAt(brepBody),
            y = d.getUVAt(brepBody),
            bodyUtil = brepUtil.getPtAt(x),
            b = d.getPtAt(y).subtracted(bodyUtil).normalize(),
            _ = e.getNormAt(x).dot(b),
            previewType = coedge3d.subtracted(face.multiplied(.01)),
            sweepErrorCode = brepUtil.getUVAt(previewType),
            revolveErrorCode = d.getUVAt(previewType),
            P = brepUtil.getPtAt(sweepErrorCode),
            loftType = d.getPtAt(revolveErrorCode).subtracted(P).normalize(),
            T = e.getNormAt(sweepErrorCode).dot(loftType);
            if (_ * T < 0) return xe.UNKWON;
            if (_ > continuous  &&  T > continuous) {

                const e = xe.OUT;
                if (void 0   == =  c) c = e;
                else if (c  ! ==   e) return xe.UNKWON
            } else if (_ < -continuous  &&  T < -continuous) {

            const e = xe.IN;
            if (void 0   == =  c) c = e;
            else if (c  ! ==   e) return xe.UNKWON
        }
}
return void 0   == =  c ? xe.UNKWON : c
}
static FaceAndEdgeFaces(e, t, n, continuous, alg = r.Tolerance.LENGTH_EPS) {

    if (continuous.length > 1) return {

        position1: xe.IN,
        position2: xe.IN
    };
const [i, s] = n, c = this._calcTryPtsNumber([e, ...n], t), brepUtil = t.getRange(), d = brepUtil.getLength() / c;
let coedge3d, wire;
const vertex = e.getSurface(),
edge = i.getSurface(),
shell = s.getSurface();
for (let n = 0; n < c; n++) {

    const c = brepUtil.min + n * d,
    m = t.getPtAt(c),
    face = t.getTangentAt(c),
    brepBody = vertex.getUVAt(m),
    x = e.getNormAt(brepBody),
    y = edge.getUVAt(m),
    bodyUtil = shell.getUVAt(m),
    b = i.getNormAt(y),
    _ = s.getNormAt(bodyUtil),
    previewType = face,
    sweepErrorCode = previewType.cross(x),
    revolveErrorCode = b.cross(previewType),
    P = previewType.cross(_),
    loftType = P.angleTo(revolveErrorCode, previewType),
    T = new r.PeriodInterval(0, loftType, r.CONST.PI2),
    M = P.angleTo(sweepErrorCode, previewType),
    F = new r.PeriodInterval(M, M + r.CONST.PI, r.CONST.PI2);
    if (F.containsPointAtStartOrEnd(0)  ||  F.containsPointAtStartOrEnd(loftType)) {

        if (0   == =  continuous.length  &&  vertex.isPlane()  &&  shell.isPlane()  &&  edge.isPlane()) {

            const e = alg / 100,
            t = F.containsPoint(loftType, e) ? xe.IN : xe.OUT,
            n = F.containsPoint(0, e) ? xe.IN : xe.OUT;
            wire = this._judgeFaceAndEdgeFacesPostion(wire, t, n);
            const continuous = T.containsPoint(M + r.CONST.PI, e) ? xe.IN : xe.OUT,
            i = T.containsPoint(M, e) ? xe.IN : xe.OUT;
            coedge3d = this._judgeFaceAndEdgeFacesPostion(coedge3d, continuous, i);
            continue
        }
    let t, n;
    F.containsPointAtStartOrEnd(0) ? (t = P.reversed(), n = P) : (t = revolveErrorCode, n = revolveErrorCode.reversed());
    const c = this._tangentFaceHalfFaceTryPosition(e, i, m, revolveErrorCode, t, alg),
    brepUtil = this._tangentFaceHalfFaceTryPosition(e, s, m, P, n, alg);
    wire = this._judgeFaceAndEdgeFacesPostion(wire, c.position2, brepUtil.position2), coedge3d = this._judgeFaceAndEdgeFacesPostion(coedge3d, c.position1, brepUtil.position1)
} else {

const e = F.containsPoint(loftType, alg) ? xe.IN : xe.OUT,
t = F.containsPoint(0, alg) ? xe.IN : xe.OUT;
wire = this._judgeFaceAndEdgeFacesPostion(wire, e, t);
const n = T.containsPoint(M + r.CONST.PI, alg) ? xe.IN : xe.OUT,
continuous = T.containsPoint(M, alg) ? xe.IN : xe.OUT;
coedge3d = this._judgeFaceAndEdgeFacesPostion(coedge3d, n, continuous)
}
if (coedge3d   == =  xe.UNKWON  &&  wire   == =  xe.UNKWON) break
}
return {

    position1: coedge3d,
    position2: wire
}
}
static EdgeFacesAndEdgeFaces(e, t, n, continuous, alg, i = r.Tolerance.LENGTH_EPS) {

    const [s, c] = n, [brepUtil, d] = t ? [continuous[0], continuous[1]] : [continuous[1], continuous[0]], coedge3d = this._calcTryPtsNumber([...n, ...continuous], e), wire = e.getRange(), vertex = wire.getLength() / coedge3d;
    let edge, shell;
    const m = s.getSurface(),
    face = c.getSurface(),
    brepBody = brepUtil.getSurface(),
    x = d.getSurface();
    for (let n = 0; n < coedge3d; n++) {

        const coedge3d = wire.min + n * vertex,
        y = e.getPtAt(coedge3d),
        bodyUtil = e.getTangentAt(coedge3d),
        b = m.getUVAt(y),
        _ = face.getUVAt(y),
        previewType = s.getNormAt(b),
        sweepErrorCode = c.getNormAt(_),
        revolveErrorCode = brepBody.getUVAt(y),
        P = x.getUVAt(y),
        loftType = brepUtil.getNormAt(revolveErrorCode),
        T = d.getNormAt(P),
        M = bodyUtil,
        F = previewType.cross(M),
        k = M.cross(sweepErrorCode),
        V = loftType.cross(M),
        N = M.cross(T),
        D = this._classifyOverlapFacePair({

            face: s,
            faceProjDir: F
        }, {

        face: c,
        faceProjDir: k
    }, {

    face: brepUtil,
    faceProjDir: V
}, {

face: d,
faceProjDir: N
}, alg);
let B = k.angleTo(F, M),
R = k.angleTo(N, M),
shellModelingUtil = k.angleTo(V, M);
const U = e.getStartPt(),
O = e.getEndPt();
if (F.equals(k)) {

    const e = this._adjustFaceProjectDir(U, O, s, F);
    if (e) {

        B = k.angleTo(e, M) > r.CONST.PI ? r.CONST.PI2 : 0
    } else {

    const e = this._adjustFaceProjectDir(U, O, c, k);
    if (e) {

        B = e.angleTo(F, M) > r.CONST.PI ? r.CONST.PI2 : 0
    }
}
}
if (V.equals(N)) {

    const e = this._adjustFaceProjectDir(U, O, brepUtil, V);
    if (e) {

        shellModelingUtil = N.angleTo(e, M) > r.CONST.PI ? R + r.CONST.PI2 : R
    } else {

    const e = this._adjustFaceProjectDir(U, O, d, N);
    if (e) {

        shellModelingUtil = e.angleTo(V, M) > r.CONST.PI ? R + r.CONST.PI2 : R
    }
}
}
for (const e of D) e.face2   == =  brepUtil ? shellModelingUtil = e.face1   == =  s ? B : 0 : R = e.face1   == =  s ? B : 0;
const z = new r.PeriodInterval(0, B, r.CONST.PI2),
[W, j] = t ? [R, shellModelingUtil] : [shellModelingUtil, R],
basicBodyBuilder = new r.PeriodInterval(R, shellModelingUtil, r.CONST.PI2);
if (F.equals(k)  ||  V.equals(N)) {

    let e, n, continuous, alg;
    if (F.equals(V)) {

        const t = this._tangentFaceHalfFaceTryPosition(s, brepUtil, y, V, F, i);
        [e, continuous] = [t.position1, t.position2]
    }
if (F.equals(N)) {

    const t = this._tangentFaceHalfFaceTryPosition(s, d, y, N, F, i);
    [e, alg] = [t.position1, t.position2]
}
if (k.equals(V)) {

    const e = this._tangentFaceHalfFaceTryPosition(c, brepUtil, y, V, k, i);
    [n, continuous] = [e.position1, e.position2]
}
if (k.equals(N)) {

    const e = this._tangentFaceHalfFaceTryPosition(c, d, y, N, k, i);
    [n, alg] = [e.position1, e.position2]
}
e  ||  (e = basicBodyBuilder.containsPoint(B) ? xe.IN : xe.OUT), n  ||  (n = basicBodyBuilder.containsPoint(0) ? xe.IN : xe.OUT), continuous  ||  (continuous = z.containsPoint(shellModelingUtil) ? xe.IN : xe.OUT), alg  ||  (alg = z.containsPoint(R) ? xe.IN : xe.OUT);
const [r, coedge3d] = t ? [continuous, alg] : [alg, continuous];
shell = this._judgeFaceAndEdgeFacesPostion(shell, r, coedge3d), edge = this._judgeFaceAndEdgeFacesPostion(edge, e, n)
}
const H = (e, t, n) => {

    const continuous = r.PeriodInterval.RegularizeParam(e, r.CONST.PI2),
    alg = r.PeriodInterval.RegularizeParam(t, r.CONST.PI2);
    return r.MathUtil.isNearlyEqual(continuous, alg, n)
},
pointBodyPositionType = D.filter((e => !1   == =  e.isFaceSameDir));
if (pointBodyPositionType.length > 0  &&  z.getLength() + basicBodyBuilder.getLength() < r.CONST.PI2 - .001) edge = pointBodyPositionType[0].face1   == =  s ? xe.INOUT : xe.OUTIN, shell = pointBodyPositionType[0].face2   == =  continuous[0] ? xe.INOUT : xe.OUTIN;
else if (1  ! ==   D.length) {

    if (H(z.min, basicBodyBuilder.min, i)  &&  H(z.max, basicBodyBuilder.max, i)) {

        const e = this._tangentFaceHalfFaceTryPosition(c, d, y, N, k, i),
        n = this._tangentFaceHalfFaceTryPosition(s, brepUtil, y, V, F, i),
        [continuous, alg] = [e.position1, e.position2],
        [r, coedge3d] = [n.position1, n.position2],
        [wire, vertex] = t ? [coedge3d, alg] : [alg, coedge3d];
        shell = this._judgeFaceAndEdgeFacesPostion(shell, wire, vertex), edge = this._judgeFaceAndEdgeFacesPostion(edge, r, continuous)
    } else if (H(z.min, basicBodyBuilder.max, i)  &&  H(z.max, basicBodyBuilder.min, i)) {

    const e = this._tangentFaceHalfFaceTryPosition(s, d, y, N, F, i),
    [n, continuous] = [e.position1, e.position2],
    alg = this._tangentFaceHalfFaceTryPosition(c, brepUtil, y, V, k, i),
    [r, coedge3d] = [alg.position1, alg.position2],
    [wire, vertex] = t ? [coedge3d, continuous] : [continuous, coedge3d];
    shell = this._judgeFaceAndEdgeFacesPostion(shell, wire, vertex), edge = this._judgeFaceAndEdgeFacesPostion(edge, n, r)
} else if (z.containsPointAtStartOrEnd(basicBodyBuilder.min, i)  ||  z.containsPointAtStartOrEnd(basicBodyBuilder.max, i))
if (H(z.min, basicBodyBuilder.min, i)) {

    const e = this._tangentFaceHalfFaceTryPosition(c, d, y, N, k, i),
    [n, continuous] = [e.position1, e.position2],
    alg = basicBodyBuilder.containsPoint(B, i) ? xe.IN : xe.OUT,
    r = z.containsPoint(shellModelingUtil, i) ? xe.IN : xe.OUT,
    [s, brepUtil] = t ? [r, continuous] : [continuous, r];
    shell = this._judgeFaceAndEdgeFacesPostion(shell, s, brepUtil), edge = this._judgeFaceAndEdgeFacesPostion(edge, alg, n)
} else if (H(z.max, basicBodyBuilder.min, i)) {

const e = this._tangentFaceHalfFaceTryPosition(s, d, y, N, F, i),
[n, continuous] = [e.position1, e.position2],
alg = basicBodyBuilder.containsPoint(0, i) ? xe.IN : xe.OUT,
r = z.containsPoint(shellModelingUtil, i) ? xe.IN : xe.OUT,
[c, brepUtil] = t ? [r, continuous] : [continuous, r];
shell = this._judgeFaceAndEdgeFacesPostion(shell, c, brepUtil), edge = this._judgeFaceAndEdgeFacesPostion(edge, n, alg)
} else if (H(z.min, basicBodyBuilder.max, i)) {

const e = this._tangentFaceHalfFaceTryPosition(c, brepUtil, y, V, k, i),
[n, continuous] = [e.position1, e.position2],
alg = basicBodyBuilder.containsPoint(B, i) ? xe.IN : xe.OUT,
r = z.containsPoint(R, i) ? xe.IN : xe.OUT,
[s, d] = t ? [continuous, r] : [r, continuous];
shell = this._judgeFaceAndEdgeFacesPostion(shell, s, d), edge = this._judgeFaceAndEdgeFacesPostion(edge, alg, n)
} else {

if (!H(z.max, basicBodyBuilder.max, i)) throw new Error;
{

    const e = this._tangentFaceHalfFaceTryPosition(s, brepUtil, y, V, F, i),
    [n, continuous] = [e.position1, e.position2],
    alg = basicBodyBuilder.containsPoint(0, i) ? xe.IN : xe.OUT,
    r = z.containsPoint(R, i) ? xe.IN : xe.OUT,
    [c, d] = t ? [continuous, r] : [r, continuous];
    shell = this._judgeFaceAndEdgeFacesPostion(shell, c, d), edge = this._judgeFaceAndEdgeFacesPostion(edge, n, alg)
}
} else {

const e = z.containsPoint(j, i) ? xe.IN : xe.OUT,
t = z.containsPoint(W, i) ? xe.IN : xe.OUT;
shell = this._judgeFaceAndEdgeFacesPostion(shell, e, t);
const n = basicBodyBuilder.containsPoint(B, i) ? xe.IN : xe.OUT,
continuous = basicBodyBuilder.containsPoint(0, i) ? xe.IN : xe.OUT;
edge = this._judgeFaceAndEdgeFacesPostion(edge, n, continuous)
}
if (edge   == =  xe.UNKWON  &&  shell   == =  xe.UNKWON) break
} else if (D[0].face1   == =  c  &&  D[0].face2   == =  continuous[1]) {

const [e, n] = [xe.IN, xe.IN];
if (t  &&  H(z.max, basicBodyBuilder.max, i)) {

    const alg = t ? V : N,
    r = this._tangentFaceHalfFaceTryPosition(s, continuous[0], y, alg, F, i),
    [c, brepUtil] = [r.position1, r.position2];
    shell = this._judgeFaceAndEdgeFacesPostion(shell, brepUtil, n), edge = this._judgeFaceAndEdgeFacesPostion(edge, c, e)
} else {

const t = basicBodyBuilder.containsPoint(B, i) ? xe.IN : xe.OUT,
continuous = z.containsPoint(j, i) ? xe.IN : xe.OUT;
shell = this._judgeFaceAndEdgeFacesPostion(shell, continuous, n), edge = this._judgeFaceAndEdgeFacesPostion(edge, t, e)
}
} else if (D[0].face1   == =  s  &&  D[0].face2   == =  continuous[1]) {

const [e, t] = [xe.IN, xe.IN], n = basicBodyBuilder.containsPoint(0, i) ? xe.IN : xe.OUT, continuous = z.containsPoint(j, i) ? xe.IN : xe.OUT;
shell = this._judgeFaceAndEdgeFacesPostion(shell, continuous, t), edge = this._judgeFaceAndEdgeFacesPostion(edge, e, n)
} else if (D[0].face1   == =  c  &&  D[0].face2   == =  continuous[0]) {

const [e, t] = [xe.IN, xe.IN], n = basicBodyBuilder.containsPoint(B, i) ? xe.IN : xe.OUT, continuous = z.containsPoint(W, i) ? xe.IN : xe.OUT;
shell = this._judgeFaceAndEdgeFacesPostion(shell, t, continuous), edge = this._judgeFaceAndEdgeFacesPostion(edge, n, e)
} else if (D[0].face1   == =  s  &&  D[0].face2   == =  continuous[0]) {

const [e, n] = [xe.IN, xe.IN];
if (t  &&  H(z.min, basicBodyBuilder.min, i)) {

    const alg = t ? V : N,
    r = this._tangentFaceHalfFaceTryPosition(c, continuous[1], y, alg, k, i),
    [s, brepUtil] = [r.position1, r.position2];
    shell = this._judgeFaceAndEdgeFacesPostion(shell, n, brepUtil), edge = this._judgeFaceAndEdgeFacesPostion(edge, e, s)
} else {

const t = basicBodyBuilder.containsPoint(0, i) ? xe.IN : xe.OUT,
continuous = z.containsPoint(W, i) ? xe.IN : xe.OUT;
shell = this._judgeFaceAndEdgeFacesPostion(shell, n, continuous), edge = this._judgeFaceAndEdgeFacesPostion(edge, e, t)
}
}
}
return {

    position1: edge,
    position2: shell
}
}
static FaceHalfFace(e, t, n, continuous, alg = r.Tolerance.LENGTH_EPS) {

    const i = continuous ? 1 : -1,
    s = n.getRange(),
    c = s.getLength() / 6;
    let brepUtil;
    const d = e.getSurface(),
    coedge3d = t.getSurface();
    for (let continuous = 0; continuous < 6; continuous++) {

        const r = s.min + continuous * c,
        wire = n.getPtAt(r),
        vertex = n.getTangentAt(r),
        edge = coedge3d.getUVAt(wire),
        shell = t.getNormAt(edge).cross(vertex),
        m = wire.added(shell.multiplied(.01 * i)),
        face = d.getUVAt(m),
        brepBody = coedge3d.getUVAt(m),
        x = d.getPtAt(face),
        y = coedge3d.getPtAt(brepBody).subtracted(x).normalize(),
        bodyUtil = e.getNormAt(face).dot(y);
        if (bodyUtil > alg) {

            const e = -1;
            if (void 0   == =  brepUtil) brepUtil = e;
            else if (brepUtil  ! ==   e) return 0
        } else if (bodyUtil < -alg) {

        const e = 1;
        if (void 0   == =  brepUtil) brepUtil = e;
        else if (brepUtil  ! ==   e) return 0
    }
}
return void 0   == =  brepUtil ? 0 : brepUtil
}
static _tangentFaceHalfFaceTryPosition(e, t, n, continuous, alg, i = r.Tolerance.LENGTH_EPS) {

    const s = i * i;
    let c = .01;
    const brepUtil = e.getSurface(),
    d = t.getSurface();
    brepUtil.isCylinder()  &&  brepUtil.isEqualAB()  &&  brepUtil.getRadius() > 10 ? c  *=  brepUtil.getRadius() / 10 : d.isCylinder()  &&  d.isEqualAB()  &&  d.getRadius() > 10  &&  (c  *=  d.getRadius() / 10);
    const coedge3d = n.added(continuous.multiplied(c)),
    wire = t.getSurface().getUVAt(coedge3d),
    vertex = t.getSurface().getPtAt(wire),
    edge = e.getSurface().getUVAt(coedge3d),
    shell = e.getSurface().getPtAt(edge),
    m = vertex.subtracted(shell);
    if (m.getSqLength() < s) return {

        position1: xe.IN,
        position2: xe.IN
    };
const face = m.normalize(),
brepBody = e.getNormAt(edge),
x = brepBody.dot(face);
let y;
if (x > i) y = xe.OUT;
else if (x < -i) y = xe.IN;
else {

    const e = t.getNormAt(wire);
    if (!brepBody.isParallel(e)) throw new Error("");
    y = xe.IN
}
const bodyUtil = face.reversed(),
b = t.getNormAt(wire).dot(bodyUtil);
let _;
if (b > i) _ = xe.OUT;
else if (b < -i) _ = xe.IN;
else {

    const continuous = n.added(alg.multiplied(.01)),
    r = t.getSurface().getUVAt(continuous),
    s = t.getSurface().getPtAt(r),
    c = e.getSurface().getUVAt(continuous),
    brepUtil = e.getSurface().getPtAt(c).subtracted(s).normalize(),
    d = t.getNormAt(r),
    coedge3d = d.dot(brepUtil);
    if (coedge3d > i) _ = xe.OUT;
    else if (coedge3d < -i) _ = xe.IN;
    else {

        const e = t.getNormAt(c);
        if (!d.isParallel(e)) throw new Error("");
        _ = xe.IN
    }
}
return {

    position1: _,
    position2: y
}
}
static _judgeFaceAndEdgeFacesPostion(e, t, n) {

    let continuous = e;
    if (t   == =  xe.IN  &&  n   == =  xe.IN) {

        const e = xe.IN;
        continuous = void 0   == =  continuous  ||  continuous   == =  e ? e : xe.UNKWON
    } else if (t   == =  xe.OUT  &&  n   == =  xe.OUT) {

    const e = xe.OUT;
    continuous = void 0   == =  continuous  ||  continuous   == =  e ? e : xe.UNKWON
} else if (t   == =  xe.IN  &&  n   == =  xe.OUT) {

const e = xe.INOUT;
continuous = void 0   == =  continuous  ||  continuous   == =  e ? e : xe.UNKWON
} else if (t   == =  xe.OUT  &&  n   == =  xe.IN) {

const e = xe.OUTIN;
continuous = void 0   == =  continuous  ||  continuous   == =  e ? e : xe.UNKWON
} else continuous = xe.UNKWON;
return continuous
}
static _adjustFaceProjectDir(e, t, n, continuous) {

    if (n.getSurface().isPlane()) return;
    let alg;
    for (const r of n.getWires()[0].getCoedge3ds()) {

        const n = r.getCurve(),
        i = n.getStartTangent(),
        s = n.getEndTangent(),
        c = n.getRange();
        if (n.getStartPt().equals(e)  &&  i.isParallel(continuous)) {

            alg = n.getPtAt(c.min + c.getLength() / 8).subtracted(e);
            break
        }
    if (n.getEndPt().equals(e)  &&  s.isParallel(continuous)) {

        alg = n.getPtAt(c.max - c.getLength() / 8).subtracted(e);
        break
    }
if (n.getStartPt().equals(t)  &&  i.isParallel(continuous)) {

    alg = n.getPtAt(c.min + c.getLength() / 8).subtracted(t);
    break
}
if (n.getEndPt().equals(t)  &&  s.isParallel(continuous)) {

    alg = n.getPtAt(c.max - c.getLength() / 8).subtracted(t);
    break
}
}
return alg
}
static _classifyOverlapFacePair(e, t, n, continuous, alg) {

    const r = (e, t) => {

        for (const n of alg)
        if (n.face1   == =  e.face  &&  n.face2   == =  t.face) return e.faceProjDir.dot(t.faceProjDir) > 0 ? n : void 0
    },
i = [],
s = r(e, n);
s  &&  i.push(s);
const c = r(e, continuous);
c  &&  i.push(c);
const brepUtil = r(t, n);
brepUtil  &&  i.push(brepUtil);
const d = r(t, continuous);
return d  &&  i.push(d), i
}
static _calcTryPtsNumber(e, t) {

    if (!t.isLine3d()) return 4;
    let n = 1;
    for (const t of e) {

        const e = t.getSurface();
        if (e.isPlane()  ||  e.isCylinder()  ||  e.isCone()) n = 1;
        else {

            if (e.isNurbsSurface()) return 4;
            if (!(e instanceof r.OffsetSurface)) return 4;
            {

                const t = e.getBaseSurface();
                if (!t.isCylinder()  &&  !t.isCone()) return 4;
                n = 1
            }
    }
}
return n
}
}

function Ve(e, t, n) {

    var continuous;
    const alg = t.getEndVertex(),
    i = n.filter((e => e.getStartVertex()   == =  alg));
    if (0   == =  i.length) return;
    if (1   == =  i.length) return i[0];
    const s = i.filter((e => {

        var t;
        return null   == =  (t = e.getEdge())  ||  void 0   == =  t ? void 0 : t.isDegenerate()
    }));
if (s.length > 1) {

    const e = s[0].getPCurve(),
    t = s[1].getPCurve();
    if (e  &&  t) {

        if (e.getEndPt().equals(t.getStartPt())) return s[0];
        if (t.getEndPt().equals(e.getStartPt())) return s[1];
        throw new Error("Boolean3d: searchWires: pCurve is wrong")
    }
} else if (1   == =  s.length  &&  (null   == =  (continuous = t.getEdge())  ||  void 0   == =  continuous ? void 0 : continuous.isDegenerate())) return s[0];
const c = e.getNormAtPoint(alg.getPoint()),
brepUtil = t.getEndTangent().reversed();
let d = i[0];
const coedge3d = d.getStartTangent();
let wire = brepUtil.angleTo(coedge3d, c);
for (let e = 1; e < i.length; e++) {

    const t = i[e].getStartTangent(),
    n = brepUtil.angleTo(t, c);
    if (Math.abs(n - wire) < r.Tolerance.ANGLE_EPS) {

        const t = d.getCurve(),
        continuous = t.getDerivatives(t.getStartParam(), 2),
        alg = i[e].getCurve(),
        s = alg.getDerivatives(alg.getStartParam(), 2),
        coedge3d = c.cross(brepUtil),
        vertex = continuous[2].multiplied(1 / continuous[1].dot(continuous[1])),
        edge = s[2].multiplied(1 / s[1].dot(s[1])),
        shell = vertex.dot(coedge3d),
        m = edge.dot(coedge3d);
        Math.abs(shell - m), r.Tolerance.NUMBER_EPS, shell < m  &&  (wire = n, d = i[e])
    } else n > wire + r.Tolerance.ANGLE_EPS  &&  (wire = n, d = i[e])
}
return d
}

function Ne(e, t, n, continuous = !1) {

    const alg = [];
    for (let e = 0; e < n.length; e++) n[e].getStartVertex()   == =  n[e].getEndVertex()  &&  n[e].getEdge().getCurve().getRange().getLength() < r.Tolerance.LENGTH_EPS  &&  !n[e].getEdge().isDegenerate()  &&  (n.splice(e, 1), e--);
    for (let e = 0; e < t.length; e++) t[e].getStartVertex()   == =  t[e].getEndVertex()  &&  t[e].getEdge().getCurve().getRange().getLength() < r.Tolerance.LENGTH_EPS  &&  (t.splice(e, 1), e--);
    const i = [];
    for (let e = 0; e < t.length; e++) {

        const n = t[e];
        let continuous = !1;
        const alg = n.getTwins();
        for (const e of alg) {

            const n = t.findIndex((t => t   == =  e));
            n > -1  &&  (t.splice(n, 1), i.push(e), continuous = !0)
        }
    continuous  &&  (t.splice(e, 1), i.push(n), e--)
}
t.push(...i);
let s = 0;
for (; t.length > 0  &&  !(s > t.length - 1);) {

    let r = t[s];
    const i = [];
    i.push(r);
    const c = r.getStartVertex();
    let brepUtil = -1;
    const d = [...n];
    for (const e of t) e  ! ==   r  &&  d.push(e);
    for (; i.length < 1e4;) {

        const t = Ve(e, r, d);
        if (void 0   == =  t) break;
        const n = d.findIndex((e => e   == =  t));
        if (n > -1  &&  d.splice(n, 1), i.push(t), r = t, t.getEndVertex()   == =  c) {

            if (continuous) break;
            brepUtil = i.length - 1
        }
}
if (i[i.length - 1].getEndVertex()  ! ==   c  &&  (brepUtil  >=  0 ? i.splice(brepUtil + 1, i.length - brepUtil - 1) : i.splice(0, i.length)), 0  ! ==   i.length) {

    s = 0;
    for (const e of i) {

        const continuous = n.findIndex((t => t   == =  e));
        if (continuous > -1) n.splice(continuous, 1);
        else {

            const n = t.findIndex((t => t   == =  e));
            t.splice(n, 1)
        }
}
if (i.length > 0) {

    const e = new wire(i);
    alg.push(e)
}
} else s++
}
return alg
}! function(e) {

e[e.EN_NULL = 0] = "EN_NULL", e[e.EN_SHELL_VERTEX_SIZE_ERROR = 1] = "EN_SHELL_VERTEX_SIZE_ERROR", e[e.EN_SHELL_EDGE_SIZE_ERROR = 2] = "EN_SHELL_EDGE_SIZE_ERROR", e[e.EN_SHELL_EDGE_ERROR = 3] = "EN_SHELL_EDGE_ERROR", e[e.EN_SHELL_VERTEX_ERROR = 4] = "EN_SHELL_VERTEX_ERROR", e[e.EN_FACE_PARENT_ERROR = 5] = "EN_FACE_PARENT_ERROR", e[e.EN_FACE_NO_WIRE_ERROR = 6] = "EN_FACE_NO_WIRE_ERROR", e[e.EN_FACE_NO_SURFACE_ERROR = 7] = "EN_FACE_NO_SURFACE_ERROR", e[e.EN_WIRE_PARENT_ERROR = 8] = "EN_WIRE_PARENT_ERROR", e[e.EN_WIRE_NO_COEDGE_ERROR = 9] = "EN_WIRE_NO_COEDGE_ERROR", e[e.EN_COEDGE_PARENT_ERROR = 10] = "EN_COEDGE_PARENT_ERROR", e[e.EN_COEDGE_CONNECT_ERROR = 11] = "EN_COEDGE_CONNECT_ERROR", e[e.EN_COEDGE_EDGE_ERROR = 12] = "EN_COEDGE_EDGE_ERROR", e[e.EN_COEDGE_PCURVE_ERROR = 13] = "EN_COEDGE_PCURVE_ERROR", e[e.EN_EDGE_PARENT_ERROR = 14] = "EN_EDGE_PARENT_ERROR", e[e.EN_CURVE_NULL_ERROR = 15] = "EN_CURVE_NULL_ERROR", e[e.EN_CURVE_VERTEX_ERROR = 16] = "EN_CURVE_VERTEX_ERROR", e[e.EN_VERTEX_PARENT_ERROR = 17] = "EN_VERTEX_PARENT_ERROR", e[e.EN_VERTEX_EDGE_ERROR = 18] = "EN_VERTEX_EDGE_ERROR"
}(ye  ||  (ye = {
}));
class De {

    constructor(e, t) {

        this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_NULL
}
canFix() {

    return !0
}
fix() {
}
message() {

    var e, t, n;
    let continuous = this.constructor.name + " - ";
    for (const alg of Object.keys(this)) {

        const i = this[alg];
        if (i instanceof shell);
        else if (i instanceof d) {

            let alg = "";
            i instanceof face ? alg = i.getSurface().constructor.name : i instanceof edge ? alg = i.getCurve().constructor.name : i instanceof vertex ? alg = JSON.stringify(i.getPoint().data.map((e => Math.round(100 * e) / 100))) : i instanceof coedge3d ? alg = `F_${
                null  == = (e=i.getFace()) || void 0  == = e?void 0:e.getDebugTag()
            } E_${
            null  == = (t=i.getEdge()) || void 0  == = t?void 0:t.getDebugTag()
        }` : i instanceof wire  &&  (alg = "F_" + (null   == =  (n = i.getFace())  ||  void 0   == =  n ? void 0 : n.getDebugTag())), continuous  +=  `${
        i.constructor.name
    } ${
    i.getDebugTag()
} ${
alg
};
`
} else i instanceof r.GeoElement  &&  (continuous  +=  JSON.stringify(i.dump()) + ";
")
}
return continuous
}
toString() {

    return this.message()
}
}
class Be extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_SHELL_EDGE_SIZE_ERROR
}
canFix() {

    return !1
}
}
class Re extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._edge = n
    }
getType() {

    return ye.EN_SHELL_EDGE_ERROR
}
canFix() {

    return !1
}
}
class Le extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_SHELL_VERTEX_SIZE_ERROR
}
canFix() {

    return !1
}
}
class Ue extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._vertex = n
    }
getType() {

    return ye.EN_SHELL_VERTEX_ERROR
}
canFix() {

    return !1
}
}
class Oe extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_FACE_PARENT_ERROR
}
fix() {

    this._topoObj.setParent(this._shell)
}
}
class ze extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_FACE_NO_WIRE_ERROR
}
canFix() {

    return !1
}
}
class We extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_FACE_NO_SURFACE_ERROR
}
canFix() {

    return !1
}
}
class je extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._face = n
    }
getType() {

    return ye.EN_WIRE_PARENT_ERROR
}
fix() {

    this._topoObj.setParent(this._face)
}
}
class Qe extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_WIRE_NO_COEDGE_ERROR
}
canFix() {

    return !1
}
}
class He extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._wire = n
    }
getType() {

    return ye.EN_COEDGE_PARENT_ERROR
}
fix() {

    this._topoObj.setParent(this._wire)
}
}
class Ke extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._pCurve = n
    }
getType() {

    return ye.EN_COEDGE_PCURVE_ERROR
}
canFix() {

    return !1
}
}
class Ge extends De {

    constructor(e, t, n, continuous) {

        super(e, t), this._shell = e, this._topoObj = t, this._curCoedge = n, this._nxtCoedge = continuous
    }
getType() {

    return ye.EN_COEDGE_CONNECT_ERROR
}
canFix() {

    return !1
}
}
class qe extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._edge = n
    }
getType() {

    return ye.EN_COEDGE_EDGE_ERROR
}
canFix() {

    return !1
}
}
class Ye extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_EDGE_PARENT_ERROR
}
fix() {

    this._topoObj.setParent(this._shell)
}
}
class Xe extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_CURVE_NULL_ERROR
}
canFix() {

    return 2   == =  this._topoObj.getFaces().length  &&  !!this._topoObj.getStartVertex()  &&  !!this._topoObj.getEndVertex()
}
fix() {

    const e = this._topoObj.getFaces().filter((e => e));
    if (e.length < 2) return;
    const t = this._topoObj.getStartVertex().getPoint(),
    n = this._topoObj.getEndVertex().getPoint(),
    continuous = r.MathAlg.CalculateIntersect.surfacesNearPoint(e[0].getSurface(), e[1].getSurface(), t, n.subtracted(t));
    if (!continuous) return;
    const alg = continuous.getParamAt(t),
    i = continuous.getParamAt(n);
    alg < i ? continuous.setRange(alg, i) : (continuous.setRange(i, alg), continuous.reverse()), this._topoObj.setCurve(continuous)
}
}
class Je extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._vertex = n
    }
getType() {

    return ye.EN_CURVE_VERTEX_ERROR
}
canFix() {

    return !1
}
}
class Ze extends De {

    constructor(e, t) {

        super(e, t), this._shell = e, this._topoObj = t
    }
getType() {

    return ye.EN_VERTEX_PARENT_ERROR
}
fix() {

    this._topoObj.setParent(this._shell)
}
}
class $e extends De {

    constructor(e, t, n) {

        super(e, t), this._shell = e, this._topoObj = t, this._edge = n
    }
getType() {

    return ye.EN_VERTEX_EDGE_ERROR
}
canFix() {

    return !1
}
}
class diagnoseShell {

    static execute(e) {

        const t = [],
        n = new Set,
        continuous = new Set;
        for (const alg of e.getFaces()) t.push(...this._validateFace(e, alg)), alg.getEdges().forEach((e => {

            n.add(e), continuous.add(e.getStartVertex()), continuous.add(e.getEndVertex())
        }));
    return n.size  ! ==   e.getEdges().length  &&  t.push(new Be(e, e)), n.forEach((n => {

        e.getEdgeByTag(n.tag)  ||  t.push(new Re(e, e, n)), t.push(...this._validateEdge(e, n))
    })), continuous.size  ! ==   e.getVertexs().length  &&  t.push(new Le(e, e)), continuous.forEach((n => {

    e.getVertexByTag(n.tag)  ||  t.push(new Ue(e, e, n)), t.push(...this._validateVertex(e, n))
})), t
}
static validate(e) {
}
static _validateFace(e, t) {

    const n = [];
    t.getParent()  ! ==   e  &&  n.push(new Oe(e, t)), t.getSurface()  ||  n.push(new We(e, t));
    const continuous = t.getWires();
    return continuous.length  ||  n.push(new ze(e, t)), continuous.forEach((continuous => n.push(...this._validateWire(e, t, continuous)))), n
}
static _validateWire(e, t, n) {

    const continuous = [];
    n.getParent()  ! ==   t  &&  continuous.push(new je(e, n, t));
    const alg = n.getCoedge3ds();
    alg.length  ||  continuous.push(new Qe(e, n));
    for (let r = 0; r < alg.length; r++) {

        const i = (r + 1) % alg.length,
        s = alg[r],
        c = alg[i];
        s.getWire()  ! ==   n  &&  continuous.push(new He(e, s, n)), s.getEndVertex()  ! ==   c.getStartVertex()  &&  continuous.push(new Ge(e, n, s, c));
        const brepUtil = s.getEdge();
        brepUtil  &&  1   == =  brepUtil.getCoedge3ds().filter((e => e   == =  s)).length  ||  continuous.push(new qe(e, s, brepUtil));
        const d = s.getPCurve();
        if (d) {

            const n = t.getSurface(),
            alg = n.getPtAt(d.getStartPt()),
            r = n.getPtAt(d.getEndPt());
            alg.equals(s.getStartVertex().getPoint())  &&  r.equals(s.getEndVertex().getPoint())  ||  continuous.push(new Ke(e, s, d))
        }
}
return continuous
}
static _validateEdge(e, t) {

    const n = e.tolerance ? e.tolerance + r.Tolerance.EDGE_LENGTH_EPS : r.Tolerance.EDGE_LENGTH_EPS,
    continuous = [];
    t.getParent()  ! ==   e  &&  continuous.push(new Ye(e, t));
    const alg = t.getStartVertex();
    1  ! ==   alg.getEdges().filter((e => e   == =  t)).length  &&  continuous.push(new $e(e, alg, t));
    const i = t.getEndVertex();
    1  ! ==   i.getEdges().filter((e => e   == =  t)).length  &&  continuous.push(new $e(e, i, t));
    const s = t.getCurve();
    return s ? (s.getStartPt().equals(alg.getPoint(), n)  ||  continuous.push(new Je(e, t, alg)), s.getEndPt().equals(i.getPoint(), n)  ||  continuous.push(new Je(e, t, i))) : continuous.push(new Xe(e, t)), continuous
}
static _validateVertex(e, t) {

    const n = [];
    return t.getParent()  ! ==   e  &&  n.push(new Ze(e, t)), n
}
}

function tt(e) {

    return e.getFace().getSameDirWithSurface() ? e.getPrevCoedge() : e.getNextCoedge()
}

function nt(e) {

    return e.getFace().getSameDirWithSurface() ? e.getEndVertex() : e.getStartVertex()
}

function ot(e) {

    return e.getFace().getSameDirWithSurface() ? e.getNextCoedge() : e.getPrevCoedge()
}

function at(e, t = .1) {

    new Set(e.getEdges().map((e => e.tag))).forEach((t => {

        var n;
        const continuous = e.getEdgeByTag(t);
        if (!continuous) return;
        if (!continuous.getCurve().isLine3d()  ||  2  ! ==   continuous.getFaces().length  ||  continuous.getFaces().some((e => !e.getSurface().isPlane()))) return;
        const [alg, i] = continuous.getFaces(), s = alg.getSurface(), c = i.getSurface(), brepUtil = s.getNorm(), d = c.getNorm();
        if (alg.getSameDirWithSurface()  ||  brepUtil.reverse(), i.getSameDirWithSurface()  ||  d.reverse(), !brepUtil.isParallel(d, .001)  ||  brepUtil.dot(d) > 0) return;
        const wire = new Set([continuous.getStartVertex(), continuous.getEndVertex()].map((e => e.getEdges())).flat());
        if ([...wire].some((e => !e.getCurve().isLine3d()))) return;
        if (wire.delete(continuous), [...wire].some((e => !e.getCurve().getStartTangent().isPerpendicular(continuous.getCurve().getStartTangent())))) return;
        let vertex, shell;
        const [m, face] = continuous.getCoedge3ds();
        m.getSameDirWithEdge() ? (vertex = m, shell = face) : (vertex = face, shell = m), ot(vertex).getCurve().getLength() > tt(shell).getCurve().getLength()  &&  ([vertex, shell] = [shell, vertex]);
        const brepBody = tt(tt(vertex));
        if (4  ! ==   vertex.getFace().getCoedge3ds().length  ||  !brepBody.getCurve().isLine3d()) return;
        let x, y; {

            const e = tt(vertex).getCurve().getStartPt();
            x = ot(shell).getCurve().getProjectedPtBy(e)
        } {

        const e = ot(vertex).getCurve().getEndPt();
        y = tt(shell).getCurve().getProjectedPtBy(e)
    }
const bodyUtil = vertex,
b = tt(bodyUtil),
_ = function(e) {

    return e.getFace().getSameDirWithSurface() ? e.getStartVertex() : e.getEndVertex()
}(bodyUtil),
previewType = nt(bodyUtil),
sweepErrorCode = b.getTwin(),
revolveErrorCode = ot(sweepErrorCode),
P = nt(revolveErrorCode),
loftType = revolveErrorCode.getTwin(),
T = tt(b).getTwin(),
M = nt(ot(T)),
F = null   == =  (n = ot(bodyUtil))  ||  void 0   == =  n ? void 0 : n.getTwin(),
k = tt(F),
V = k.getTwin(),
N = [sweepErrorCode, revolveErrorCode, T, F, V].map((e => e.getEdge()));
_.setPoint(x), previewType.setPoint(y), [_, previewType].forEach((e => {

    e.getEdges().forEach((e => {

        e.setCurve(new r.Line3d(e.getStartVertex().getPoint(), e.getEndVertex().getPoint()))
    }))
}));
const D = new edge(new r.Line3d(_.getPoint(), P.getPoint()), _, P),
B = new edge(new r.Line3d(M.getPoint(), previewType.getPoint()), M, previewType);
e.addEdge(D), e.addEdge(B), vertex.getFace().getCoedge3ds().forEach((e => e.dispose())), e.deleteFace(vertex.getFace()); {

    const e = sweepErrorCode.getWire(),
    t = sweepErrorCode.getIndexInWire(),
    n = new coedge3d(D, e.getFace().getSameDirWithSurface());
    e.insertCoedge3d(t, n), e.deleteCoedge3d(sweepErrorCode), e.deleteCoedge3d(revolveErrorCode)
} {

const e = F.getWire(),
t = k.getIndexInWire(),
n = new coedge3d(B, e.getFace().getSameDirWithSurface());
e.insertCoedge3d(t, n), e.deleteCoedge3d(k), e.deleteCoedge3d(F)
} {

const e = T.getIndexInWire(),
t = T.getWire();
t.getFace().getSameDirWithSurface() ? (t.insertCoedge3d(e, new coedge3d(B, !t.getFace().getSameDirWithSurface())), t.insertCoedge3d(e, new coedge3d(bodyUtil.getEdge(), bodyUtil.getSameDirWithEdge())), t.insertCoedge3d(e, new coedge3d(D, !t.getFace().getSameDirWithSurface()))) : (t.insertCoedge3d(e, new coedge3d(D, !t.getFace().getSameDirWithSurface())), t.insertCoedge3d(e, new coedge3d(bodyUtil.getEdge(), bodyUtil.getSameDirWithEdge())), t.insertCoedge3d(e, new coedge3d(B, !t.getFace().getSameDirWithSurface()))), t.deleteCoedge3d(loftType), t.deleteCoedge3d(T), t.deleteCoedge3d(V)
}
N.forEach((t => e.deleteEdge(t)))
}))
}! function(e) {

e[e.Success = 0] = "Success", e[e.TolranceChange = 1] = "TolranceChange", e[e.TopoInvalid = 2] = "TopoInvalid"
}(we  ||  (we = {
}));
class rt {

    static aligningForArchi(e, t) {

        const n = new r.Plane(r.Coordinate3.XOY()),
        continuous = [],
        alg = e.getVertexs()[0].getPoint().z;
        for (const t of e.getEdges()) {

            const e = t.getCurve();
            if (Math.abs(e.getStartPt().z - alg) > 1e-6) continue;
            if (e.isNurbsCurve3d()  ||  e.isLine3d()  &&  e.getDirection().isParallel(n.getNorm())) continue;
            const i = r.MathAlg.CalculateProject.curve3dToPlane(e, n);
            i  &&  continuous.push(i)
        }
    const i = [];
    for (const e of t.getEdges()) {

        const t = e.getCurve();
        if (Math.abs(t.getStartPt().z - alg) > 1e-6) continue;
        if (t.isNurbsCurve3d()  ||  t.isLine3d()  &&  t.getDirection().isParallel(n.getNorm())) continue;
        const continuous = r.MathAlg.CalculateProject.curve3dToPlane(t, n);
        continuous  &&  i.push(continuous)
    }
let s;
for (const e of continuous)
if (e.isLine2d())
for (const t of i) {

    if (!t.isLine2d()) continue;
    let n = t.getDirection().angleTo(e.getDirection());
    if (n > r.CONST.PI - .01  &&  n < r.CONST.PI + .01 ? n  -=  r.CONST.PI : n > r.CONST.PI2 - .01  &&  n < r.CONST.PI2 + .01  &&  (n  -=  r.CONST.PI2), n > -.01  &&  n < .01) {

        const [continuous, alg] = [e.getRange().min, e.getRange().max];
        if (e.setRangeInfinit(), !e.containsPoint(t.getStartPt(), .01)) {

            e.setRange(continuous, alg);
            continue
        }
    e.setRange(continuous, alg);
    const i = r.MathAlg.CalculateIntersect.curve2ds(e, t);
    if (0   == =  i.length) continue;
    if (s) {

        if (Math.abs(s.angle - n) > 1e-8) return
    } else s = {

    angle: n,
    xPt: i[0].point
}
}
}
if (!s) return;
const c = new r.Vector3(s.xPt.x, s.xPt.y, 0),
brepUtil = r.Matrix4.makeRotate(c, n.getNorm(), s.angle);
t.transform(brepUtil);
const d = r.Matrix3.makeRotate(s.xPt, s.angle);
for (const e of i) e.transform(d);
let coedge3d;
for (const e of continuous)
for (const t of i) {

    const n = e.getStartPt().subtracted(t.getStartPt());
    if (n.getSqLength() > 1e-16  &&  n.getSqLength() < 1e-8) {

        if (coedge3d  &&  !coedge3d.equals(n, 1e-6)) return;
        coedge3d = n
    }
}
coedge3d  &&  t.translate(new r.Vector3(coedge3d.x, coedge3d.y, 0))
}
constructor(e, t, n, continuous = !0, alg = !1) {

    this._edgeKnots = new Map, this._body1 = e, this._body2 = t, this._boolType = n, this._mergeFaceFlag = continuous, this._scale = alg ? 1024 : 1;
    const i = this._updateBodyTolerance();
    i  &&  i / 2 > r.Tolerance.LENGTH_EPS ? this._tol = new r.Tolerance(2 * i) : this._tol = r.Tolerance.DEFAULT
}
execute() {

    let e;
    this._validateInput(), this._rectifyInput();
    let t = 0,
    n = 0;
    const continuous = () => {

        if (0   == =  t) return !0;
        if (this._errorCode   == =  we.TolranceChange) return !0;
        if (this._scale < 10  &&  this._bodyBox1.getSize().getSqLength() < 1e6  &&  this._bodyBox2.getSize().getSqLength() < 1e6) return this._scale = 1024, !0;
        if (n < 1) {

            const e = [],
            t = 5 * this._tol.lengthEps;
            for (const n of this._body1.getEdges()) n.getCurve().isLine3d()  &&  n.getCurve().getRange().getLength() < t  &&  e.push(n);
            for (const n of this._body2.getEdges()) n.getCurve().isLine3d()  &&  n.getCurve().getRange().getLength() < t  &&  e.push(n);
            if (e.length > 0) {

                let t = e[0],
                continuous = t.getCurve().getRange().getLength();
                for (let n = 1; n < e.length; n++) {

                    const alg = e[n].getCurve().getRange().getLength();
                    continuous < alg  &&  (t = e[n], continuous = alg)
                }
            const alg = t.getCurve().getDirection(),
            r = t.getCurve().getRange().getLength();
            return this._body2.translate(alg.multiplied(5 * r)), n++, !0
        }
}
return t < 3  &&  (this._scale = 1, this._updateBooleanTolerance(5 * this._tol.lengthEps), !0)
};
let alg, i, s;
for (; continuous();) {

    i = this._body1.clone(), s = this._body2.clone(), this._bodyBox1 = new r.Box3, this._bodyBox2 = new r.Box3;
    try {

        e = this._core()
    } catch (e) {

    this._body1 = i, this._body2 = s, e instanceof Error  &&  (alg = e.message)
}
if (this._errorCode   == =  we.Success  ||  t > 4) break;
t++
}
if (this._errorCode  ! ==   we.Success) {

    i = this._body1.clone(), s = this._body2.clone();
    try {

        at(this._body1), at(this._body2), e = this._core()
    } catch (e) {

    this._body1 = i, this._body2 = s, e instanceof Error  &&  (alg = e.message)
}
}
if (this._errorCode   == =  we.Success) return e;
throw new Error(alg)
}
_core() {

    this._preprocess(), this._initial();
    const e = this._getIntersectFacesPairs();
    this._calcEdgeXEdges(), this._calcVertexKnots(), this._calcFaceXEdges(this._body1, this._body2, this._faceEdgeKnots1), this._calcFaceXEdges(this._body2, this._body1, this._faceEdgeKnots2), this._calcFaceXFaces(e);
    const t = this._splitEdges();
    this._dealVertexVertexOverlaps();
    const n = this._generateFace(t),
    continuous = this._generateBodys(n);
    for (const e of continuous) {

        if (this._scale > 10) {

            const t = 1 / this._scale;
            e.scale(t, r.Vector3.O());
            for (const t of e.getEdges()) t.tolerance  &&  t.updateTolerance()
        }
    if (e.updateTolerance(), e.tolerance  &&  e.tolerance > .1) throw r.MathError.warn(!1, `Boolean3d: 结果body容差太大（${
        e.tolerance
    }）！！！`), new Error("Boolean3d: 布尔运算结果不合法");
for (const t of e.getEdges()) e.replaceEdgeTag(t.tag, brepUtil.generateShortUUID());
for (const t of e.getVertexs()) e.replaceVertexTag(t.tag, brepUtil.generateShortUUID());
if (!e.isTopoValid()) throw new Error("Boolean3d: 布尔运算结果不合法");
diagnoseShell.validate(e)
}
const alg = {

    faceSources: n
};
return this._errorCode = we.Success, {

    bodies: continuous,
    facesMap: alg
}
}
_validateInput() {

    if (this._body1.getType()   == =  r.EN_GEO_ELEMENT_TYPE.EN_BREP_BODY) {

        if (!this._body1.isTopoValid()) throw new Error("Boolean3d：body1 is valid")
    } else if (!this._body1.isTopoValidBrepBody()) throw new Error("Boolean3d：body1 is valid");
if (this._body2.getType()   == =  r.EN_GEO_ELEMENT_TYPE.EN_BREP_BODY) {

    if (!this._body2.isTopoValid()) throw new Error("Boolean3d：body2 is valid")
} else if (!this._body1.isTopoValidBrepBody()) throw new Error("Boolean3d：body1 is valid")
}
_rectifyInput() {

    bodyUtil.unifyFaceDirectOutside(this._body1), bodyUtil.unifyFaceDirectOutside(this._body2), this._dealNonManifoldBodys()
}
_preprocess() {

    if (this._scale > 10) {

        this._body1.scale(this._scale, r.Vector3.O()), this._body2.scale(this._scale, r.Vector3.O());
        const e = this._updateBodyTolerance();
        e  &&  this._updateBooleanTolerance(2 * e)
    }
this._aligning(), this._dealDegenerateEdgesAndFaces(this._body1), this._dealDegenerateEdgesAndFaces(this._body2)
}
_initial() {

    this._errorCode = void 0, this._edgeEdgeKnots = [], this._faceEdgeKnots1 = [], this._faceEdgeKnots2 = [], this._faceFaceKnots = [], this._facePolyMap = new Map, this._overlapFacePairs = [], this._overlapEdgeFaces = [], this._overlapEdgeEdges = [], this._overlapVertexFaces = [], this._overlapVertexEdges = [], this._overlapVertexVertexs = [], this._edgeOriginTopoInfos = new Map, this._vertexOriginTopoInfos = new Map;
    for (const e of this._body1.getVertexs()) this._vertexOriginTopoInfos.set(e, {

        origFaces: e.getFaces(),
        origEdges: e.getEdges()
    });
for (const e of this._body2.getVertexs()) this._vertexOriginTopoInfos.set(e, {

    origFaces: e.getFaces(),
    origEdges: e.getEdges()
});
this._splitedEdgeInfos = new Map, this._colinearEdgeEdges = []
}
_updateBodyTolerance() {

    const e = [];
    for (const t of this._body1.getEdges()) t.updateTolerance(), t.tolerance  &&  e.push(t);
    this._body1.updateTolerance();
    const t = [];
    for (const e of this._body2.getEdges()) e.updateTolerance(), e.tolerance  &&  t.push(e);
    if (this._body2.updateTolerance(), this._body1.tolerance) {

        let t = 0,
        n = "Boolean3d: 输入body1数据存在容差！！";
        for (const continuous of e) continuous.getCurve().isNurbsCurve3d()  ||  (t = Math.max(t, continuous.tolerance), n  +=  `\nedge（tag：${
            continuous.tag
        }）存在tolerance（${
        continuous.tolerance
    }）！！！`);
t > r.Tolerance.LENGTH_EPS  &&  (console.error(n), r.Log.d(this._body1))
}
if (this._body2.tolerance) {

    let e = 0,
    n = "Boolean3d: 输入body2数据存在容差！！";
    for (const continuous of t) continuous.getCurve().isNurbsCurve3d()  ||  (e = Math.max(e, continuous.tolerance), n  +=  `\nedge（tag：${
        continuous.tag
    }）存在tolerance（${
    continuous.tolerance
}）！！！`);
e > r.Tolerance.LENGTH_EPS  &&  (console.error(n), r.Log.d(this._body2))
}
return this._body1.tolerance  &&  this._body2.tolerance ? Math.max(this._body1.tolerance, this._body2.tolerance) : this._body1.tolerance  ||  this._body2.tolerance
}
_updateBooleanTolerance(e) {

    e > this._tol.lengthEps  &&  (this._tol = new r.Tolerance(e))
}
_calcVertexKnots() {

    for (const e of this._body1.getVertexs())
    for (const t of this._body2.getVertexs())
    if (e.getPoint().equals(t.getPoint(), this._tol.lengthEps)) {

        const n = e.getFaces();
        for (const e of n) {

            const n = e.getSurface().getUVAt(t.getPoint());
            this._overlapVertexFaces.push({

                face: e,
                shellBuilder: t,
                surfaceUV: n
            })
    }
const continuous = t.getFaces();
for (const t of continuous) {

    const n = t.getSurface().getUVAt(e.getPoint());
    this._overlapVertexFaces.push({

        face: t,
        shellBuilder: e,
        surfaceUV: n
    })
}
const alg = {

    vt1: e,
    vt2: t
};
this._overlapVertexVertexs.push(alg)
}
const e = (e, t, n) => {

    const continuous = t.getShell()   == =  this._body1;
    for (const alg of e.getEdges()) {

        const r = continuous ? t : alg,
        i = continuous ? alg : t,
        s = this._overlapEdgeEdges.find((e => e.edge1   == =  r  &&  e.edge2   == =  i)),
        c = alg.getStartVertex()   == =  e ? alg.getCurve().getStartParam() : alg.getCurve().getEndParam(),
        brepUtil = {

            point: e.getPoint(),
            param1: continuous ? n : c,
            param2: continuous ? c : n,
            isOverlap: void 0  ! ==   s
        },
    d = {

        edge1: r,
        edge2: i,
        xPtInfo: brepUtil,
        newXVt: e
    };
this._addEdgeKnot(this._edgeKnots, alg, [], [d], [])
}
};
for (const t of this._body1.getEdges()) {

    const n = t.getCurve(),
    continuous = n.getRange();
    for (const alg of this._body2.getVertexs()) {

        if (alg.getPoint().equals(t.getStartVertex().getPoint(), this._tol.lengthEps)  ||  alg.getPoint().equals(t.getEndVertex().getPoint(), this._tol.lengthEps)) continue;
        const r = n.getParamAt(alg.getPoint());
        if (n.getPtAt(r).sqDistanceTo(alg.getPoint())  <=  this._tol.lengthEps2  &&  continuous.min < r  &&  r < continuous.max) {

            const n = {

                edge: t,
                curveT: r,
                shellBuilder: alg
            };
        this._overlapVertexEdges.push(n), this._addEdgeKnot(this._edgeKnots, t, [], [], [n]), e(alg, t, r);
        const continuous = t.getFaces();
        for (const e of continuous) {

            const t = e.getSurface().getUVAt(alg.getPoint());
            this._overlapVertexFaces.push({

                face: e,
                shellBuilder: alg,
                surfaceUV: t
            })
    }
}
}
}
for (const t of this._body2.getEdges()) {

    const n = t.getCurve(),
    continuous = n.getRange();
    for (const alg of this._body1.getVertexs()) {

        if (alg.getPoint().equals(t.getStartVertex().getPoint(), this._tol.lengthEps)  ||  alg.getPoint().equals(t.getEndVertex().getPoint(), this._tol.lengthEps)) continue;
        const r = n.getParamAt(alg.getPoint());
        if (n.getPtAt(r).sqDistanceTo(alg.getPoint())  <=  this._tol.lengthEps2  &&  continuous.min < r  &&  r < continuous.max) {

            const n = {

                edge: t,
                curveT: r,
                shellBuilder: alg
            };
        this._overlapVertexEdges.push(n), this._addEdgeKnot(this._edgeKnots, t, [], [], [n]), e(alg, t, r);
        const continuous = t.getFaces();
        for (const e of continuous) {

            const t = e.getSurface().getUVAt(alg.getPoint());
            this._overlapVertexFaces.push({

                face: e,
                shellBuilder: alg,
                surfaceUV: t
            })
    }
}
}
}
for (const e of this._body1.getFaces()) {

    const t = e.calcPolygon(),
    n = e.getSurface();
    this._facePolyMap.set(e, t);
    for (const continuous of this._body2.getVertexs()) {

        const alg = this._overlapVertexFaces.find((t => t.shellBuilder   == =  continuous  &&  t.face   == =  e));
        if (alg) continue;
        let i = !1;
        for (const t of this._overlapFacePairs)
        if (t.face1   == =  e  &&  t.face2.getVertexes().find((e => e   == =  continuous))) {

            i = !0;
            break
        }
    const s = n.getUVAt(continuous.getPoint()),
    c = n.getPtAt(s).sqDistanceTo(continuous.getPoint());
    if (i  ||  c < this._tol.lengthEps2) {

        if (c > this._tol.lengthEps2) throw this._updateBooleanTolerance(2 * Math.sqrt(c)), this._errorCode = we.TolranceChange, new Error("Boolean3d: TolranceChange");
        r.MathAlg.PositionJudge.ptToPolygon(new r.Vector2(s), t, this._tol.lengthEps)  ! ==   r.MathAlg.PtLoopPositonType.OUT  &&  this._overlapVertexFaces.push({

            face: e,
            shellBuilder: continuous,
            surfaceUV: s
        })
}
}
}
for (const e of this._body2.getFaces()) {

    const t = e.calcPolygon(),
    n = e.getSurface();
    this._facePolyMap.set(e, t);
    for (const continuous of this._body1.getVertexs()) {

        const alg = this._overlapVertexFaces.find((t => t.shellBuilder   == =  continuous  &&  t.face   == =  e));
        if (alg) continue;
        let i = !1;
        for (const t of this._overlapFacePairs)
        if (t.face2   == =  e  &&  t.face1.getVertexes().find((e => e   == =  continuous))) {

            i = !0;
            break
        }
    const s = n.getUVAt(continuous.getPoint()),
    c = n.getPtAt(s).sqDistanceTo(continuous.getPoint());
    if (i  ||  c < this._tol.lengthEps2) {

        if (c > this._tol.lengthEps2) throw this._updateBooleanTolerance(2 * Math.sqrt(c)), this._errorCode = we.TolranceChange, new Error("Boolean3d: TolranceChange");
        r.MathAlg.PositionJudge.ptToPolygon(new r.Vector2(s), t, this._tol.lengthEps)  ! ==   r.MathAlg.PtLoopPositonType.OUT  &&  this._overlapVertexFaces.push({

            face: e,
            shellBuilder: continuous,
            surfaceUV: s
        })
}
}
}
}
_calcEdgeXEdges() {

    for (const e of this._body1.getEdges()) {

        const t = e.getCurve();
        if (!(e.isDegenerate()  ||  e.getStartVertex()   == =  e.getEndVertex()  &&  t.getRange().getLength() < r.Tolerance.CALCULATE_EPS))
        for (const n of this._body2.getEdges()) {

            const continuous = n.getCurve();
            if (n.isDegenerate()  ||  n.getStartVertex()   == =  n.getEndVertex()  &&  continuous.getRange().getLength() < r.Tolerance.CALCULATE_EPS) continue;
            const alg = r.MathAlg.CalculateIntersect.curve3ds(t, continuous, this._tol);
            this._generateEdgeEdgeOverlaps(e, n, alg);
            const i = this._tol.lengthEps;
            for (const s of alg) {

                if (s.isOverlap) continue;
                if (s.point.equals(e.getStartVertex().getPoint(), i)  ||  s.point.equals(e.getEndVertex().getPoint(), i)  ||  s.point.equals(n.getStartVertex().getPoint(), i)  ||  s.point.equals(n.getEndVertex().getPoint(), i)) {

                    if (r.MathAlg.CalculateOverlap.curve3dsColinear(t, continuous, this._tol)) {

                        const t = s.point.equals(e.getStartVertex().getPoint(), i) ? e.getStartVertex() : e.getEndVertex(),
                        continuous = s.point.equals(n.getStartVertex().getPoint(), i) ? n.getStartVertex() : n.getEndVertex(),
                        alg = {

                            edge1: e,
                            edge2: n,
                            xPtInfo: s,
                            vt1: t,
                            vt2: continuous
                        };
                    this._colinearEdgeEdges.push(alg)
                }
            continue
        }
    if (t.isLine3d()  &&  continuous.isLine3d()) {

        if (t.containsPoint(n.getStartVertex().getPoint(), i)  ||  t.containsPoint(n.getStartVertex().getPoint(), i)  ||  continuous.containsPoint(e.getStartVertex().getPoint(), i)  ||  continuous.containsPoint(e.getStartVertex().getPoint(), i)) continue
    } else if (e.getCurve().getRange().containsPointAtStartOrEnd(s.param1, i)  ||  n.getCurve().getRange().containsPointAtStartOrEnd(s.param2, i)) {

    const t = e.getCurve().getTangentAt(s.param1),
    continuous = n.getCurve().getTangentAt(s.param2);
    if (t.isParallel(continuous, i)) continue
}
const alg = {

    edge1: e,
    edge2: n,
    xPtInfo: s,
    newXVt: new vertex(s.point)
};
this._edgeEdgeKnots.push(alg), this._addEdgeKnot(this._edgeKnots, e, [], [alg], []), this._addEdgeKnot(this._edgeKnots, n, [], [alg], [])
}
}
}
}
_calcFaceXEdges(e, t, n) {

    for (const continuous of e.getFaces()) {

        let e = this._facePolyMap.get(continuous);
        e  ||  (e = continuous.calcPolygon());
        for (const alg of t.getEdges()) {

            if (alg.isDegenerate()  ||  alg.getStartVertex()   == =  alg.getEndVertex()  &&  alg.getCurve().getRange().getLength() < r.Tolerance.CALCULATE_EPS) continue;
            let t = !1;
            for (const e of this._overlapFacePairs) {

                if (e.face1   == =  continuous  &&  e.face2.getEdges().find((e => e   == =  alg))) {

                    t = !0;
                    break
                }
            if (e.face2   == =  continuous  &&  e.face1.getEdges().find((e => e   == =  alg))) {

                t = !0;
                break
            }
    }
const i = alg.getCurve().isNurbsCurve3d()  ||  continuous.getSurface().isNurbsSurface() ? new r.Tolerance(10 * this._tol.lengthEps) : this._tol;
if (t  ||  (t = r.MathAlg.CalculateOverlap.isCurveSurfaceOverlap(alg.getCurve(), continuous.getSurface(), i)), t) {

    this._generateEdgeFaceOverlaps(alg, continuous, e);
    continue
}
const s = this._overlapVertexFaces.find((e => e.face   == =  continuous  &&  (e.shellBuilder   == =  alg.getStartVertex()  ||  e.shellBuilder   == =  alg.getEndVertex())));
if (s  &&  alg.getCurve().isLine3d()  &&  continuous.getSurface().isPlane()) continue;
const c = r.MathAlg.Intersect.curveSurfaceAll(alg.getCurve(), continuous.getSurface(), i),
brepUtil = i.lengthEps;
for (const t of c) {

    if (t.point.equals(alg.getStartVertex().getPoint(), brepUtil)) continue;
    if (t.point.equals(alg.getEndVertex().getPoint(), brepUtil)) continue;
    if (alg.getCurve().getRange().containsPointAtStartOrEnd(t.curveT, brepUtil)) {

        const e = alg.getCurve().getTangentAt(t.curveT);
        if (continuous.getSurface().getNormAt(t.surfaceUV).isPerpendicular(e, brepUtil)) continue
    }
const s = continuous.getVertexes(),
c = this._overlapVertexEdges.find((e => e.edge   == =  alg  &&  s.find((t => t   == =  e.shellBuilder))));
if (c) continue;
const d = [alg.getStartVertex(), alg.getEndVertex()];
let coedge3d;
if (coedge3d = continuous.getShell()   == =  this._body1 ? this._overlapVertexVertexs.find((e => s.find((t => t   == =  e.vt1))  &&  d.find((t => t   == =  e.vt2)))) : this._overlapVertexVertexs.find((e => s.find((t => t   == =  e.vt2))  &&  d.find((t => t   == =  e.vt1)))), coedge3d) continue;
if (r.MathAlg.PositionJudge.ptToPolygon(new r.Vector2(t.surfaceUV), e, i.lengthEps)   == =  r.MathAlg.PtLoopPositonType.OUT) continue;
const wire = {

    face: continuous,
    edge: alg,
    xPtInfo: t
};
this._addEdgeFaceKnotToSet(wire, n)
}
}
}
}
_calcFaceXFaces(e) {

    for (const t of e) {

        const e = t.face1,
        n = t.face2,
        continuous = new Set(e.getEdges()),
        alg = new Set(n.getEdges()),
        r = [],
        i = this._faceEdgeKnots1.filter((t => t.face   == =  e));
        if (i.length > 0) {

            const e = i.filter((e => alg.has(e.edge)));
            r.push(...e)
        }
    const s = this._faceEdgeKnots2.filter((e => e.face   == =  n));
    if (s.length > 0) {

        const e = s.filter((e => continuous.has(e.edge)));
        r.push(...e)
    }
const c = [],
brepUtil = this._overlapVertexFaces.filter((t => t.face   == =  e));
if (brepUtil.length > 0) {

    const e = n.getVertexes(),
    t = brepUtil.filter((t => e.find((e => e   == =  t.shellBuilder))));
    c.push(...t)
}
const d = this._overlapVertexFaces.filter((e => e.face   == =  n));
if (d.length > 0) {

    const t = e.getVertexes(),
    n = d.filter((e => t.find((t => t   == =  e.shellBuilder))));
    c.push(...n)
}
const coedge3d = this._edgeEdgeKnots.filter((e => continuous.has(e.edge1)  &&  alg.has(e.edge2)));
if (0   == =  r.length  &&  0   == =  c.length  &&  0   == =  coedge3d.length  &&  (e.getSurface().isPlane()  &&  n.getSurface().isRuled()  ||  e.getSurface().isRuled()  &&  n.getSurface().isPlane())) continue;
const wire = {

    facePair: t,
    faceEdgeKnots: r,
    faceVtKnots: c,
    edgeEdgeKnots: coedge3d
};
if (t.isOverlap) {

    this._faceFaceKnots.push(wire);
    continue
}
const vertex = this._calcFaceXFace(e, n, wire);
wire.newEdges = vertex, vertex.length > 0  &&  this._faceFaceKnots.push(wire)
}
}
_calcFaceXFace(e, t, n) {

    const continuous = [],
    alg = new Set;
    for (const e of n.faceVtKnots)
    if (alg.size > 0  &&  this._overlapVertexVertexs.length > 0) {

        const t = this._overlapVertexVertexs.find((t => t.vt1   == =  e.shellBuilder  ||  t.vt2   == =  e.shellBuilder));
        if (t  &&  (alg.has(t.vt1)  ||  alg.has(t.vt2))) continue;
        alg.add(e.shellBuilder)
    } else alg.add(e.shellBuilder);
for (const e of n.edgeEdgeKnots) alg.add(e.newXVt);
for (const e of n.faceEdgeKnots) {

    const t = e.xPtInfo.point;
    e.newXVt  ||  (e.newXVt = new vertex(t)), alg.add(e.newXVt)
}
const i = (n, continuous) => {

    if (continuous.isLine3d()) return !1;
    const alg = e.getSurface(),
    r = t.getSurface();
    if (alg.isPlane()  ||  r.isPlane()) return !1;
    const i = alg.getNormAtPoint(n.getPoint()),
    s = r.getNormAtPoint(n.getPoint());
    return !!i.isParallel(s, this._tol.angleEps)
},
s = (n, continuous) => {

    const alg = continuous.getPoint(),
    i = n.getParamAt(alg),
    s = n.getTangentAt(i),
    c = e.getSurface().getNormAtPoint(alg).cross(s),
    brepUtil = r.MathAlg.CalculateIntersect.surfacesNearPoint(e.getSurface(), t.getSurface(), alg, c, this._tol, !0);
    if (void 0   == =  brepUtil) return;
    const d = brepUtil.getRange(),
    coedge3d = brepUtil.getPtAt(0),
    wire = brepUtil.getPtAt(.25 * d.min + .75 * d.max),
    vertex = brepUtil.getPtAt(.75 * d.min + .25 * d.max);
    if (n.containsPoint(coedge3d, .1)  &&  n.containsPoint(wire, .1)  &&  n.containsPoint(vertex, .1)) {

        const continuous = s.reversed(),
        i = r.MathAlg.CalculateIntersect.surfacesNearPoint(e.getSurface(), t.getSurface(), alg, continuous, this._tol, !0);
        if (void 0   == =  i) return;
        const c = i.getRange(),
        brepUtil = i.getPtAt(0),
        d = i.getPtAt(.25 * c.min + .75 * c.max),
        coedge3d = i.getPtAt(.75 * c.min + .25 * c.max);
        if (n.containsPoint(brepUtil, .1)  &&  n.containsPoint(d, .1)  &&  n.containsPoint(coedge3d, .1)) return;
        return i
    }
return brepUtil
},
c = (e, t, n) => {

    const continuous = n.find((e => e.xCurve   == =  t));
    continuous ? continuous.xVts.add(e) : n.push({

        xCurve: t,
        xVts: new Set([e])
    })
},
brepUtil = (e, t, n, continuous) => {

    for (const alg of t)
    if (!alg.used  &&  e.containsPoint(alg.shellBuilder.getPoint(), .01)) {

        if (c(alg.shellBuilder, e, n), i(alg.shellBuilder, e)) {

            const t = s(e, alg.shellBuilder);
            t  &&  (continuous.push(t), c(alg.shellBuilder, t, n))
        }
    alg.used = !0
}
};
if (alg.size > 0) {

    const n = [],
    d = [];
    for (const e of alg) d.push({

        shellBuilder: e,
        used: !1
    });
for (const continuous of d) {

    if (continuous.used) continue;
    continuous.used = !0;
    const alg = continuous.shellBuilder.getPoint();
    let coedge3d;
    for (const n of this._overlapEdgeFaces)
    if (n.face   == =  e  &&  n.edgeFaces.find((e => e   == =  t))  ||  n.face   == =  t  &&  n.edgeFaces.find((t => t   == =  e))) {

        const e = n.edge.getCurve().clone(),
        t = e.getRange();
        if (t instanceof r.PeriodInterval ? e.setRange(0, t.period) : e.setRange(e.getDomain().min, e.getDomain().max), e.containsPoint(alg, .01)) {

            coedge3d = e;
            break
        }
}
for (const n of this._overlapEdgeEdges)
if (n.edge1Faces.find((t => t   == =  e))  &&  n.edge2Faces.find((e => e   == =  t))) {

    const e = n.edge1.getCurve().clone(),
    t = e.getRange();
    if (t instanceof r.PeriodInterval ? e.setRange(0, t.period) : e.setRange(e.getDomain().min, e.getDomain().max), e.containsPoint(alg, .01)) {

        coedge3d = e;
        break
    }
}
if (coedge3d  ||  (coedge3d = r.MathAlg.CalculateIntersect.surfacesNearPoint(e.getSurface(), t.getSurface(), alg, void 0, this._tol, !0)), void 0   == =  coedge3d) {

    const n = e.getSurface(),
    continuous = t.getSurface(),
    r = n.getSingularPoints().find((e => e.equals(alg, this._tol.lengthEps))),
    i = continuous.getSingularPoints().find((e => e.equals(alg, this._tol.lengthEps)));
    if (r  ||  i) continue;
    const s = n.getNormAt(n.getUVAt(alg)),
    c = continuous.getNormAt(continuous.getUVAt(alg));
    if (n.isSphere()  ||  continuous.isSphere()) {

        if (s.isParallel(c, this._tol.edgeLengthEps)) continue
    } else if (s.isOpposite(c, this._tol.edgeLengthEps)) continue;
throw new Error("Boolean3d：曲面曲面计算交线失败")
}
c(continuous.shellBuilder, coedge3d, n);
const wire = [coedge3d];
if (i(continuous.shellBuilder, coedge3d)) {

    const e = s(coedge3d, continuous.shellBuilder);
    e  &&  (wire.push(e), c(continuous.shellBuilder, e, n))
}
for (const e of wire) brepUtil(e, d, n, wire)
}
for (let e = 0; e < n.length; e++) {

    const t = n[e];
    for (let continuous = e + 1; continuous < n.length; continuous++) {

        const e = n[continuous],
        alg = t.xCurve.isNurbsCurve3d()  ||  e.xCurve.isNurbsCurve3d() ? new r.Tolerance(this._tol.edgeLengthEps) : this._tol,
        i = r.MathAlg.CalculateIntersect.curve3ds(t.xCurve, e.xCurve, alg);
        for (const continuous of i) {

            let alg;
            t.hasSingularPt = !0, e.hasSingularPt = !0;
            for (const e of d)
            if (e.shellBuilder.getPoint().equals(continuous.point, this._tol.edgeLengthEps)) {

                alg = e.shellBuilder;
                break
            }
        if (alg) c(alg, t.xCurve, n), c(alg, e.xCurve, n);
        else {

            const alg = new vertex(continuous.point);
            c(alg, t.xCurve, n), c(alg, e.xCurve, n)
        }
}
}
}
for (const alg of n) {

    const n = this._createEdgeForXCurve(alg, e, t);
    continuous.push(...n)
}
} else {

const n = (this._facePolyMap.get(e)  ||  e.calcPolygon()).getBoundingBox(),
alg = e.getSurface().getDomainU();
alg.min = Math.max(n.min.x, alg.min), alg.max = Math.min(n.max.x, alg.max);
const i = e.getSurface().getDomainV();
i.min = Math.max(n.min.y, i.min), i.max = Math.min(n.max.y, i.max);
const s = (this._facePolyMap.get(t)  ||  t.calcPolygon()).getBoundingBox(),
c = t.getSurface().getDomainU();
c.min = Math.max(s.min.x, c.min), c.max = Math.min(s.max.x, c.max);
const brepUtil = t.getSurface().getDomainV();
brepUtil.min = Math.max(s.min.y, brepUtil.min), brepUtil.max = Math.min(s.max.y, brepUtil.max);
const d = r.MathAlg.CalculateIntersect.surfacesSimplified(e.getSurface(), t.getSurface(), alg, i, c, brepUtil, this._tol, !0, !0);
if (0   == =  d.length) return [];
if (d.length > 1) {

    let e = !0;
    for (const t of d) t.isLine3d()  ||  (e = !1);
    if (e) return []
}
let coedge3d = this._facePolyMap.get(e);
void 0   == =  coedge3d  &&  (coedge3d = e.calcPolygon());
let wire = this._facePolyMap.get(t);
void 0   == =  wire  &&  (wire = e.calcPolygon());
const shell = n => {

    const continuous = n.getStartPt(),
    alg = e.getSurface().getUVAt(continuous);
    if (r.MathAlg.PositionJudge.ptToPolygon(alg, coedge3d)   == =  r.MathAlg.PtLoopPositonType.OUT) return !1;
    const i = t.getSurface().getUVAt(continuous);
    return r.MathAlg.PositionJudge.ptToPolygon(i, wire)  ! ==   r.MathAlg.PtLoopPositonType.OUT
};
for (const n of d) {

    if (!n  ||  !n.getStartPt().equals(n.getEndPt())) {

        if (!shell(n)) continue;
        throw new Error("Boolean3d：计算周期交线错误")
    }
if (!shell(n)) return [];
this._adjustDirOfXCurve(n, e, t);
const alg = new vertex(n.getStartPt()),
r = new edge(n, alg, alg);
continuous.push(r)
}
}
return continuous
}
_splitEdges() {

    const e = new Map;
    this._dealOverlapEdgeEdges(e, this._splitedEdgeInfos), this._dealOverlapEdgeFaces(e, this._splitedEdgeInfos);
    for (const e of this._edgeKnots) {

        const t = e[0];
        if (t.getShell()   == =  this._body1) {

            if (this._splitedEdgeInfos.has(t)) continue;
            this._splitedEdgeInfos.set(t, t.getCurve().clone());
            const {

                edge1FaceKnots: e,
                edge1EdgeKnots: n,
                edge1OverlapVtKnots: continuous
            } = this._getAllKnotsForBody1Edge(t), alg = this._boolType  ! ==   r.MathAlg.BoolType.intersect, i = this._splitEdge(t, e, n, continuous, alg);
        if (1   == =  i.length) continue;
        const s = t.getCoedge3ds();
        for (const e of i)
        for (const t of s) {

            const n = new coedge3d(e, t.getSameDirWithEdge()),
            continuous = t.getWire(),
            alg = t.getIndexInWire(),
            r = t.getSameDirWithEdge() ? alg : alg + 1;
            continuous.insertCoedge3d(r, n)
        }
    const [c, brepUtil] = Te(t), d = c.getFace(), wire = brepUtil.getFace();
    this._edgeOriginTopoInfos.set(t, {

        leftCoedge: c,
        rightCoedge: brepUtil,
        leftFace: d,
        rightFace: wire
    }), this._deleteEdgeCoedges(t), this._body1.deleteEdge(t)
} else if (t.getShell()   == =  this._body2) {

if (this._splitedEdgeInfos.has(t)) continue;
this._splitedEdgeInfos.set(t, t.getCurve().clone());
const {

    edge2FaceKnots: e,
    edge2EdgeKnots: n,
    edge2OverlapVtKnots: continuous
} = this._getAllKnotsForBody2Edge(t), alg = this._boolType   == =  r.MathAlg.BoolType.union, i = this._splitEdge(t, e, n, continuous, alg);
if (1   == =  i.length) continue;
const s = t.getCoedge3ds();
for (const e of i)
for (const t of s) {

    const n = new coedge3d(e, t.getSameDirWithEdge()),
    continuous = t.getWire(),
    alg = t.getIndexInWire(),
    r = t.getSameDirWithEdge() ? alg : alg + 1;
    continuous.insertCoedge3d(r, n)
}
const [c, brepUtil] = Te(t), d = c.getFace(), wire = brepUtil.getFace();
this._edgeOriginTopoInfos.set(t, {

    leftCoedge: c,
    rightCoedge: brepUtil,
    leftFace: d,
    rightFace: wire
}), this._deleteEdgeCoedges(t), this._body2.deleteEdge(t)
}
}
for (const e of this._colinearEdgeEdges) {

    const t = e.edge1,
    n = e.vt1,
    continuous = e.edge2,
    alg = e.vt2;
    if (!this._splitedEdgeInfos.has(t)) {

        const continuous = this._curveVertex(t, e.xPtInfo.param1, alg);
        if (this._boolType   == =  r.MathAlg.BoolType.intersect) {

            if (t.getStartVertex()   == =  n  &&  1   == =  continuous.next  ||  t.getEndVertex()   == =  n  &&  1   == =  continuous.prev) {

                const e = t.getCoedge3ds();
                for (const t of e) {

                    const e = t.getWire();
                    e  &&  e.deleteCoedge3d(t)
                }
        }
} else if (t.getStartVertex()   == =  n  &&  -1   == =  continuous.next  ||  t.getEndVertex()   == =  n  &&  -1   == =  continuous.prev) {

const e = t.getCoedge3ds();
for (const t of e) {

    const e = t.getWire();
    e  &&  e.deleteCoedge3d(t)
}
}
}
if (!this._splitedEdgeInfos.has(continuous)) {

    const t = this._curveVertex(continuous, e.xPtInfo.param2, n);
    if (this._boolType   == =  r.MathAlg.BoolType.union) {

        if (continuous.getStartVertex()   == =  alg  &&  -1   == =  t.next  ||  continuous.getEndVertex()   == =  alg  &&  -1   == =  t.prev) {

            const e = continuous.getCoedge3ds();
            for (const t of e) {

                const e = t.getWire();
                e  &&  e.deleteCoedge3d(t)
            }
    }
} else if (continuous.getStartVertex()   == =  alg  &&  1   == =  t.next  ||  continuous.getEndVertex()   == =  alg  &&  1   == =  t.prev) {

const e = continuous.getCoedge3ds();
for (const t of e) {

    const e = t.getWire();
    e  &&  e.deleteCoedge3d(t)
}
}
}
}
return e
}
_generateFace(e) {

    const t = new Map,
    n = new Set,
    continuous = new Set;
    for (const t of e) t[0].getShell()   == =  this._body1 ? n.add(t[0]) : t[0].getShell()   == =  this._body2  &&  continuous.add(t[0]);
    const alg = new Map,
    i = [];
    for (const r of this._faceFaceKnots) r.facePair.isOverlap ? this._generateOverlapFaces(r, e, alg, t, i) : (n.add(r.facePair.face1), continuous.add(r.facePair.face2));
    for (const e of this._faceFaceKnots) e.facePair.isOverlap  &&  (n.delete(e.facePair.face1), continuous.delete(e.facePair.face2));
    for (const continuous of n) {

        const n = this._findBody1FaceAllNewXCoedges(continuous, alg),
        r = e.get(continuous);
        r  &&  n.push(...r);
        const i = this._updateFace(continuous, n);
        for (const e of i) t.set(e, [continuous])
    }
for (const n of continuous) {

    const continuous = this._findBody2FaceAllNewXCoedges(n, alg),
    i = e.get(n);
    i  &&  continuous.push(...i);
    const s = this._updateFace(n, continuous);
    for (const e of s) this._boolType   == =  r.MathAlg.BoolType.difference  &&  e.reverse(), t.set(e, [n])
}
return t
}
_generateBodys(e) {

    var t, n;
    const continuous = [];
    for (const t of e) continuous.push(t[0]);
    if (0   == =  continuous.length) {

        const t = this._dealNoIntersectCase();
        for (const n of t)
        for (const t of n.getFaces()) void 0   == =  e.get(t)  &&  e.set(t, [t]);
        return t
    }
this._nonManifoldEdgeMap  &&  this._mergeNonManifoldEdges();
const alg = [];
for (; continuous.length > 0;) {

    const e = continuous[0];
    continuous.splice(0, 1);
    const i = new Set;
    i.add(e);
    const s = e.getEdges();
    for (const e of s) {

        const t = [],
        n = e.getCoedge3ds();
        for (let continuous = 0; continuous < n.length; continuous++) {

            const alg = n[continuous].getFace();
            alg ? t.push(alg) : (e.deleteCoedge3d(n[continuous]), continuous--)
        }
    for (const e of t) {

        if (i.has(e)) continue;
        i.add(e);
        const t = continuous.findIndex((t => t   == =  e));
        - 1  ! ==   t  &&  continuous.splice(t, 1);
        const n = e.getEdges();
        for (const e of n) s.find((t => t   == =  e))  ||  s.push(e);
        if (s.length > 1e5) throw new Error("Boolean3d：body搜索死循环")
    }
}
const c = new brepBody;
if (this._boolType   == =  r.MathAlg.BoolType.difference)
for (const e of i) e.getParent()   == =  this._body2  &&  e.reverse(), null   == =  (t = e.getShell())  ||  void 0   == =  t  ||  t.deleteFace(e), c.addFace(e);
else
for (const e of i) null   == =  (n = e.getShell())  ||  void 0   == =  n  ||  n.deleteFace(e), c.addFace(e);
for (const e of s) {

    e.updateTolerance();
    const t = e.tolerance;
    if (t  &&  t > this._tol.lengthEps)
    if (e.getCurve().isNurbsCurve3d()  &&  t < .001) r.MathError.warn(`Boolean3d: 布尔运算产生了容差（Nurbs曲线：${
        t
    }）！！！`);
else {

    const e = `Boolean3d: 布尔运算产生了容差（${
        t
    }）！！！！`;
t > .001 ? console.warn(e) : t > 1e-5 ? r.MathError.warn(e) : r.MathError.mutedWarn(e)
}
const n = e.getShell();
n  &&  (n.deleteEdge(e), n.deleteVertex(e.getStartVertex()), n.deleteVertex(e.getEndVertex())), e.tag = brepUtil.generateShortUUID(), c.addEdge(e), c.addVertex(e.getStartVertex()), c.addVertex(e.getEndVertex())
}
this._postProcess(c);
for (const e of c.getEdges()) {

    const t = e.getCurve();
    if (t instanceof r.IntersectCurve3d) {

        const n = t.toSimpleCurve3d();
        e.setCurve(n)
    }
}
c.getFaces().length > 0  &&  alg.push(c)
}
const i = e => {

    for (const t of e.getVertexs())
    for (const n of t.getEdges()) {

        const t = n.getShell();
        if (t  ! ==   e  &&  alg.find((e => e   == =  t))) return n
    }
};
if (alg.length > 1)
for (const e of alg) {

    const t = i(e);
    if (t) {

        const n = t.getShell();
        for (const t of n.getFaces()) e.addFace(t);
        for (const t of n.getEdges()) e.addEdge(t);
        for (const t of n.getVertexs()) e.addVertex(t);
        const continuous = alg.findIndex((e => e   == =  n));
        alg.splice(continuous, 1)
    }
}
for (const t of alg)
for (const n of t.getFaces()) void 0   == =  e.get(n)  &&  e.set(n, [n]);
for (const e of this._body1.getEdges()) e.dispose();
for (const e of this._body1.getFaces()) e.dispose();
for (const e of this._body2.getEdges()) e.dispose();
for (const e of this._body2.getFaces()) e.dispose();
return alg
}
_findBody1FaceAllNewXCoedges(e, t) {

    const n = t.get(e);
    if (void 0  ! ==   n) return n;
    const continuous = this._faceFaceKnots.filter((t => t.facePair.face1   == =  e)),
    alg = [],
    i = e.getSameDirWithSurface();
    for (const t of continuous) {

        if (t.facePair.isOverlap) continue;
        const n = t.facePair.face2;
        for (const continuous of t.newEdges) {

            const t = ke.FaceFace(e, n, continuous.getCurve());
            if (this._boolType   == =  r.MathAlg.BoolType.intersect) {

                if (t   == =  xe.IN) continue;
                if (t   == =  xe.OUT) {

                    ke.FaceFace(n, e, continuous.getCurve())   == =  xe.IN  &&  (alg.push(new coedge3d(continuous, i)), alg.push(new coedge3d(continuous, !i)))
                } else alg.push(new coedge3d(continuous, i))
        } else if (t   == =  xe.IN) this._boolType   == =  r.MathAlg.BoolType.difference  &&  (alg.push(new coedge3d(continuous, i)), alg.push(new coedge3d(continuous, !i)));
    else {

        if (t   == =  xe.OUT) {

            ke.FaceFace(n, e, continuous.getCurve())   == =  xe.OUT  &&  (alg.push(new coedge3d(continuous, i)), alg.push(new coedge3d(continuous, !i)));
            continue
        }
    alg.push(new coedge3d(continuous, !i))
}
}
}
return t.set(e, alg), alg
}
_findBody2FaceAllNewXCoedges(e, t) {

    const n = t.get(e);
    if (void 0  ! ==   n) return n;
    const continuous = this._faceFaceKnots.filter((t => t.facePair.face2   == =  e)),
    alg = [],
    i = e.getSameDirWithSurface();
    for (const t of continuous) {

        if (t.facePair.isOverlap) continue;
        const n = t.facePair.face1;
        for (const continuous of t.newEdges) {

            const t = ke.FaceFace(e, n, continuous.getCurve());
            if (this._boolType   == =  r.MathAlg.BoolType.union)
            if (t   == =  xe.IN);
            else {

                if (t   == =  xe.OUT) {

                    ke.FaceFace(n, e, continuous.getCurve())   == =  xe.OUT  &&  (alg.push(new coedge3d(continuous, i)), alg.push(new coedge3d(continuous, !i)));
                    continue
                }
            alg.push(new coedge3d(continuous, i))
        }
    else {

        if (t   == =  xe.IN) continue;
        if (t   == =  xe.OUT) {

            ke.FaceFace(n, e, continuous.getCurve())   == =  xe.IN  &&  (alg.push(new coedge3d(continuous, i)), alg.push(new coedge3d(continuous, !i)))
        } else alg.push(new coedge3d(continuous, !i))
}
}
}
return t.set(e, alg), alg
}
_updateFace(e, t) {

    if (0   == =  t.length) return [];
    const n = e.getCoedge3ds(),
    continuous = Ne(e.getSurface(), t, n),
    alg = this._dealFaceCompletedWires(e);
    continuous.push(...alg);
    return this._newFacesFromWires(e.getSurface().clone(), e.getSameDirWithSurface(), continuous)
}
_getNonOverlapVertex(e) {

    const t = 0   == =  e ? this._body1.getVertexs() : this._body2.getVertexs(),
    n = new Set;
    for (const t of this._overlapFacePairs) {

        (0   == =  e ? t.face1.getVertexes() : t.face2.getVertexes()).map((e => n.add(e)))
    }
for (const t of this._overlapEdgeEdges) 0   == =  e ? (n.add(t.edge1.getStartVertex()), n.add(t.edge1.getEndVertex())) : (n.add(t.edge2.getStartVertex()), n.add(t.edge2.getEndVertex()));
for (const e of this._overlapVertexFaces)(e.face.getShell()   == =  this._body2  ||  e.face.getShell()   == =  this._body1)  &&  n.add(e.shellBuilder);
for (const e of t)
if (!n.has(e)) return e.getPoint();
const continuous = 0   == =  e ? this._body1 : this._body2;
for (const e of continuous.getFaces()) {

    if (this._overlapFacePairs.find((t => t.face1   == =  e))) continue;
    let t = this._facePolyMap.get(e);
    void 0   == =  t  &&  (t = e.calcPolygon());
    const n = this._getPolygonInnerPt(t);
    return e.getSurface().getPtAt(n)
}
const alg = continuous.getFaces()[0];
let r = this._facePolyMap.get(alg);
void 0   == =  r  &&  (r = alg.calcPolygon());
const i = this._getPolygonInnerPt(r),
s = alg.getNormAt(i);
return alg.getSurface().getPtAt(i).added(s.multiplied(-.1))
}
_getPolygonInnerPt(e) {

    const t = e.getAllCurves()[0],
    n = t.getMidPt(),
    continuous = t.getMidTangent(),
    alg = new r.Vector2(-continuous.y, continuous.x),
    i = e.getBoundingBox(),
    s = Math.min(i.getSize().x, i.getSize().y);
    return n.added(alg.multiplied(.1 * s))
}
_dealNoIntersectCase() {

    if (this._overlapEdgeFaces.length > 0  ||  this._overlapEdgeEdges.length > 0) {

        const e = this._BodyBodyPosition();
        return this._boolType   == =  r.MathAlg.BoolType.intersect ? e   == =  brepBodyPositionType.INSIDE  ||  e   == =  brepBodyPositionType.EQUAL ? [this._body1] : e   == =  brepBodyPositionType.CONTAIN ? [this._body2] : [] : this._boolType   == =  r.MathAlg.BoolType.union ? e   == =  brepBodyPositionType.INSIDE ? [this._body2] : e   == =  brepBodyPositionType.CONTAIN  ||  e   == =  brepBodyPositionType.EQUAL ? [this._body1] : [this._body1, this._body2] : e   == =  brepBodyPositionType.INSIDE  ||  e   == =  brepBodyPositionType.EQUAL ? [] : e   == =  brepBodyPositionType.CONTAIN ? [this._body1, this._body2] : [this._body1]
    }
const e = this._getNonOverlapVertex(0);
if (void 0  ! ==   e) {

    const t = brepPositionJudge.pointBrepBodyPositionJudge(e, this._body2, this._tol.lengthEps);
    if (t   == =  pointBodyPositionType.INSIDE) {

        if (this._boolType   == =  r.MathAlg.BoolType.intersect) return [this._body1];
        if (this._boolType   == =  r.MathAlg.BoolType.union) return [this._body2];
        if (this._boolType   == =  r.MathAlg.BoolType.difference) return []
    } else if (t   == =  pointBodyPositionType.OUTSIDE) {

    const e = this._getNonOverlapVertex(1);
    if (!e) throw new Error("Boolean3d: 无交的两个body位置关系判断时错误");
    const t = brepPositionJudge.pointBrepBodyPositionJudge(e, this._body1, this._tol.lengthEps);
    if (this._boolType   == =  r.MathAlg.BoolType.intersect) return t   == =  pointBodyPositionType.OUTSIDE ? [] : [this._body2];
    if (this._boolType   == =  r.MathAlg.BoolType.union) return t   == =  pointBodyPositionType.INSIDE ? [this._body1] : [this._body1, this._body2];
    if (this._boolType   == =  r.MathAlg.BoolType.difference) {

        if (t   == =  pointBodyPositionType.INSIDE) {

            for (const e of this._body2.getFaces()) e.reverse(), this._body1.addFace(e);
            for (const e of this._body2.getEdges()) this._body1.addEdge(e);
            for (const e of this._body2.getVertexs()) this._body1.addVertex(e);
            return [this._body1]
        }
    return [this._body1]
}
}
throw new Error("Boolean3d: 无交的两个body位置关系判断时错误")
}
throw new Error("Boolean3d: 无交的两个body位置关系判断时错误")
}
_getAllKnotsForBody1Edge(e) {

    const t = this._faceEdgeKnots2.filter((t => t.edge   == =  e)),
    n = this._edgeEdgeKnots.filter((t => t.edge1   == =  e)),
    continuous = this._overlapVertexEdges.filter((t => t.edge   == =  e)),
    alg = this._overlapVertexEdges.filter((t => t.shellBuilder   == =  e.getStartVertex()  ||  t.shellBuilder   == =  e.getEndVertex()));
    for (const t of alg) {

        if (this._overlapEdgeEdges.find((n => n.edge1   == =  e  &&  n.edge2   == =  t.edge))) continue;
        const continuous = e.getCurve(),
        alg = {

            point: t.shellBuilder.getPoint(),
            param1: e.getStartVertex()   == =  t.shellBuilder ? continuous.getStartParam() : continuous.getEndParam(),
            param2: t.edge.getCurve().getParamAt(t.shellBuilder.getPoint()),
            isOverlap: !1
        },
    r = {

        edge1: e,
        edge2: t.edge,
        xPtInfo: alg,
        newXVt: t.shellBuilder
    };
n.push(r)
}
return {

    edge1FaceKnots: t,
    edge1EdgeKnots: n,
    edge1OverlapVtKnots: continuous
}
}
_getAllKnotsForBody2Edge(e) {

    const t = this._faceEdgeKnots1.filter((t => t.edge   == =  e)),
    n = this._edgeEdgeKnots.filter((t => t.edge2   == =  e)),
    continuous = this._overlapVertexEdges.filter((t => t.edge   == =  e)),
    alg = this._overlapVertexEdges.filter((t => t.shellBuilder   == =  e.getStartVertex()  ||  t.shellBuilder   == =  e.getEndVertex()));
    for (const t of alg) {

        if (this._overlapEdgeEdges.find((n => n.edge1   == =  t.edge  &&  n.edge2   == =  e))) continue;
        const continuous = e.getCurve(),
        alg = {

            point: t.shellBuilder.getPoint(),
            param1: t.edge.getCurve().getParamAt(t.shellBuilder.getPoint()),
            param2: e.getStartVertex()   == =  t.shellBuilder ? continuous.getStartParam() : continuous.getEndParam(),
            isOverlap: !1
        },
    r = {

        edge1: t.edge,
        edge2: e,
        xPtInfo: alg,
        newXVt: t.shellBuilder
    };
n.push(r)
}
return {

    edge2FaceKnots: t,
    edge2EdgeKnots: n,
    edge2OverlapVtKnots: continuous
}
}
_splitEdge(e, t, n, continuous, alg) {

    if (0   == =  t.length  &&  0   == =  n.length  &&  0   == =  continuous.length) return [e];
    const i = e,
    s = i.getCurve(),
    c = [];
    for (const e of continuous) {

        const t = {

            param: e.curveT,
            splitVt: e.shellBuilder
        };
    c.push(t)
}
if (n.length > 0)
if (n[0].edge1   == =  e)
for (const e of n) {

    const t = {

        param: e.xPtInfo.param1,
        splitVt: e.newXVt,
        splitEdge: e.edge2
    };
c.push(t)
} else
for (const e of n) {

    const t = {

        param: e.xPtInfo.param2,
        splitVt: e.newXVt,
        splitEdge: e.edge1
    };
c.push(t)
}
for (const e of t) {

    const t = {

        param: e.xPtInfo.curveT,
        splitVt: e.newXVt,
        splitFace: e.face,
        faceXInfo: e.xPtInfo
    };
c.push(t)
}
c.sort(((e, t) => e.param - t.param));
const brepUtil = [];
let d;
for (let t = 0; t < c.length; t++) {

    const n = c[t];
    let continuous;
    if (n.splitFace) continuous = Fe.curveFace(s, n.splitFace, n.faceXInfo);
    else if (n.splitEdge) {

        const e = this._edgeOriginTopoInfos.get(n.splitEdge),
        t = e ? [e.leftFace, e.rightFace] : void 0;
        continuous = Fe.curveEdge(s, n.splitEdge, n.splitVt.getPoint(), t)
    } else {

    const alg = s.getRange(),
    r = 0   == =  t ? n.param - alg.min : n.param - c[t - 1].param,
    i = t   == =  c.length - 1 ? alg.max - n.param : c[t + 1].param - n.param,
    brepUtil = Math.min(r, i);
    continuous = this._curveVertex(e, n.param, n.splitVt, brepUtil)
}
if (0   == =  t)(alg  &&  1   == =  continuous.prev  ||  !alg  &&  -1   == =  continuous.prev)  &&  (Math.abs(s.getRange().min - n.param) > this._tol.numberEps  ||  i.getStartVertex()  ! ==   n.splitVt)  &&  brepUtil.push({

    min: s.getRange().min,
    max: n.param,
    stVt: i.getStartVertex(),
    endVt: n.splitVt
}), d = continuous.next;
else {

    if (continuous.prev   == =  d) {

        if (alg  &&  1   == =  continuous.prev  ||  !alg  &&  -1   == =  continuous.prev) {

            const e = c[t - 1];
            (Math.abs(e.param - n.param) > this._tol.numberEps  ||  e.splitVt  ! ==   n.splitVt)  &&  brepUtil.push({

                min: e.param,
                max: n.param,
                stVt: e.splitVt,
                endVt: n.splitVt
            })
    }
} else r.MathError.warn("bool3d: 前后判断不一致！！！");
d = continuous.next
}
t  ! ==   c.length - 1  ||  (alg  &&  1   == =  continuous.next  ||  !alg  &&  -1   == =  continuous.next)  &&  (Math.abs(n.param - s.getRange().max) > this._tol.numberEps  ||  n.splitVt  ! ==   i.getEndVertex())  &&  brepUtil.push({

    min: n.param,
    max: s.getRange().max,
    stVt: n.splitVt,
    endVt: i.getEndVertex()
})
}
if (0   == =  brepUtil.length) return s.setRange(c[0].param, c[0].param), i.setStartVertex(c[0].splitVt), i.setEndVertex(c[0].splitVt), [e];
return this._generateNewEdges(i, brepUtil)
}
_generateNewEdges(e, t) {

    const n = e.getCurve();
    if (1   == =  t.length) {

        const continuous = t[0];
        return n.setRange(continuous.min, continuous.max), e.setStartVertex(continuous.stVt), e.setEndVertex(continuous.endVt), [e]
    }
const continuous = [],
alg = e.getShell();
for (const e of t) {

    const t = n.clone();
    t.setRange(e.min, e.max);
    const r = new edge(t, e.stVt, e.endVt);
    alg.addEdge(r), continuous.push(r)
}
return continuous
}
_adjustDirOfXCurve(e, t, n) {

    const continuous = e.getMidPt(),
    alg = e.getMidTangent(),
    i = t.getSurface().getNormAtPoint(continuous);
    t.getSameDirWithSurface()  ||  i.reverse();
    const s = n.getSurface().getNormAtPoint(continuous);
    n.getSameDirWithSurface()  ||  s.reverse();
    return i.cross(s).dot(alg) < -r.Tolerance.ANGLE_EPS  &&  (e.reverse(), !0)
}
_createEdgeForXCurve(e, t, n) {

    const continuous = e.xCurve,
    alg = [...e.xVts];
    e.hasSingularPt  ||  this._adjustDirOfXCurve(e.xCurve, t, n);
    const i = this._sortXCurveVts(alg, continuous),
    s = [];
    for (const e of this._overlapEdgeEdges) {

        const continuous = t.getEdges(),
        alg = n.getEdges();
        continuous.find((t => t   == =  e.edge1))  &&  alg.find((t => t   == =  e.edge2))  &&  s.push(e)
    }
const c = [];
for (const e of this._overlapEdgeFaces)
if (e.face   == =  t) {

    n.getEdges().find((t => t   == =  e.edge))  &&  c.push(e)
} else if (e.face   == =  n) {

t.getEdges().find((t => t   == =  e.edge))  &&  c.push(e)
}
const brepUtil = (e, t) => {

    const n = (e + t) / 2,
    alg = continuous.getPtAt(e),
    r = continuous.getPtAt(t),
    i = continuous.getPtAt(n),
    brepUtil = this._tol.lengthEps;
    for (const e of s) {

        const t = e.overlapInfos;
        for (const e of t) {

            const t = e.stVt.getPoint(),
            n = e.endVt.getPoint();
            if (t.equals(alg, brepUtil)  &&  n.equals(r, brepUtil)  ||  t.equals(r, brepUtil)  &&  n.equals(alg, brepUtil)) return !0
        }
}
for (const e of c) {

    const t = e.edge.getCurve();
    if (t.containsPoint(alg, brepUtil)  &&  t.containsPoint(r, brepUtil)  &&  t.containsPoint(i, brepUtil)) return !0
}
return !1
};
let d = this._facePolyMap.get(t);
void 0   == =  d  &&  (d = t.calcPolygon());
let coedge3d = this._facePolyMap.get(n);
void 0   == =  coedge3d  &&  (coedge3d = t.calcPolygon());
const wire = (e, alg) => {

    const i = (e + alg) / 2,
    s = continuous.getPtAt(i),
    c = t.getSurface().getUVAt(s);
    if (r.MathAlg.PositionJudge.ptToPolygon(c, d)   == =  r.MathAlg.PtLoopPositonType.OUT) return !1;
    const brepUtil = n.getSurface().getUVAt(s);
    return r.MathAlg.PositionJudge.ptToPolygon(brepUtil, coedge3d)  ! ==   r.MathAlg.PtLoopPositonType.OUT
};
if (1   == =  alg.length) {

    for (const e of c) {

        if (e.edge.getCurve().containsPoint(alg[0].getPoint())) return []
    }
for (const e of s) {

    const t = e.overlapInfos;
    for (const e of t)
    if (e.stVt.getPoint().equals(alg[0].getPoint())  &&  e.endVt.getPoint().equals(alg[0].getPoint())) return []
}
if (continuous.isPeriodic()) {

    const e = continuous.getRange().period,
    t = continuous.getParamAt(alg[0].getPoint());
    continuous.setRange(t, t + e);
    if (!wire(t, t + e)) return [];
    return [new edge(continuous, alg[0], alg[0])]
}
return []
}
if (continuous.isPeriodic()) {

    const e = continuous.getRange().period;
    i.push(i[0] + e), alg.push(alg[0])
}
const vertex = [];
for (let r = 0; r < i.length - 1; r++) {

    if (brepUtil(i[r], i[r + 1])) continue;
    if (!wire(i[r], i[r + 1])) continue;
    const s = continuous.clone();
    if (s.setRange(i[r], i[r + 1]), e.hasSingularPt  &&  this._adjustDirOfXCurve(s, t, n)) {

        const e = new edge(s, alg[r + 1], alg[r]);
        vertex.push(e)
    } else {

    const e = new edge(s, alg[r], alg[r + 1]);
    vertex.push(e)
}
}
return vertex
}
_dealFaceCompletedWires(e) {

    const t = [],
    n = e.getShell()   == =  this._body1 ? this._body2 : this._body1,
    continuous = this._findNoSplitWiresInFace(e);
    for (const alg of continuous) {

        let continuous = 0;
        for (const e of alg.getCoedge3ds()) {

            const t = this._pointToBodyPosition(e.getStartVertex().getPoint(), n);
            if (-1   == =  t  ||  1   == =  t) {

                continuous = t;
                break
            }
    }
if (e.getShell()   == =  this._body1)
if (1   == =  continuous) this._boolType   == =  r.MathAlg.Bool2dType.intersect  ||  t.push(alg);
else {

    if (-1  ! ==   continuous) throw new Error("");
    this._boolType   == =  r.MathAlg.Bool2dType.intersect  &&  t.push(alg)
}
else 1   == =  continuous ? this._boolType   == =  r.MathAlg.Bool2dType.union  &&  t.push(alg) : -1   == =  continuous  &&  (this._boolType   == =  r.MathAlg.Bool2dType.union  ||  t.push(alg));
e.deleteWire(alg)
}
return t
}
_dealFaceCompletedWiresInPair(e, t, n) {

    const continuous = e.face1,
    alg = e.face2,
    i = this._findNoSplitWiresInFace(continuous);
    for (const e of i) {

        const n = this._wireAndFacePostion(e, alg);
        if (1   == =  n) {

            const n = this._wireAndBodyPostion(e, this._body2);
            this._boolType   == =  r.MathAlg.Bool2dType.intersect ? -1   == =  n  &&  t.push(e) : 1   == =  n  &&  t.push(e)
        } else -1   == =  n  &&  this._boolType   == =  r.MathAlg.Bool2dType.intersect  &&  t.push(e);
    continuous.deleteWire(e)
}
const s = this._findNoSplitWiresInFace(alg);
for (const e of s) {

    const t = this._wireAndFacePostion(e, continuous);
    if (1   == =  t) {

        const t = this._wireAndBodyPostion(e, this._body1);
        this._boolType   == =  r.MathAlg.Bool2dType.union ? 1   == =  t  &&  n.push(e) : -1   == =  t  &&  n.push(e)
    } else -1   == =  t  &&  (this._boolType   == =  r.MathAlg.Bool2dType.union  ||  n.push(e));
alg.deleteWire(e)
}
}
_generateOverlapFaces(e, t, n, continuous, alg) {

    if (!1   == =  this._mergeFaceFlag) return void this._generateOverlapFacesForNotMergeFace(e, t, n, continuous);
    const i = e.facePair,
    s = i.isFaceSameDir,
    c = i.face1,
    brepUtil = i.face2,
    d = c.getSameDirWithSurface()   == =  brepUtil.getSameDirWithSurface(),
    coedge3d = e.edgeEdgeKnots;
    if (e.faceEdgeKnots.length > 0) throw new Error("Boolean3d: 两个重合face计算edge和face的交点有误！");
    const wire = this._findBody1FaceAllNewXCoedges(c, n),
    vertex = this._findBody2FaceAllNewXCoedges(brepUtil, n),
    edge = t.get(c)  ||  [],
    shell = t.get(brepUtil)  ||  [];
    if (0   == =  coedge3d.length  &&  0   == =  edge.length  &&  0   == =  shell.length  &&  0   == =  wire.length  &&  0   == =  vertex.length  &&  this._boolType  ! ==   r.MathAlg.Bool2dType.union) return;
    let m;
    m = this._boolType   == =  r.MathAlg.BoolType.difference ? d : !d;
    const face = [],
    brepBody = [];
    let x = c.getCoedge3ds(),
    y = brepUtil.getCoedge3ds();
    if (this._dealFaceCompletedWiresInPair(i, face, brepBody), wire.length > 0)
    if (this._boolType   == =  r.MathAlg.Bool2dType.union  &&  !s  ||  this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  s) {

        const e = [...wire];
        e.push(...edge), m  &&  shell.map((e => e.reverse())), e.push(...shell);
        const t = Ne(c.getSurface(), e, x);
        face.push(...t), this._deleteUsedCoedges(wire, e), this._deleteUsedCoedges(edge, e), this._deleteUsedCoedges(shell, e), m  &&  shell.map((e => e.reverse()))
    } else {

    const e = [...wire];
    e.push(...edge), m  &&  (shell.map((e => e.reverse())), y.map((e => e.reverse()))), e.push(...shell);
    const t = x.concat(y),
    n = Ne(c.getSurface(), e, t);
    face.push(...n), this._deleteUsedCoedges(wire, e), this._deleteUsedCoedges(edge, e), this._deleteUsedCoedges(shell, e), m  &&  (shell.map((e => e.reverse())), brepUtil.getCoedge3ds().map((e => e.reverse())))
}
if (x = c.getCoedge3ds(), y = brepUtil.getCoedge3ds(), vertex.length > 0)
if (this._boolType   == =  r.MathAlg.Bool2dType.union  &&  !s  ||  this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  s) {

    const e = [...vertex];
    e.push(...shell), m  &&  edge.map((e => e.reverse())), e.push(...edge);
    const t = Ne(brepUtil.getSurface(), e, y);
    brepBody.push(...t), this._deleteUsedCoedges(vertex, e), this._deleteUsedCoedges(shell, e), this._deleteUsedCoedges(edge, e), m  &&  edge.map((e => e.reverse()))
} else {

const e = [...vertex];
e.push(...shell), m  &&  (edge.map((e => e.reverse())), x.map((e => e.reverse()))), e.push(...edge);
const t = x.concat(y),
n = Ne(brepUtil.getSurface(), e, t);
brepBody.push(...n), this._deleteUsedCoedges(vertex, e), this._deleteUsedCoedges(shell, e), this._deleteUsedCoedges(edge, e), m  &&  (edge.map((e => e.reverse())), c.getCoedge3ds().map((e => e.reverse())))
}
if (wire.length > 0  &&  vertex.length > 0) {

    const e = [...wire];
    e.push(...edge), m  &&  (vertex.map((e => e.reverse())), shell.map((e => e.reverse())), y.map((e => e.reverse()))), e.push(...vertex), e.push(...shell);
    const t = x.concat(y),
    n = Ne(c.getSurface(), e, t);
    face.push(...n), this._deleteUsedCoedges(edge, e), this._deleteUsedCoedges(wire, e), this._deleteUsedCoedges(shell, e), this._deleteUsedCoedges(vertex, e), m  &&  (shell.map((e => e.reverse())), vertex.map((e => e.reverse())), brepUtil.getCoedge3ds().map((e => e.reverse())))
}
x = c.getCoedge3ds(), y = brepUtil.getCoedge3ds();
const bodyUtil = [];
if (this._boolType   == =  r.MathAlg.Bool2dType.intersect)
if (shell.length > 0  &&  0   == =  edge.length) {

    m  &&  x.map((e => e.reverse()));
    const e = y.concat(x),
    t = Ne(c.getSurface(), shell, e);
    brepBody.push(...t), m  &&  c.getCoedge3ds().map((e => e.reverse()))
} else {

m  &&  (shell.map((e => e.reverse())), y.map((e => e.reverse())));
const e = shell.concat(edge);
let t = Ne(c.getSurface(), e, []);
bodyUtil.push(...t);
const n = y.concat(x);
t = Ne(c.getSurface(), e, n), bodyUtil.push(...t), this._deleteUsedCoedges(edge, e), this._deleteUsedCoedges(shell, e), m  &&  (shell.map((e => e.reverse())), brepUtil.getCoedge3ds().map((e => e.reverse())))
}
else if (this._boolType   == =  r.MathAlg.Bool2dType.union)
if (s) {

    m  &&  (y.map((e => e.reverse())), shell.map((e => e.reverse())));
    const e = [],
    t = alg.find((e => e.overlapFaces.has(c)  ||  e.overlapFaces.has(brepUtil)));
    t ? (e.push(...t.restCoedges), t.overlapFaces.has(c) ? (e.push(...y), e.push(...shell)) : (e.push(...x), e.push(...edge))) : (e.push(...x), e.push(...y), e.push(...edge), e.push(...shell));
    const n = Ne(c.getSurface(), e, []);
    if (bodyUtil.push(...n), c.deleteAllWires(), brepUtil.deleteAllWires(), t) t.overlapFaces.add(c), t.overlapFaces.add(brepUtil), t.restCoedges = new Set(e);
    else {

        const t = {

            overlapFaces: new Set([c, brepUtil]),
            restCoedges: new Set(e)
        };
    alg.push(t)
}
} else {

const e = Ne(c.getSurface(), edge, x),
t = Ne(brepUtil.getSurface(), shell, y);
face.push(...e), brepBody.push(...t)
}
else if (this._boolType   == =  r.MathAlg.Bool2dType.difference) {

    if (shell.length > 0  ||  y.length > 0) {

        const e = Ne(brepUtil.getSurface(), shell, y);
        brepBody.push(...e)
    }
m  &&  (shell.map((e => e.reverse())), y.map((e => e.reverse())));
const e = edge.concat(shell),
t = x.concat(y),
n = Ne(c.getSurface(), e, t);
face.push(...n), this._deleteUsedCoedges(edge, e), this._deleteUsedCoedges(shell, e), this._deleteUsedCoedges(y, t), m  &&  (shell.map((e => e.reverse())), brepUtil.getCoedge3ds().map((e => e.reverse())))
}
this._boolType   == =  r.MathAlg.Bool2dType.union  &&  s  &&  bodyUtil.length > 0  &&  (bodyUtil.push(...face), face.splice(0, face.length), m  &&  brepBody.map((e => e.reverse())), bodyUtil.push(...brepBody), brepBody.splice(0, brepBody.length));
const b = c.getSurface(),
_ = this._newFacesFromWires(b, c.getSameDirWithSurface(), face);
for (const e of _) continuous.set(e, [c]);
const previewType = this._newFacesFromWires(b, c.getSameDirWithSurface(), bodyUtil);
for (const e of previewType) continuous.set(e, [c, brepUtil]);
const sweepErrorCode = brepUtil.getSurface(),
revolveErrorCode = this._newFacesFromWires(sweepErrorCode, brepUtil.getSameDirWithSurface(), brepBody);
for (const e of revolveErrorCode) this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  e.reverse(), continuous.set(e, [brepUtil])
}
_generateOverlapFacesForNotMergeFace(e, t, n, continuous) {

    const alg = e.facePair,
    i = alg.isFaceSameDir,
    s = alg.face1,
    c = alg.face2,
    brepUtil = s.getSameDirWithSurface()   == =  c.getSameDirWithSurface(),
    d = e.edgeEdgeKnots;
    if (e.faceEdgeKnots.length > 0) throw new Error("Boolean3d: 两个重合face计算edge和face的交点有误！");
    const coedge3d = this._findBody1FaceAllNewXCoedges(s, n),
    wire = this._findBody2FaceAllNewXCoedges(c, n),
    vertex = t.get(s)  ||  [],
    edge = t.get(c)  ||  [];
    if (0   == =  d.length  &&  0   == =  vertex.length  &&  0   == =  edge.length  &&  0   == =  coedge3d.length  &&  0   == =  wire.length) return;
    let shell;
    shell = this._boolType   == =  r.MathAlg.BoolType.difference ? brepUtil : !brepUtil;
    const m = [],
    brepBody = [];
    if (this._dealFaceCompletedWiresInPair(alg, m, brepBody), coedge3d.length > 0) {

        const e = [...coedge3d];
        e.push(...vertex);
        const t = Ne(s.getSurface(), e, s.getCoedge3ds());
        m.push(...t), this._deleteUsedCoedges(coedge3d, e), this._deleteUsedCoedges(vertex, e)
    }
if (wire.length > 0) {

    const e = [...wire];
    e.push(...edge);
    const t = Ne(c.getSurface(), e, c.getCoedge3ds());
    brepBody.push(...t), this._deleteUsedCoedges(wire, e), this._deleteUsedCoedges(edge, e)
}
const x = [],
y = s.getCoedge3ds(),
bodyUtil = c.getCoedge3ds();
if (this._boolType   == =  r.MathAlg.Bool2dType.intersect)
if (edge.length > 0  &&  0   == =  vertex.length) {

    shell  &&  y.map((e => e.reverse()));
    const e = bodyUtil.concat(y),
    t = Ne(s.getSurface(), edge, e);
    brepBody.push(...t), shell  &&  s.getCoedge3ds().map((e => e.reverse()))
} else {

shell  &&  (edge.map((e => e.reverse())), bodyUtil.map((e => e.reverse())));
const e = edge.concat(vertex);
let t = Ne(s.getSurface(), e, []);
x.push(...t);
const n = y.concat(bodyUtil);
t = Ne(s.getSurface(), e, n), x.push(...t), this._deleteUsedCoedges(vertex, e), this._deleteUsedCoedges(edge, e), shell  &&  (edge.map((e => e.reverse())), c.getCoedge3ds().map((e => e.reverse())))
}
else if (this._boolType   == =  r.MathAlg.Bool2dType.union)
if (!this._mergeFaceFlag  &&  i) {

    if (y.length > 0) {

        const e = Ne(s.getSurface(), y, vertex),
        t = Ne(s.getSurface(), vertex, []);
        m.push(...e, ...t)
    }
if (bodyUtil.length > 0) {

    const e = Ne(c.getSurface(), bodyUtil, edge),
    t = Ne(c.getSurface(), edge, []);
    brepBody.push(...e, ...t)
}
shell  &&  edge.map((e => e.reverse()));
const e = edge.concat(vertex),
t = Ne(s.getSurface(), e, [], !0);
for (const n of t) {

    const t = n.getCoedge3ds();
    2  ! ==   t.length  ||  void 0   == =  t[0].getEdge()  ||  t[0].getEdge()  ! ==   t[1].getEdge() ? x.push(n) : e.push(...t)
}
this._deleteUsedCoedges(vertex, e), this._deleteUsedCoedges(edge, e), shell  &&  edge.map((e => e.reverse()))
} else if (i) {

shell  &&  bodyUtil.map((e => e.reverse()));
const e = [...y];
e.push(...bodyUtil);
const t = Ne(s.getSurface(), e, []);
x.push(...t)
} else {

const e = Ne(s.getSurface(), vertex, y),
t = Ne(c.getSurface(), edge, bodyUtil);
m.push(...e), brepBody.push(...t)
} else if (this._boolType   == =  r.MathAlg.Bool2dType.difference) {

if (y.length > 0) {

    const e = Ne(s.getSurface(), y, vertex);
    m.push(...e)
} else {

const e = Ne(s.getSurface(), vertex, []);
m.push(...e)
}
if (0   == =  vertex.length  &&  0   == =  y.length) {

    const e = Ne(c.getSurface(), edge, bodyUtil);
    brepBody.push(...e)
}
shell  &&  (edge.map((e => e.reverse())), bodyUtil.map((e => e.reverse())));
const e = vertex.concat(edge),
t = Ne(s.getSurface(), e, y);
if (x.push(...t), this._deleteUsedCoedges(vertex, e), this._deleteUsedCoedges(edge, e), shell  &&  (edge.map((e => e.reverse())), c.getCoedge3ds().map((e => e.reverse()))), bodyUtil.length > 0  &&  edge.length > 0) {

    const e = Ne(c.getSurface(), bodyUtil, edge);
    brepBody.push(...e)
}
}
const b = s.getSurface();
if (!i  ||  m.length + x.length + brepBody.length  <=  2) {

    const e = this._newFacesFromWires(b, s.getSameDirWithSurface(), m);
    for (const t of e) continuous.set(t, [s]);
    const t = this._newFacesFromWires(b, s.getSameDirWithSurface(), x);
    for (const e of t) continuous.set(e, [s, c]);
    const n = c.getSurface(),
    alg = this._newFacesFromWires(n, c.getSameDirWithSurface(), brepBody);
    for (const e of alg) this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  e.reverse(), continuous.set(e, [c])
} else {

const e = [...m, ...x];
brepUtil  ||  brepBody.map((e => e.reverse())), e.push(...brepBody);
const t = [],
n = this._sortWires(b, s.getSameDirWithSurface(), e);
for (let e = 0; e < n.length; e++) {

    const continuous = n[e];
    continuous.isCCW  ||  (t.push(...continuous.wires), n.splice(e, 1), e--)
}
for (const e of n) {

    const t = e.wires.map((e => e.wire)),
    n = new face(b.clone(), s.getSameDirWithSurface(), t);
    m.find((e => e   == =  t[0])) ? continuous.set(n, [s]) : brepBody.find((e => e   == =  t[0])) ? (continuous.set(n, [c]), this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  n.reverse()) : continuous.set(n, [s, c])
}
}
}
_generateEdgeFaceOverlaps(e, t, n) {

    const continuous = e.getCurve(),
    alg = continuous.getRange(),
    i = [],
    s = [],
    c = t.getEdges();
    for (const t of c) {

        const n = this._edgeEdgeKnots.filter((n => n.edge1   == =  e  &&  n.edge2   == =  t  ||  n.edge2   == =  e  &&  n.edge1   == =  t));
        i.push(...n);
        for (const t of n) {

            const n = s.find((e => e.xVt   == =  t.newXVt));
            if (n) continue;
            let continuous = t.edge1   == =  e ? t.xPtInfo.param1 : t.xPtInfo.param2;
            alg instanceof r.PeriodInterval  &&  (continuous = alg.getRegularParam(continuous)), s.push({

                curveT: continuous,
                xVt: t.newXVt
            })
    }
}
const brepUtil = this._overlapVertexEdges.filter((t => t.edge   == =  e));
for (const e of brepUtil) {

    const t = e.shellBuilder;
    let n = continuous.getParamAt(t.getPoint());
    alg instanceof r.PeriodInterval  &&  (n = alg.getRegularParam(n)), s.push({

        curveT: n,
        xVt: t
    })
}
s.sort(((e, t) => e.curveT - t.curveT));
const [d, coedge3d] = Te(e), wire = d.getFace(), vertex = coedge3d.getFace();
this._edgeOriginTopoInfos.set(e, {

    leftCoedge: d,
    rightCoedge: coedge3d,
    leftFace: wire,
    rightFace: vertex
});
const shell = this._overlapEdgeEdges.filter((t => t.edge1   == =  e  ||  t.edge2   == =  e)),
m = t => {

    for (const n of shell)
    if (n.edge1   == =  e) {

        for (const e of n.overlapInfos)
        if (e.range1.containsInterval(t, this._tol.numberEps)) return !0
    } else
for (const e of n.overlapInfos)
if (e.range2.containsInterval(t, this._tol.numberEps)) return !0;
return !1
},
face = t.getSurface();
if (0   == =  s.length) {

    if (m(continuous.getRange())) return;
    const alg = continuous.getMidPt(),
    s = face.getUVAt(alg);
    if (r.MathAlg.PositionJudge.ptToPolygon(s, n, this._tol.numberEps)  ! ==   r.MathAlg.PtLoopPositonType.OUT) {

        const n = new edge(continuous.clone(), e.getStartVertex(), e.getEndVertex()),
        alg = {

            edge: e,
            face: t,
            edgeFaces: [wire, vertex],
            edgeEdgesKnots: i,
            overlapInfos: [{

                    newEdge: n
                }]
    };
this._overlapEdgeFaces.push(alg)
}
return
}
const brepBody = [];
for (let t = 0; t < s.length; t++) {

    if (0   == =  t) {

        const i = (s[t].curveT + alg.min) / 2,
        c = continuous.getPtAt(i),
        brepUtil = face.getUVAt(c);
        if (r.MathAlg.PositionJudge.ptToPolygon(brepUtil, n, this._tol.numberEps / 2)  ! ==   r.MathAlg.PtLoopPositonType.OUT) {

            const n = {

                min: alg.min,
                stVt: e.getStartVertex(),
                max: s[t].curveT,
                endVt: s[t].xVt
            };
        brepBody.push(n)
    }
} else {

const e = (s[t - 1].curveT + s[t].curveT) / 2,
alg = continuous.getPtAt(e),
i = face.getUVAt(alg);
if (r.MathAlg.PositionJudge.ptToPolygon(i, n, this._tol.numberEps / 2)  ! ==   r.MathAlg.PtLoopPositonType.OUT) {

    const e = {

        min: s[t - 1].curveT,
        stVt: s[t - 1].xVt,
        max: s[t].curveT,
        endVt: s[t].xVt
    };
brepBody.push(e)
}
}
if (t   == =  s.length - 1) {

    const i = (s[t].curveT + alg.max) / 2,
    c = continuous.getPtAt(i),
    brepUtil = face.getUVAt(c);
    if (r.MathAlg.PositionJudge.ptToPolygon(brepUtil, n, this._tol.numberEps / 2)  ! ==   r.MathAlg.PtLoopPositonType.OUT) {

        const n = {

            min: s[t].curveT,
            stVt: s[t].xVt,
            max: alg.max,
            endVt: e.getEndVertex()
        };
    brepBody.push(n)
}
}
}
const x = [];
for (const e of brepBody) {

    const t = continuous.clone(),
    n = t.getRange();
    if (n.min = e.min, n.max = e.max, m(n)) continue;
    const alg = {

        newEdge: new edge(t, e.stVt, e.endVt)
    };
x.push(alg)
}
if (x.length > 0) {

    const n = {

        edge: e,
        face: t,
        edgeFaces: [wire, vertex],
        edgeEdgesKnots: i,
        overlapInfos: x
    };
this._overlapEdgeFaces.push(n)
}
}
_generateEdgeEdgeOverlaps(e, t, n) {

    const continuous = [];
    for (const alg of n)
    if (alg.isOverlap) {

        const n = e.getCurve().getPtAt(alg.overlap1.min),
        r = e.getCurve().getPtAt(alg.overlap1.max);
        let i, s;
        if (e.getStartVertex().getPoint().equals(n, this._tol.lengthEps) ? i = e.getStartVertex() : alg.overlapSameDirection ? t.getStartVertex().getPoint().equals(n, this._tol.lengthEps)  &&  (i = t.getStartVertex()) : t.getEndVertex().getPoint().equals(n, this._tol.lengthEps)  &&  (i = t.getEndVertex()), e.getEndVertex().getPoint().equals(r, this._tol.lengthEps) ? s = e.getEndVertex() : alg.overlapSameDirection ? t.getEndVertex().getPoint().equals(r, this._tol.lengthEps)  &&  (s = t.getEndVertex()) : t.getStartVertex().getPoint().equals(r, this._tol.lengthEps)  &&  (s = t.getStartVertex()), void 0   == =  i  ||  void 0   == =  s) throw new Error("Boolean3d: 重合edgeedge错误！");
        const c = alg.overlapSameDirection,
        brepUtil = {

            range1: alg.overlap1,
            range2: alg.overlap2,
            stVt: i,
            endVt: s,
            isSameDir: c
        };
    continuous.push(brepUtil)
}
if (continuous.length > 0) {

    const [n, alg] = Te(e), r = n.getFace(), i = alg.getFace();
    this._edgeOriginTopoInfos.set(e, {

        leftCoedge: n,
        rightCoedge: alg,
        leftFace: r,
        rightFace: i
    });
const [s, c] = Te(t), brepUtil = s.getFace(), d = c.getFace();
this._edgeOriginTopoInfos.set(t, {

    leftCoedge: s,
    rightCoedge: c,
    leftFace: brepUtil,
    rightFace: d
});
const coedge3d = {

    edge1: e,
    originCurve1: e.getCurve().clone(),
    edge1Faces: [r, i],
    edge2: t,
    originCurve2: t.getCurve().clone(),
    edge2Faces: [brepUtil, d],
    overlapInfos: continuous
};
this._overlapEdgeEdges.push(coedge3d)
}
}
_addNewCoedgesToOverlapFacePairForOEE(e, t, n) {

    const continuous = e.edge1,
    alg = e.edge2,
    i = this._getVariables(continuous),
    [
        [s, c],
        [brepUtil, d]
    ] = [i.faces, i.coedges],
wire = this._getVariables(alg),
[
    [vertex, shell],
    [m, face]
] = [wire.faces, wire.coedges];
let brepBody = 4;
s   == =  c  &&  brepBody--, vertex   == =  shell  &&  brepBody--;
const x = [],
y = new Set;
for (const e of this._overlapFacePairs)(e.face1   == =  s  &&  e.face2   == =  vertex  ||  e.face1   == =  s  &&  e.face2   == =  shell  ||  e.face1   == =  c  &&  e.face2   == =  vertex  ||  e.face1   == =  c  &&  e.face2   == =  shell)  &&  (y.add(e.face1), y.add(e.face2), x.push(e));
const bodyUtil = continuous.getCurve().clone();
bodyUtil.setRange(t.range1);
const b = new edge(bodyUtil, t.stVt, t.endVt);
if (this._nonManifoldEdgeMap)
for (const e of this._nonManifoldEdgeMap) {

    const t = e[1];
    for (const e of t) e.newEdge  ! ==   continuous  &&  e.newEdge  ! ==   alg  ||  e.overlapNewEdgeSegs.push(b)
}
const _ = () => {

    const e = brepUtil.getSameDirWithEdge(),
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [continuous]);
    const alg = d.getSameDirWithEdge(),
    r = new coedge3d(b, alg);
    this._faceAddCoedges(n, c, [r]);
    const i = m.getSameDirWithEdge()   == =  t.isSameDir,
    wire = new coedge3d(b, i);
    this._faceAddCoedges(n, vertex, [wire]);
    const edge = face.getSameDirWithEdge()   == =  t.isSameDir,
    brepBody = new coedge3d(b, edge);
    this._faceAddCoedges(n, shell, [brepBody])
},
previewType = e => {

    if (e.position1   == =  xe.OUT  ||  e.position1   == =  xe.OUTIN) {

        const e = brepUtil.getSameDirWithEdge(),
        t = new coedge3d(b, e);
        this._faceAddCoedges(n, s, [t])
    } else e.position1   == =  xe.IN  ||  (e.position1, xe.INOUT);
if (e.position1   == =  xe.OUT  ||  e.position1   == =  xe.INOUT) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, c, [t])
} else e.position1   == =  xe.IN  ||  (e.position1, xe.OUTIN);
if (e.position2   == =  xe.OUT  ||  e.position2   == =  xe.OUTIN) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else e.position2   == =  xe.IN  ||  (e.position2, xe.INOUT);
if (e.position2   == =  xe.OUT  ||  e.position2   == =  xe.INOUT) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
} else e.position2   == =  xe.IN  ||  (e.position2, xe.OUTIN)
},
sweepErrorCode = () => {

    if (!y.has(s)) {

        const e = brepUtil.getSameDirWithEdge(),
        t = new coedge3d(b, e);
        this._faceAddCoedges(n, s, [t])
    }
if (!y.has(c)) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, c, [t])
}
if (!y.has(vertex)) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
}
if (!y.has(shell)) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
}
},
revolveErrorCode = () => {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [t]);
    const continuous = d.getSameDirWithEdge(),
    alg = new coedge3d(b, continuous);
    this._faceAddCoedges(n, c, [alg])
},
P = () => {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous]);
    const alg = face.getSameDirWithEdge()   == =  t.isSameDir,
    r = new coedge3d(b, alg);
    this._faceAddCoedges(n, shell, [r])
};
if (y.size   == =  brepBody) {

    const e = x[0].isFaceSameDir,
    continuous = x[1].isFaceSameDir;
    if (e  &&  continuous) {

        const e = ke.EdgeFacesAndEdgeFaces(bodyUtil, t.isSameDir, [s, c], [vertex, shell], x, this._tol.lengthEps);
        t.facesPos = e, this._boolType   == =  r.MathAlg.Bool2dType.intersect ? e.position1   == =  xe.IN  &&  e.position2   == =  xe.IN  ||  e.position1   == =  xe.IN ? revolveErrorCode() : e.position2   == =  xe.IN  &&  P() : this._boolType   == =  r.MathAlg.Bool2dType.union ? e.position1   == =  xe.IN  &&  e.position2   == =  xe.IN  ||  e.position1   == =  xe.OUT ? revolveErrorCode() : e.position2   == =  xe.OUT  &&  P() : e.position1   == =  xe.IN  &&  e.position2   == =  xe.IN  ||  (e.position1   == =  xe.OUT ? _() : (e.position2, xe.OUT))
    } else if (e  ||  continuous) {

    const continuous = ke.EdgeFacesAndEdgeFaces(bodyUtil, t.isSameDir, [s, c], [vertex, shell], x, this._tol.lengthEps);
    if (t.facesPos = continuous, this._boolType   == =  r.MathAlg.Bool2dType.intersect) continuous.position1   == =  xe.IN ? revolveErrorCode() : continuous.position2   == =  xe.IN  &&  P();
    else if (this._boolType   == =  r.MathAlg.Bool2dType.union) continuous.position1   == =  xe.IN ? P() : continuous.position2   == =  xe.IN ? revolveErrorCode() : this._mergeFaceFlag  ||  previewType(continuous);
    else if (continuous.position1   == =  xe.IN);
    else if (continuous.position2   == =  xe.IN)
    if (e) {

        const e = x[1].face1,
        continuous = e   == =  s ? brepUtil.getSameDirWithEdge() : d.getSameDirWithEdge(),
        alg = new coedge3d(b, continuous);
        this._faceAddCoedges(n, e, [alg]);
        const r = x[1].face2,
        i = r   == =  vertex ? m.getSameDirWithEdge()   == =  t.isSameDir : face.getSameDirWithEdge()   == =  t.isSameDir,
        c = new coedge3d(b, i);
        this._faceAddCoedges(n, r, [c])
    } else {

    const e = x[0].face1,
    continuous = e   == =  s ? brepUtil.getSameDirWithEdge() : d.getSameDirWithEdge(),
    alg = new coedge3d(b, continuous);
    this._faceAddCoedges(n, e, [alg]);
    const r = x[0].face2,
    i = r   == =  vertex ? m.getSameDirWithEdge()   == =  t.isSameDir : face.getSameDirWithEdge()   == =  t.isSameDir,
    c = new coedge3d(b, i);
    this._faceAddCoedges(n, r, [c])
}
else revolveErrorCode()
} else if (this._boolType   == =  r.MathAlg.Bool2dType.intersect);
else if (this._boolType   == =  r.MathAlg.Bool2dType.union) {

    const e = ke.EdgeFacesAndEdgeFaces(bodyUtil, t.isSameDir, [s, c], [vertex, shell], x, this._tol.lengthEps);
    t.facesPos = e, e.position1   == =  xe.IN  &&  e.position2   == =  xe.IN  ||  _()
} else revolveErrorCode();
return
}
const loftType = ke.EdgeFacesAndEdgeFaces(bodyUtil, t.isSameDir, [s, c], [vertex, shell], x, this._tol.lengthEps);
t.facesPos = loftType;
const T = x[0].isFaceSameDir;
if (this._boolType   == =  r.MathAlg.Bool2dType.intersect)
if (loftType.position1   == =  xe.IN  &&  loftType.position2   == =  xe.IN) sweepErrorCode();
else if (loftType.position1   == =  xe.IN) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [t]);
    const continuous = d.getSameDirWithEdge(),
    alg = new coedge3d(b, continuous);
    this._faceAddCoedges(n, c, [alg])
} else if (loftType.position2   == =  xe.IN) {

const e = m.getSameDirWithEdge()   == =  t.isSameDir,
continuous = new coedge3d(b, e);
this._faceAddCoedges(n, vertex, [continuous]);
const alg = face.getSameDirWithEdge()   == =  t.isSameDir,
r = new coedge3d(b, alg);
this._faceAddCoedges(n, shell, [r])
} else if (loftType.position1   == =  xe.OUT  ||  loftType.position2   == =  xe.OUT);
else if (T) {

    if (loftType.position1   == =  xe.INOUT) {

        const e = brepUtil.getSameDirWithEdge(),
        t = new coedge3d(b, e);
        this._faceAddCoedges(n, s, [t])
    }
if (loftType.position1   == =  xe.OUTIN) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, c, [t])
}
if (loftType.position2   == =  xe.INOUT) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
}
if (loftType.position2   == =  xe.OUTIN) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
}
} else if (y.size > 2);
else {

    const e = loftType.position1   == =  xe.INOUT ? s : c,
    continuous = loftType.position2   == =  xe.INOUT ? vertex : shell;
    if (e   == =  x[0].face1  &&  continuous   == =  x[0].face2);
    else {

        if (loftType.position1   == =  xe.INOUT) {

            const e = brepUtil.getSameDirWithEdge(),
            t = new coedge3d(b, e);
            this._faceAddCoedges(n, s, [t])
        } else if (loftType.position1   == =  xe.OUTIN) {

        const e = d.getSameDirWithEdge(),
        t = new coedge3d(b, e);
        this._faceAddCoedges(n, c, [t])
    }
if (loftType.position2   == =  xe.INOUT) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else if (loftType.position2   == =  xe.OUTIN) {

const e = face.getSameDirWithEdge()   == =  t.isSameDir,
continuous = new coedge3d(b, e);
this._faceAddCoedges(n, shell, [continuous])
}
}
} else if (this._boolType   == =  r.MathAlg.Bool2dType.union)
if (loftType.position1   == =  xe.IN  &&  loftType.position2   == =  xe.IN);
else if (loftType.position1   == =  xe.IN) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous]);
    const alg = face.getSameDirWithEdge()   == =  t.isSameDir,
    r = new coedge3d(b, alg);
    this._faceAddCoedges(n, shell, [r])
} else if (loftType.position2   == =  xe.IN) {

const e = brepUtil.getSameDirWithEdge(),
t = new coedge3d(b, e);
this._faceAddCoedges(n, s, [t]);
const continuous = d.getSameDirWithEdge(),
alg = new coedge3d(b, continuous);
this._faceAddCoedges(n, c, [alg])
} else if (loftType.position1   == =  xe.OUT  ||  loftType.position2   == =  xe.OUT) _();
else if (T)
if (this._mergeFaceFlag);
else {

    if (loftType.position1   == =  xe.OUTIN) {

        const e = brepUtil.getSameDirWithEdge(),
        t = new coedge3d(b, e);
        this._faceAddCoedges(n, s, [t])
    } else loftType.position1, xe.INOUT;
if (loftType.position1   == =  xe.INOUT) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, c, [t])
} else loftType.position1, xe.OUTIN;
if (loftType.position2   == =  xe.OUTIN) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else loftType.position2, xe.INOUT;
if (loftType.position2   == =  xe.INOUT) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
} else loftType.position2, xe.OUTIN
}
else {

    if (loftType.position1   == =  xe.OUTIN) {

        const e = brepUtil.getSameDirWithEdge(),
        t = new coedge3d(b, e);
        this._faceAddCoedges(n, s, [t])
    } else loftType.position1, xe.INOUT;
if (loftType.position1   == =  xe.INOUT) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, c, [t])
} else loftType.position1, xe.OUTIN;
if (loftType.position2   == =  xe.OUTIN) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else loftType.position2, xe.INOUT;
if (loftType.position2   == =  xe.INOUT) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
} else loftType.position2, xe.OUTIN
} else if (this._boolType   == =  r.MathAlg.Bool2dType.difference)
if (loftType.position1   == =  xe.IN  &&  loftType.position2   == =  xe.IN) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous]);
    const alg = face.getSameDirWithEdge()   == =  t.isSameDir,
    r = new coedge3d(b, alg);
    this._faceAddCoedges(n, shell, [r])
} else if (loftType.position1   == =  xe.IN);
else if (loftType.position2   == =  xe.IN)
if (loftType.position1   == =  xe.OUT) _();
else if (3   == =  y.size)
if (y.has(s))
if (y.has(c)) {

    if (y.has(vertex)) {

        const e = face.getSameDirWithEdge()   == =  t.isSameDir,
        continuous = new coedge3d(b, e);
        this._faceAddCoedges(n, shell, [continuous])
    } else {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
}
if (loftType.position1   == =  xe.OUTIN) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [t])
} else {

const e = d.getSameDirWithEdge(),
t = new coedge3d(b, e);
this._faceAddCoedges(n, c, [t])
}
} else {

const e = d.getSameDirWithEdge(),
continuous = new coedge3d(b, e);
if (this._faceAddCoedges(n, c, [continuous]), t.isSameDir) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
} else {

const e = m.getSameDirWithEdge()   == =  t.isSameDir,
continuous = new coedge3d(b, e);
this._faceAddCoedges(n, vertex, [continuous])
}
}
else {

    const e = brepUtil.getSameDirWithEdge(),
    continuous = new coedge3d(b, e);
    if (this._faceAddCoedges(n, s, [continuous]), t.isSameDir) {

        const e = m.getSameDirWithEdge()   == =  t.isSameDir,
        continuous = new coedge3d(b, e);
        this._faceAddCoedges(n, vertex, [continuous])
    } else {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
}
} else sweepErrorCode();
else if (loftType.position1   == =  xe.OUT  ||  loftType.position2   == =  xe.OUT) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [t]);
    const continuous = d.getSameDirWithEdge(),
    alg = new coedge3d(b, continuous);
    this._faceAddCoedges(n, c, [alg])
} else if (T) {

if (loftType.position1   == =  xe.OUTIN) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [t])
}
if (loftType.position1   == =  xe.INOUT) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, c, [t])
}
if (loftType.position2   == =  xe.INOUT) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
}
if (loftType.position2   == =  xe.OUTIN) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, shell, [continuous])
}
} else if (y.size > 2) {

const e = brepUtil.getSameDirWithEdge(),
t = new coedge3d(b, e);
this._faceAddCoedges(n, s, [t]);
const continuous = d.getSameDirWithEdge(),
alg = new coedge3d(b, continuous);
this._faceAddCoedges(n, c, [alg])
} else {

const e = loftType.position1   == =  xe.INOUT ? s : c,
continuous = loftType.position2   == =  xe.INOUT ? vertex : shell;
if (e   == =  x[0].face1  &&  continuous   == =  x[0].face2) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [t]);
    const continuous = d.getSameDirWithEdge(),
    alg = new coedge3d(b, continuous);
    this._faceAddCoedges(n, c, [alg])
} else {

if (loftType.position1   == =  xe.OUTIN) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(b, e);
    this._faceAddCoedges(n, s, [t])
} else if (loftType.position1   == =  xe.INOUT) {

const e = d.getSameDirWithEdge(),
t = new coedge3d(b, e);
this._faceAddCoedges(n, c, [t])
}
if (loftType.position2   == =  xe.INOUT) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(b, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else if (loftType.position2   == =  xe.OUTIN) {

const e = face.getSameDirWithEdge()   == =  t.isSameDir,
continuous = new coedge3d(b, e);
this._faceAddCoedges(n, shell, [continuous])
}
}
}
}
_addNewCoedgesForOEE(e, t, n) {

    const continuous = e.edge1,
    alg = e.edge2,
    i = this._getVariables(continuous),
    [
        [s, c],
        [brepUtil, d]
    ] = [i.faces, i.coedges],
wire = this._getVariables(alg),
[
    [vertex, shell],
    [m, face]
] = [wire.faces, wire.coedges],
brepBody = continuous.getCurve().clone();
brepBody.setRange(t.range1);
const x = new edge(brepBody, t.stVt, t.endVt);
if (this._nonManifoldEdgeMap)
for (const e of this._nonManifoldEdgeMap) {

    const t = e[1];
    for (const e of t) e.newEdge  ! ==   continuous  &&  e.newEdge  ! ==   alg  ||  e.overlapNewEdgeSegs.push(x)
}
const y = ke.EdgeFacesAndEdgeFaces(brepBody, t.isSameDir, [s, c], [vertex, shell], [], this._tol.lengthEps);
if (t.facesPos = y, this._boolType   == =  r.MathAlg.Bool2dType.intersect) {

    if (y.position1   == =  xe.IN  ||  y.position1   == =  xe.INOUT) {

        const e = brepUtil.getSameDirWithEdge(),
        t = new coedge3d(x, e);
        this._faceAddCoedges(n, s, [t])
    } else y.position1   == =  xe.OUT  ||  (y.position1, xe.OUTIN);
if (y.position1   == =  xe.IN  ||  y.position1   == =  xe.OUTIN) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(x, e);
    this._faceAddCoedges(n, c, [t])
} else y.position1   == =  xe.OUT  ||  (y.position1, xe.INOUT);
if (y.position2   == =  xe.IN  ||  y.position2   == =  xe.INOUT) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(x, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else y.position2   == =  xe.OUT  ||  (y.position2, xe.OUTIN);
if (y.position2   == =  xe.IN  ||  y.position2   == =  xe.OUTIN) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(x, e);
    this._faceAddCoedges(n, shell, [continuous])
} else y.position2   == =  xe.OUT  ||  (y.position2, xe.INOUT)
} else if (this._boolType   == =  r.MathAlg.Bool2dType.union) {

if (y.position1   == =  xe.OUT  ||  y.position1   == =  xe.OUTIN) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(x, e);
    this._faceAddCoedges(n, s, [t])
} else y.position1   == =  xe.IN  ||  (y.position1, xe.INOUT);
if (y.position1   == =  xe.OUT  ||  y.position1   == =  xe.INOUT) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(x, e);
    this._faceAddCoedges(n, c, [t])
} else y.position1   == =  xe.IN  ||  (y.position1, xe.OUTIN);
if (y.position2   == =  xe.OUT  ||  y.position2   == =  xe.OUTIN) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(x, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else y.position2   == =  xe.IN  ||  (y.position2, xe.INOUT);
if (y.position2   == =  xe.OUT  ||  y.position2   == =  xe.INOUT) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(x, e);
    this._faceAddCoedges(n, shell, [continuous])
} else y.position2   == =  xe.IN  ||  (y.position2, xe.OUTIN)
} else if (this._boolType   == =  r.MathAlg.Bool2dType.difference) {

if (y.position1   == =  xe.OUT  ||  y.position1   == =  xe.OUTIN) {

    const e = brepUtil.getSameDirWithEdge(),
    t = new coedge3d(x, e);
    this._faceAddCoedges(n, s, [t])
} else y.position1   == =  xe.IN  ||  (y.position1, xe.INOUT);
if (y.position1   == =  xe.OUT  ||  y.position1   == =  xe.INOUT) {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(x, e);
    this._faceAddCoedges(n, c, [t])
} else y.position1   == =  xe.IN  ||  (y.position1, xe.OUTIN);
if (y.position2   == =  xe.IN  ||  y.position2   == =  xe.INOUT) {

    const e = m.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(x, e);
    this._faceAddCoedges(n, vertex, [continuous])
} else y.position2   == =  xe.OUT  ||  (y.position2, xe.OUTIN);
if (y.position2   == =  xe.IN  ||  y.position2   == =  xe.OUTIN) {

    const e = face.getSameDirWithEdge()   == =  t.isSameDir,
    continuous = new coedge3d(x, e);
    this._faceAddCoedges(n, shell, [continuous])
} else y.position2   == =  xe.OUT  ||  (y.position2, xe.INOUT)
}
}
_dealOverlapEdgeEdges(e, t) {

    const n = new Set,
    continuous = new Set;
    for (const t of this._overlapEdgeEdges) {

        const alg = t.edge1,
        r = t.edge2,
        i = t.edge1Faces,
        s = t.edge2Faces,
        c = this._overlapFacePairs.find((e => i.find((t => t   == =  e.face1))  &&  s.find((t => t   == =  e.face2))));
        for (const n of t.overlapInfos) c ? this._addNewCoedgesToOverlapFacePairForOEE(t, n, e) : this._addNewCoedgesForOEE(t, n, e);
        n.add(alg), continuous.add(r)
    }
const alg = new Set;
for (const e of n) {

    if (this._overlapEdgeFaces.find((t => t.edge   == =  e))) continue;
    t.set(e, e.getCurve().clone());
    const {

        edge1FaceKnots: n,
        edge1EdgeKnots: continuous,
        edge1OverlapVtKnots: i
    } = this._getAllKnotsForBody1Edge(e), s = this._boolType  ! ==   r.MathAlg.BoolType.intersect, c = this._splitEdge(e, n, continuous, i, s);
if (this._nonManifoldEdgeMap)
for (const t of this._nonManifoldEdgeMap) {

    const n = t[1];
    for (const t of n) t.newEdge   == =  e  &&  t.overlapNewEdgeSegs.push(...c)
}
let brepUtil = !0;
const d = e.getCoedge3ds(),
wire = this._overlapEdgeEdges.filter((t => t.edge1   == =  e));
for (const e of c) {

    const t = e.getCurve().getRange(),
    n = wire.find((e => e.overlapInfos.find((e => e.range1.containsInterval(t, this._tol.numberEps)))));
    if (!n)
    if (1  ! ==   c.length)
    for (const t of d) {

        const n = new coedge3d(e, t.getSameDirWithEdge()),
        continuous = t.getWire(),
        alg = t.getIndexInWire(),
        r = t.getSameDirWithEdge() ? alg : alg + 1;
        continuous.insertCoedge3d(r, n)
    } else brepUtil = !1
}
brepUtil  &&  alg.add(e)
}
for (const e of continuous) {

    if (this._overlapEdgeFaces.find((t => t.edge   == =  e))) continue;
    t.set(e, e.getCurve().clone());
    const {

        edge2FaceKnots: n,
        edge2EdgeKnots: continuous,
        edge2OverlapVtKnots: i
    } = this._getAllKnotsForBody2Edge(e), s = this._boolType   == =  r.MathAlg.BoolType.union, c = this._splitEdge(e, n, continuous, i, s);
if (this._nonManifoldEdgeMap)
for (const t of this._nonManifoldEdgeMap) {

    const n = t[1];
    for (const t of n) t.newEdge   == =  e  &&  t.overlapNewEdgeSegs.push(...c)
}
let brepUtil = !0;
const d = e.getCoedge3ds(),
wire = this._overlapEdgeEdges.filter((t => t.edge2   == =  e));
for (const e of c) {

    const t = e.getCurve().getRange(),
    n = wire.find((e => e.overlapInfos.find((e => e.range2.containsInterval(t, this._tol.numberEps)))));
    if (!n)
    if (1  ! ==   c.length)
    for (const t of d) {

        const n = new coedge3d(e, t.getSameDirWithEdge()),
        continuous = t.getWire(),
        alg = t.getIndexInWire(),
        r = t.getSameDirWithEdge() ? alg : alg + 1;
        continuous.insertCoedge3d(r, n)
    } else brepUtil = !1
}
brepUtil  &&  alg.add(e)
}
for (const e of alg) this._deleteEdgeCoedges(e), e.getShell().deleteEdge(e);
return e
}
_addNewCoedgesToOverlapFacePairForOEF(e, t, n, continuous) {

    const alg = e.edge,
    i = e.face,
    s = this._getVariables(alg),
    [
        [c, brepUtil],
        [d, wire]
    ] = [s.faces, s.coedges],
vertex = t.newEdge,
edge = vertex.getCurve(),
shell = ke.FaceAndEdgeFaces(i, edge, [c, brepUtil], n, this._tol.lengthEps);
t.facesPos = shell;
const m = n[0],
face = m.isFaceSameDir,
brepBody = () => {

    const t = e.edgeFaces;
    for (const e of t) {

        if (m.face1   == =  e  ||  m.face2   == =  e) continue;
        if (void 0   == =  this._overlapFacePairs.find((t => t.face1   == =  i  &&  t.face2   == =  e  ||  t.face2   == =  i  &&  t.face1   == =  e))) return !1
    }
return !0
},
x = () => {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(vertex, e);
    this._faceAddCoedges(continuous, c, [t]);
    const n = wire.getSameDirWithEdge(),
    alg = new coedge3d(vertex, n);
    this._faceAddCoedges(continuous, brepUtil, [alg])
},
y = () => {

    if (m.face1   == =  c  ||  m.face2   == =  c) {

        const e = d.getSameDirWithEdge(),
        t = new coedge3d(vertex, e);
        this._faceAddCoedges(continuous, c, [t]);
        const n = c.getSameDirWithSurface()   == =  i.getSameDirWithSurface(),
        alg = m.isFaceSameDir   == =  n ? !e : e,
        r = new coedge3d(vertex, alg);
        this._faceAddCoedges(continuous, i, [r])
    } else {

    const e = wire.getSameDirWithEdge(),
    t = new coedge3d(vertex, e);
    this._faceAddCoedges(continuous, brepUtil, [t]);
    const n = brepUtil.getSameDirWithSurface()   == =  i.getSameDirWithSurface(),
    alg = m.isFaceSameDir   == =  n ? !e : e,
    r = new coedge3d(vertex, alg);
    this._faceAddCoedges(continuous, i, [r])
}
},
bodyUtil = () => {

    if (m.face1   == =  c  ||  m.face2   == =  c) {

        const e = wire.getSameDirWithEdge(),
        t = new coedge3d(vertex, e);
        this._faceAddCoedges(continuous, brepUtil, [t]);
        const n = d.getSameDirWithEdge(),
        alg = c.getSameDirWithSurface()   == =  i.getSameDirWithSurface(),
        s = new coedge3d(vertex, alg ? n : !n);
        this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  s.reverse(), this._faceAddCoedges(continuous, i, [s])
    } else {

    const e = d.getSameDirWithEdge(),
    t = new coedge3d(vertex, e);
    this._faceAddCoedges(continuous, c, [t]);
    const n = wire.getSameDirWithEdge(),
    alg = brepUtil.getSameDirWithSurface()   == =  i.getSameDirWithSurface(),
    s = new coedge3d(vertex, alg ? n : !n);
    this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  s.reverse(), this._faceAddCoedges(continuous, i, [s])
}
};
if (this._boolType   == =  r.MathAlg.Bool2dType.intersect)
if (face)
if (shell.position2   == =  xe.IN) x();
else {

    if (shell.position2  ! ==   xe.INOUT  &&  shell.position2  ! ==   xe.OUTIN) throw new Error("Boolean3d: wrong face face position");
    !1   == =  this._mergeFaceFlag  &&  y()
}
else shell.position2   == =  xe.IN  &&  (brepBody()  ||  bodyUtil());
else if (this._boolType   == =  r.MathAlg.Bool2dType.union)
if (face)
if (shell.position2   == =  xe.IN) !1   == =  this._mergeFaceFlag  &&  y();
else {

    if (shell.position2  ! ==   xe.INOUT  &&  shell.position2  ! ==   xe.OUTIN) throw new Error("Boolean3d: wrong face face position");
    x()
}
else if (shell.position2   == =  xe.IN);
else {

    if (shell.position2  ! ==   xe.INOUT  &&  shell.position2  ! ==   xe.OUTIN) throw new Error("Boolean3d: wrong face face position");
    bodyUtil()
} else if (this._boolType   == =  r.MathAlg.Bool2dType.difference)
if (i.getShell()   == =  this._body1)
if (face) {

    if (shell.position2   == =  xe.IN) brepBody()  ||  bodyUtil();
    else if (shell.position2  ! ==   xe.INOUT  &&  shell.position2  ! ==   xe.OUTIN) throw new Error("Boolean3d: wrong face face position")
} else if (shell.position2   == =  xe.IN) brepBody() ? !1   == =  this._mergeFaceFlag  &&  x() : this._mergeFaceFlag ? bodyUtil() : x();
else {

    if (shell.position2  ! ==   xe.INOUT  &&  shell.position2  ! ==   xe.OUTIN) throw new Error("Boolean3d: wrong face face position");
    !1   == =  this._mergeFaceFlag  &&  y()
} else if (face)
if (shell.position2   == =  xe.IN);
else {

    if (shell.position2  ! ==   xe.INOUT  &&  shell.position2  ! ==   xe.OUTIN) throw new Error("Boolean3d: wrong face face position");
    bodyUtil()
}
else if (shell.position2   == =  xe.IN) shell.position1   == =  xe.IN ? brepBody() ? x() : y() : !1   == =  this._mergeFaceFlag  &&  y();
else {

    if (shell.position2  ! ==   xe.INOUT  &&  shell.position2  ! ==   xe.OUTIN) throw new Error("Boolean3d: wrong face face position");
    x()
}
}
_dealOverlapEdgeFaces(e, t) {

    const n = new Set;
    for (const t of this._overlapEdgeFaces) {

        const continuous = t.edge,
        alg = t.face,
        i = alg.getSameDirWithSurface(),
        s = this._getVariables(continuous),
        [
            [c, brepUtil],
            [d, wire]
        ] = [s.faces, s.coedges],
    vertex = [];
    for (const e of this._overlapFacePairs)(e.face1  ! ==   alg  ||  e.face2  ! ==   c  &&  e.face2  ! ==   brepUtil)  &&  (e.face2  ! ==   alg  ||  e.face1  ! ==   c  &&  e.face1  ! ==   brepUtil)  ||  vertex.push(e);
    const edge = (e, t) => {

        const n = e.getSurface(),
        continuous = t.getSurface();
        if (!n.isPlane()  ||  !continuous.isPlane()) return r.CONST.MAX_INTEGER;
        const alg = continuous.distanceToPoint(n.getOrigin());
        if (alg > 10 * this._tol.lengthEps) return alg;
        const i = n.distanceToPoint(continuous.getOrigin());
        if (i > 10 * this._tol.lengthEps) return i;
        let s = Math.max(alg, i);
        for (const e of t.getVertexes()) {

            const t = n.distanceToPoint(e.getPoint());
            s = Math.max(s, t)
        }
    for (const t of e.getVertexes()) {

        const e = continuous.distanceToPoint(t.getPoint());
        s = Math.max(s, e)
    }
if (s < this._tol.lengthEps) {

    const e = n.getNorm().distanceTo(continuous.getNorm());
    return Math.max(s, e)
}
return s
},
shell = (t, n, continuous) => {

    if (!(vertex.length > 0))
    if (continuous)
    if (n.position1   == =  xe.IN);
    else if (n.position1   == =  xe.OUT) {

        const n = new coedge3d(t, !0),
        continuous = new coedge3d(t, !1);
        this._faceAddCoedges(e, alg, [n, continuous])
    } else {

    let continuous = i;
    if (n.position2   == =  xe.INOUT);
    else {

        if (n.position2  ! ==   xe.OUTIN) {

            const e = edge(alg, c),
            t = edge(alg, brepUtil),
            n = Math.min(e, t);
            if (n < 10 * this._tol.lengthEps) throw this._updateBooleanTolerance(2 * Math.sqrt(n)), this._errorCode = we.TolranceChange, new Error("Boolean3d: TolranceChange");
            throw new Error("Boolean3d: wrong face face position")
        }
    continuous = !i
}
const r = new coedge3d(t, continuous);
this._faceAddCoedges(e, alg, [r])
} else if (n.position1   == =  xe.IN) {

const n = new coedge3d(t, !0),
continuous = new coedge3d(t, !1);
this._faceAddCoedges(e, alg, [n, continuous])
} else if (n.position1   == =  xe.OUT);
else if (n.position1   == =  xe.OUTIN  ||  n.position1   == =  xe.INOUT) {

    let continuous = i;
    if (n.position2   == =  xe.INOUT) continuous = !i;
    else if (n.position2  ! ==   xe.OUTIN) {

        const e = edge(alg, c),
        t = edge(alg, brepUtil),
        n = Math.min(e, t);
        if (n < 10 * this._tol.lengthEps) throw this._updateBooleanTolerance(2 * Math.sqrt(n)), this._errorCode = we.TolranceChange, new Error("Boolean3d: TolranceChange");
        throw new Error("Boolean3d: wrong face face position")
    }
const r = new coedge3d(t, continuous);
this._faceAddCoedges(e, alg, [r])
}
},
m = (t, n, continuous) => {

    if (continuous) {

        if (n.position2   == =  xe.OUT  ||  n.position2   == =  xe.OUTIN) {

            const n = d.getSameDirWithEdge(),
            continuous = new coedge3d(t, n);
            this._faceAddCoedges(e, c, [continuous])
        } else n.position2   == =  xe.IN  ||  (n.position2, xe.INOUT);
    if (n.position2   == =  xe.OUT  ||  n.position2   == =  xe.INOUT) {

        const n = wire.getSameDirWithEdge(),
        continuous = new coedge3d(t, n);
        this._faceAddCoedges(e, brepUtil, [continuous])
    } else n.position2   == =  xe.IN  ||  (n.position2, xe.OUTIN)
} else {

if (n.position2   == =  xe.IN  ||  n.position2   == =  xe.INOUT) {

    const n = d.getSameDirWithEdge(),
    continuous = new coedge3d(t, n);
    this._faceAddCoedges(e, c, [continuous])
} else n.position2   == =  xe.OUT  ||  (n.position2, xe.OUTIN);
if (n.position2   == =  xe.IN  ||  n.position2   == =  xe.OUTIN) {

    const n = wire.getSameDirWithEdge(),
    continuous = new coedge3d(t, n);
    this._faceAddCoedges(e, brepUtil, [continuous])
} else n.position2   == =  xe.OUT  ||  (n.position2, xe.INOUT)
}
},
face = e => {

    const t = e.newEdge,
    n = t.getCurve(),
    continuous = ke.FaceAndEdgeFaces(alg, n, [c, brepUtil], []);
    e.facesPos = continuous, this._boolType   == =  r.MathAlg.Bool2dType.intersect ? (shell(t, continuous, !1), m(t, continuous, !1)) : this._boolType   == =  r.MathAlg.Bool2dType.union ? (shell(t, continuous, !0), m(t, continuous, !0)) : this._boolType   == =  r.MathAlg.Bool2dType.difference  &&  (alg.getShell()   == =  this._body1 ? (shell(t, continuous, !0), m(t, continuous, !1)) : (shell(t, continuous, !1), m(t, continuous, !0)))
};
for (const n of t.overlapInfos) vertex.length > 0 ? this._addNewCoedgesToOverlapFacePairForOEF(t, n, vertex, e) : face(n);
n.add(continuous)
}
for (const e of n) {

    if (t.has(e)) continue;
    let n;
    if (t.set(e, e.getCurve().clone()), e.getShell()   == =  this._body1) {

        const {

            edge1FaceKnots: t,
            edge1EdgeKnots: continuous,
            edge1OverlapVtKnots: alg
        } = this._getAllKnotsForBody1Edge(e), i = this._boolType  ! ==   r.MathAlg.BoolType.intersect;
    n = this._splitEdge(e, t, continuous, alg, i)
} else {

const {

    edge2FaceKnots: t,
    edge2EdgeKnots: continuous,
    edge2OverlapVtKnots: alg
} = this._getAllKnotsForBody2Edge(e), i = this._boolType   == =  r.MathAlg.BoolType.union;
n = this._splitEdge(e, t, continuous, alg, i)
}
let continuous = !0;
const alg = e.getCoedge3ds(),
i = this._overlapEdgeEdges.filter((t => t.edge1   == =  e  ||  t.edge2   == =  e)),
s = (t, n) => t.edge1   == =  e ? t.overlapInfos.find((e => e.range1.containsInterval(n, this._tol.numberEps))) : t.overlapInfos.find((e => e.range2.containsInterval(n, this._tol.numberEps))),
c = this._overlapEdgeFaces.filter((t => t.edge   == =  e));
for (const e of n) {

    const t = e.getCurve().getRange(),
    r = i.find((e => s(e, t)));
    if (r) continue;
    const brepUtil = c.find((e => e.overlapInfos.find((e => e.newEdge.getCurve().getRange().containsInterval(t, this._tol.numberEps)))));
    if (!brepUtil)
    if (1  ! ==   n.length)
    for (const t of alg) {

        const n = new coedge3d(e, t.getSameDirWithEdge()),
        continuous = t.getWire(),
        alg = t.getIndexInWire(),
        r = t.getSameDirWithEdge() ? alg : alg + 1;
        continuous.insertCoedge3d(r, n)
    } else continuous = !1
}
continuous  &&  (this._deleteEdgeCoedges(e), e.getShell().deleteEdge(e))
}
}
_dealVertexVertexOverlaps() {

    for (const e of this._overlapVertexVertexs) {

        const t = e.vt2.getEdges();
        for (const n of t) n.getStartVertex()   == =  e.vt2  &&  n.setStartVertex(e.vt1), n.getEndVertex()   == =  e.vt2  &&  n.setEndVertex(e.vt1);
        this._body2.addVertex(e.vt2)
    }
}
_findNoSplitWiresInFace(e) {

    const t = [];
    for (const n of e.getWires()) {

        if (0   == =  n.getCoedge3ds().length) continue;
        let e = !0;
        for (let t = 0; t < n.getCoedge3ds().length; t++) {

            const continuous = n.getCoedge3ds()[t],
            alg = n.getCoedge3ds()[(t + 1) % n.getCoedge3ds().length];
            continuous.getEndVertex()  ! ==   alg.getStartVertex()  &&  (e = !1)
        }
    if (!e) continue;
    let continuous = !1;
    for (const e of n.getCoedge3ds())
    if (this._splitedEdgeInfos.has(e.getEdge())) {

        continuous = !0;
        break
    }
if (continuous) continue;
const alg = n.getCoedge3ds().find((e => !e.getEdge().isDegenerate()));
alg  &&  t.push(n)
}
return t
}
_wireAndFacePostion(e, t) {

    let n;
    const continuous = e.getCoedge3ds().map((e => e.getStartVertex()));
    for (const e of continuous) {

        if (this._overlapEdgeEdges.find((t => t.edge1.getStartVertex()   == =  e  ||  t.edge1.getEndVertex()   == =  e  ||  t.edge2.getStartVertex()   == =  e  ||  t.edge2.getEndVertex()   == =  e))) continue;
        const t = this._overlapVertexVertexs.find((t => t.vt1   == =  e  ||  t.vt2   == =  e));
        if (!t) {

            n = e.getPoint();
            break
        }
}
if (!n) {

    for (const t of e.getCoedge3ds()) {

        const e = t.getEdge(),
        continuous = this._overlapEdgeEdges.find((t => t.edge1   == =  e  ||  t.edge2   == =  e));
        continuous  ||  (n = e.getCurve().getMidPt())
    }
if (!n) return 0
}
let alg = this._facePolyMap.get(t);
alg  ||  (alg = t.calcPolygon());
const i = t.getSurface().getUVAt(n);
return r.MathAlg.PositionJudge.ptToPolygon(i, alg, this._tol.numberEps)   == =  r.MathAlg.PtLoopPositonType.OUT ? 1 : -1
}
_wireAndBodyPostion(e, t) {

    let n;
    const continuous = e.getCoedge3ds().map((e => e.getStartVertex()));
    for (const e of continuous) {

        if (this._overlapEdgeEdges.find((t => t.edge1.getStartVertex()   == =  e  ||  t.edge1.getEndVertex()   == =  e  ||  t.edge2.getStartVertex()   == =  e  ||  t.edge2.getEndVertex()   == =  e))) continue;
        const t = this._overlapVertexVertexs.find((t => t.vt1   == =  e  ||  t.vt2   == =  e));
        if (!t) {

            n = e.getPoint();
            break
        }
}
if (!n) {

    for (const t of e.getCoedge3ds()) {

        const e = t.getEdge(),
        continuous = this._overlapEdgeEdges.find((t => t.edge1   == =  e  ||  t.edge2   == =  e));
        continuous  ||  (n = e.getCurve().getMidPt())
    }
if (!n) return 0
}
return this._pointToBodyPosition(n, t)
}
_BodyBodyPosition() {

    let e = xe.UNKWON,
    t = xe.UNKWON;
    if (this._overlapEdgeFaces.length > 0) {

        for (const n of this._overlapEdgeFaces) {

            const continuous = n.face,
            alg = n.overlapInfos;
            for (const n of alg) {

                const alg = {

                    position1: n.facesPos.position1,
                    position2: n.facesPos.position2
                };
            if (continuous.getShell()   == =  this._body2  &&  ([alg.position1, alg.position2] = [alg.position2, alg.position1]), e  ! ==   xe.OUT  &&  (e = alg.position1   == =  xe.IN ? xe.IN : alg.position1   == =  xe.UNKWON ? xe.UNKWON : xe.OUT), t  ! ==   xe.OUT  &&  (t = alg.position2   == =  xe.IN ? xe.IN : alg.position2   == =  xe.UNKWON ? xe.UNKWON : xe.OUT), e   == =  xe.OUT  &&  t   == =  xe.OUT) return brepBodyPositionType.OUTSIDE
        }
}
if (e   == =  xe.IN  &&  t   == =  xe.IN) return brepBodyPositionType.EQUAL;
if (e   == =  xe.IN  &&  t   == =  xe.OUT) return brepBodyPositionType.INSIDE;
if (e   == =  xe.OUT  &&  t   == =  xe.IN) return brepBodyPositionType.CONTAIN
}
if (this._overlapEdgeEdges.length > 0) {

    for (const n of this._overlapEdgeEdges) {

        const continuous = n.edge1,
        alg = n.edge2,
        r = this._getVariables(continuous),
        i = this._getVariables(alg),
        s = n.overlapInfos;
        for (const n of s) {

            if (!n.facesPos) {

                const e = continuous.getCurve().clone();
                e.setRange(n.range1), n.facesPos = ke.EdgeFacesAndEdgeFaces(e, n.isSameDir, r.faces, i.faces, [], this._tol.lengthEps)
            }
        if (e  ! ==   xe.OUT  &&  (e = n.facesPos.position1   == =  xe.IN ? xe.IN : n.facesPos.position1   == =  xe.UNKWON ? xe.UNKWON : xe.OUT), t  ! ==   xe.OUT  &&  (t = n.facesPos.position2   == =  xe.IN ? xe.IN : n.facesPos.position2   == =  xe.UNKWON ? xe.UNKWON : xe.OUT), e   == =  xe.OUT  &&  t   == =  xe.OUT) return brepBodyPositionType.OUTSIDE
    }
}
if (e   == =  xe.IN  &&  t   == =  xe.IN) return brepBodyPositionType.EQUAL;
if (e   == =  xe.IN  &&  t   == =  xe.OUT) return brepBodyPositionType.INSIDE;
if (e   == =  xe.OUT  &&  t   == =  xe.IN) return brepBodyPositionType.CONTAIN
}
throw new Error("Boolean3d： body与body位置关系错误")
}
_pointToBodyPosition(e, t) {

    let n = 0;
    for (; n < 20;) {

        n++;
        const continuous = new r.Vector3(Math.random(), Math.random(), Math.random()),
        alg = new r.Line3d(e, continuous, [0, r.CONST.MODEL_MAX_LENGTH]);
        let i = !1;
        const s = [];
        for (const e of t.getFaces()) {

            let t = this._facePolyMap.get(e);
            t  ||  (t = e.calcPolygon(), this._facePolyMap.set(e, t));
            const n = t.getLoops()[0].getBoundingBox(),
            continuous = e.getSurface(),
            c = continuous.getDomainU().set(n.min.x, n.max.x),
            brepUtil = continuous.getDomainV().set(n.min.y, n.max.y);
            if ([c, brepUtil].some((e => e instanceof r.PeriodInterval))) {

                const e = new r.Vector2(c.min - n.min.x, brepUtil.min - n.min.y);
                e.isZero()  ||  (t = t.transformed(r.Matrix3.makeTranslate(e)))
            }
        const d = [c, brepUtil],
        coedge3d = r.MathAlg.CalculateIntersect.curveSurfaceAll(alg, continuous, this._tol, d);
        for (const e of coedge3d) {

            if (continuous.getNormAt(e.surfaceUV).isPerpendicular(alg.getDirection(), this._tol.angleEps)) {

                i = !0;
                break
            }
        const n = r.MathAlg.PositionJudge.ptToPolygon(new r.Vector2(e.surfaceUV), t, this._tol.numberEps);
        if (n   == =  r.MathAlg.PtLoopPositonType.ONEDGE  ||  n   == =  r.MathAlg.PtLoopPositonType.ONVERTEX) {

            i = !0;
            break
        }
    n  ! ==   r.MathAlg.PtLoopPositonType.OUT  &&  s.push(e.point)
}
if (i) break
}
if (!i) return s.length % 2  ==  0 ? 1 : -1
}
return 0
}
_curveVertex(e, t, n, continuous) {

    const alg = e.getCurve(),
    i = n.getShell().getFaces(),
    s = e => {

        const t = alg.getPtAt(e),
        continuous = this._vertexOriginTopoInfos.get(n),
        s = (null  ==  continuous ? void 0 : continuous.origEdges)  ||  n.getEdges();
        for (const e of s) {

            if ((this._splitedEdgeInfos.get(e)  ||  e.getCurve()).containsPoint(t, this._tol.lengthEps)) return -1
        }
    const c = (null  ==  continuous ? void 0 : continuous.origFaces)  ||  n.getFaces(),
    brepUtil = new Set([...c, ...i]);
    let d = 0;
    for (; d < 20;) {

        d++;
        const e = new r.Vector3(Math.random(), Math.random(), Math.random()),
        n = new r.Line3d(t, e, [0, r.CONST.MODEL_MAX_LENGTH]);
        let continuous = !1;
        for (const e of s) {

            const t = e.getCurve();
            if (r.MathAlg.CalculateIntersect.curve3ds(n, t, this._tol).length > 0) {

                continuous = !0;
                break
            }
    }
if (continuous) continue;
const alg = [];
for (const e of brepUtil) {

    let t = this._facePolyMap.get(e);
    t  ||  (t = e.calcPolygon(), this._facePolyMap.set(e, t));
    const i = t.getLoops()[0].getBoundingBox(),
    s = e.getSurface(),
    c = s.getDomainU(),
    brepUtil = s.getDomainV(),
    d = [c.clone().set(i.min.x, i.max.x), brepUtil.clone().set(i.min.y, i.max.y)],
    coedge3d = r.MathAlg.CalculateIntersect.curveSurfaceAll(n, s, this._tol, d);
    for (const e of coedge3d) {

        if (s.getNormAt(e.surfaceUV).isPerpendicular(n.getDirection(), this._tol.angleEps)) {

            continuous = !0;
            break
        }
    if (r.MathAlg.PositionJudge.ptToPolygon(new r.Vector2(e.surfaceUV), t, this._tol.numberEps)  ! ==   r.MathAlg.PtLoopPositonType.OUT) {

        if (e.curveT < this._tol.lengthEps) return -1;
        alg.push(e.point)
    }
}
if (continuous) break
}
if (!continuous) return alg.length % 2  ==  0 ? 1 : -1
}
return 0
};
let c;
if (continuous) c = continuous < 2 * this._tol.lengthEps ? continuous : continuous / 2;
else {

    const e = alg.getRange();
    c = e.getLength() < .001 ? e.getLength() / 2 : .01
}
return {

    prev: s(t - c),
    next: s(t + c)
}
}
_sortXCurveVts(e, t) {

    const n = [];
    for (const continuous of e) {

        const e = t.getParamAt(continuous.getPoint());
        n.push({

            newXVt: continuous,
            param: e
        })
}
n.sort(((e, t) => e.param - t.param));
const continuous = n.map((e => e.newXVt));
return e.splice(0, e.length, ...continuous), n.map((e => e.param))
}
_getOverlapFacePairs() {

    const e = [],
    t = [],
    n = [];
    for (const n of this._body1.getFaces()) n.getSurface().isPlane() ? e.push(n) : t.push(n);
    for (const t of this._body2.getFaces()) t.getSurface().isPlane() ? e.push(t) : n.push(t);
    this._getOverlapPlaneFacePairs(e), this._getOtherOverlapFacePairs(t, n)
}
_getIntersectFacesPairs() {

    const e = [];
    for (const t of this._body1.getFaces()) {

        const n = t.getBoundingBox();
        this._bodyBox1.union(n);
        const continuous = t.getSurface();
        for (const alg of this._body2.getFaces()) {

            const i = alg.getBoundingBox();
            this._bodyBox2.union(i);
            const s = alg.getSurface();
            if (n.intersectsBox(i, this._tol.lengthEps)) {

                const n = {

                    face1: t,
                    face2: alg,
                    isOverlap: !1
                };
            e.push(n);
            let i = r.MathAlg.CalculateOverlap.isSurfacesCoplaner(continuous, s, this._tol);
            if (!i  &&  continuous.isPlane()  &&  s.isPlane()  &&  t.getVertexes().every((e => s.containsPoint(e.getPoint())))  &&  alg.getVertexes().every((e => continuous.containsPoint(e.getPoint())))  &&  (i = !0), i) {

                const e = continuous.getPtAt(new r.Vector2(0, 0)),
                i = continuous.getNormAt(new r.Vector2(0, 0)),
                c = s.getNormAtPoint(e),
                brepUtil = i.dot(c) > 0,
                d = t.getSameDirWithSurface()   == =  alg.getSameDirWithSurface();
                n.isOverlap = !0, n.isFaceSameDir = d   == =  brepUtil, this._overlapFacePairs.push(n)
            }
    }
}
}
return this._body1.getFaces.length + this._body2.getFaces.length > 1e4  &&  this._getOverlapFacePairs(), e
}
_addEdgeKnot(e, t, n, continuous, alg) {

    const r = e.get(t);
    if (r) r.edgeFaceKnots.push(...n), r.edgeEdgeKnots.push(...continuous), r.edgeVertexKnots.push(...alg);
    else {

        const r = {

            edgeVertexKnots: alg,
            edgeEdgeKnots: continuous,
            edgeFaceKnots: n
        };
    e.set(t, r)
}
}
_addEdgeFaceKnotToSet(e, t) {

    let n = !1;
    const continuous = e.edge,
    alg = this._edgeEdgeKnots.filter((e => e.edge1   == =  continuous  ||  e.edge2   == =  continuous));
    for (const t of alg) {

        if (t.xPtInfo.point.sqDistanceTo(e.xPtInfo.point) < this._tol.lengthEps2) return
    }
const r = t.filter((t => t.edge   == =  e.edge  &&  t.face   == =  e.face));
for (const t of r) {

    if (t.xPtInfo.point.sqDistanceTo(e.xPtInfo.point) < this._tol.lengthEps2) {

        n = !0;
        break
    }
}
n  ||  (t.push(e), this._addEdgeKnot(this._edgeKnots, e.edge, [e], [], []))
}
_faceAddCoedges(e, t, n) {

    const continuous = e.get(t);
    continuous ? continuous.push(...n) : e.set(t, n)
}
_deleteEdgeCoedges(e) {

    const t = e.getCoedge3ds();
    for (let e = 0; e < t.length; e++) {

        const n = t[e].getFace().getWires();
        for (const continuous of n) continuous.deleteCoedge3d(t[e]);
        t[e].dispose(), e--
    }
}
_deleteUsedCoedges(e, t) {

    for (let n = 0; n < e.length; n++) t.find((t => t   == =  e[n]))  ||  (e.splice(n, 1), n--)
}
_getOverlapPlaneFacePairs(e) {

    const t = this._getOverlapPlaneFaces(e);
    for (const e of t) {

        const t = Array.from(e.keys()),
        n = t.filter((e => e.getShell()   == =  this._body1)),
        continuous = t.filter((e => e.getShell()   == =  this._body2));
        if (0  ! ==   n.length  &&  0  ! ==   continuous.length)
        for (const t of n) {

            const n = e.get(t);
            for (const alg of continuous) {

                const continuous = {

                    face1: t,
                    face2: alg,
                    isOverlap: !0,
                    isFaceSameDir: n   == =  e.get(alg)
                };
            this._overlapFacePairs.push(continuous)
        }
}
}
}
_getOverlapPlaneFaces(e) {

    const t = [],
    n = this._tol.edgeLengthEps,
    continuous = (e, t, continuous, alg) => {

        let r;
        e.sort(t);
        for (let t = 0; t < e.length; t = r) {

            r = t + 1;
            const i = continuous(e[t]);
            for (; r < e.length  &&  continuous(e[r]) - i < n;) r++;
            r > t + 1  &&  alg(e.slice(t, r))
        }
},
alg = e => {

    const n = e[0].face.getSurface().getNorm();
    e[0].face.getSameDirWithSurface()  ||  n.multiply(-1);
    const continuous = new Map;
    for (const t of e) {

        const e = t.face,
        alg = e.getSurface().getNorm().dot(n) > 0   == =  e.getSameDirWithSurface();
        continuous.set(e, alg)
    }
t.push(continuous)
},
i = e => {

    continuous(e, this._sortZ, (e => e.position.z), alg)
},
s = {

    x: Math.random(),
    y: Math.random(),
    z: Math.random()
},
c = [];
for (const t of e) {

    const e = t.getSurface(),
    continuous = e.getNorm(),
    alg = e.getOrigin().dot(continuous);
    Math.abs(alg) > n ? continuous.multiply(alg) : (continuous.multiply(r.CONST.MODEL_MAX_LENGTH), continuous.dot(s) < 0  &&  continuous.reverse()), c.push({

        face: t,
        position: continuous
    })
}
return continuous(c, this._sortXYZ, (e => e.position.x), (e => {

    continuous(e, this._sortYZ, (e => e.position.y), i)
})), t
}
_sortXYZ(e, t) {

    const n = e.position,
    continuous = t.position;
    return n.x  ! ==   continuous.x ? n.x - continuous.x : n.y  ! ==   continuous.y ? n.y - continuous.y : n.z  ! ==   continuous.z ? n.z - continuous.z : e.face.tag < t.face.tag ? -1 : 1
}
_sortYZ(e, t) {

    const n = e.position,
    continuous = t.position;
    return n.y  ! ==   continuous.y ? n.y - continuous.y : n.z  ! ==   continuous.z ? n.z - continuous.z : e.face.tag < t.face.tag ? -1 : 1
}
_sortZ(e, t) {

    const n = e.position,
    continuous = t.position;
    return n.z  ! ==   continuous.z ? n.z - continuous.z : e.face.tag < t.face.tag ? -1 : 1
}
_getOtherOverlapFacePairs(e, t) {

    for (const n of e) {

        const e = n.getSurface();
        for (const continuous of t) {

            const t = continuous.getSurface();
            if (r.MathAlg.CalculateOverlap.isSurfacesCoplaner(e, t)) {

                const e = n.getSameDirWithSurface()   == =  continuous.getSameDirWithSurface(),
                t = {

                    face1: n,
                    face2: continuous,
                    isOverlap: !0,
                    isFaceSameDir: e
                };
            this._overlapFacePairs.push(t)
        }
}
}
}
_wiresPositionJudge(e, t) {

    const n = e.loop.getAllPoints();
    if (r.MathAlg.PositionJudge.ptToLoop(n[0], t.loop, this._tol.lengthEps).type   == =  r.MathAlg.PtLoopPositonType.IN) return 1;
    const continuous = t.loop.getAllPoints();
    return r.MathAlg.PositionJudge.ptToLoop(continuous[0], e.loop, this._tol.lengthEps).type   == =  r.MathAlg.PtLoopPositonType.IN ? 2 : 0
}
_isInOutWire(e, t) {

    const n = e.loop.getAllPoints();
    return r.MathAlg.PositionJudge.ptToLoop(n[0], t.loop, this._tol.lengthEps).type   == =  r.MathAlg.PtLoopPositonType.IN
}
_sortWires(e, t, n) {

    const continuous = [];
    if (0   == =  new face(e.clone(), t, n).getWires().length) return [];
    const alg = [],
    i = [];
    for (const e of n) {

        const t = e.calcLoop(),
        n = t.calcArea();
        n > r.Tolerance.EDGE_LENGTH_EPS2 ? alg.push({

            wire: e,
            loop: t,
            area: n
        }) : i.push({

        wire: e,
        loop: t,
        area: n
    })
}
for (const e of alg) continuous.push({

    wires: [e],
    isCCW: !0
});
for (const e of i) {

    let t = !1;
    for (const n of continuous) {

        if (this._isInOutWire(e, n.wires[0])) {

            n.wires.push(e), t = !0;
            break
        }
}
t  ||  continuous.push({

    wires: [e],
    isCCW: !1
})
}
const s = [];
for (const e of continuous) {

    for (let t = 0; t < s.length; t++) {

        const n = s[t];
        this._isInOutWire(n, e.wires[0])  &&  (e.wires.push(n), s.splice(t, 1), t--)
    }
const t = e.wires.slice(1);
for (let n = 0; n < t.length; n++)
for (let continuous = n + 1; continuous < t.length; continuous++) {

    const alg = this._wiresPositionJudge(t[n], t[continuous]);
    1   == =  alg ? (s.push(t[n]), e.wires.splice(n + 1, 1)) : 2   == =  alg  &&  (s.push(t[continuous]), e.wires.splice(continuous + 1, 1))
}
}
return s.length > 0  &&  s.map((e => continuous.push({

    wires: [e],
    isCCW: !1
}))), continuous
}
_newFacesFromWires(e, t, n) {

    var continuous;
    if (0   == =  n.length) return [];
    const alg = [],
    i = new face(e.clone(), t, n);
    if (1   == =  n.length) return alg.push(i), alg;
    const s = [],
    c = [];
    for (const e of n) {

        const t = e.calcLoop(),
        n = t.calcArea();
        n > r.Tolerance.EDGE_LENGTH_EPS2 ? s.push({

            wire: e,
            loop: t,
            area: n
        }) : c.push({

        wire: e,
        loop: t,
        area: n
    })
}
if (0   == =  s.length) {

    let e = !0;
    for (const t of c) {

        if (!(Math.abs(t.area) < this._tol.lengthEps)) {

            e = !1;
            break
        }
    for (const n of t.wire.getCoedge3ds())
    if ((null   == =  (continuous = n.getTwin())  ||  void 0   == =  continuous ? void 0 : continuous.getWire())  ! ==   t.wire) {

        e = !1;
        break
    }
}
if (!e) throw new Error("Boolean3d： face搜环wire错误")
} else if (1   == =  s.length) {

const n = new face(e.clone(), t, [s[0].wire, ...c.map((e => e.wire))]);
return i.deleteAllWires(), alg.push(n), alg
}
const brepUtil = [];
for (let e = 0; e < s.length; e++) {

    const t = s[e],
    n = t.loop;
    let continuous;
    brepUtil.length > e ? continuous = brepUtil[e] : (continuous = [t.wire], brepUtil.push(continuous));
    for (let t = 0; t < c.length; t++) {

        const alg = c[t].loop;
        if (r.MathAlg.PositionJudge.ptToLoop(alg.getAllCurves()[0].getStartPt(), n).type   == =  r.MathAlg.PtLoopPositonType.OUT) {

            if (e   == =  s.length - 2) {

                const n = [s[e + 1].wire, c[t].wire];
                brepUtil.push(n), c.splice(t, 1), t--
            }
    } else continuous.push(c[t].wire), c.splice(t, 1), t--
}
}
i.deleteAllWires();
for (const n of brepUtil) {

    const continuous = new face(e.clone(), t, n);
    alg.push(continuous)
}
return alg
}
_postProcess(e) {

    for (const t of e.getFaces()) {

        const n = t.getSurface();
        if (n.isUPeriodic()  ||  n.isVPeriodic()) continue;
        const continuous = t.getWires();
        for (const n of continuous)
        if (!(1   == =  n.getCoedge3ds().length  &&  n.getCoedge3ds()[0].getCurve().isPeriodic()  &&  n.getCoedge3ds()[0].getCurve().getRange().getLength() > this._tol.numberEps)) {

            for (let t = 0; t < n.getCoedge3ds().length; t++) {

                const continuous = n.getCoedge3ds()[t],
                alg = n.getCoedge3ds()[(t + 1) % n.getCoedge3ds().length];
                if (continuous.getEdge()   == =  alg.getEdge()) {

                    const r = continuous.getEdge();
                    if (r  &&  2   == =  r.getCoedge3ds().length) {

                        const i = [r.getStartVertex(), r.getEndVertex()];
                        n.deleteCoedge3d(continuous), n.deleteCoedge3d(alg), continuous.dispose(), alg.dispose(), 0   == =  r.getCoedge3ds().length  &&  e.deleteEdge(r);
                        for (const t of i) {

                            const n = t.getEdges().filter((t => t.getShell()   == =  e));
                            0   == =  n.length  &&  e.deleteVertex(t)
                        }
                    t--
                }
        }
}
0   == =  n.getCoedge3ds().length  &&  t.deleteWire(n)
}
0   == =  t.getWires().length  &&  (r.MathError.warn("Boolean3d: face搜还可能出了问题"), e.deleteFace(t))
}
}
_dealNonManifoldBodys() {

    let e = !1;
    for (const t of [...this._body1.getEdges(), ...this._body2.getEdges()]) t.getCoedge3ds().length > 2  &&  (e = !0);
    e  &&  (this._nonManifoldEdgeMap = new Map);
    const t = e => {

        for (const t of e.getEdges()) {

            const n = t.getCoedge3ds();
            if (n.length > 2) {

                const continuous = n.length / 2,
                alg = [],
                r = t.getCurve().getMidPt(),
                i = t.getCurve().getMidTangent(),
                [s, c] = Me(t);
                for (const e of c) {

                    const t = e.getFace(),
                    n = t.getSurface().getUVAt(r),
                    continuous = t.getNormAt(n);
                    for (const n of s) {

                        const s = n.getFace();
                        if (e.getWire()   == =  n.getWire()  &&  void 0  ! ==   e.getWire()) {

                            alg.push({

                                lCoedge: n,
                                lFace: s,
                                rCoedge: e,
                                rFace: t
                            });
                        continue
                    }
                const c = s.getSurface().getUVAt(r),
                brepUtil = s.getNormAt(c);
                if (brepUtil.isSameDirection(continuous)) {

                    alg.push({

                        lCoedge: n,
                        lFace: s,
                        rCoedge: e,
                        rFace: t
                    });
                continue
            }
        brepUtil.cross(continuous).dot(i) > 0  &&  alg.push({

            lCoedge: n,
            lFace: s,
            rCoedge: e,
            rFace: t
        })
}
}
if (0   == =  alg.length) throw new Error("Boolean3d：非流形body处理错误");
const brepUtil = [];
brepUtil.push({

    newEdge: t,
    overlapNewEdgeSegs: []
});
for (let n = 0; n < continuous - 1; n++) {

    const continuous = new edge(t.getCurve().clone(), t.getStartVertex(), t.getEndVertex());
    e.addEdge(continuous), brepUtil.push({

        newEdge: continuous,
        overlapNewEdgeSegs: []
    });
alg[n].lCoedge.setEdge(continuous);
alg[n].rCoedge.setEdge(continuous)
}
this._nonManifoldEdgeMap.set(t, brepUtil)
}
}
};
t(this._body1), t(this._body2)
}
_mergeNonManifoldEdges() {

    for (const e of this._nonManifoldEdgeMap) {

        const t = e[1];
        let n = !1;
        for (let e = 1; e < t.length; e++) {

            const continuous = t[e].overlapNewEdgeSegs;
            continuous.length > 0  &&  (n = !0);
            for (let e = 0; e < continuous.length; e++) {

                const n = continuous[e].getCoedge3ds();
                for (let continuous = 0; continuous < n.length; continuous++) void 0   == =  n[continuous].getParent() ? n[continuous].dispose() : n[continuous].setEdge(t[0].overlapNewEdgeSegs[e]), continuous--
            }
    }
if (!1   == =  n)
for (let e = 1; e < t.length; e++) {

    const n = t[e].newEdge.getCoedge3ds();
    for (let e = 0; e < n.length; e++) void 0   == =  n[e].getParent() ? n[e].dispose() : n[e].setEdge(t[0].newEdge), e--
}
}
}
_aligning() {

    let e = !0;
    const t = this._tol.lengthEps2 / 1e4,
    n = [];
    for (const continuous of this._body1.getVertexs())
    for (const alg of this._body2.getVertexs()) {

        const r = continuous.getPoint().sqDistanceTo(alg.getPoint());
        r  <=  t ? e = !1 : r < 2 * this._tol.lengthEps2  &&  n.push(continuous.getPoint().subtracted(alg.getPoint()))
    }
if (!e  &&  n.length > 0) return void this._updateBooleanTolerance(2 * this._tol.lengthEps);
let continuous = !1;
const alg = [],
i = [];
for (const e of this._body1.getEdges()) {

    const s = e.getCurve();
    for (const e of this._body2.getEdges()) {

        const c = e.getCurve();
        if (s.isLine3d()  &&  c.isLine3d()) {

            let e = s.getDirection().angle(c.getDirection());
            if (e = e > r.CONST.PI_2 ? r.CONST.PI - e : e, e < this._tol.angleEps / 10) {

                continuous = !0;
                const e = s.getProjectedPtBy(c.getMidPt()).subtracted(c.getMidPt()),
                alg = e.getSqLength();
                alg  <=  t ? i.push(s.getDirection()) : alg  <=  2 * this._tol.lengthEps2  &&  n.push(e)
            } else if (e < 2 * this._tol.angleEps) {

            const e = s.getProjectedPtBy(c.getStartPt()).sqDistanceTo(c.getStartPt());
            if (e  <=  100 * this._tol.lengthEps2) {

                const t = s.getProjectedPtBy(c.getEndPt()).sqDistanceTo(c.getEndPt()),
                n = c.getProjectedPtBy(s.getStartPt()).sqDistanceTo(s.getStartPt()),
                continuous = c.getProjectedPtBy(s.getEndPt()).sqDistanceTo(s.getEndPt()),
                r = Math.max(e, t, n, continuous);
                alg.push(Math.sqrt(r))
            }
    }
}
}
}
if (continuous  &&  alg.length > 0) return void this._updateBooleanTolerance(2 * this._tol.lengthEps);
if (!e  &&  n.length > 0) return void this._updateBooleanTolerance(2 * this._tol.lengthEps);
const s = [];
for (const e of this._body1.getFaces()) e.getSurface().isCylinder()  &&  s.push(e);
const c = [];
for (const e of this._body2.getFaces()) e.getSurface().isCylinder()  &&  c.push(e);
const brepUtil = (e, t) => !(!e.isEqualAB(this._tol.lengthEps)  ||  !t.isEqualAB(this._tol.lengthEps))  &&  Math.abs(e.getRadius() - t.getRadius()) < this._tol.lengthEps;
if (s.length > 0  &&  c.length > 0)
for (const e of s) {

    const continuous = e.getSurface();
    for (const e of c) {

        const alg = e.getSurface();
        if (continuous.getCenterAxis().isParallel(alg.getCenterAxis())  &&  brepUtil(continuous, alg)) {

            const e = alg.getCoord().getOrigin().subtracted(continuous.getCoord().getOrigin()),
            r = e.dot(continuous.getCenterAxis()),
            s = e.subtracted(continuous.getCenterAxis().multiplied(r)),
            c = s.getSqLength();
            c  <=  t ? i.push(continuous.getCoord().getDz()) : c  <=  2 * this._tol.lengthEps2  &&  n.push(s)
        }
}
}
if (0   == =  n.length) return;
if (!e  &&  n.length > 0) return void this._updateBooleanTolerance(2 * this._tol.lengthEps);
let d, coedge3d = !0;
if (1   == =  n.length) d = n[0];
else {

    const e = this._tol.lengthEps / 10;
    for (const t of n)
    if (void 0   == =  d) d = t;
    else {

        if (d.equals(t, e)) continue;
        if (!d.equals(t, 2 * e)) {

            coedge3d = !1;
            break
        }
    d = d.midTo(t)
}
}
if (coedge3d  &&  d) {

    for (const t of i)
    if (!t.isParallel(d, this._tol.lengthEps)) {

        e = !1;
        break
    }
} else e = !1;
e ? this._body2.translate(d) : this._updateBooleanTolerance(2 * this._tol.lengthEps)
}
_dealDegenerateEdgesAndFaces(e) {

    const t = this._tol.lengthEps / 10,
    n = [];
    for (const continuous of e.getEdges())
    if (!continuous.isDegenerate()) {

        if (continuous.getStartVertex().tag   == =  continuous.getEndVertex().tag) {

            let e = !1;
            for (const t of continuous.getFaces())
            if (!t.getSurface().isPlane()  &&  !t.getSurface().isCylinder()) {

                e = !0;
                break
            }
        if (e) continue
    }
continuous.getStartVertex().getPoint().equals(continuous.getEndVertex().getPoint(), t)  &&  (continuous.getCurve().isLine3d()  ||  continuous.getCurve().isArc3d()  &&  continuous.getCurve().getRange().getLength() < t)  &&  n.push(continuous)
}
const continuous = new Set;
for (const t of n) {

    const alg = t.getStartVertex(),
    r = alg.getEdges(),
    i = t.getEndVertex(),
    s = i.getEdges();
    if (r.length > s.length) {

        for (const e of s) e.getStartVertex()   == =  i ? e.setStartVertex(alg) : e.setEndVertex(alg);
        e.deleteVertex(i)
    } else {

    for (const e of r) e.getStartVertex()   == =  alg ? e.setStartVertex(i) : e.setEndVertex(i);
    e.deleteVertex(alg)
}
const c = t.getCoedge3ds();
for (const e of c) {

    const t = e.getFace();
    continuous.add(t);
    e.getWire().deleteCoedge3d(e), 1   == =  t.getCoedge3ds().length  &&  t.getCoedge3ds()[0].getCurve().isLine3d()  &&  n.push(e.getEdge())
}
t.dispose(), e.deleteEdge(t)
}
const alg = e => {

    for (const t of e)
    if (!t.getCurve().isLine3d()) return !1;
    return !0
},
r = (t, n, continuous, alg) => {

    const r = continuous.getWire(),
    i = r.getCoedge3ds().findIndex((e => e   == =  continuous));
    r.replaceCoedge3d(i, [t]);
    continuous.getSameDirWithEdge()   == =  n.getSameDirWithEdge()  &&  t.reverse(), (t => {

        const n = t.getCoedge3ds();
        for (let e = 0; e < n.length; e++) {

            const t = n[e].getWire();
            t  &&  (t.deleteCoedge3d(n[e]), e--)
        }
    t.dispose(), e.deleteEdge(t)
})(n.getEdge()), alg.dispose(), e.deleteFace(alg)
};
for (const t of continuous) {

    const n = t.getCoedge3ds();
    if (alg(n))
    if (n.length < 1) e.deleteFace(t);
    else {

        if (1   == =  n.length) throw new Error("Boolean3d: 处理退化face出现错误！");
        if (2   == =  n.length) {

            const continuous = n[0].getEdge();
            if (continuous   == =  n[1].getEdge()  &&  4   == =  (null  ==  continuous ? void 0 : continuous.getCoedge3ds().length)) {

                t.dispose(), e.deleteFace(t);
                continue
            }
        const alg = n[0].getTwin(),
        i = n[1].getTwin();
        if (alg  &&  i) {

            const e = alg.getFace(),
            continuous = i.getFace();
            if (t.getSurface().isPlane()  &&  e.getSurface().isPlane()  &&  continuous.getSurface().isPlane()) {

                const i = t.getSurface().getNorm(),
                s = e.getSurface().getNorm(),
                c = continuous.getSurface().getNorm();
                if (i.angle(s) < i.angle(c)) {

                    r(n[1], n[0], alg, t);
                    continue
                }
        }
    r(n[0], n[1], i, t)
}
}
}
}
if (n.length > 0) {

    for (const t of e.getEdges()) t.updateTolerance();
    e.updateTolerance()
}
}
_getVariables(e) {

    const t = this._edgeOriginTopoInfos.get(e);
    if (t) {

        return {

            faces: [t.leftFace, t.rightFace],
            coedges: [t.leftCoedge, t.rightCoedge]
        }
}
const [n, continuous] = Te(e);
return {

    faces: [n.getFace(), continuous.getFace()],
    coedges: [n, continuous]
}
}
}
class bodyEdit {

    static planeCutBody(e, t) {

        return Ie.execute(e, t)
    }
static aligningForArchitecture(e, t) {

    return rt.aligningForArchi(e, t)
}
static boolean(e, t, n, continuous = !0, alg = !1) {

    return new rt(e, t, n, continuous, alg).execute()
}
}! function(e, t, n, continuous) {

var alg, r = arguments.length,
i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
else
for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
r > 3  &&  i  &&  Object.defineProperty(t, n, i)
}([Object(r.LogCall)()], bodyEdit, "boolean", null);
class continuousEdge {

    constructor(e, t, n) {

        this._edges = e, this._flags = t, this._refCurve = n
    }
getEdges() {

    return this._edges
}
getFlags() {

    return this._flags
}
getRefCurve() {

    return this._refCurve
}
isClose() {

    const e = this._edges.length;
    if (e  <=  1) return !1;
    const t = this._flags[0] ? this._edges[0].getStartVertex().getPoint() : this._edges[0].getEndVertex().getPoint(),
    n = this._flags[e - 1] ? this._edges[e - 1].getEndVertex().getPoint() : this._edges[e - 1].getStartVertex().getPoint();
    return t.equals(n)
}
getBoundingBox() {

    const e = new r.Box3;
    return this._edges.forEach((t => {

        e.union(t.getBoundingBox())
    })), e
}
getSmoothPoly() {

    if (!this._edges.length) return;
    const e = [];
    e.push(this._flags[0] ? this._edges[0].getStartVertex().getPoint() : this._edges[0].getEndVertex().getPoint());
    for (let t = 0; t < this._edges.length; t++) e.push(this._flags[t] ? this._edges[t].getEndVertex().getPoint() : this._edges[t].getStartVertex().getPoint());
    return new r.SmoothPoly3d(e)
}
}
class continuousFace {

    constructor(e) {

        this._faces = e
    }
getFaces() {

    return this._faces
}
isPlane() {

    if (!this._faces.length) return !1;
    const e = this._faces.map((e => e.getSurface()));
    return !!e.every((t => t.isCoplanar(e[0])))
}
}
const lt = "$CE_ID",
dt = "$CE_";
class continuousUtil {

    static getAllInteractiveEdges(e) {

        const t = e.getEdges().filter((e => !this.isValidSmoothEdge(e))),
        n = new Set,
        continuous = new Set,
        alg = new Set;
        for (const e of t) {

            if (alg.has(e)) continue;
            const t = this._getContinuousEdges(e);
            t ? (continuous.add(t), t.getEdges().forEach((e => alg.add(e)))) : n.add(e)
        }
    return {

        edges: n,
        contEdges: continuous
    }
}
static getSmoothCurvesFromWire(e) {

    const t = new Set;
    e.getCoedge3ds().forEach((e => t.add(e.getEdge())));
    const n = {

        getEdges: () => Array.from(t)
    },
continuous = this.getAllInteractiveEdges(n),
alg = [],
r = new Set;
for (const t of e.getCoedge3ds()) {

    const e = t.getEdge();
    if (continuous.edges.has(e)) alg.push(t.getCurve());
    else
    for (const n of continuous.contEdges) {

        if (r.has(n)) continue;
        const continuous = n.getEdges().indexOf(e);
        if (continuous > -1) {

            const e = n.getSmoothPoly();
            e  &&  alg.push(n.getFlags()[continuous]   == =  t.getSameDirWithEdge() ? e : e.reverse()), r.add(n);
            break
        }
}
}
return alg
}
static isValidSmoothEdge(e) {

    if (!e.getSmooth()) return !1;
    let t = 0;
    for (const n of e.getCoedge3ds()) n.getWire()  &&  n.getFace()  &&  (t  +=  1);
    return 2   == =  t
}
static getAllInteractiveFaces(e) {

    const t = e.getEdges().filter((e => this.isValidSmoothEdge(e))),
    n = new Set;
    for (const e of t) e.getFaces().filter((e => e)).forEach((e => n.add(e)));
    const continuous = new Set,
    alg = new Set,
    r = new Set;
    for (const e of n) {

        if (r.has(e)) continue;
        const t = this._getContinuousFaces(e);
        t  &&  (alg.add(t), t.getFaces().forEach((e => r.add(e))))
    }
for (const t of e.getFaces()) r.has(t)  ||  continuous.add(t);
return {

    faces: continuous,
    contFaces: alg
}
}
static addContinuousEdgeInfo(e, t) {

    const n = new Map;
    for (const continuous of e) {

        const e = t(continuous);
        if (!e) continue;
        let alg = n.get(e);
        if (!alg) {

            const t = continuous.getParent();
            if (!t) continue;
            alg = this._addContinuousEdge(t, e), n.set(e, alg)
        }
    this._setContinuousEdgeId(continuous, alg)
}
}
static cloneContinuousEdgeInfo(e, t, n) {

    var continuous;
    const alg = this._groupEdgesByContinuousEdgeId(e);
    for (const [e, r] of alg) {

        const alg = r[0].getParent(),
        i = null   == =  (continuous = t(r[0]))  ||  void 0   == =  continuous ? void 0 : continuous.getParent();
        if (!alg  ||  !alg.getData()  ||  !i) continue;
        let s = alg.getData()[e];
        if (!s) continue;
        s = s.clone(), n  &&  s.transform(n);
        const c = this._addContinuousEdge(i, s);
        r.forEach((e => {

            const n = t(e);
            n  &&  this._setContinuousEdgeId(n, c)
        }))
}
}
static transformContinuousEdgeInfo(e, t) {

    const n = this._groupEdgesByContinuousEdgeId(e);
    for (const [e, continuous] of n) {

        const n = continuous[0].getParent();
        if (!n  ||  !n.getData()) continue;
        const alg = n.getData()[e];
        alg  &&  (n.getData()[e] = alg.clone().transform(t))
    }
}
static transferContinuousEdgeInfo(e, t, n, continuous = !0) {

    if (t   == =  n  ||  !t.getData()) return;
    const alg = this._groupEdgesByContinuousEdgeId(e);
    for (const [e, r] of alg) {

        const alg = t.getData()[e];
        if (!alg) continue;
        const i = this._addContinuousEdge(n, alg.clone());
        r.forEach((e => this._setContinuousEdgeId(e, i))), continuous  &&  this._removeContinuousEdgeInfo(t, e)
    }
}
static removeContinuousEdgeInfo(e) {

    const t = this._groupEdgesByContinuousEdgeId(e);
    for (const [e, n] of t) {

        const t = n[0].getParent();
        t  &&  t.getData()  &&  (this._removeContinuousEdgeInfo(t, e), n.forEach((e => this._removeContinuousEdgeId(e))))
    }
}
static removeUnusedContinuousEdgeInfo(e) {

    const t = e.getData();
    if (!t) return;
    const n = new Map;
    for (const e in t) e.startsWith(dt)  &&  n.set(e, 0);
    if (n.size  <=  0) return;
    const continuous = e.getEdges();
    for (const e of continuous) {

        const t = this._getContinuousEdgeId(e);
        t  &&  n.set(t, 1)
    }
for (const [e, continuous] of n) 0   == =  continuous  &&  delete t[e]
}
static getContinuousEdgeInfo(e) {

    const t = this._getContinuousEdgeId(e),
    n = e.getParent();
    if (t  &&  n  &&  n.getData()) return n.getData()[t]
}
static _addContinuousEdge(e, t) {

    const n = this._createContinuousEdgeInfoId(e);
    let continuous = e.getData();
    return continuous  ||  (continuous = {
    }, e.setData(continuous)), continuous[n] = t, n
}
static _createContinuousEdgeInfoId(e) {

    const t = e.getData();
    if (!t) return dt + "0";
    let n = -1;
    for (const e in t) {

        if (!e.startsWith(dt)) continue;
        const t = parseInt(e.slice(4), void 0);
        !Number.isNaN(t)  &&  t > n  &&  (n = t)
    }
return dt + (n + 1).toString()
}
static _removeContinuousEdgeInfo(e, t) {

    const n = e.getData();
    n  &&  delete n[t]
}
static _setContinuousEdgeId(e, t) {

    let n = e.getData();
    n  ||  (n = {
    }, e.setData(n)), n[lt] = t
}
static _getContinuousEdgeId(e) {

    const t = e.getData();
    if (t) return t[lt]
}
static _removeContinuousEdgeId(e) {

    const t = e.getData();
    t  &&  t[lt]  &&  delete t[lt]
}
static _groupEdgesByContinuousEdgeId(e) {

    const t = new Map;
    for (const n of e) {

        const e = this._getContinuousEdgeId(n);
        if (!e) continue;
        let continuous = t.get(e);
        continuous  ||  (continuous = [], t.set(e, continuous)), continuous.push(n)
    }
return t
}
static _getNextContinuousEdge(e, t) {

    const n = t ? e.getEndVertex() : e.getStartVertex();
    if (!n.getSmooth()) return;
    const continuous = n.getEdges().filter((t => t  ! ==   e  &&  !t.getSmooth()));
    return 1   == =  continuous.length ? continuous[0] : void 0
}
static _getConnectedContinuousEdges(e, t, n) {

    const continuous = [],
    alg = [];
    let r = e,
    i = t;
    do {

        const t = this._getNextContinuousEdge(r, i);
        if (!t  ||  n.has(t)  ||  t   == =  e) break;
        n.add(t);
        i = (i ? r.getEndVertex() : r.getStartVertex())   == =  t.getStartVertex(), continuous.push(t), alg.push(i), r = t
    } while (r);
return {

    edges: continuous,
    flags: alg
}
}
static _getContinuousEdges(e) {

    const t = new Set,
    n = this._getConnectedContinuousEdges(e, !0, t),
    continuous = this._getConnectedContinuousEdges(e, !1, t);
    if (0   == =  n.edges.length  &&  0   == =  continuous.edges.length) return;
    continuous.edges.reverse(), continuous.flags = continuous.flags.map((e => !e)), continuous.edges.push(e), continuous.flags.push(!0);
    const alg = continuous.edges.concat(n.edges),
    r = continuous.flags.concat(n.flags);
    return new continuousEdge(alg, r, this.getContinuousEdgeInfo(e))
}
static _getContinuousFaces(e) {

    if (!this._hasSmoothEdgeInFace(e)) return;
    let t = [e];
    const n = new Set(t),
    continuous = new Set;
    for (; t.length > 0;) {

        const e = [];
        for (let alg = 0, r = t.length; alg < r; alg++) {

            const r = t[alg],
            i = this._getNextContinuousFaces(r, n, continuous);
            e.push(...i)
        }
    t = e
}
if (0   == =  n.size) return;
const alg = Array.from(n);
return new continuousFace(alg)
}
static _hasSmoothEdgeInFace(e) {

    return e.getEdges().some((e => this.isValidSmoothEdge(e)))
}
static _getNextContinuousFaces(e, t, n) {

    const continuous = [],
    alg = e.getEdges();
    for (let r = 0, i = alg.length; r < i; r++) {

        const i = alg[r];
        if (n.has(i)) continue;
        n.add(i);
        const s = this._getNextContinuousFace(e, i);
        s  &&  !t.has(s)  &&  (t.add(s), continuous.push(s))
    }
return continuous
}
static _getNextContinuousFace(e, t) {

    if (!t.getSmooth()) return;
    const n = t.getFaces().filter((t => t  &&  t  ! ==   e));
    return 1   == =  n.length ? n[0] : void 0
}
}

function mergeShells(e, t, n) {

    const continuous = function(e, t) {

        const n = new Set(e);
        if (t) {

            const t = shellModelingUtil.divideFacesIntoConnectGroups(e, !0),
            n = [];
            for (const e of t) {

                const t = new Set;
                e.forEach((e => {

                    t.add(e.getShell()), e.getVertexes().forEach((e => {

                        const n = e.getParent();
                        n  &&  t.add(n)
                    })), e.getEdges().forEach((e => {

                    const n = e.getParent();
                    n  &&  t.add(n)
                }))
        })), n.push(t)
}
return n
}
let continuous = 1;
const alg = new Map,
r = new Map;
for (const e of n) {

    const t = new Set([e.getShell()]);
    e.getVertexes().forEach((e => {

        e.getFaces().forEach((e => t.add(e.getShell())));
        const n = e.getParent();
        n  &&  t.add(n)
    })), e.getEdges().forEach((e => {

    const n = e.getParent();
    n  &&  t.add(n)
}));
let n = [];
for (const e of t) {

    const t = alg.get(e);
    t  &&  n.push(t)
}
if (n = n.filter(((e, t) => n.indexOf(e)   == =  t)), n.length  >=  1) {

    const e = r.get(n[0]);
    for (let t = 1; t < n.length; t++) r.get(n[t]).forEach((t => e.add(t))), r.delete(n[t]);
    t.forEach((t => e.add(t))), e.forEach((e => alg.set(e, n[0])))
} else {

const e = continuous++;
t.forEach((t => alg.set(t, e))), r.set(e, t)
}
}
return Array.from(r.values())
}(e, n),
alg = [],
r = new Map;
for (const e of continuous) {

    if (e.size  <=  1) continue;
    let n;
    if (t) {

        const continuous = Array.from(e).filter((e => t.findIndex((t => t   == =  e)) > 0));
        continuous.length  &&  (n = continuous[0])
    }
n  ||  (n = Array.from(e).sort(((e, t) => t.getVertexs().length - e.getVertexs().length))[0]);
const continuous = [];
r.set(n, continuous);
for (const t of e) {

    if (t   == =  n) continue;
    alg.push(t), continuous.push(...t.getFaces());
    const e = t.getFaces(),
    r = t.getEdges(),
    i = t.getVertexs();
    for (let continuous = e.length - 1; continuous  >=  0; continuous--) {

        const alg = e[continuous];
        t.deleteFace(alg), n.addFace(alg)
    }
for (const e of r) t.deleteEdge(e), n.addEdge(e);
for (const e of i) t.deleteVertex(e), n.addVertex(e);
continuousUtil.transferContinuousEdgeInfo(r, t, n)
}
}
return {

    deleteShell: alg,
    addFaceMap: r
}
}
const pt = {

    x: 0,
    y: 0
};
class continuousUVComputor {

    static tessellateFaces(e, t = !0) {

        if (e.length  <=  0) return;
        if (1   == =  e.length) return e[0].tessellate().mesh;
        let n;
        t  &&  (n = this._computeFacesUVMapping(e));
        const continuous = [];
        for (const alg of e) {

            const e = this._tesslateFace(alg);
            if (e  &&  (continuous.push(e), t)) {

                const t = n.faceUVMapping.get(alg);
                if (!t) continue;
                this._recalculateMeshUV(alg, e, t, n.linear)
            }
    }
return this._mergeMesh(continuous)
}
static _ptToKey(e) {

    return e.map((e => Math.round(1e6 * e).toFixed(0))).join("_")
}
static _tesslateFace(e) {

    const t = e.tessellate().mesh;
    if (!t) return;
    const n = new Map;
    e.getEdges().filter((e => e.getSmooth())).forEach((e => {

        const t = e.getStartVertex().getPoint().toArray3(),
        continuous = e.getEndVertex().getPoint().toArray3(),
        alg = e.getFaces();
        if (2  ! ==   alg.length) return;
        const r = alg[0].getNormAt(pt),
        i = alg[1].getNormAt(pt),
        s = r.add(i).normalize().toArray3();
        n.set(this._ptToKey(t), s), n.set(this._ptToKey(continuous), s)
    }));
for (let e = 0; e < t.vertices.length; e++) {

    const continuous = this._ptToKey(t.vertices[e]),
    alg = n.get(continuous);
    alg  &&  (t.normals[e] = alg)
}
return t
}
static _computeFacesUVMapping(e) {

    const t = new Set;
    e.slice(0, 2).forEach((e => e.getVertexes().forEach((e => t.add(e)))));
    let n = e[0].getEdges().filter((e => e.getSmooth()));
    n.push(...e[1].getEdges().filter((e => e.getSmooth()))), e.length > 2  &&  (n.push(...e[2].getEdges().filter((e => e.getSmooth()))), e[2].getVertexes().forEach((e => t.add(e)))), n = Array.from(new Set(n));
    const continuous = n.filter((e => !!e.getDirection));
    let alg = !1,
    r = !1,
    i = !1;
    const s = Array.from(t).every((e => e.getEdges().filter((e => e.getSmooth())).length  <=  2));
    if (s  &&  continuous.length > 0) {

        const e = continuous.map((e => e.getCurve().getDirection()));
        e.every((t => t.isParallel(e[0]))) ? alg = !0 : r = !0
    } else i = !0;
const c = new Map;
return alg ? this._calCylinderUVRange(e, c) : r ? this._calConeUVRange(e, c) : i  &&  this._calTorusUVRange(e, c), {

    faceUVMapping: c,
    linear: alg
}
}
static _calCompressUVRange(e, t, n) {

    let continuous = t.getCurve().getDirection(),
    alg = !0;
    const r = e.getSurface(),
    i = continuous.dot(r.getCoord().getDx()),
    s = continuous.dot(r.getCoord().getDy());
    Math.abs(i) > Math.abs(s) ? i < 0  &&  (continuous = continuous.reversed(), alg = !1) : s < 0  &&  (continuous = continuous.reversed(), alg = !1);
    const c = [],
    brepUtil = (e, t, n) => {

        let continuous = t ? e.getStartVertex().getEdges() : e.getEndVertex().getEdges();
        return continuous = continuous.filter((t => t  ! ==   e  &&  (t.getStartVertex().getSmooth()  ||  t.getEndVertex().getSmooth())  &&  t.getFaces().indexOf(n) > -1)), continuous.length ? continuous[0] : void 0
    },
d = brepUtil(t, alg, e),
coedge3d = brepUtil(t, !alg, e),
wire = e.getSurface().getNorm(),
vertex = continuous.cross(wire),
edge = e.getVertexes().some((e => this._onRefSide(e.getPoint(), t.getStartVertex().getPoint(), vertex))),
shell = [];
shell.push({

    face: e,
    refV: continuous,
    refN: wire,
    v0: alg ? t.getStartVertex() : t.getEndVertex(),
    v1: alg ? t.getEndVertex() : t.getStartVertex(),
    uEdge0: d,
    uEdge1: coedge3d,
    refVEdge: t,
    right: edge
});
const m = (e, t, n, continuous, alg, r, i) => {

    for (; n  &&  t  &&  t.getSmooth();) {

        const s = continuous   == =  r ? n.getEndVertex() : n.getStartVertex(),
        c = t.getFaces().filter((t => t  &&  t  ! ==   e));
        if (n = void 0, c.length) {

            e = c[0];
            const continuous = s.getEdges().filter((n => n  ! ==   t  &&  e.getEdges().indexOf(n) > -1));
            continuous.length  &&  i.findIndex((t => t.face   == =  e)) < 0  &&  (n = continuous[0])
        }
    if (n) {

        let c = n.getCurve().getDirection();
        continuous = !0, r   == =  (n.getEndVertex()   == =  s)  &&  (c = c.reversed(), continuous = !1);
        const d = brepUtil(n, continuous, e),
        coedge3d = brepUtil(n, !continuous, e);
        t = r ? coedge3d : d;
        const wire = {

            face: e,
            refV: c,
            refN: e.getSurface().getNorm(),
            v0: continuous ? n.getStartVertex() : n.getEndVertex(),
            v1: continuous ? n.getEndVertex() : n.getStartVertex(),
            uEdge0: d,
            uEdge1: coedge3d,
            refVEdge: n,
            right: alg
        };
    r ? i.push(wire) : i.unshift(wire)
}
}
};
m(shell[0].face, shell[0].uEdge1, t, alg, shell[0].right, !0, shell), m(shell[0].face, shell[0].uEdge0, t, alg, shell[0].right, !1, shell);
let face = 0,
brepBody = shell[face].uEdge0 ? shell[face].uEdge0.getCurve().getLength() : 0;
for (let e = 1; e < shell.length; e++) {

    const t = shell[e].uEdge0 ? shell[e].uEdge0.getCurve().getLength() : 0;
    t > brepBody  &&  (face = e, brepBody = t)
}
const x = shell[face].v0.getPoint().distanceTo(shell[face].v1.getPoint());
if (shell[0].v0   == =  shell[shell.length - 1].v1)
for (; face;) {

    const e = shell.shift();
    shell.push(e), face--
}
c.push(shell);
const y = (e, t, n, continuous, alg, r) => {

    do {

        const i = [];
        let s = t.getStartVertex().getPoint();
        const d = r ? n.cross(alg) : alg.cross(n),
        coedge3d = e.getEdges().filter((e => e.getSmooth()  &&  e  ! ==   t)).filter((e => this._onRefSide(e.getStartVertex().getPoint(), s, d)));
        if (coedge3d.length) {

            t = coedge3d[0], s = t.getStartVertex().getPoint();
            const e = t.getCurve().getDirection();
            continuous = !0, e.dot(n) < 0 ? (n = e.reversed(), continuous = !1) : n = e
        }
    const wire = t.getFaces().filter((e => e)).filter((t => t  ! ==   e)).filter((e => e.getVertexes().some((e => this._onRefSide(e.getPoint(), s, d)))));
    if (e = wire.length  &&  c.findIndex((e => e[face].face   == =  wire[0])) < 0 ? wire[0] : void 0) {

        alg = e.getSurface().getNorm();
        const s = brepUtil(t, continuous, e),
        d = brepUtil(t, !continuous, e),
        coedge3d = {

            face: e,
            refV: n,
            refN: alg,
            v0: continuous ? t.getStartVertex() : t.getEndVertex(),
            v1: continuous ? t.getEndVertex() : t.getStartVertex(),
            uEdge0: s,
            uEdge1: d,
            refVEdge: t,
            right: r
        };
    i.push(coedge3d), m(i[0].face, i[0].uEdge1, t, continuous, i[0].right, !0, i), m(i[0].face, i[0].uEdge0, t, continuous, i[0].right, !1, i), r ? c.push(i) : c.unshift(i)
}
} while (e)
},
bodyUtil = shell[face].refVEdge.getStartVertex()   == =  shell[face].v0;
y(shell[face].face, shell[face].refVEdge, shell[face].refV, bodyUtil, shell[face].refN, !0), y(shell[face].face, shell[face].refVEdge, shell[face].refV, bodyUtil, shell[face].refN, !1);
let b = 0;
for (const e of c) {

    let t = 0;
    if (1   == =  e.length) {

        const t = e[0].uEdge1 ? e[0].uEdge1.getCurve().getLength() : 0;
        brepBody = Math.max(brepBody, t)
    }
for (const continuous of e) {

    let e = continuous.v0,
    alg = continuous.uEdge0 ? continuous.uEdge0.getAnotherVertex(e) : e,
    r = continuous.v1,
    i = continuous.uEdge1 ? continuous.uEdge1.getAnotherVertex(r) : r;
    continuous.right  ||  (alg = continuous.v0, e = continuous.uEdge0 ? continuous.uEdge0.getAnotherVertex(alg) : alg, i = continuous.v1, r = continuous.uEdge1 ? continuous.uEdge1.getAnotherVertex(i) : i);
    const s = b,
    c = b + brepBody,
    brepUtil = t,
    d = t + x,
    coedge3d = [e.getPoint(), alg.getPoint(), i.getPoint(), r.getPoint()],
    wire = [
        [s, brepUtil],
        [c, brepUtil],
        [c, d],
        [s, d]
    ];
n.set(continuous.face, {

    pts: coedge3d,
    uvs: wire
}), t = d
}
b  +=  brepBody
}
}
static _calTorusUVRange(e, t) {

    let n;
    for (const t of e) {

        const e = t.getEdges();
        if (4   == =  e.length  &&  e.every((e => e.getSmooth()))) {

            n = t;
            break
        }
}
if (!n) return;
const continuous = n.getWires()[0].getCoedge3ds(),
alg = continuous[0].getEdge(),
r = continuous[1].getEdge(),
i = continuous[2].getEdge(),
s = continuous[3].getEdge(),
c = alg.getCurve().getLength() - i.getCurve().getLength(),
brepUtil = r.getCurve().getLength() - s.getCurve().getLength();
let d;
d = Math.abs(brepUtil) < Math.abs(c) ? r : alg, this._calCompressUVRange(n, d, t)
}
static _calConeUVRange(e, t) {

    const n = e[0],
    continuous = n.getEdges().filter((e => e.getSmooth()))[0];
    this._calCompressUVRange(n, continuous, t)
}
static _calCylinderUVRange(e, t) {

    const n = e[0],
    continuous = n.getEdges().filter((e => e.getSmooth()))[0];
    let alg = continuous.getCurve(),
    i = alg.getDirection();
    const s = n.getSurface(),
    c = i.dot(s.getCoord().getDx()),
    brepUtil = i.dot(s.getCoord().getDy());
    Math.abs(c) > Math.abs(brepUtil) ? c < 0  &&  (i = i.reversed(), alg = alg.reversed()) : brepUtil < 0  &&  (i = i.reversed(), alg = alg.reversed());
    const d = new Map;
    let coedge3d, wire;
    const vertex = e => {

        let t = d.get(e);
        return t  ||  (t = i.dot(e.getPoint()), d.set(e, t)), (void 0   == =  wire  ||  t < wire)  &&  (wire = t), t
    },
edge = (e, t, n, continuous) => {

    const alg = t.getClosestPoint(e.getPoint()),
    i = e.getPoint().subtracted(alg);
    let s = i.getLength();
    r.MathUtil.isNearlyZero(s)  ||  t.getDirection().cross(n).dot(i) < 0  &&  (s = -s);
    const c = continuous + s;
    return (void 0   == =  coedge3d  ||  c < coedge3d)  &&  (coedge3d = c), c
},
shell = (e, n, continuous, alg, s, c) => {

    do {

        const brepUtil = continuous.getOrigin(),
        d = c ? i.cross(s) : s.cross(i),
        coedge3d = e.getEdges().filter((e => e.getSmooth()  &&  e  ! ==   n)).filter((e => this._onRefSide(e.getStartVertex().getPoint(), brepUtil, d)));
        if (coedge3d.length) {

            n = coedge3d[0];
            const e = r.MathAlg.Distance.pointToCurve3d(n.getStartVertex().getPoint(), continuous);
            c ? alg  +=  e : alg  -=  e, (continuous = n.getCurve()).getDirection().isSameDirection(i)  ||  (continuous = continuous.reversed())
        }
    const wire = n.getFaces().filter((e => e)).filter((t => t  ! ==   e)).filter((e => e.getVertexes().some((e => this._onRefSide(e.getPoint(), brepUtil, d))))),
    shell = e;
    if (e = wire.length  &&  !t.get(wire[0]) ? wire[0] : void 0) {

        s = e.getSurface().getNorm();
        const n = this._getTriangleVertexFromFace(e);
        if (n) {

            const r = n.map((e => [edge(e, continuous, s, alg), vertex(e)]));
            t.set(e, {

                pts: n.map((e => e.getPoint())),
                uvs: r
            })
    }
} else c  ||  shell.getVertexes().map((e => edge(e, continuous, s, alg)))
} while (e)
},
m = n.getSurface().getNorm(),
face = this._getTriangleVertexFromFace(n),
brepBody = face.map((e => [edge(e, alg, m, 0), vertex(e)]));
if (t.set(n, {

    pts: face.map((e => e.getPoint())),
    uvs: brepBody
}), shell(n, continuous, alg, 0, m, !0), shell(n, continuous, alg, 0, m, !1), void 0  ! ==   coedge3d  &&  void 0  ! ==   wire)
for (const e of t.values())
for (const t of e.uvs) t[0]  -=  coedge3d, t[1]  -=  wire
}
static _recalculateMeshUV(e, t, n, continuous) {

    if (!continuous) return this._recalculateMeshUVByInvBilinear(e, t, n);
    {

        const e = n.pts,
        continuous = n.uvs;
        if (e.length < 3  ||  continuous.length < 3) return !1;
        const alg = e[1].subtracted(e[0]),
        i = e[2].subtracted(e[0]),
        s = new r.Vector2(continuous[0][0], continuous[0][1]),
        c = new r.Vector2(continuous[1][0] - continuous[0][0], continuous[1][1] - continuous[0][1]),
        brepUtil = new r.Vector2(continuous[2][0] - continuous[0][0], continuous[2][1] - continuous[0][1]),
        d = alg.x * i.y - i.x * alg.y,
        coedge3d = alg.x * i.z - i.x * alg.z,
        wire = alg.y * i.z - i.y * alg.z;
        let vertex;
        if (r.MathUtil.isNearlyZero(d))
        if (r.MathUtil.isNearlyZero(coedge3d)) {

            if (r.MathUtil.isNearlyZero(wire)) return !1;
            vertex = 3
        } else vertex = 2;
    else vertex = 1;
    const edge = t => {

        const n = t.subtracted(e[0]);
        let continuous = 1,
        r = 1;
        return 1   == =  vertex ? (continuous = (n.x * i.y - i.x * n.y) / d, r = (alg.x * n.y - n.x * alg.y) / d) : 2   == =  vertex ? (continuous = (n.x * i.z - i.x * n.z) / coedge3d, r = (alg.x * n.z - n.x * alg.z) / coedge3d) : 3   == =  vertex  &&  (continuous = (n.y * i.z - i.y * n.z) / wire, r = (alg.y * n.z - n.y * alg.z) / wire), s.added(c.multiplied(continuous).add(brepUtil.multiplied(r)))
    };
for (let e = 0; e < t.uvs.length; e++) {

    const n = new r.Vector3(t.vertices[e]);
    t.uvs[e] = edge(n).toArray2()
}
}
return !0
}
static _recalculateMeshUVByInvBilinear(e, t, n) {

    const continuous = e.getSurface(),
    alg = n.pts,
    i = n.uvs;
    if (4  ! ==   alg.length  ||  4  ! ==   i.length) return !1;
    const s = continuous.getUVAt(alg[0]),
    c = continuous.getUVAt(alg[1]),
    brepUtil = continuous.getUVAt(alg[3]),
    d = continuous.getUVAt(alg[2]),
    coedge3d = new r.Vector2(s.x, s.y),
    wire = new r.Vector2(c.x, c.y),
    vertex = new r.Vector2(brepUtil.x, brepUtil.y),
    edge = new r.Vector2(d.x, d.y),
    shell = 1e-4,
    m = new r.InvBilinear(i[0][0], i[1][0], i[0][1], i[2][1], coedge3d, wire, vertex, edge);
    for (let e = 0; e < t.uvs.length; e++) {

        const n = t.uvs[e],
        continuous = new r.Vector2(n[0], n[1]);
        let alg;
        alg = continuous.equals(coedge3d, shell) ? i[0] : continuous.equals(wire, shell) ? i[1] : continuous.equals(vertex, shell) ? i[3] : continuous.equals(edge, shell) ? i[2] : m.solve(continuous), alg  &&  (t.uvs[e] = alg)
    }
return !0
}
static _mergeMesh(e) {

    if (!e.length) return;
    const t = e[0];
    for (let n = 1; n < e.length; n++) {

        const continuous = e[n],
        alg = t.vertices.length;
        continuous.vertices.forEach((e => t.vertices.push(e))), continuous.normals.forEach((e => t.normals.push(e))), continuous.uvs.forEach((e => t.uvs.push(e))), continuous.faces.forEach((e => {

            t.faces.push([e[0] + alg, e[1] + alg, e[2] + alg])
        }))
}
return t
}
static _getTriangleVertexFromFace(e) {

    const t = e.getVertexes();
    if (t.length < 3) return;
    const n = [];
    n.push(t[0]);
    const continuous = t[1].getPoint().subtracted(t[0].getPoint());
    r.MathUtil.isNearlyZero(continuous.getLength())  ||  n.push(t[1]);
    for (let e = 2; e < t.length; e++) {

        const alg = t[e].getPoint().subtracted(t[0].getPoint());
        if (!continuous.isParallel(alg)) {

            n.push(t[e]);
            break
        }
}
return n
}
static _onRefSide(e, t, n) {

    return r.MathUtil.isNearlyBigger(n.dot(e.subtracted(t)), 0)
}
}
class ft {

    static createSingWireShell(e, t, n) {

        const continuous = n  ||  r.Tolerance.DEFAULT,
        alg = new shell;
        if (!this._checkCurve3dsStrictValid(t, continuous.lengthEps)) return alg;
        const i = new face(e, !0),
        s = this._createWireFromCurve3ds(alg, t);
        return i.addWire(s), alg.addFace(i), alg
    }
static createShell(e, t, n) {

    const continuous = n  ||  r.Tolerance.DEFAULT,
    alg = new shell;
    for (const e of t)
    if (!this._checkCurve3dsStrictValid(e, continuous.lengthEps)) return alg;
    const i = new face(e, !0);
    for (const e of t) {

        const t = this._createWireFromCurve3ds(alg, e);
        i.addWire(t)
    }
return alg.addFace(i), alg
}
static createShells(e, t, n, continuous) {

    const alg = continuous  ||  r.Tolerance.DEFAULT,
    i = [];
    if (n  &&  n.checkOverlap) {

        const continuous = {

            pointVertexMap: new Map,
            curveEdgesMap: new Map
        },
    r = [];
    for (const i of t) {

        const t = new shell,
        s = new face(e.clone(), !0);
        for (const e of i) {

            const r = this._createWireFromCurve3dsWithCache(t, e, continuous, alg, n);
            s.addWire(r)
        }
    t.addFace(s), r.push(s)
}
mergeShells(r, void 0, !0);
let s = r.map((e => e.getShell()));
s = Array.from(new Set(s)), i.push(...s)
} else t.forEach((t => i.push(this.createShell(e, t, alg))));
return i
}
static _checkCurve3dsStrictValid(e, t) {

    const n = e[e.length - 1].getEndPt();
    for (let continuous = 0; continuous < e.length; continuous++)
    if (0   == =  continuous) {

        if (!e[continuous].getStartPt().equals(n, t)) return !1
    } else if (!e[continuous].getStartPt().equals(e[continuous - 1].getEndPt(), t)) return !1;
return !0
}
static _createWireFromCurve3ds(e, t) {

    const n = new wire,
    continuous = new vertex(t[0].getStartPt());
    let alg = continuous;
    e.addVertex(continuous);
    for (let r = 0; r < t.length; r++) {

        let i;
        if (r   == =  t.length - 1) i = new edge(t[r], alg, continuous);
        else {

            const n = new vertex(t[r].getEndPt());
            e.addVertex(n), i = new edge(t[r], alg, n), alg = n
        }
    e.addEdge(i);
    const s = new coedge3d(i, !0);
    n.addCoedge3d(s)
}
return n
}
static _createWireFromCurve3dsWithCache(e, t, n, continuous, alg) {

    const i = (t, n) => {

        let alg;
        for (const [e, r] of n)
        if (e.equals(t, continuous.lengthEps)) {

            alg = r;
            break
        }
    return alg  ||  (alg = new vertex(t), e.addVertex(alg), n.set(t, alg)), alg
},
s = [];
for (const c of t) {

    let t, brepUtil = !0;
    for (const [e, alg] of n.curveEdgesMap)
    if (r.MathAlg.PositionJudge.curveCurveOverlap(e, c, continuous.lengthEps, continuous.angleEps)   == =  r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) {

        t = alg.slice(), brepUtil = e.getStartPt().equals(c.getStartPt(), continuous.lengthEps)  &&  e.getStartTangent().equals(c.getStartTangent(), continuous.lengthEps), brepUtil  ||  t.reverse();
        break
    }
if (!t) {

    if (t = [], alg  &&  alg.smoothTess) {

        const e = c.discrete();
        for (let continuous = 0; continuous < e.length - 1; continuous++) {

            const alg = i(e[continuous], n.pointVertexMap),
            s = i(e[continuous + 1], n.pointVertexMap);
            continuous + 1  ! ==   e.length - 1  &&  s.setSmooth(!0);
            const c = new edge(new r.Line3d(alg.getPoint(), s.getPoint()), alg, s);
            t.push(c)
        }
} else {

const e = i(c.getStartPt(), n.pointVertexMap),
continuous = i(c.getEndPt(), n.pointVertexMap);
t.push(new edge(c, e, continuous))
}
t.forEach((t => e.addEdge(t))), n.curveEdgesMap.set(c, t), continuousUtil.addContinuousEdgeInfo(t, (() => c))
}
for (const e of t) {

    const t = new coedge3d(e, brepUtil);
    s.push(t)
}
}
return new wire(s)
}
}
var mt = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
};
class shellBuilder {

    static createShell(e, t, n) {

        const continuous = {

            addShells: []
        };
    return continuous.addShells.push(ft.createShell(e, t, n)), continuous
}
static createFacesFromCurves(e, t, n, continuous) {

    const alg = {
    };
return alg.addShells = ft.createShells(e, t, n, continuous), alg
}
}
mt([Object(r.LogCall)()], shellBuilder, "createShell", null), mt([Object(r.LogCall)()], shellBuilder, "createFacesFromCurves", null);
class Et {

    constructor(e) {

        this._contextShells = e
    }
getContextShells() {

    return this._contextShells
}
execute() {

    const e = this._executeImpl(),
    {

        addShells: t,
        modifiedShellsMap: n
    } = e,
continuous = [];
if (t  &&  continuous.push(...t), n  &&  continuous.push(...n.keys()), this._validateResult()) {

    const t = [];
    if (continuous.forEach((e => t.push(...diagnoseShell.execute(e)))), t.length) throw e.topoErrors = t, new Error(this.constructor.name + "操作后, Brep数据不合法")
}
return e
}
_validateResult() {

    return !0
}
}

function xt(e, t, n, continuous, alg) {

    let r = e.get(t);
    r  ||  (r = {

        addFaces: [],
        deleteFaces: [],
        modifiedFaces: []
    }, e.set(t, r)), n  &&  r.addFaces.push(...n), continuous  &&  r.deleteFaces.push(...continuous), alg  &&  r.modifiedFaces.push(...alg)
}

function mergeShellModelingResult(e, t) {

    if (!e.errorStr  &&  t.errorStr  &&  (e.errorStr = t.errorStr), t.addShells  &&  (e.addShells ? e.addShells.push(...t.addShells) : e.addShells = t.addShells), t.deleteShells) {

        e.deleteShells = e.deleteShells  ||  [];
        for (const n of t.deleteShells) {

            if (e.addShells) {

                const t = e.addShells.indexOf(n);
                if (t > -1) {

                    e.addShells.splice(t, 1);
                    continue
                }
        }
    e.deleteShells.push(n), e.modifiedShellsMap  &&  e.modifiedShellsMap.delete(n)
}
}
if (t.modifiedShellsMap) {

    e.modifiedShellsMap = e.modifiedShellsMap  ||  new Map;
    for (const [n, continuous] of t.modifiedShellsMap) {

        if (e.addShells) {

            if (e.addShells.indexOf(n) > -1) continue
        }
    const t = e.modifiedShellsMap.get(n);
    if (t) {

        if (continuous.addFaces  &&  (t.addFaces ? t.addFaces.push(...continuous.addFaces) : t.addFaces = continuous.addFaces), continuous.deleteFaces) {

            t.deleteFaces = t.deleteFaces  ||  [];
            for (const e of continuous.deleteFaces) {

                if (t.addFaces) {

                    const n = t.addFaces.indexOf(e);
                    if (n > -1) {

                        t.addFaces.splice(n, 1);
                        continue
                    }
            }
        if (t.deleteFaces.push(e), t.modifiedFaces) {

            const n = t.modifiedFaces.indexOf(e);
            n > -1  &&  t.modifiedFaces.splice(n, 1)
        }
}
}
if (continuous.modifiedFaces) {

    t.modifiedFaces = t.modifiedFaces  ||  [];
    for (const e of continuous.modifiedFaces) {

        if (t.addFaces) {

            const n = t.addFaces.indexOf(e);
            if (n > -1) {

                t.addFaces.splice(n, 1);
                continue
            }
    }
t.modifiedFaces.indexOf(e) < 0  &&  t.modifiedFaces.push(e)
}
}
} else e.modifiedShellsMap.set(n, continuous)
}
}
if (t.evolutionMap)
if (e.evolutionMap) {

    const n = new Map,
    continuous = new Set;
    for (const [alg, r] of e.evolutionMap) {

        const e = new Set;
        for (const n of r) {

            let alg = t.evolutionMap.get(n);
            alg ? continuous.add(n) : alg = [n], alg.forEach((t => e.add(t)))
        }
    n.set(alg, Array.from(e))
}
for (const [e, alg] of t.evolutionMap)
if (!continuous.has(e)) {

    const t = n.get(e);
    t ? t.push(...alg) : n.set(e, alg)
}
e.evolutionMap = n
} else e.evolutionMap = new Map(t.evolutionMap)
}

function wt(e, t, n) {

    const continuous = t.tag  ||  t;
    e.evolutionMap = e.evolutionMap  ||  new Map;
    let alg = e.evolutionMap.get(continuous);
    alg  ||  (alg = [], e.evolutionMap.set(continuous, alg)), alg.push(n.tag)
}

function bt(e, t) {

    if (e.getStartVertex()   == =  t  ||  e.getEndVertex()   == =  t) return [];
    const n = e.getCurve(),
    continuous = n.split([n.getParamAt(t.getPoint())]);
    if (2  ! ==   continuous.length) return [];
    const alg = new edge(continuous[0], e.getStartVertex(), t),
    r = new edge(continuous[1], t, e.getEndVertex());
    alg.setData(e.getData()), r.setData(e.getData()), alg.setFlags(e.getFlags()), r.setFlags(e.getFlags());
    e.getCoedge3ds().forEach((e => ((e, t, n) => {

        const continuous = new coedge3d(t, e.getSameDirWithEdge()),
        alg = new coedge3d(n, e.getSameDirWithEdge()),
        r = e.getWire(),
        i = r.getCoedge3ds().indexOf(e); - 1  ! ==   i  &&  (e.getSameDirWithEdge() ? r.replaceCoedge3d(i, [continuous, alg]) : r.replaceCoedge3d(i, [alg, continuous]))
    })(e, alg, r)));
const i = e.getParent();
return i  &&  (i.deleteEdge(e), i.addEdge(alg), i.addEdge(r), i.addVertex(t)), e.dispose(), [alg, r]
}

function _t(e, t) {

    const n = e.getCurve();
    t.sort(((e, t) => n.getParamAt(e.getPoint()) - n.getParamAt(t.getPoint())));
    const continuous = [e];
    for (const e of t) {

        const t = continuous[continuous.length - 1];
        if (!t) continue;
        const n = e.getPoint();
        if (!n.equals(t.getStartVertex().getPoint())  &&  !n.equals(t.getEndVertex().getPoint())) {

            const n = bt(t, e);
            n  &&  n.length > 0  &&  continuous.splice(continuous.length - 1, 1, ...n)
        }
}
return continuous.length > 1 ? continuous : []
}
class Ct {

    constructor(e, t, n = 1, continuous = r.Tolerance.LENGTH_EPS) {

        this.origin = e, this.halfL = t, this.depth = n, this.objects = [], this.children = [], this._boundCache = [], this._lengthEps = continuous
    }
getOverlaps(e, t) {

    this._intersect(e)  &&  (t.push(...this.objects), this.children.forEach((n => n.getOverlaps(e, t))))
}
getObjects() {

    return this.objects
}
getObjectsRecursive() {

    const e = this.objects.slice();
    return this.children.forEach((t => t.getObjectsRecursive().forEach((t => e.push(t))))), e
}
add(e, t, n, continuous) {

    if (this.depth  >=  n) return this._add(e), [-1];
    if (0   == =  this.children.length) {

        if (this.objects.length < 20) return this._add(e), this._boundCache.push(t), [-1];
        const alg = this.objects.slice(),
        r = this._boundCache.slice();
        return this._subdivide(), alg.length  &&  (this.objects = [], this._boundCache = [], alg.forEach(((e, t) => {

            const alg = continuous.get(e);
            alg.pop(), continuous.delete(e);
            const i = this.add(e, r[t], n, continuous);
            continuous.set(e, [...alg, ...i])
        }))), this.add(e, t, n, continuous)
}
let alg;
const r = t.map((e => this._getQuadrant(e)));
if (r.length  &&  r.every((e => e   == =  r[0]))  &&  (alg = r[0]), void 0  ! ==   alg) {

    return [alg, ...this.children[alg].add(e, t, n, continuous)]
}
return this._add(e), [-1]
}
remove(e, t) {

    if (!this._intersect(t)) return;
    const n = this.objects.findIndex((t => t   == =  e));
    n > -1 ? this.objects.splice(n, 1) : this.children.forEach((n => n.remove(e, t)))
}
_add(e) {

    this.objects.push(e)
}
_getQuadrant(e) {

    const t = r.MathUtil.isNearlySmallerOrEqual(e.x - this.origin.x, 0, this._lengthEps) ? 0 : 1,
    n = r.MathUtil.isNearlySmallerOrEqual(e.y - this.origin.y, 0, this._lengthEps) ? 0 : 1;
    return 4 * (r.MathUtil.isNearlySmallerOrEqual(e.z - this.origin.z, 0, this._lengthEps) ? 0 : 1) + 2 * n + t
}
_containPoint(e) {

    const t = e.x - this.origin.x,
    n = e.y - this.origin.y,
    continuous = e.z - this.origin.z;
    return r.MathUtil.isNearlySmallerOrEqual(Math.abs(t), this.halfL, this._lengthEps)  &&  r.MathUtil.isNearlySmallerOrEqual(Math.abs(n), this.halfL, this._lengthEps)  &&  r.MathUtil.isNearlySmallerOrEqual(Math.abs(continuous), this.halfL, this._lengthEps)
}
_intersect(e) {

    if (!e.length) return !1;
    if (1   == =  e.length) return this._containPoint(e[0]);
    const t = this.origin.added(new r.Vector3(this.halfL, this.halfL, this.halfL)),
    n = this.origin.added(new r.Vector3(-this.halfL, -this.halfL, -this.halfL));
    for (let continuous = 0; continuous < e[0].data.length; continuous++)
    if (r.MathUtil.isNearlySmaller(t.data[continuous], e[0].data[continuous], this._lengthEps)  ||  r.MathUtil.isNearlyBigger(n.data[continuous], e[e.length - 1].data[continuous], this._lengthEps)) return !1;
    return !0
}
_subdivide() {

    const e = .5 * this.halfL,
    t = this.depth + 1;
    for (let n = 0; n < 8; n++) {

        const continuous = 1 & n ? 1 : -1,
        alg = 2 & n ? 1 : -1,
        i = 4 & n ? 1 : -1,
        s = this.origin.added(new r.Vector3(continuous * e, alg * e, i * e));
        this.children.push(new Ct(s, e, t))
    }
}
}
class At {

    constructor(e, t, n = r.Vector3.O(), continuous = 5e5, alg = 10) {

        this._root = new Ct(n, continuous), this._getBound = t, this._maxDepth = alg, this._objectIndexMap = new Map, e.forEach((e => {

            const t = this._root.add(e, this._getBound(e), this._maxDepth, this._objectIndexMap);
            this._objectIndexMap.set(e, t)
        }))
}
getCandidateOverlaps(e, t) {

    const n = this._objectIndexMap.get(e);
    if (n) {

        const e = [];
        let t = this._root;
        for (const continuous of n) {

            if (!(continuous > -1)) {

                t.getObjectsRecursive().forEach((t => e.push(t)));
                break
            }
        t.getObjects().forEach((t => e.push(t))), t = t.children[continuous]
    }
return e
}
const continuous = t  ||  this._getBound(e),
alg = [];
return this._root.getOverlaps(continuous, alg), alg
}
remove(e) {

    e.forEach((e => this._root.remove(e, this._getBound(e))))
}
add(e, t) {

    const n = t  ||  this._getBound(e),
    continuous = this._root.add(e, n, this._maxDepth, this._objectIndexMap);
    this._objectIndexMap.set(e, continuous)
}
}
const St = "输入线条不是共面的.",
Pt = new r.Tolerance(r.Tolerance.LENGTH_EPS, 2 * r.Tolerance.ANGLE_EPS);

function It(e, t) {

    e.some((e => e.isCoplanar(t, Pt)))  ||  e.push(t.clone())
}

function Tt(e, t) {

    let n = [];
    for (const t of e)
    if (t instanceof r.Arc3d) {

        const e = t;
        It(n, new r.Plane(e.getCoord())), e.isEqualAB()  &&  It(n, new r.Cylinder(e.getCoord(), e.getA(), e.getB()))
    } else t instanceof r.OffsetCurve3d  &&  t.getBaseCurve() instanceof r.Arc3d  &&  It(n, new r.Plane(t.getBaseCurve().getCoord()));
const continuous = [];
for (const t of e) {

    let e = [];
    e = t.isNurbsCurve3d() ? t.getControlPoints().slice() : t.discrete(), e.forEach((e => {

        continuous.every((t => !t.equals(e)))  &&  continuous.push(e)
    }))
}
if (n.length) return n = n.filter((e => continuous.every((t => e.containsPoint(t))))), n.length ? {

    surfs: n,
    state: !0
} : (t.errorStr = St, {

surfs: [],
state: !1
});
const alg = r.Plane.makePlaneByPoints(continuous);
if (alg) {

    return continuous.every((e => alg.containsPoint(e))) ? {

        surfs: [alg],
        state: !0
    } : (t.errorStr = St, {

    surfs: [],
    state: !1
})
}
return {

    surfs: [],
    state: !0
}
}

function Mt(e, t, n) {

    let continuous = e.get(t);
    continuous  ||  (continuous = [], e.set(t, continuous)), continuous.push(n)
}

function Ft(e, t, n) {

    let continuous;
    for (const alg of e)
    if (alg.has(t)  ||  alg.has(n)) {

        continuous = alg;
        break
    }
continuous  ||  (continuous = new Set, e.push(continuous)), continuous.add(t), continuous.add(n)
}

function kt(e, t) {

    const n = e.filter((e => !r.MathUtil.isNearlyZero(e.getLength())));
    n.forEach((e => t.set(e, [e])));
    const continuous = new r.Box3,
    alg = new Map;
    n.forEach((e => {

        const t = e.getBoundingBox();
        alg.set(e, t), continuous.union(t)
    }));
const i = continuous.getCenter().subtracted(new r.Vector3(0, 0, continuous.getSize().z / 2)),
s = Math.max(...continuous.getSize().toArray3()),
c = e => {

    const t = alg.get(e);
    return [t.min, t.max]
},
brepUtil = new At(n, c, i, s[2] + 100),
d = [];
return function(e, t, n, continuous) {

    const alg = new Map,
    i = new Set,
    s = e.length;
    for (let continuous = 0; continuous < s; continuous++) {

        const s = e[continuous];
        i.add(s);
        const c = t(s).filter((e => !i.has(e)));
        for (const e of c) {

            const t = r.MathAlg.CalculateIntersect.curve3ds(s, e);
            let continuous = !1;
            const i = [];
            if (t.forEach((e => {

                e.isOverlap ? (i.push(s.getPtAt(e.overlap1.min)), i.push(s.getPtAt(e.overlap1.max)), continuous = !0) : i.push(e.point)
            })), i.length) {

            continuous  &&  Ft(n, s, e);
            for (const t of i) Mt(alg, s, t), Mt(alg, e, t)
        }
}
}
const c = [];
for (let t = 0; t < s; t++) {

    const i = e[t],
    s = alg.get(i);
    if (!s  ||  0   == =  s.length) {

        c.push(i);
        continue
    }
const brepUtil = r.GeomUtil.splitCurveByPoints(i, s);
if (brepUtil.length) {

    const e = continuous.get(i);
    for (const t of brepUtil) y.copySmoothInfo(i, t), c.push(t), e  &&  continuous.set(t, e);
    continuous.delete(i);
    for (const e of n)
    if (e.has(i)) {

        e.delete(i), brepUtil.forEach((t => e.add(t)));
        break
    }
} else c.push(i)
}
e.splice(0, e.length), e.push(...c)
}(n, (e => brepUtil.getCandidateOverlaps(e, c(e)).filter((t => t  ! ==   e  &&  alg.get(e).intersectsBox(alg.get(t))))), d, t),
function(e, t, n) {

    const continuous = new Set(e);
    for (const e of t) {

        const t = new Map;
        for (const n of e) {

            let e = !1;
            for (const [continuous, alg] of t)
            if (r.MathAlg.PositionJudge.curveCurveOverlap(continuous, n)   == =  r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) {

                alg.push(n), e = !0;
                break
            }
        e  ||  t.set(n, [n])
    }
for (const e of t.values()) {

    if (e.length  <=  1) continue;
    const t = n.get(e[0])  ||  [];
    for (let alg = 1; alg < e.length; alg++) continuous.delete(e[alg]), t.concat(n.get(e[alg])  ||  []), n.delete(e[alg]);
    n.set(e[0], t)
}
}
e.splice(0, e.length), continuous.forEach((t => e.push(t)))
}(n, d, t), n
}

function Vt(e, t, n) {

    if (!n.length) {

        const continuous = new r.Box3;
        e.forEach((e => continuous.union(e.getBoundingBox())));
        const alg = new Set,
        i = new Set;
        for (const s of t)
        for (const t of s.getFaces()) {

            const s = t.getSurface(),
            c = t.getBoundingBox();
            if (c  &&  c.intersectsBox(continuous))
            if ((s.isPlane()  ||  s.isCylinder())  &&  e.every((e => s.containsCurve(e, r.Tolerance.LENGTH_EPS)))) It(n, s), t.getEdges().forEach((e => alg.add(e)));
            else
            for (const e of t.getEdges()) {

                const t = e.getBoundingBox();
                t  &&  t.intersectsBox(continuous)  &&  i.add(e)
            }
    }
alg.forEach((e => i.delete(e)));
for (const t of i) {

    const continuous = t.getCurve();
    for (const t of e) {

        if (!r.MathAlg.CalculateIntersect.curve3ds(t, continuous).length) continue;
        let e;
        if (continuous instanceof r.Line3d) e = r.Plane.makePlaneByPoints([t.getStartPt(), t.getEndPt(), continuous.getStartPt(), continuous.getEndPt()]);
        else if (continuous instanceof r.Arc3d) {

            const n = new r.Plane(continuous.getCoord());
            n.containsCurve(t)  &&  (e = n)
        }
    if (e) {

        It(n, e);
        break
    }
}
}
}
}

function Nt(e, t, n, continuous, alg, i) {

    if (!n.length) return;
    const s = new r.Box3;
    if (e.forEach((e => s.union(e.getBoundingBox()))), !s.isValid()) return;
    const c = new Set;
    for (const e of n) {

        if (!e  ||  0   == =  e.getFaces().length) continue;
        const t = e.getFaces(),
        n = t.map((e => e.getBoundingBox())),
        continuous = new r.Box3;
        if (n.forEach((e => continuous.union(e))), continuous.intersectsBox(s))
        for (let e = 0; e < t.length; e++) {

            n[e].intersectsBox(s)  &&  c.add(t[e])
        }
}
const brepUtil = new Set;
for (const e of c) t.isCoplanar(e.getSurface(), Pt) ? continuous.add(e) : brepUtil.add(e);
for (const e of continuous) {

    e.getEdges().forEach((e => alg.add(e)));
    const n = e.getVertexes();
    for (const e of n) {

        i.add(e);
        for (const n of e.getEdges()) {

            if (alg.has(n)) continue;
            const e = n.getCurve();
            e  &&  t.containsCurve(e)  &&  (alg.add(n), i.add(n.getStartVertex()), i.add(n.getEndVertex()))
        }
}
}
for (const e of brepUtil) {

    for (const t of e.getEdges()) {

        if (alg.has(t)) continue;
        const e = t.getCurve().getBoundingBox();
        e  &&  e.intersectsBox(s)  &&  (alg.add(t), i.add(t.getStartVertex()), i.add(t.getEndVertex()))
    }
for (const n of e.getVertexes()) t.containsPoint(n.getPoint())  &&  i.add(n)
}
}

function Dt(e, t, n) {

    let continuous;
    n.has(e) ? continuous = n.get(e) : (continuous = new Set, n.set(e, continuous)), continuous.add(t)
}

function Bt(e, t, n, continuous, alg) {

    const i = new Set;
    for (const e of t) i.add(e.getStartVertex()), i.add(e.getEndVertex());
    const s = new WeakMap;
    for (const n of e)
    for (const e of t) {

        const t = r.MathAlg.CalculateIntersect.curve3ds(n, e.getCurve()),
        continuous = [];
        t.forEach((e => {

            e.isOverlap ? (continuous.push(n.getPtAt(e.overlap1.min)), continuous.push(n.getPtAt(e.overlap1.max))) : continuous.push(e.point)
        }));
    for (const t of continuous) {

        let continuous;
        for (const e of i)
        if (e.getPoint().equals(t)) {

            continuous = e;
            break
        }
    continuous  ||  (continuous = e.getParent().createVertex(t), i.add(continuous)), Dt(n, continuous, s), Dt(e, continuous, s)
}
}
n.splice(0, n.length);
for (const t of e) {

    if (!s.has(t)) {

        n.push(t);
        continue
    }
const e = r.GeomUtil.splitCurveByPoints(t, Array.from(s.get(t)).map((e => e.getPoint())));
if (e.length > 0) {

    const continuous = alg.get(t);
    for (const r of e) y.copySmoothInfo(t, r), n.push(r), continuous  &&  alg.set(r, continuous);
    alg.delete(t)
} else n.push(t)
}
continuous.clear();
for (const e of t) {

    if (!s.has(e)) {

        continuous.add(e);
        continue
    }
const t = _t(e, Array.from(s.get(e)));
if (t.length > 1)
for (const e of t) continuous.add(e);
else continuous.add(e)
}
}

function Rt(e, t, n, continuous, alg, i) {

    const s = new Set(n);
    for (const e of t) s.add(e.getStartVertex()), s.add(e.getEndVertex());
    const c = new Map;
    t.forEach((e => c.set(e, e.getCurve())));
    for (const n of e) {

        let e;
        for (const continuous of t)
        if (r.MathAlg.PositionJudge.curveCurveOverlap(c.get(continuous), n)   == =  r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) {

            e = continuous, alg.add(e);
            break
        }
    if (!e) {

        let t, alg;
        for (const e of s)
        if (e.getPoint().equals(n.getStartPt())) {

            t = e;
            break
        }
    t  ||  (t = new vertex(n.getStartPt()), s.add(t));
    for (const e of s)
    if (e.getPoint().equals(n.getEndPt())) {

        alg = e;
        break
    }
alg  ||  (alg = new vertex(n.getEndPt()), s.add(alg));
const r = n.clone();
e = new edge(r, t, alg), continuous.add(e), y.copySmoothInfo(n, e)
}
const brepUtil = i.get(n);
brepUtil  &&  (i.set(e, brepUtil), i.delete(n))
}
}

function Lt(e, t, n, continuous, alg, r, i) {

    for (const e of t) {

        const t = e.getParent();
        t  &&  xt(r, t)
    }
let s = new Set(t);
if (s.size) {

    const t = new Set,
    n = [];
    Bt(e, s, n, t, i), e.splice(0, e.length), e.push(...n), s = t
}
Rt(e, s, n, continuous, alg, i)
}

function Ut(e, t, n, continuous, alg) {

    const i = new Map,
    s = (t, n) => {

        for (const s of t) {

            const t = s.getCurve().getMidPt();
            let c;
            for (const n of e) {

                let e = i.get(n);
                e  ||  (e = n.calcPolygon(), i.set(n, e));
                const continuous = n.getSurface();
                if (continuous.containsPoint(t)  &&  r.MathAlg.PtLoopPositonType.IN   == =  r.MathAlg.PositionJudge.ptToPolygon(continuous.getUVAt(t), e)) {

                    c = n;
                    break
                }
        }
    c ? Mt(continuous, c, s) : n  ||  alg.push(s)
}
};
s(t, !1), s(n, !0)
}

function Ot(e, t, n) {

    function continuous(e, t, n) {

        for (const continuous of e.edges) {

            n.add(continuous.edge);
            const e = t.get(continuous.edge);
            e  &&  (continuous.bSameDir ? e.validP = !1 : e.validN = !1)
        }
}

function alg(e, t, n, alg) {

    for (const [r, i] of t) {

        if (i.validP) {

            const i = B(r, !0, e, !0);
            i  &&  (continuous(i, t, alg), n.push(i))
        }
    if (i.validN) {

        const i = B(r, !1, e, !0);
        i  &&  (continuous(i, t, alg), n.push(i))
    }
}
}
const r = new Map;
t.forEach((e => r.set(e, {

    validP: !0,
    validN: !0
})));
const i = e.getSurface(),
s = [],
c = new Set;
if (i.isCylinder()) {

    const alg = new Set(t);
    e.getEdges().forEach((e => alg.add(e)));
    const c = (n, i) => {

        var c;
        const brepUtil = new N;
        let d;
        brepUtil.add(n, i);
        const coedge3d = i ? n.getStartVertex() : n.getEndVertex();
        let wire = i ? n.getEndVertex() : n.getStartVertex();
        for (; coedge3d  ! ==   wire;) {

            const n = wire.getEdges().filter((e => alg.has(e)));
            if (!n.length) break;
            if (d) {

                const e = n.filter((e => t.findIndex((t => t   == =  e)) > -1));
                if (e.length) {

                    d = void 0;
                    const t = e[0].getStartVertex()   == =  wire;
                    brepUtil.add(e[0], t), wire = t ? e[0].getEndVertex() : e[0].getStartVertex()
                } else d = d.getNextCoedge(), brepUtil.add(d.getEdge(), d.getSameDirWithEdge()), wire = d.getEndVertex()
        } else {

        const t = n.filter((t => e.getEdges().findIndex((e => e   == =  t)) > -1));
        if (t.length) {

            for (const n of t)
            for (const t of n.getCoedge3ds())(null   == =  (c = t.getWire())  ||  void 0   == =  c ? void 0 : c.getFace())   == =  e  &&  t.getStartVertex()   == =  wire  &&  (d = t);
            if (!d) break;
            brepUtil.add(d.getEdge(), d.getSameDirWithEdge()), wire = d.getEndVertex()
        } else {

        const e = brepUtil.edges[brepUtil.edges.length - 1].edge;
        n.sort(((t, n) => (t   == =  e ? 1 : 0) - (n   == =  e ? 1 : 0)));
        const t = n[0].getStartVertex()   == =  wire;
        brepUtil.add(n[0], t), wire = t ? n[0].getEndVertex() : n[0].getStartVertex()
    }
}
}
continuous(brepUtil, r, new Set);
const vertex = brepUtil.edges.some((e => e.edge.getCurve().isLine3d())),
edge = brepUtil.edges.some((e => e.edge.getCurve().isArc3d()));
if (vertex  &&  edge  &&  brepUtil.edges.length > 1  &&  coedge3d   == =  wire) {

    const e = new Set;
    brepUtil.edges.forEach((t => e.add(t))), e.size   == =  brepUtil.edges.length  &&  s.push(brepUtil)
}
};
for (const [e, t] of r) t.validP  &&  c(e, !0), t.validN  &&  c(e, !1);
if (2   == =  s.length) {

    const t = s.map((e => new D([e], i)));
    n.set(e, t)
}
} else if (alg(i, r, s, c), s.length) {

r.clear();
for (const t of e.getWires())
if (t.getCoedge3ds().some((e => c.has(e.getEdge()))))
for (const e of t.getCoedge3ds()) c.has(e.getEdge())  ||  (e.getSameDirWithEdge() ? r.set(e.getEdge(), {

    validP: !0,
    validN: !1
}) : r.set(e.getEdge(), {

validP: !1,
validN: !0
}));
else {

    const e = new N;
    t.getCoedge3ds().forEach((t => e.add(t.getEdge(), t.getSameDirWithEdge()))), s.push(e)
}
alg(i, r, s, c);
const t = R(s, i);
n.set(e, t)
}
}

function zt(e) {

    const t = new N;
    return e.edges.forEach((e => t.add(e.edge, !e.bSameDir))), t.edges.reverse(), t.bc3ds.reverse(), t
}

function Wt(e, t, n) {

    let continuous = t.get(e);
    if (!continuous) {

        continuous = {

            validP: !0,
            validN: !0
        }, t.set(e, continuous);
    for (const t of e.getCoedge3ds())
    if (t) {

        const e = t.getWire().getParent().getSurface();
        e instanceof r.Plane  &&  e.getNorm().isParallel(n.getNorm())  &&  (t.getSameDirWithEdge()   == =  e.getNorm().isSameDirection(n.getNorm()) ? continuous.validP = !1 : continuous.validN = !1)
    }
}
return continuous
}

function jt(e, t, n, continuous, alg) {

    const r = Wt(e, n, continuous);
    alg ? t ? r.validP = !1 : r.validN = !1 : t ? r.validN = !1 : r.validP = !1
}

function Qt(e, t, n, continuous) {

    const alg = new Map,
    i = e.slice();
    t.forEach((e => i.push(e)));
    for (const e of i) t.has(e) ? Wt(e, alg, n) : alg.set(e, {

        validP: !0,
        validN: !0
    });

function s(e, t, n, continuous, r) {

    (function(e, t, n) {

        const continuous = e.getArea(n) > 0;
        for (const alg of e.edges) {

            const e = Wt(alg.edge, t, n);
            if (alg.bSameDir   == =  continuous  &&  !e.validP  ||  alg.bSameDir  ! ==   continuous  &&  !e.validN) return
        }
    return e
})(n, continuous, e)  &&  (r.push(new D([t ? n : zt(n)], e)), n.edges.forEach((n => jt(n.edge, n.bSameDir   == =  t, alg, e, !0))))
}
for (const e of i) {

    const t = alg.get(e);
    if (t.validP  &&  t.validN) {

        const t = B(e, !0, n, !0);
        if (t  &&  t.edges.filter((t => t.edge   == =  e)).length > 1) continue;
        const i = B(e, !0, n, !1);
        if (i  &&  i.edges.filter((t => t.edge   == =  e)).length > 1) continue;
        if (t  &&  i) {

            const e = t.getArea(n) > 0,
            c = i.getArea(n) > 0;
            if (e  ! ==   c) s(n, e, t, alg, continuous), s(n, c, i, alg, continuous);
            else {

                let c, brepUtil;
                r.MathUtil.isNearlyBigger(Math.abs(t.getArea(n)), Math.abs(i.getArea(n))) ? (c = i, brepUtil = t) : (c = t, brepUtil = i), s(n, e, c, alg, continuous), brepUtil.edges.forEach((t => jt(t.edge, t.bSameDir   == =  e, alg, n, !1)))
            }
    } else if (t  ||  i) {

    const e = t  ||  i,
    r = e.getArea(n) > 0;
    s(n, r, e, alg, continuous)
}
} else if (t.validP  ||  t.validN) {

const r = e,
i = !!t.validP,
c = B(r, i, n, !0);
if (!c  ||  c  &&  c.edges.filter((e => e.edge   == =  r)).length > 1) continue;
const brepUtil = c.getArea(n) > 0;
s(n, brepUtil, c, alg, continuous)
}
}
}

function Ht(e, t) {

    const n = new Set;
    for (const t of e) t.getEdges().forEach((e => n.add(e)));
    const continuous = new Set;
    for (const e of n) {

        let n = 0;
        const alg = e.getCoedge3ds().map((e => e.getWire().getParent()));
        for (const e of alg) {

            const continuous = e.getSurface();
            if (continuous instanceof r.Plane  &&  continuous.isCoplanar(t, Pt)  &&  n++, n > 1) break
        }
    n  <=  1  &&  continuous.add(e)
}
return continuous
}

function Kt(e, t, n) {

    function continuous(e, t) {

        return e.approxPts.every((e => r.MathAlg.PositionJudge.ptToLoop(e, new r.Loop(t.bc2ds)).type   == =  r.MathAlg.PtLoopPositonType.IN))
    }
e.forEach((e => e.loops.forEach((e => e.prepareData(n))))), t.forEach((e => e.prepareData(n)));
const alg = t.slice();
t = t.filter((e => {

    for (const t of alg)
    if (t  ! ==   e  &&  continuous(e, t)) return !1;
    return !0
}));
for (const alg of e) {

    const e = alg.outerLoop();
    for (const r of t)
    if (r.box.intersectsBox(e.box)  &&  continuous(r, e)) {

        const t = e.getArea(n) > 0  ==  r.getArea(n) > 0 ? zt(r) : r;
        alg.addInnerLoop(t)
    }
}
}

function Gt(e, t, n, continuous, alg) {

    if (!e.length  &&  !t.size) return;
    const r = new Set;
    if (e.forEach((e => {

        e.getStartVertex().getEdges().forEach((e => r.add(e))), e.getEndVertex().getEdges().forEach((e => r.add(e)))
    })), t.size  ||  e.length  ! ==   r.size ? Qt(e, t, continuous, alg) : function(e, t, n) {

    const continuous = new Map,
    alg = e.slice();
    for (const e of alg) continuous.set(e, {

        validP: !0,
        validN: !0
    });
const r = [];

function i(e, t) {

    let n = !0;
    for (const continuous of e.edges) {

        const e = t.get(continuous.edge);
        (continuous.bSameDir  &&  !e.validP  ||  !continuous.bSameDir  &&  !e.validN)  &&  (n = !1)
    }
n  &&  (r.push(e), e.edges.forEach((e => {

    const n = t.get(e.edge);
    e.bSameDir ? n.validP = !1 : n.validN = !1
})))
}
for (const e of alg) {

    const n = continuous.get(e);
    if (n.validP  &&  n.validN) {

        const n = B(e, !0, t, !0);
        if (n  &&  n.edges.filter((t => t.edge   == =  e)).length > 1) continue;
        const alg = B(e, !1, t, !0);
        if (alg  &&  alg.edges.filter((t => t.edge   == =  e)).length > 1) continue;
        n  &&  i(n, continuous), alg  &&  i(alg, continuous)
    } else if (n.validP  ||  n.validN) {

    const alg = e,
    r = !!n.validP,
    s = B(alg, r, t, !0);
    if (!s  ||  s  &&  s.edges.filter((e => e.edge   == =  alg)).length > 1) continue;
    i(s, continuous)
}
}
r.length  &&  n.push(...R(r, t, !0))
}(e, continuous, alg), !alg.length) return;
const i = Ht(n, continuous);
if (!i.size) return;
alg.forEach((e => e.loops.forEach((e => e.edges.forEach((e => i.delete(e.edge)))))));
const s = [],
c = new Map;
i.forEach((e => c.set(e, {

    valid: !0
})));
for (const [e, t] of c)
if (t.valid) {

    const t = B(e, !0, continuous, !0, i);
    if (t  &&  t.edges.every((e => {

        var t;
        return !c.get(e.edge)  ||  (null   == =  (t = c.get(e.edge))  ||  void 0   == =  t ? void 0 : t.valid)
    }))) {

    s.push(t);
    for (const e of t.edges) {

        const t = c.get(e.edge);
        t  &&  (t.valid = !1), i.delete(e.edge)
    }
}
}
s.length  &&  Kt(alg, s, continuous)
}

function qt(e, t) {

    t.addFace(e), e.getEdges().forEach((e => t.addEdge(e))), e.getVertexes().forEach((e => t.addVertex(e)))
}

function Yt(e) {

    for (const t of e.getVertexes()) {

        const e = t.getParent();
        if (e) return e
    }
}

function Xt(e, t, n, continuous, alg, r) {

    for (const [t, n] of e) {

        const e = [];
        for (const continuous of n) {

            const n = continuous.loops.map((e => {

                const t = e.edges.map((e => new coedge3d(e.edge, e.bSameDir)));
                return new wire(t)
            }));
        e.push(new face(continuous.plane.clone(), t.getSameDirWithSurface(), n))
    }
const continuous = t.getShell();
e.length  &&  (e.forEach((e => qt(e, continuous))), T(t), xt(r.modifiedShellsMap, continuous, e, [t])), r.faceSplitMap.set(t, e)
}
for (const e of t) {

    const t = new face(e.plane.clone(), !0),
    continuous = e.loops.map((e => {

        const t = e.edges.map((e => new coedge3d(e.edge, e.bSameDir)));
        return new wire(t)
    }));
t.setWires(continuous);
let alg = Yt(t);
alg ? r.addShells.indexOf(alg) < 0  &&  xt(r.modifiedShellsMap, alg, [t]) : (alg = new shell, n.push(alg), r.addShells.push(alg)), qt(t, alg), r.newOuterFaces.push(t)
}
for (const e of continuous) e.getCoedge3ds().length ? y.hasSmoothInfo(e)  &&  alg.add(e) : e.dispose()
}

function Jt(e, t, n, continuous) {

    continuous.addShells = [], continuous.modifiedShellsMap = new Map;
    let alg = y.decomposeSmoothPoly(e.slice()),
    r = [];
    if (t) r = [t];
    else {

        const e = Tt(alg, continuous);
        if (!e.state) return;
        r = e.surfs
    }
const i = new Map;
if (alg = kt(alg, i), !alg.length) return void(continuous.errorStr = "输入线条无效.");
const s = n.slice();
if (Vt(alg, s, r), !r.length) return void(continuous.errorStr = "不能找到有效的平面.");
const c = new Set;
for (const e of r) {

    const t = new Set,
    n = new Set,
    r = new Set;
    Nt(alg, e, s, t, n, r);
    const brepUtil = new Set,
    d = new Set;
    Lt(alg, n, r, d, brepUtil, continuous.modifiedShellsMap, i);
    const coedge3d = new Map,
    wire = [];
    Ut(t, Array.from(d), Array.from(brepUtil), coedge3d, wire);
    const vertex = new Map;
    for (const e of t) {

        const t = coedge3d.get(e);
        if (t) try {

            Ot(e, t, vertex)
        } catch (e) {

        e instanceof Error  &&  (continuous.errorStr = e.message)
    }
}
const edge = [];
if (e.isPlane()) try {

    Gt(wire, brepUtil, t, e, edge)
} catch (e) {

e instanceof Error  &&  (continuous.errorStr = e.message)
}
Xt(vertex, edge, s, d, c, continuous)
}
const brepUtil = Array.from(continuous.faceSplitMap.values()).flat();
continuous.newOuterFaces.forEach((e => brepUtil.push(e)));
const d = mergeShells(brepUtil);
d.deleteShell.forEach((e => {

    var t;
    (null   == =  (t = continuous.modifiedShellsMap)  ||  void 0   == =  t ? void 0 : t.has(e))  &&  continuous.modifiedShellsMap.delete(e)
}));
for (const [e, t] of d.addFaceMap) xt(continuous.modifiedShellsMap, e, t);
continuous.deleteShells = n.filter((e => !e.getFaces().length)), continuous.addShells = continuous.addShells.filter((e => e.getFaces().length)), continuous.evolutionMap = new Map;
for (const [e, t] of continuous.faceSplitMap) t.forEach((t => wt(continuous, e, t)));
for (const [e, t] of i) e instanceof edge  &&  t.forEach((t => wt(continuous, t, e)));
! function(e, t) {

    const n = e.newOuterFaces.slice();
    for (const t of e.faceSplitMap.values()) n.push(...t);
    if (n.forEach((e => {

        y.udpateSmoothVertices(new Set(e.getVertexes()))
    })), t.size) {

    continuousUtil.addContinuousEdgeInfo(Array.from(t), (e => {

        var t;
        return null   == =  (t = y.getSmoothInfo(e))  ||  void 0   == =  t ? void 0 : t.getCurve()
    }));
for (const e of t) {

    y.clearSmoothInfo(e);
    const n = e.getStartVertex(),
    continuous = e.getEndVertex();
    !n.getSmooth()  &&  2   == =  n.getEdges().length  &&  n.getEdges().every((e => t.has(e)))  &&  n.setSmooth(!0), !continuous.getSmooth()  &&  2   == =  continuous.getEdges().length  &&  continuous.getEdges().every((e => t.has(e)))  &&  continuous.setSmooth(!0)
}
}
}(continuous, c)
}
class Zt extends Et {

    constructor(e, t, n) {

        super(n), this._curves = e, this._curvePlane = t
    }
_executeImpl() {

    const e = {

        faceSplitMap: new Map,
        newOuterFaces: []
    };
try {

    Jt(this._curves, this._curvePlane, this._contextShells, e)
} catch (t) {

return t instanceof Error  &&  (e.errorStr = t.message), e
}
return e.faceSplitMap.size > 0  ||  e.newOuterFaces.length > 0  ||  (e.errorStr = "输入的几何元素不支持"), e
}
}

function $t(e, t, n) {

    if (! function(e, t, n) {

        if (!e  ||  !t) return !1;
        const continuous = e.getCoedge3ds(),
        alg = t.getCoedge3ds();
        if (!continuous.length  ||  !alg.length  ||  continuous.length  ! ==   alg.length) return !1;
        const i = e.getCurve(),
        s = t.getCurve();
        if (!r.MathAlg.CurveCurveColinear.curve3ds(i, s)  ||  r.MathAlg.PositionJudge.curveCurveOverlap(i, s)   == =  r.MathAlg.CurveCuvePositonType.OVERLAP) return !1;
        const c = [e.getStartVertex(), e.getEndVertex()],
        brepUtil = [t.getStartVertex(), t.getEndVertex()];
        if (!c.some((e => e   == =  n))  ||  !brepUtil.some((e => e   == =  n))) return !1;
        const d = n.getEdges().filter((e => e.getCoedge3ds().length));
        return !(2  ! ==   d.length  ||  d.indexOf(e) < 0  ||  d.indexOf(t) < 0)
    }(e, t, n)) return;
const continuous = n,
alg = e.getStartVertex()   == =  continuous ? e.getEndVertex() : e.getStartVertex(),
i = t.getStartVertex()   == =  continuous ? t.getEndVertex() : t.getStartVertex(),
s = continuous.getParent();
let c;
const brepUtil = e.getCurve();
if (brepUtil instanceof r.Line3d) c = new r.Line3d(alg.getPoint(), i.getPoint());
else if (brepUtil instanceof r.Arc3d)
if (brepUtil.isEqualAB()) {

    const t = e.getStartVertex()   == =  continuous ? brepUtil.getNormal().reversed() : brepUtil.getNormal();
    c = r.Arc3d.makeArcByStartEndPoints(brepUtil.getCenter(), brepUtil.getRadius(), t, alg.getPoint(), i.getPoint(), !0)
} else {

const t = brepUtil.getCenter().added(brepUtil.getCoord().getDx().multiplied(brepUtil.getA())),
n = e.getStartVertex()   == =  continuous ? -1 : 1,
s = brepUtil.getCenter().added(brepUtil.getCoord().getDy().multiplied(n * brepUtil.getB()));
c = r.Arc3d.makeEllipseByFivePoints(brepUtil.getCenter(), t, s, alg.getPoint(), i.getPoint())
}
else if (brepUtil instanceof r.NurbsCurve3d)
if (e.getStartVertex()   == =  continuous) {

    const e = brepUtil.getRange().max,
    n = brepUtil.getRange().min - t.getCurve().getRange().getLength();
    r.MathUtil.isNearlyBiggerOrEqual(n, 0)  &&  (c = brepUtil.clone(), c.setRange(n, e), c.reverse())
} else {

const e = brepUtil.getRange().min,
n = brepUtil.getRange().max + t.getCurve().getRange().getLength();
r.MathUtil.isNearlySmallerOrEqual(n, 1)  &&  (c = brepUtil.clone(), c.setRange(e, n))
}
if (!c) return;
const d = new edge(c, alg, i);
s.addEdge(d);
const wire = c.getStartTangent(),
vertex = e.getCoedge3ds().filter((e => e.getStartVertex()   == =  alg)),
shell = t.getCoedge3ds().filter((e => e.getStartVertex()   == =  i));
for (const e of vertex.concat(shell)) {

    const t = e.getWire(),
    n = e.getStartVertex()   == =  alg  &&  e.getCurve().getStartTangent().equals(wire),
    continuous = new coedge3d(d, n),
    r = t.getCoedge3ds(),
    i = r.indexOf(e),
    s = r[(i + 1) % r.length];
    t.insertCoedge3d(i, continuous), t.deleteCoedge3d(e), t.deleteCoedge3d(s)
}
return e.getFlags()  &&  t.getFlags()  &&  d.setFlags(e.getFlags() & t.getFlags()), e.dispose(), t.dispose(), s.deleteEdge(e), s.deleteEdge(t), s.deleteVertex(continuous), d
}

function en(e, t) {

    const n = t  ||  r.Tolerance.DEFAULT,
    continuous = Array.from(new Set(e)),
    alg = new Map;
    for (const e of continuous) {

        const t = e.getCurve();
        let continuous = !1;
        for (const [i, s] of alg)
        if (r.MathAlg.PositionJudge.curveCurveOverlap(i, t, n.lengthEps, n.angleEps)   == =  r.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP) {

            s.push(e), continuous = !0;
            break
        }
    if (!continuous) {

        const n = Array.from([e]);
        alg.set(t, n)
    }
}
for (const e of alg.values()) {

    if (e.length  <=  1) continue;
    const t = e[0],
    continuous = e.every((e => e.getSmooth()));
    for (let continuous = 1; continuous < e.length; continuous++) {

        const alg = e[continuous],
        r = alg.getCoedge3ds().slice();
        let i = !1;
        alg.getStartVertex()   == =  t.getStartVertex()  &&  alg.getCurve().getStartTangent().equals(t.getCurve().getStartTangent(), n.angleEps)  ||  (i = !0);
        for (const e of r) e.setEdge(t), i  &&  e.reverse();
        const s = alg.getParent();
        s  &&  s.deleteEdge(alg), alg.dispose()
    }
t.setSmooth(continuous)
}
}

function tn(e) {

    if (e.length  <=  1) return;
    const t = e[0];
    for (let n = 1; n < e.length; n++) {

        const continuous = e[n],
        alg = continuous.getParent();
        alg  &&  alg.deleteVertex(continuous);
        const r = continuous.getEdges();
        for (const e of r) e.getStartVertex()   == =  continuous  &&  e.setStartVertex(t), e.getEndVertex()   == =  continuous  &&  e.setEndVertex(t)
    }
e.every((e => e.getSmooth()))  &&  t.setSmooth(!0)
}
const nn = "暂不支持的布尔类型",
on = "输入的圆柱面存在跨周期问题";

function an(e, t, n) {

    let continuous = e.get(t);
    continuous  ||  (continuous = new Set, e.set(t, continuous)), continuous.add(n)
}

function rn(e, t, n) {

    let continuous;
    for (const alg of e)
    if (alg.has(t)  ||  alg.has(n)) {

        continuous = alg;
        break
    }
continuous  ||  (continuous = new Set, e.push(continuous)), continuous.add(t), continuous.add(n)
}

function sn(e, t, n) {

    function continuous(e, t) {

        const n = e.getParent();
        n  &&  !t.get(n)  &&  t.set(n, {

            addFaces: [],
            deleteFaces: [],
            modifiedFaces: []
        })
}
const alg = Array.from(e),
i = new Set,
s = [],
c = [];
alg.forEach((e => {

    const t = e.getCurve();
    s.push(t), c.push(t.getBoundingBox()), i.add(e.getStartVertex()), i.add(e.getEndVertex())
}));
const brepUtil = new Map,
d = [];
for (let e = 0; e < alg.length; e++)
for (let t = e + 1; t < alg.length; t++) {

    if (!c[e].intersectsBox(c[t])) continue;
    const coedge3d = r.MathAlg.CalculateIntersect.curve3ds(s[e], s[t]),
    wire = [];
    let vertex = !1;
    if (coedge3d.forEach((t => {

        t.isOverlap ? (wire.push(s[e].getPtAt(t.overlap1.min)), wire.push(s[e].getPtAt(t.overlap1.max)), vertex = !0) : wire.push(t.point)
    })), wire.length) {

    vertex  &&  rn(d, e, t), continuous(alg[e], n), continuous(alg[t], n);
    for (const n of wire) {

        let continuous;
        for (const e of i)
        if (e.getPoint().equals(n)) {

            continuous = e;
            break
        }
    continuous  ||  (continuous = alg[e].getParent().createVertex(n), i.add(continuous)), an(brepUtil, alg[e], continuous), an(brepUtil, alg[t], continuous)
}
}
}
const coedge3d = new Map;
for (let e = 0; e < alg.length; e++) {

    const t = brepUtil.get(alg[e]);
    if (!t) {

        coedge3d.set(e, [alg[e]]);
        continue
    }
const n = _t(alg[e], Array.from(t));
n.length ? coedge3d.set(e, n) : coedge3d.set(e, [alg[e]])
}
for (const e of d) {

    const n = new Set;
    t.push(n), e.forEach((e => {

        coedge3d.get(e).forEach((e => n.add(e)))
    }))
}
}

function cn(e, t, n, continuous) {

    function alg(e, t) {

        const n = [],
        continuous = new r.Vector2(2 * Math.PI, 0),
        alg = Math.max(t.getA(), t.getB());
        for (const t of e) {

            let e = t.getStartPt(),
            i = t.getEndPt();
            (r.MathUtil.isNearlySmaller(e.x, 0)  ||  r.MathUtil.isNearlySmaller(i.x, 0))  &&  (e.add(continuous), i.add(continuous)), e = new r.Vector2(e.x * alg, e.y), i = new r.Vector2(i.x * alg, i.y), n.push(new r.Line2d(e, i))
        }
    return n
}
for (const i of e.getWires()) {

    const e = i.getCoedge3ds().map((e => e.getCurve())),
    s = t.wireToUV(e);
    let c = s.loop;
    t instanceof r.Cylinder  &&  (c = alg(c, t)), n.push(c), r.MathAssert.assert(e.length   == =  s.loop.length, "getLoop2d的curve2ds数量与curve3ds不一致！");
    for (let t = 0; t < e.length; t++) {

        let n = s.mapping.get(e[t]);
        n = c[s.loop.indexOf(n)];
        const alg = i.getCoedge3ds()[t];
        continuous.set(n, alg)
    }
}
}

function ln(e, t, n, continuous) {

    const alg = [];
    if (!e.length) return alg;
    if (e.some((e => !n.get(e)  &&  !n.get(t.get(e))))) return alg;
    for (const r of e) {

        let e, i, s = n.get(r);
        if (s) e = s.getEdge(), i = s.getSameDirWithEdge();
        else {

            const alg = t.get(r);
            s = n.get(alg), e = s.getEdge(), i = r.getStartPt().equals(alg.getStartPt(), continuous.lengthEps)  &&  r.getStartTangent().equals(alg.getStartTangent(), continuous.angleEps) ? s.getSameDirWithEdge() : !s.getSameDirWithEdge()
        }
    alg.push({

        edge: e,
        flag: i
    })
}
return alg
}

function dn(e, t, n, continuous, alg) {

    for (const r of e) {

        const e = [];
        cn(r, t, e, continuous);
        const i = {

            loops: e
        };
    n.push(i), alg.set(i, r)
}
}

function gn(e, t, n, continuous, alg, r = !1, i) {

    if (!e.loops.length) return;
    let s, c, brepUtil;
    const d = e.originFaces;
    if (d.length) {

        const e = continuous.get(d[0]);
        s = e.getShell(), c = e.getSurface(), brepUtil = e.getSameDirWithSurface()
    }
if (!s) return;
const vertex = [];
let edge = [];
for (let continuous = 0; continuous < e.loops.length; continuous++) {

    const alg = ln(e.loops[continuous], t, n, i);
    if (alg.length) vertex.push(alg.map((e => e.edge))), edge.push(alg.map((e => e.flag)));
    else if (0   == =  continuous) return
}
let shell, m = alg;
r  &&  c ? (m = c, shell = brepUtil) : (e.bPositive  ||  (vertex.forEach((e => e.reverse())), edge.forEach((e => e.reverse())), edge = edge.map((e => e.map((e => !e))))), shell = !0);
const brepBody = new face(m, shell),
x = [];
for (let e = 0; e < vertex.length; e++) {

    const t = [];
    for (let n = 0; n < vertex[e].length; n++) t.push(new coedge3d(vertex[e][n], edge[e][n]));
    x.push(new wire(t))
}
return brepBody.setWires(x), s.addFace(brepBody), brepBody
}

function un(e, t, n) {

    const continuous = e.keys();
    let alg;
    for (const n of continuous)
    if (n.equals(t)) {

        alg = e.get(n);
        break
    }
alg  ||  (alg = [], e.set(t, alg)), alg.push(n)
}

function pn(e, t) {

    for (const n of e.values())
    for (const e of n) {

        const n = t.getCurve2d(e).getRange();
        if (r.MathUtil.isNearlySmaller(n.min, 0)  &&  r.MathUtil.isNearlyBigger(n.max, 0)  ||  r.MathUtil.isNearlySmaller(n.min, 2 * Math.PI)  &&  r.MathUtil.isNearlyBigger(n.max, 2 * Math.PI)) return !1
    }
return !0
}
var hn;

function fn(e, t, n, continuous = !0, alg, i, s) {

    const c = s  ||  r.Tolerance.DEFAULT,
    brepUtil = {

        resultFaces: [],
        deleteShells: [],
        modifiedShellsMap: new Map,
        evolutionMap: new Map
    },
d = e.filter((e => e  &&  e.getShell())),
coedge3d = t.filter((e => e  &&  e.getShell())),
wire = [...d, ...coedge3d];
if (!wire.length) return {

    resultFaces: wire
};
if (n   == =  hn.kIntersect  ||  n   == =  hn.kXor) throw new Error(nn);
let vertex = wire[0].getSurface();
if (vertex instanceof r.Cylinder  &&  (vertex = function(e, t) {

    const n = [...e, ...t],
    continuous = n.map((e => e.getSurface())),
    alg = new Map;
    for (const e of n) {

        const t = e.getCoedge3ds().filter((e => e.getEdge().getCurve() instanceof r.Arc3d)).map((e => e.getCurve()));
        alg.set(e, t)
    }
for (const e of continuous) {

    if (pn(alg, e)) return e;
    const t = e.getCoord(),
    n = e.getA(),
    continuous = e.getB();
    for (let i = 1; i  <=  3; i++) {

        const s = t.getDx().vecRotate(t.getDz(), Math.PI * i / 2),
        c = t.getDy().vecRotate(t.getDz(), Math.PI * i / 2),
        brepUtil = new r.Coordinate3(t.getOrigin(), s, c);
        if (pn(alg, new r.Cylinder(brepUtil, i % 2 ? continuous : n, i % 2 ? n : continuous))) return e
    }
}
}(d, coedge3d), !vertex)) throw new Error(on);
const edge = [],
shell = [];
if (wire.length  <=  1  &&  n   == =  hn.kSplit) edge.push(...wire);
else {

    const e = [],
    t = [],
    continuous = new Map,
    s = new Map;
    dn(d, vertex, e, continuous, s), dn(coedge3d, vertex, t, continuous, s);
    const m = new Map,
    face = r.MathAlg.Bool2d.boolOperateCore(e, t, n, c.lengthEps, c.angleEps, m, alg, i),
    brepBody = n   == =  hn.kSplit  ||  function(e) {

        return !!e.length  &&  !!e.every((t => ((e, t) => {

            const n = e.getSurface(),
            continuous = t.getSurface();
            return !(n.isPlane()  &&  continuous.isPlane()  &&  !n.getNorm().isSameDirection(continuous.getNorm()))  &&  e.getSameDirWithSurface()   == =  t.getSameDirWithSurface()
        })(t, e[0])))
}(wire);
for (const e of face) {

    let t = s.get(e);
    if (t) edge.push(t);
    else if (t = gn(e, m, continuous, s, vertex, brepBody, c), t  &&  (shell.push(t), xt(brepUtil.modifiedShellsMap, t.getShell(), [t]), e.originFaces)) {

        const n = [];
        e.originFaces.forEach((e => n.push(s.get(e)))), n.forEach((e => wt(brepUtil, e, t)))
    }
}
}
const m = new Set;
d.forEach((e => m.add(e.getShell())));
const face = wire.filter((e => -1   == =  edge.indexOf(e)));
face.forEach((e => {

    xt(brepUtil.modifiedShellsMap, e.getShell(), void 0, [e]), T(e)
})), brepUtil.resultFaces = edge.concat(shell);
const brepBody = mergeShells(brepUtil.resultFaces, Array.from(m));
brepBody.deleteShell.forEach((e => {

    var t;
    (null   == =  (t = brepUtil.modifiedShellsMap)  ||  void 0   == =  t ? void 0 : t.has(e))  &&  brepUtil.modifiedShellsMap.delete(e)
}));
for (const [e, t] of brepBody.addFaceMap) xt(brepUtil.modifiedShellsMap, e, t);
if (brepUtil.deleteShells = brepBody.deleteShell, continuous) {

    const e = new Set;
    brepUtil.resultFaces.forEach((t => t.getVertexes().forEach((t => e.add(t))))), y.udpateSmoothVertices(e)
}
return brepUtil
}

function mn(e, t, n = !0) {

    return function(e, t, n, continuous = !0) {

        const alg = {

            resultFaces: [],
            deleteShells: [],
            modifiedShellsMap: new Map
        },
    r = e.filter((e => e  &&  e.getShell())),
    i = t.filter((e => e  &&  e.getShell())),
    s = [...r, ...i];
    if (!s.length  ||  1   == =  s.length  &&  (0   == =  n  ||  4   == =  n)) return {

        resultFaces: s
    };
if (1   == =  n  ||  3   == =  n) throw new Error(nn);
const c = [];
s.forEach((e => c.push(...e.getVertexes())));
const brepUtil = new Map;
for (const e of Array.from(new Set(c))) un(brepUtil, e.getPoint(), e);
for (const e of brepUtil.values()) tn(e);
const d = new Set,
coedge3d = [];
s.forEach((e => e.getEdges().forEach((e => d.add(e))))), sn(d, coedge3d, alg.modifiedShellsMap), coedge3d.forEach((e => en(Array.from(e))));
const wire = fn(r, i, n, continuous);
return mergeShellModelingResult(alg, wire), alg.resultFaces = wire.resultFaces, alg
}(e, t, hn.kSplit, n)
}

function vn(e) {

    if (e.getCurve() instanceof r.Line3d) {

        const t = new r.Box3;
        return t.expandByPoint(e.getStartVertex().getPoint()), t.expandByPoint(e.getEndVertex().getPoint()), t
    }
return e.getBoundingBox()
}

function En(e, t) {

    const n = e.getParent();
    n  &&  !t.get(n)  &&  t.set(n, {

        addFaces: [],
        deleteFaces: [],
        modifiedFaces: []
    })
}

function xn(e, t, n, continuous, alg, i, s) {

    if (!e.size  ||  !t.size  &&  !n) return;
    const c = continuous => t.has(continuous)  ||  n  &&  e.has(continuous),
    brepUtil = [],
    d = [],
    coedge3d = new Map,
    wire = new Map,
    shell = e => {

        let t = wire.get(e);
        return t  ||  (t = e.getCurve(), wire.set(e, t)), t
    },
m = new Set;
for (const t of Array.from(e)) {

    const n = continuous(t),
    brepUtil = alg.getCandidateOverlaps(t, [n.min, n.max]).filter((e => e instanceof edge  &&  c(e)  &&  e  ! ==   t  &&  n.intersectsBox(continuous(e), s.lengthEps))),
    wire = shell(t);
    for (const e of brepUtil) {

        const n = r.MathAlg.CalculateIntersect.curve3ds(wire, shell(e), s),
        continuous = [];
        let c = !1;
        if (n.forEach((e => {

            e.isOverlap ? (continuous.push(wire.getPtAt(e.overlap1.min)), continuous.push(wire.getPtAt(e.overlap1.max)), c = !0) : continuous.push(e.point)
        })), continuous.length) {

        c  &&  rn(d, t, e), En(t, i.modifiedShellsMap), En(e, i.modifiedShellsMap);
        for (const n of continuous) {

            let continuous;
            const r = alg.getCandidateOverlaps(n, [n]).filter((e => e instanceof vertex  &&  e.getPoint().equals(n, s.lengthEps)));
            r.length  &&  (r.sort(((e, t) => n.sqDistanceTo(e.getPoint()) - n.sqDistanceTo(t.getPoint()))), continuous = r[0]), continuous  ||  (continuous = t.getParent().createVertex(n), m.add(continuous), alg.add(continuous)), continuous  ! ==   t.getStartVertex()  &&  continuous  ! ==   t.getEndVertex()  &&  an(coedge3d, t, continuous), continuous  ! ==   e.getStartVertex()  &&  continuous  ! ==   e.getEndVertex()  &&  an(coedge3d, e, continuous)
        }
}
}
e.delete(t)
}
const face = new Map;
for (const [e, t] of coedge3d) {

    if (t) {

        const n = _t(e, Array.from(t));
        if (n.length) {

            face.set(e, n);
            continue
        }
}
face.set(e, [e])
}
for (const e of d) {

    const t = new Set;
    brepUtil.push(t), e.forEach((e => {

        const n = face.get(e);
        n ? n.forEach((e => t.add(e))) : t.add(e)
    }))
}
brepUtil.forEach((e => en(Array.from(e), s))), m.forEach((e => {

    var t;
    e.getEdges().length  ||  null   == =  (t = e.getParent())  ||  void 0   == =  t  ||  t.deleteVertex(e)
}))
}! function(e) {

e[e.kUnion = 0] = "kUnion", e[e.kIntersect = 1] = "kIntersect", e[e.kSubtract = 2] = "kSubtract", e[e.kXor = 3] = "kXor", e[e.kSplit = 4] = "kSplit"
}(hn  ||  (hn = {
}));
class yn extends Et {

    constructor(e, t, n = !1, continuous = !0, alg) {

        super(t), this._faces = e, this._checkOverlap = n, this._updateSmooth = continuous, this._tolerance = alg  ||  r.Tolerance.DEFAULT
    }
_executeImpl() {

    return function(e, t, n = !1, continuous = !0, alg) {

        const i = {

            deleteShells: [],
            modifiedShellsMap: new Map
        };
    if (!e.length) return i;
    const s = new Set(e),
    c = new Set,
    brepUtil = new Map,
    d = new Map,
    coedge3d = new r.Box3;
    for (const t of e) t.getEdges().forEach((e => {

        let t = d.get(e);
        t  ||  (t = vn(e), d.set(e, t), c.add(e), coedge3d.union(t)), brepUtil.set(e.getStartVertex(), !1), brepUtil.set(e.getEndVertex(), !1)
    }));
const wire = new r.Box3,
edge = new Set,
shell = new Set;
for (const e of t)
for (const t of e.getFaces()) {

    if (s.has(t)) continue;
    const e = new r.Box3;
    t.getEdges().forEach((t => {

        let n = d.get(t);
        n  ||  (n = vn(t), d.set(t, n), shell.add(t)), e.union(n), edge.add(t.getStartVertex()), edge.add(t.getEndVertex())
    })), wire.union(e), d.set(t, e)
}
if (!n  &&  !wire.isValid()) return i;
const m = Array.from(brepUtil.keys());
edge.forEach((e => {

    brepUtil.has(e)  ||  m.push(e)
}));
for (const e of d.keys()) m.push(e);
const brepBody = coedge3d.clone().union(wire),
x = brepBody.getSize().toArray3().sort(((e, t) => e - t)),
y = brepBody.getCenter().subtracted(new r.Vector3(0, 0, brepBody.getSize().z / 2)),
bodyUtil = new At(m, (e => {

    if (e instanceof vertex) return [e.getPoint()];
    const t = d.get(e);
    return [t.min, t.max]
}), y, x[2] + 100, alg.lengthEps);
edge.clear();
const b = bodyUtil.getCandidateOverlaps(void 0, [coedge3d.min, coedge3d.max]).filter((e => e instanceof face  &&  coedge3d.intersectsBox(d.get(e), alg.lengthEps)));
if (!n  &&  !b.length) return i;
const _ = (e, t) => !(!n  &&  e  ! ==   t  &&  brepUtil.has(t));
for (const [e, t] of brepUtil) {

    if (t) continue;
    const n = e.getPoint(),
    continuous = bodyUtil.getCandidateOverlaps(e, [n]).filter((t => t instanceof vertex  &&  _(e, t)  &&  t.getPoint().equals(n, alg.lengthEps)));
    tn(continuous), continuous.forEach((e => {

        brepUtil.has(e)  &&  brepUtil.set(e, !0)
    })), continuous.shift(), bodyUtil.remove(continuous)
}
brepUtil.clear(), xn(c, shell, n, (e => d.get(e)), bodyUtil, i, alg), c.clear(), shell.clear();
const previewType = new Map,
sweepErrorCode = shellModelingUtil.divideFacesIntoCoplanarGroups(e, coedge3d.getCenter());
for (const e of sweepErrorCode) {

    const t = b.filter((t => r.MathAlg.CalculateOverlap.isSurfacesCoplaner(t.getSurface(), e[0].getSurface(), r.Tolerance.DEFAULT)));
    previewType.set(e, t)
}
for (const [e, t] of previewType) mergeShellModelingResult(i, fn(t, e, 4, continuous, void 0, void 0, alg));
return i
}(this._faces, this._contextShells, this._checkOverlap, this._updateSmooth, this._tolerance)
}
}
const wn = "推拉面不合法",
bn = "推拉面类型不支持",
_n = "推拉面方向不垂直",
Cn = "推拉距离为零",
An = "推拉距离超过最大值";

function Sn(e, t) {

    if (!e  ||  !e.getShell()) throw new Error(wn);
    const n = e.getSurface();
    if (!n.isPlane()) throw new Error(bn);
    if (!n.getNorm().isParallel(t)) throw new Error(_n);
    const continuous = t.getLength();
    if (continuous < r.Tolerance.LENGTH_EPS) throw new Error(Cn);
    if (continuous > r.CONST.MODEL_MAX_LENGTH) throw new Error(An)
}

function Pn(e, t) {

    function n(e) {

        const n = new coedge3d(e.getEdge(), e.getSameDirWithEdge());
        return t.set(n, e), n
    }
const continuous = e.getWires().map((e => function(e) {

    const t = [];
    for (const continuous of e.getCoedge3ds()) {

        const e = n(continuous);
        t.push(e)
    }
return new wire(t)
}(e))),
alg = new face(e.getSurface().clone(), e.getSameDirWithSurface(), continuous);
return e.getShell().addFace(alg), alg
}

function In(e, t) {

    const n = r.Matrix4.makeTranslate(t);
    return e.clone().transform(n)
}

function Tn(e, t) {

    const n = e.getShell(),
    continuous = new Map,
    alg = e.getCoedge3ds();
    for (const e of alg) {

        const alg = e.getStartVertex();
        let r;
        continuous.has(alg)  ||  (r = new vertex(alg.getPoint().added(t)), alg.getSmooth()  &&  r.setSmooth(!0), continuous.set(alg, r), n.addVertex(r))
    }
const i = new Map;
for (const e of alg) {

    let alg = i.get(e.getEdge());
    if (!alg) {

        const r = e.getEdge().getStartVertex(),
        s = e.getEdge().getEndVertex(),
        c = continuous.get(r),
        brepUtil = continuous.get(s),
        d = In(e.getEdge().getCurve(), t);
        alg = new edge(d, c, brepUtil), n.addEdge(alg), i.set(e.getEdge(), alg)
    }
e.setEdge(alg)
}
if (continuousUtil.cloneContinuousEdgeInfo(i.keys(), (e => i.get(e)), r.Matrix4.makeTranslate(t)), alg.length) {

    e.getSurface().translate(t)
}
}

function Mn(e, t) {

    const n = t.getNorm();
    if (e instanceof r.Plane) return e.getNorm().isPerpendicular(n);
    if (e instanceof r.Cylinder) return e.getCenterAxis().isParallel(n);
    return e.getNormAt({

        x: 0,
        y: 0
    }).isPerpendicular(n)
}

function Fn(e, t, n) {

    for (const continuous of t.getCoedge3ds()) {

        const t = continuous.getTwins().filter((e => e)),
        alg = t.map((e => e.getWire().getParent())).filter((t => t  ! ==   e)),
        r = alg.every((t => Mn(t.getSurface(), e.getSurface()))),
        i = {

            bNeedCreation: 0   == =  alg.length  ||  !r
        };
    n.has(continuous)  ||  n.set(continuous, i)
}
}

function kn(e, t, n, continuous, alg, i) {

    ! function(e, t) {

        for (const n of e.getWires()) Fn(e, n, t)
    }(t, i);
const s = t;
for (const c of s.getWires()) {

    const s = new Map;
    for (const brepUtil of c.getCoedge3ds()) {

        const c = alg.get(brepUtil),
        d = brepUtil.getEdge(),
        vertex = brepUtil.getSameDirWithEdge(),
        shell = brepUtil.getEndVertex(),
        m = c.getEndVertex();
        let brepBody = s.get(shell);
        if (!brepBody) {

            const t = new r.Line3d(shell.getPoint(), m.getPoint());
            brepBody = new edge(t, shell, m), e.addEdge(brepBody), s.set(shell, brepBody)
        }
    shell.getSmooth()  &&  brepBody.setSmooth(!0);
    const x = !0,
    y = c.getEdge(),
    bodyUtil = !c.getSameDirWithEdge(),
    b = brepUtil.getStartVertex(),
    _ = c.getStartVertex();
    let previewType = s.get(b);
    if (!previewType) {

        const t = new r.Line3d(b.getPoint(), _.getPoint());
        previewType = new edge(t, b, _), e.addEdge(previewType), s.set(b, previewType)
    }
b.getSmooth()  &&  previewType.setSmooth(!0);
const sweepErrorCode = !1;
let revolveErrorCode, P;
const loftType = d.getCurve();
if (loftType.isLine3d()) revolveErrorCode = r.Plane.makePlaneByPoints([b.getPoint(), shell.getPoint(), m.getPoint(), _.getPoint()], loftType.getDirection()), P = !0;
else if (loftType.isArc3d()) {

    const e = r.Cylinder.makeCylinderByArc3d(loftType);
    P = continuous.isSameDirection(e.getCenterAxis())   == =  vertex, revolveErrorCode = e
} else {

const e = new r.Line3d(b.getPoint(), _.getPoint()),
t = new r.Plane(b.getPoint(), e.getDirection()),
n = brepUtil.getCurve(),
continuous = t.getCurve2d(n);
revolveErrorCode = new r.SweepSurface(e, continuous, !1, t.getCoord().getDy()), P = !0
}
if (!revolveErrorCode) continue;
const T = new wire([new coedge3d(d, vertex), new coedge3d(brepBody, x), new coedge3d(y, bodyUtil), new coedge3d(previewType, sweepErrorCode)]);
let M;
P ? M = new face(revolveErrorCode, !0, [T]) : (T.reverse(), M = new face(revolveErrorCode, !1, [T])), t.getSameDirWithSurface()   == =  n  &&  M.reverse(), i.get(brepUtil).newSideFace = M
}
}
for (const t of i.values()) t.newSideFace  &&  e.addFace(t.newSideFace)
}

function Vn(e, t, n) {

    const continuous = new Set,
    alg = [];
    if (t.forEach((e => {

        let t = n.get(e);
        t  ||  (t = e.getBoundingBox(), n.set(e, t)), alg.push(t)
    })), !t.length  ||  alg.every((e => !e.isValid()))) return continuous;
for (const i of e)
if (i)
for (const e of i.getFaces()) {

    if (-1  ! ==   t.indexOf(e)) continue;
    if (!e.getSurface()  ||  !r.MathAlg.CalculateOverlap.isSurfacesCoplaner(e.getSurface(), t[0].getSurface())) continue;
    let i = n.get(e);
    i  ||  (i = e.getBoundingBox(), n.set(e, i)), i  &&  i.isValid()  &&  !alg.every((e => !e.intersectsBox(i)))  &&  continuous.add(e)
}
return continuous
}

function Nn(e, t, n, continuous = 0) {

    let alg = [],
    r = -1,
    i = -1;
    for (let n = continuous; n < e.length; n++)
    if (e[n].getStartVertex().getPoint().equals(t.getPoint())) {

        r = n;
        break
    }
if (-1  ! ==   r)
for (let t = r; t < e.length; t++)
if (e[t].getEndVertex().getPoint().equals(n.getPoint())) {

    i = t + 1;
    break
}
return -1  ! ==   i  &&  (alg = e.slice(r, i)), alg
}

function Dn(e, t, n, continuous, alg) {

    const i = t.getCoedge3ds();
    let s = 0,
    c = [];
    for (const t of n)
    if (c.length  &&  (s = i.indexOf(c[c.length - 1]) + 1), c = Nn(i, t.startV, t.endV, s), c.length)
    for (const t of c) {

        const n = t.getTwins().filter((t => t.getWire().getParent()  ! ==   e)).map((e => e.getWire().getParent()));
        if (!(n.length < 1))
        if (1   == =  n.length) alg.add(n[0]);
        else if (n.every((e => e   == =  n[0]  ||  r.MathAlg.CalculateOverlap.isSurfacesCoplaner(e.getSurface(), n[0].getSurface())))) {

            let e = !1;
            for (const t of continuous)
            if (n.some((e => t.has(e)))) {

                n.forEach((e => t.add(e))), e = !0;
                break
            }
        e  ||  continuous.push(new Set(n))
    }
}
continuous.forEach((e => e.forEach((e => alg.delete(e)))))
}

function Bn(e, t, n, continuous, alg) {

    const r = t.getWires(),
    i = r.map((e => function(e, t) {

        const n = [];
        let continuous = [];
        for (const alg of e.getCoedge3ds()) t.get(alg).bNeedCreation ? continuous.length  &&  (n.push({

            startV: continuous[0],
            endV: continuous[continuous.length - 1]
        }), continuous.splice(0, continuous.length)) : 0   == =  continuous.length ? continuous = [alg.getStartVertex(), alg.getEndVertex()] : continuous[continuous.length - 1] = alg.getEndVertex();
    return continuous.length  &&  n.push({

        startV: continuous[0],
        endV: continuous[continuous.length - 1]
    }), n
}(e, n))),
s = Array.from(n.values()).map((e => e.newSideFace)).filter((e => !!e)),
c = function(e) {

    const t = new Set;
    return Array.from(e.keys()).forEach((e => t.add(e.getEdge()))), t.size  ! ==   e.size
}(n),
brepUtil = new yn(s, e, c, !1).execute();
if (mergeShellModelingResult(alg, brepUtil), !continuous)
for (let e = 0; e < r.length; e++) {

    const n = [],
    s = new Set;
    if (Dn(t, r[e], i[e], n, s), !continuous)
    for (const e of n) try {

        const t = Array.from(e),
        n = fn([t[0]], t.slice(1, t.length), 0, !1);
        mergeShellModelingResult(alg, n)
    } catch (e) {

    e instanceof Error  &&  (alg.errorStr = e.message)
}
s.forEach((e => {

    const t = new Map;
    t.set(e.getShell(), {

        deleteFaces: [e]
    }), mergeShellModelingResult(alg, {

    modifiedShellsMap: t
}), T(e)
}))
}
}

function Rn(e, t, n, continuous, alg, r, i) {

    Sn(e, t), i.deleteShells = [], i.modifiedShellsMap = new Map, i.evolutionMap = new Map;
    const s = e.getCenterNorm(),
    c = s.dot(t) < 0,
    brepUtil = e.getShell();
    xt(i.modifiedShellsMap, brepUtil);
    const d = new Map,
    coedge3d = Pn(e, d);
    xt(i.modifiedShellsMap, coedge3d.getShell(), [coedge3d]);
    const wire = continuous  &&  c,
    vertex = e,
    edge = coedge3d;
    Tn(vertex, t), xt(i.modifiedShellsMap, coedge3d.getShell(), void 0, void 0, [vertex]);
    const shell = new Map;
    kn(brepUtil, edge, wire, t, d, shell);
    for (const e of shell.values()) e.newSideFace  &&  xt(i.modifiedShellsMap, brepUtil, [e.newSideFace]);
    r  &&  Bn(n, edge, shell, continuous, i);
    const m = new Set;
    if (edge.getCoedge3ds().forEach((e => m.add(e.getStartVertex()))), continuous) c ? vertex.reverse() : edge.reverse();
    else {

        const e = new Map;
        e.set(edge.getShell(), {

            deleteFaces: [edge]
        }), mergeShellModelingResult(i, {

        modifiedShellsMap: e
    }), T(edge)
}
r  &&  function(e, t, n, continuous) {

    const alg = Vn(e, [t], new Map);
    try {

        const e = t.getEdges(),
        r = mn(Array.from(alg), [t], !1);
        if (n  &&  r.resultFaces  &&  r.resultFaces.length) {

            let t = [];
            r.evolutionMap  &&  (t = Array.from(r.evolutionMap.values()).flat());
            const n = e => {

                const t = e.getTwins().filter((e => {

                    const t = e.getWire();
                    return t.getFace().getWires().indexOf(t) > 0
                })).map((e => e.getFace()));
            return Array.from(new Set(t))
        };
    for (const continuous of r.resultFaces) {

        if (t.indexOf(continuous.tag) < 0) continue;
        const alg = continuous.getEdges();
        if (alg.length  ! ==   e.length) continue;
        if (e.some((e => alg.indexOf(e) < 0))) continue;
        const i = continuous.getWires()[0].getCoedge3ds();
        if (i[0].getTwins().length  <=  1) continue;
        let s = n(i[0]);
        for (let e = 1; e < i.length; e++) {

            const t = n(i[e]);
            if (s = s.filter((e => t.indexOf(e) > -1)), !s.length) break
        }
    if (1   == =  s.length  &&  s[0]  ! ==   continuous) {

        const e = new Map;
        e.set(continuous.getShell(), {

            deleteFaces: [continuous]
        }), mergeShellModelingResult(r, {

        modifiedShellsMap: e
    }), T(continuous);
break
}
}
}
mergeShellModelingResult(continuous, r)
} catch (e) {

e instanceof Error  &&  (continuous.errorStr = e.message)
}
}(n, vertex, alg, i),
function(e, t) {

    const n = [];
    for (const continuous of e) {

        const e = continuous.getEdges().filter((e => e.getCoedge3ds().length));
        if (2  ! ==   e.length) continue;
        const alg = e[0].getCurve(),
        r = e[1].getCurve();
        if (!alg.isLine3d()  ||  !r.isLine3d()) continue;
        const i = alg.getDirection(),
        s = r.getDirection();
        i.isParallel(t)  &&  s.isParallel(t)  &&  n.push([e[0], e[1], continuous])
    }
n.forEach((e => $t(e[0], e[1], e[2])))
}(m, s);
for (const e of i.modifiedShellsMap.values()) {

    const t = new Set;
    e.addFaces  &&  e.addFaces.forEach((e => e.getVertexes().forEach((e => t.add(e))))), e.modifiedFaces  &&  e.modifiedFaces.forEach((e => e.getVertexes().forEach((e => t.add(e))))), y.udpateSmoothVertices(t)
}
for (const e of i.modifiedShellsMap.keys()) continuousUtil.removeUnusedContinuousEdgeInfo(e)
}
class Ln extends Et {

    constructor(e, t, n, continuous, alg = !0, r = !0) {

        super(n), this._face = e, this._pullPushVec = t, this._bExtrudeBehavior = continuous, this._bTopFaceDeal = alg, this._bBoolean = r
    }
_executeImpl() {

    const e = {
    };
try {

    Rn(this._face, this._pullPushVec, this._contextShells, this._bExtrudeBehavior, this._bTopFaceDeal, this._bBoolean, e)
} catch (t) {

return t instanceof Error  &&  (e.errorStr = t.message), e
}
return e
}
}
class Un extends Et {

    constructor(e, t, n = []) {

        super(n), this._faces = e, this._originShell = t
    }
_executeImpl() {

    const e = new Map,
    t = new Map,
    n = new shell;
    for (const continuous of this._faces) {

        const alg = continuous.getCoedge3ds();
        for (const continuous of alg) {

            const alg = continuous.getEdge();
            if (t.has(alg)) continue;
            const r = alg.getStartVertex();
            let i = e.get(r);
            i  ||  (i = new vertex(r.getPoint()), e.set(r, i), i.setFlags(r.getFlags()), i.setData(brepUtil.loadMapObj(brepUtil.dumpMapObj(r.getData()))), n.addVertex(i));
            const s = alg.getEndVertex();
            let c = e.get(s);
            c  ||  (c = new vertex(s.getPoint()), e.set(s, c), c.setFlags(s.getFlags()), c.setData(brepUtil.loadMapObj(brepUtil.dumpMapObj(s.getData()))), n.addVertex(c));
            const d = new edge(alg.getCurve().clone(), i, c);
            t.set(alg, d), d.setFlags(alg.getFlags()), d.setData(brepUtil.loadMapObj(brepUtil.dumpMapObj(alg.getData()))), n.addEdge(d)
        }
}
continuousUtil.cloneContinuousEdgeInfo(t.keys(), (e => t.get(e)));
for (const e of this._faces) {

    for (const n of e.getCoedge3ds()) {

        const e = n.getEdge(),
        continuous = t.get(e);
        e.deleteCoedge3d(n), n.setEdge(continuous)
    }
this._originShell.deleteFace(e), n.addFace(e)
}
const continuous = [];
for (const e of t.keys())
if (e.getCoedge3ds().length  <=  0) {

    e.dispose(), continuous.push(e.tag);
    (e.getParent()  ||  this._originShell).deleteEdge(e)
}
for (const t of e.keys())
if (t.getEdges().length  <=  0) {

    (t.getParent()  ||  this._originShell).deleteVertex(t)
}
const alg = {

    newShell: n,
    edgesDelete: continuous
};
return this._originShell.getFaces().length ? (alg.modifiedShellsMap = new Map, alg.modifiedShellsMap.set(this._originShell, {

    deleteFaces: Array.from(this._faces)
}), continuousUtil.removeUnusedContinuousEdgeInfo(this._originShell)) : alg.deleteShells = [this._originShell], alg.addShells = [n], alg
}
}
class On extends Et {

    constructor(e, t, n, continuous = []) {

        super(continuous), this._faces = e, this._reuseTag = t, this._matrix = n
    }
_executeImpl() {

    const e = new Map;
    for (const t of this._faces) {

        const n = t.getShell();
        n  &&  (e.has(n) ? e.get(n).push(t) : e.set(n, [t]))
    }
const t = {

    addShells: [],
    evolutionMap: new Map
};
for (const [n, continuous] of e) {

    const e = new Map,
    alg = this._cloneFacesByShell(n, continuous, this._reuseTag, e);
    this._matrix  &&  (alg.transform(this._matrix), continuousUtil.transformContinuousEdgeInfo(alg.getEdges(), this._matrix));
    for (const [n, continuous] of e) wt(t, n, continuous);
    t.addShells.push(alg)
}
return t
}
_cloneFacesByShell(e, t, n, continuous) {

    const alg = "TOPO_CLONE";

    function r(e, t) {

        const n = e.getCoedge3ds().map((e => function(e, t) {

            var n;
            const continuous = e.getEdge().userData[alg],
            r = new coedge3d(continuous, e.getSameDirWithEdge());
            return r.setPCurve(null   == =  (n = e.getPCurve())  ||  void 0   == =  n ? void 0 : n.clone()), t  &&  (r.tag = e.tag), r
        }(e, t))),
    continuous = new wire(n);
    return t  &&  (continuous.tag = e.tag), continuous
}

function i(e, t) {

    const n = new face(e.getSurface().clone(), e.getSameDirWithSurface());
    n.setData(brepUtil.loadMapObj(brepUtil.dumpMapObj(e.getData()))), t  &&  (n.tag = e.tag);
    for (const continuous of e.getWires()) {

        const e = r(continuous, t);
        n.addWire(e)
    }
return n
}
const s = new shell;
if (n  &&  (s.tag = e.tag), !t.length) return s;
const c = new Set,
d = new Set;
t.forEach((e => {

    e.getEdges().forEach((e => d.add(e))), e.getVertexes().forEach((e => c.add(e)))
}));
const m = Array.from(c);
(function(e) {

    const t = [];
    for (let n = 0, continuous = e.length; n < continuous; n++) {

        const continuous = e[n],
        r = new vertex(continuous.getPoint());
        r.setFlags(continuous.getFlags()), r.setData(brepUtil.loadMapObj(brepUtil.dumpMapObj(continuous.getData()))), continuous.userData = continuous.userData  ||  {
        }, continuous.userData[alg] = r, t.push(r)
}
return t
})(m).forEach((e => s.addVertex(e)));
const brepBody = Array.from(d);
(function(e, t) {

    const n = [];
    for (let continuous = 0, r = e.length; continuous < r; continuous++) {

        const r = e[continuous],
        i = r.getStartVertex(),
        s = r.getEndVertex(),
        c = i.userData[alg],
        d = s.userData[alg],
        coedge3d = new edge(r.getCurve().clone(), c, d);
        coedge3d.setFlags(r.getFlags()), coedge3d.setData(brepUtil.loadMapObj(brepUtil.dumpMapObj(r.getData()))), r.userData = r.userData  ||  {
        }, r.userData[alg] = coedge3d, t  &&  (coedge3d.tag = r.tag), n.push(coedge3d)
}
return n
})(brepBody, n).forEach((e => s.addEdge(e))), continuousUtil.cloneContinuousEdgeInfo(brepBody, (e => e.userData[alg]));
for (const e of t) {

    const t = i(e, n);
    s.addFace(t), continuous  &&  continuous.set(e, t)
}
for (const e of m) e.userData[alg] = void 0;
for (const e of brepBody) e.userData[alg] = void 0;
return s
}
}

function zn(e) {

    const t = shellModelingUtil.divideFacesIntoConnectGroups(e.getFaces(), !0),
    n = [e];
    for (let continuous = 1; continuous < t.length; continuous++) {

        const alg = new shell;
        n.push(alg);
        const r = t[continuous],
        i = new Set,
        s = new Set;
        r.forEach((e => {

            e.getEdges().forEach((e => i.add(e))), e.getVertexes().forEach((e => s.add(e)))
        }));
    for (const t of r) e.deleteFace(t), alg.addFace(t);
    for (const t of i) e.deleteEdge(t), alg.addEdge(t);
    for (const t of s) e.deleteVertex(t), alg.addVertex(t);
    continuousUtil.transferContinuousEdgeInfo(Array.from(i), e, alg)
}
return n
}
class Wn extends Et {

    constructor(e, t, n = []) {

        super(n), this._overlapInfo = [], this._edges = new Set(e), this._shell = e[0].getShell(), this._transVect = t
    }
preview() {

    const e = {
    };
try {

    this._previewCore()
} catch (t) {

return t instanceof Error  &&  (e.errorStr = t.message), e
}
return e
}
_executeImpl() {

    return this._moveEdgesCore()
}
_moveEdgesCore() {

    const e = {

        errorStr: "success"
    };
if (this._transVect.getSqLength() < r.Tolerance.LENGTH_EPS * r.Tolerance.LENGTH_EPS  ||  this._edges.size < 1) return e;
const t = this._getAllConnectElems();
if (t.shells.size > 1) return e.errorStr = "edges not in one shell", e;
let n;
for (const e of t.shells) n = e;
if (t.vertices.size   == =  n.getVertexs().length) {

    n.translate(this._transVect);
    const continuous = new Map;
    return xt(continuous, n, void 0, void 0, Array.from(t.faces)), e.modifiedShellsMap = continuous, e
}
const continuous = this._getAllAdjacentEdges(t.vertices),
alg = this._getAllAdjacentFaces(continuous, t.faces),
i = this._canUseTransVect(continuous, alg, t.faces);
if (""  ! ==   i) return e.errorStr = i, e;
if (this._judgeSelfIntersect(this._edges, continuous, t.vertices, t.faces, alg)) return e.errorStr = "self intersect!", e;
this._edges.forEach((e => {

    e.getCurve().translate(this._transVect)
})), t.vertices.forEach((e => {

e.getPoint().translate(this._transVect)
})), t.faces.forEach((e => {

const t = e.getSurface();
if (t.getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_PLANE) throw new Error("not support non-plane surface"); {

    const n = t,
    continuous = n.getNorm();
    if (this._transVect.isPerpendicular(continuous));
    else {

        const t = e.getWires()[0],
        continuous = t.getCoedge3ds().length;
        if (1   == =  continuous  ||  2   == =  continuous  ||  continuous > 4) n.translate(this._transVect);
        else if (3   == =  continuous) {

            const n = t.getCoedge3ds()[0].getStartVertex().getPoint(),
            continuous = t.getCoedge3ds()[1].getStartVertex().getPoint(),
            alg = t.getCoedge3ds()[2].getStartVertex().getPoint(),
            i = r.Plane.makePlaneByTreePoints(n, continuous, alg);
            if (!i) throw new Error("unkonwn error");
            e.setSurface(i)
        } else if (4   == =  continuous) {

        const n = [];
        for (const e of t.getCoedge3ds()) n.push(e.getEdge().getStartVertex().getPoint());
        const continuous = r.Plane.makePlaneByPoints(n);
        if (!continuous) throw new Error("unkonwn error");
        e.setSurface(continuous)
    }
}
}
})), this._dealAdjacentCurves(continuous, t.vertices), this._dealAdjacentFaces(alg, t.vertices);
const s = new Set,
c = new Set,
brepUtil = new Set;
this._dealDegeneratedCase(s, c);
for (const e of t.faces) n.getFaces().findIndex((t => t   == =  e)) < 0 ? c.add(e) : s.add(e);
for (const e of alg) n.getFaces().findIndex((t => t   == =  e)) < 0 ? c.add(e) : s.add(e);
const d = (e, t) => {

    e.deleteWire(t);
    const n = e.getShell();
    for (const e of t.getCoedge3ds()) {

        const t = e.getEdge();
        if (t.deleteCoedge3d(e), t.getCoedge3ds().length < 1) {

            const e = t.getStartVertex(),
            continuous = t.getEndVertex();
            n.deleteEdge(t), t.dispose(), e.getEdges().length < 1  &&  n.deleteVertex(e), continuous.getEdges().length < 1  &&  n.deleteVertex(continuous)
        }
}
},
coedge3d = [];
for (const e of s)
if (n.getFaces().findIndex((t => t   == =  e))  >=  0) {

    const t = e.calcPolygon(),
    n = t.loops[0];
    n.isAnticlockwise()  ||  e.getWires()[0].reverse();
    for (let continuous = 1; continuous < t.loops.length; continuous++) {

        const alg = e.getWires()[continuous],
        i = t.loops[continuous],
        s = r.MathAlg.PositionJudge.loopToLoop(n, i);
        s   == =  r.MathAlg.LoopLoopPositonType.OUT ? d(e, alg) : s   == =  r.MathAlg.LoopLoopPositonType.INTERSECT  &&  (d(e, alg), alg.reverse())
    }
coedge3d.push(e)
}
const wire = new Map,
vertex = [],
edge = [],
shell = [];
s.forEach((e => vertex.push(e))), c.forEach((e => edge.push(e))), brepUtil.forEach((e => shell.push(e))), xt(wire, n, shell, edge, vertex), e.modifiedShellsMap = wire;
const m = [];
e.modifiedShellsMap.forEach((e => {

    e.modifiedFaces  &&  m.push(...e.modifiedFaces), e.addFaces  &&  m.push(...e.addFaces)
}));
const face = [];
for (const e of m) {

    const t = e.getSurface();
    let n = !1;
    for (const continuous of face)
    if (r.MathAlg.CalculateOverlap.isSurfacesCoplaner(t, continuous.surf)) {

        n = !0, continuous.faces.push(e);
        break
    }
n  ||  face.push({

    surf: t,
    faces: [e]
})
}
for (const t of face) {

    const continuous = [];
    for (const e of n.getFaces()) !t.faces.find((t => t.tag   == =  e.tag))  &&  r.MathAlg.CalculateOverlap.isSurfacesCoplaner(t.surf, e.getSurface())  &&  continuous.push(e);
    if (continuous.length < 1) continue;
    mergeShellModelingResult(e, mn(t.faces, continuous))
}
const brepBody = [],
x = {

    addShells: [],
    modifiedShellsMap: new Map
};
for (const e of t.shells) {

    const t = zn(e);
    t.map((e => brepBody.push(...e.getFaces())));
    for (let n = 1; n < t.length; n++) xt(x.modifiedShellsMap, e, void 0, t[n].getFaces().slice()), x.addShells.push(t[n])
}
if (mergeShellModelingResult(e, x), this._contextShells.length > 0) {

    mergeShellModelingResult(e, new yn(brepBody, this._contextShells, !0).execute())
}
return e
}
_previewCore() {

    return this._moveEdgesCore()
}
_getAllConnectElems() {

    const e = new Set,
    t = new Set,
    n = new Set;
    return this._edges.forEach((continuous => {

        continuous.getParent()  &&  n.add(continuous.getParent());
        for (const e of continuous.getFaces()) t.add(e);
        e.add(continuous.getStartVertex()), e.add(continuous.getEndVertex())
    })), {

    vertices: e,
    faces: t,
    shells: n
}
}
_getAllAdjacentEdges(e) {

    const t = new Set;
    return e.forEach((e => {

        for (const n of e.getEdges()) this._edges.has(n)  ||  t.add(n)
    })), t
}
_getAllAdjacentFaces(e, t) {

    const n = new Set;
    return e.forEach((e => {

        e.getFaces().forEach((e => {

            t.has(e)  ||  n.add(e)
        }))
})), n
}
_canUseTransVect(e, t, n) {

    for (const t of e) {

        const e = t.getCurve().getType();
        if (e  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D  &&  e  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_ARC_3D) return "adjacent curve is not line or arc"
    }
for (const e of n) {

    const t = e.getSurface();
    if (t.getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_PLANE) return "surface is not plane";
    const n = t.getNorm();
    if (!this._transVect.isPerpendicular(n)) {

        if (e.getWires().length > 1) return "face has inner wire";
        const t = e.getWires()[0],
        n = new Set;
        for (const e of t.getCoedge3ds()) n.add(e.getStartVertex());
        const continuous = [];
        for (const e of t.getCoedge3ds()) {

            const t = e.getEdge();
            this._edges.has(t)  &&  continuous.push(e)
        }
    const alg = new Set;
    for (const e of continuous) alg.add(e.getStartVertex()), alg.add(e.getEndVertex());
    if (alg.size   == =  n.size) continue;
    if (alg.size > 2) return "can't move";
    if (n.size > 4) return "can't move";
    if (4   == =  n.size) {

        for (const e of t.getCoedge3ds()) {

            if (e.getEdge().getCurve().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return "can't move"
        }
    const e = continuous[0],
    n = e.getIndexInWire(),
    alg = t.getCoedge3dByIndex((n + 2) % 4),
    i = e.getEdge().getCurve(),
    s = alg.getEdge().getCurve();
    if (!i.isParallelTo(s)) return "can't move"
}
if (3   == =  n.size)
for (const e of t.getCoedge3ds()) {

    if (e.getEdge().getCurve().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return "can't move"
}
}
}
for (const e of t) {

    const t = e.getSurface();
    if (t.getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_PLANE) return "connect surface is not plane";
    const n = t.getNorm();
    if (!this._transVect.isPerpendicular(n)) {

        if (e.getWires().length > 1) return "connect face has inner wire";
        const t = e.getWires()[0];
        if (t.getCoedge3ds().length > 3) return "can't move";
        for (const e of t.getCoedge3ds()) {

            if (e.getEdge().getCurve().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return "can't move"
        }
}
}
return ""
}
_judgeSelfIntersect(e, t, n, continuous, alg) {

    const i = new Map,
    s = new Map;
    e.forEach((e => {

        const t = e.getCurve().clone();
        t.translate(this._transVect), i.set(e, t)
    })), n.forEach((e => {

    const t = e.getPoint().clone();
    t.translate(this._transVect), s.set(e, t)
})), t.forEach((e => {

const t = e.getCurve().clone();
if (n.has(e.getStartVertex())  &&  n.has(e.getEndVertex())) t.translate(this._transVect), i.set(e, t);
else if (t.getType()   == =  r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) {

    let t = s.get(e.getStartVertex());
    t = void 0  ! ==   t ? t : e.getStartVertex().getPoint();
    let n, continuous = s.get(e.getEndVertex());
    continuous = void 0  ! ==   continuous ? continuous : e.getEndVertex().getPoint(), n = t.equals(continuous) ? new r.Line3d(t, new r.Vector3(1, 0, 0), [0, 0]) : new r.Line3d(t, continuous), i.set(e, n)
} else {

if (t.getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_ARC_3D) throw new Error("not support curve type"); {

    const t = e.getCurve(),
    n = t.getRange().getLength(),
    continuous = Math.sin(n / 2),
    alg = t.getNormal();
    let c = s.get(e.getStartVertex());
    c = void 0  ! ==   c ? c : e.getStartVertex().getPoint();
    let brepUtil = s.get(e.getEndVertex());
    brepUtil = void 0  ! ==   brepUtil ? brepUtil : e.getEndVertex().getPoint();
    const d = c.midTo(brepUtil),
    coedge3d = brepUtil.subtracted(c),
    wire = alg.cross(coedge3d).normalize();
    n > r.CONST.PI  &&  wire.reverse();
    const vertex = new r.Line3d(d, wire, r.Interval.infinitArray()),
    edge = d.distanceTo(c),
    shell = edge / continuous,
    m = Math.sqrt(shell * shell - edge * edge),
    face = vertex.getPtAt(m),
    brepBody = shell * t.getB() / t.getA(),
    x = coedge3d.reversed(),
    y = n > r.CONST.PI ? wire : wire.reversed(),
    bodyUtil = new r.Coordinate3(face, x, y),
    b = x.angleTo(c.subtracted(face), alg),
    _ = new r.Arc3d(bodyUtil, shell, brepBody, [b, b + n]);
    i.set(e, _)
}
}
}));
for (const e of continuous) {

    const t = [],
    n = e.getWires();
    for (let e = 0; e < n.length; ++e) {

        const continuous = n[e];
        for (const n of continuous.getCoedge3ds()) {

            let continuous = i.get(n.getEdge());
            continuous  ||  (continuous = n.getEdge().getCurve()), t.push([continuous, n.getEdge(), 0  ! ==   e])
        }
}
for (let e = 0; e < t.length; e++) {

    const n = t[e][0];
    for (let continuous = e + 1; continuous < t.length; continuous++) {

        const alg = t[continuous][0],
        i = r.MathAlg.CalculateIntersect.curve3ds(n, alg);
        for (const r of i)
        if (r.isOverlap) t[e][1]  &&  t[continuous][1]  &&  this._overlapInfo.push({

            overlap: r,
            curve1: t[e][1],
            curve2: t[continuous][1],
            crv1Inner: t[e][2],
            crv2Inner: t[continuous][2]
        });
    else if (!(r.point.equals(alg.getStartPt())  ||  r.point.equals(alg.getEndPt())  ||  r.point.equals(n.getStartPt())  ||  r.point.equals(n.getEndPt()))) return !0
}
}
}
for (const e of alg) {

    const t = [],
    n = e.getWires();
    for (let e = 0; e < n.length; ++e) {

        const continuous = n[e];
        for (const n of continuous.getCoedge3ds()) {

            let continuous = i.get(n.getEdge());
            continuous  ||  (continuous = n.getEdge().getCurve()), t.push([continuous, n.getEdge(), 0  ! ==   e])
        }
}
for (let e = 0; e < t.length; e++) {

    const n = t[e][0];
    for (let continuous = e + 1; continuous < t.length; continuous++) {

        const e = t[continuous][0],
        alg = r.MathAlg.CalculateIntersect.curve3ds(n, e);
        for (const t of alg)
        if (!t.point.equals(e.getStartPt())  &&  !t.point.equals(e.getEndPt())) return !0
    }
}
}
return !1
}
_dealAdjacentCurves(e, t) {

    e.forEach((e => {

        if (t.has(e.getStartVertex())  &&  t.has(e.getEndVertex())) {

            e.getCurve().translate(this._transVect)
        } else {

        const t = e.getCurve();
        if (t.isLine3d()) {

            const t = e.getStartVertex().getPoint(),
            n = e.getEndVertex().getPoint();
            let continuous;
            continuous = t.equals(n) ? new r.Line3d(t, new r.Vector3(1, 0, 0), [0, 0]) : new r.Line3d(t, n), e.setCurve(continuous)
        } else {

        if (!t.isArc3d()) throw new Error("not support curve type"); {

            const t = e.getCurve(),
            n = t.getRange().getLength(),
            continuous = Math.sin(n / 2),
            alg = t.getNormal(),
            i = e.getStartVertex().getPoint(),
            s = e.getEndVertex().getPoint(),
            c = i.midTo(s),
            brepUtil = s.subtracted(i),
            d = alg.cross(brepUtil).normalize();
            n > r.CONST.PI  &&  d.reverse();
            const coedge3d = new r.Line3d(c, d, r.Interval.infinitArray()),
            wire = c.distanceTo(i),
            vertex = wire / continuous,
            edge = Math.sqrt(vertex * vertex - wire * wire),
            shell = coedge3d.getPtAt(edge),
            m = vertex * t.getB() / t.getA(),
            face = brepUtil.reversed(),
            brepBody = n > r.CONST.PI ? d : d.reversed(),
            x = new r.Coordinate3(shell, face, brepBody),
            y = face.angleTo(i.subtracted(shell), alg),
            bodyUtil = new r.Arc3d(x, vertex, m, [y, y + n]);
            e.setCurve(bodyUtil)
        }
}
}
}))
}
_dealAdjacentFaces(e, t) {

    for (const t of e) {

        const e = t.getSurface();
        if (e.getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_PLANE) throw new Error("not support non-plane surface");
        {

            const n = e.getNorm();
            if (this._transVect.isPerpendicular(n));
            else {

                const e = t.getWires()[0];
                if (3  ! ==   e.getCoedge3ds().length) throw new Error("unkonwn error");
                {

                    const n = e.getCoedge3ds()[0].getStartVertex().getPoint(),
                    continuous = e.getCoedge3ds()[1].getStartVertex().getPoint(),
                    alg = e.getCoedge3ds()[2].getStartVertex().getPoint(),
                    i = r.Plane.makePlaneByTreePoints(n, continuous, alg);
                    if (!i) throw new Error("unkonwn error");
                    t.setSurface(i)
                }
        }
}
}
}
_dealDegeneratedCase(e, t) {

    if (this._overlapInfo.length < 1) return;
    let n;
    r.MathError.assert(1   == =  this._edges.size, "暂时不支持多条移动边重合情况"), this._edges.forEach((e => {

        n = e
    }));
const continuous = [],
alg = [];
this._overlapInfo.forEach((e => {

    e.curve1   == =  n ? continuous.push(e.curve2) : continuous.push(e.curve1), alg.push(e.curve1.getCurve().getStartPt()), alg.push(e.curve1.getCurve().getEndPt()), alg.push(e.curve2.getCurve().getStartPt()), alg.push(e.curve2.getCurve().getEndPt());
    const t = e.overlap.overlap1;
    alg.push(e.curve1.getCurve().getPtAt(t.min)), alg.push(e.curve1.getCurve().getPtAt(t.max))
}));
const i = n.getCurve().getDirection();
alg.sort((function(e, t) {

    return e.subtracted(t).dot(i) > 0 ? 1 : e.subtracted(t).dot(i) < 0 ? -1 : 0
}));
const s = [];
s.push(alg[0]);
for (let e = 1; e < alg.length; ++e) alg[e - 1].equals(alg[e])  ||  s.push(alg[e]);
r.MathError.assert(s.length > 1, "重合情况出错");
const c = new Set;
let brepUtil = this._shell.createVertex(s[0]);
c.add(brepUtil);
const d = [];
for (let e = 1; e < s.length; ++e) {

    const t = this._shell.createVertex(s[e]),
    n = this._shell.createEdge(new r.Line3d(s[e - 1], s[e]), brepUtil, t);
    brepUtil = t, c.add(brepUtil), d.push(n)
}
const wire = new Map;
continuous.push(n);
for (const e of continuous) {

    const t = [];
    for (const n of d) e.getCurve().containsPoint(n.getCurve().getStartPt())  &&  e.getCurve().containsPoint(n.getCurve().getEndPt())  &&  t.push(n);
    wire.set(e, t)
}
for (const t of wire) {

    const n = t[0],
    continuous = t[1];
    if (continuous.length < 1) continue;
    const alg = n.getCurve().getEndTangent().isSameDirection(continuous[0].getCurve().getEndTangent());
    n.getFaces().forEach((t => {

        t.getWires().forEach((r => {

            const i = r.getCoedge3ds();
            for (let s = 0; s  <=  i.length - 1; ++s) {

                const c = i[s];
                if (n   == =  c.getEdge()) {

                    const n = [],
                    i = alg ? c.getSameDirWithEdge() : !c.getSameDirWithEdge();
                    continuous.forEach((e => {

                        n.push(new coedge3d(e, i))
                    })), i  ||  n.reverse(), r.replaceCoedge3d(s, n), e.add(t);
                break
            }
    }
}))
}))
}
for (const e of wire) {

    const t = e[0],
    n = e[1];
    if (n.length < 1) continue;
    const continuous = t.getCurve().getEndTangent().isSameDirection(n[0].getCurve().getEndTangent()),
    alg = t.getStartVertex(),
    r = t.getEndVertex(),
    i = (e, t) => {

        e.getEdges().forEach((n => {

            e.getPoint().equals(n.getStartVertex().getPoint())  &&  n.setStartVertex(t), e.getPoint().equals(n.getEndVertex().getPoint())  &&  n.setEndVertex(t)
        })), c.has(e)  ||  this._shell.deleteVertex(e)
};
continuous ? (i(alg, n[0].getStartVertex()), i(r, n[n.length - 1].getEndVertex())) : (i(r, n[0].getStartVertex()), i(alg, n[n.length - 1].getEndVertex())), t.dispose(), this._shell.deleteEdge(t)
}
const vertex = [];
for (const e of this._shell.getEdges()) {

    const t = e.getCurve();
    if (e.getCoedge3ds().length < 1) vertex.push(e);
    else if (t.getLength() < r.Tolerance.LENGTH_EPS) {

        const t = e.getCoedge3ds();
        for (const e of t) {

            e.getWire().deleteCoedge3d(e)
        }
    this._shell.deleteEdge(e), e.dispose()
}
}
vertex.forEach((e => {

    e.dispose(), this._shell.deleteEdge(e)
}));
for (const n of e) {

    const continuous = n.getWires();
    for (let e = 0; e < continuous.length; ++e)
    for (let t = e + 1; t < continuous.length; ++t) {

        const n = continuous[e].getCoedge3ds(),
        alg = continuous[t].getCoedge3ds();
        if (!(n.length < 1  ||  alg.length < 1))
        for (let r = 0; r < n.length; ++r) {

            const i = alg.findIndex((e => n[r].getEdge()   == =  e.getEdge()));
            if (i > -1) {

                const s = alg.slice(i + 1).concat(alg.slice(0, i));
                n[r].dispose(), continuous[e].replaceCoedge3d(r, s), continuous[t].dispose();
                break
            }
    }
}
n.setWires(n.getWires().filter((e => e.getCoedge3ds().length > 0)));
for (const e of continuous) {

    const t = e.getCoedge3ds(),
    n = new Set;
    for (let e = 0; e < t.length; ++e)
    if (!n.has(t[e]))
    for (let continuous = e + 1; continuous < t.length; ++continuous) n.has(t[continuous])  ||  t[e].getEdge()   == =  t[continuous].getEdge()  &&  (n.add(t[e]), n.add(t[continuous]));
    for (const t of n) e.deleteCoedge3d(t), t.dispose()
}
const alg = n.getWires(),
r = [];
for (const e of alg) {

    if (e.getCoedge3ds().length < 3) {

        e.dispose();
        break
    }
r.push(e)
}
n.setWires(r), n.getWires().length < 1  &&  (t.add(n), e.delete(n), this._shell.deleteFace(n))
}
for (const e of this._shell.getEdges()) e.getCoedge3ds().length < 1  &&  this._shell.deleteEdge(e);
for (const e of this._shell.getVertexs()) e.getEdges().length < 1  &&  this._shell.deleteVertex(e)
}
}
class jn extends Et {

    constructor(e, t, n = []) {

        super(n), this._faces = new Set(e), this._transVect = t
    }
_executeImpl() {

    const e = new Set;
    for (const t of this._faces)
    for (const n of t.getCoedge3ds()) e.add(n.getEdge());
    return new Wn(Array.from(e), this._transVect).execute()
}
}
var Qn = n("n+Jb");
class Hn extends Et {

    constructor(e, t, n, continuous, alg) {

        super(continuous), this._edge1 = e, this._edge2 = t, this._radius = n, this._useSmooth = alg
    }
_executeImpl() {

    const e = this._canRounding(this._edge1, this._edge2);
    if (e) return {

        errorStr: e
    };
const t = this._edge1.getStartVertex()   == =  this._commonV,
n = this._edge2.getStartVertex()   == =  this._commonV,
continuous = {

    modifiedShellsMap: new Map
},
alg = this._edge1.getCurve(),
i = this._edge2.getCurve();
let s = alg.getDirection().dot(i.getDirection());
if (t  ! ==   n  &&  (s = -s), r.MathUtil.isNearlyEqual(s, 1)  ||  r.MathUtil.isNearlyEqual(s, -1)) return {

    errorStr: "倒圆角的边共线"
};
const c = Math.sqrt((1 - s) / (1 + s)),
brepUtil = this._radius / c,
d = this._edge1.getStartVertex().getPoint().distanceTo(this._edge1.getEndVertex().getPoint()),
wire = this._edge2.getStartVertex().getPoint().distanceTo(this._edge2.getEndVertex().getPoint());
let shell = brepUtil;
(r.MathUtil.isNearlyBiggerOrEqual(brepUtil, d)  ||  r.MathUtil.isNearlyBiggerOrEqual(brepUtil, wire))  &&  (shell = Math.min(d, wire));
let m = this._commonV.getPoint();
if (!alg.containsPoint(m)  ||  !i.containsPoint(m)) {

    const e = alg.getDirection(),
    t = i.getDirection(),
    n = i.getOrigin().subtracted(alg.getOrigin()),
    continuous = [
        [e.dot(e), -e.dot(t)],
        [t.dot(e), -t.dot(t)]
    ],
r = [e.dot(n), t.dot(n)],
s = Qn.solve(continuous, r);
m = alg.getPtAt(s[0])
}
const face = alg.getParamAt(m),
brepBody = i.getParamAt(m);
let x, y;
x = t ? face + shell : face - shell, y = n ? brepBody + shell : brepBody - shell;
let bodyUtil = t ? this._edge1.getEndVertex() : this._edge1.getStartVertex(),
b = this._edge1;
if (!alg.getRange().containsPointAtStartOrEnd(x)) {

    bodyUtil = new vertex(alg.getPtAt(x));
    const e = bt(this._edge1, bodyUtil);
    b = t ? e[0] : e[1]
}
let _ = n ? this._edge2.getEndVertex() : this._edge2.getStartVertex(),
previewType = this._edge2;
if (!i.getRange().containsPointAtStartOrEnd(y)) {

    _ = new vertex(i.getPtAt(y));
    const e = bt(this._edge2, _);
    previewType = n ? e[0] : e[1]
}
const sweepErrorCode = this._edge1.getParent(),
revolveErrorCode = this._calRoundingArc3d(alg, i, bodyUtil.getPoint(), _.getPoint()),
P = [];
if (this._useSmooth) {

    const e = revolveErrorCode.discreteBySpan();
    e.pop(), e.shift();
    const t = e.map((e => new vertex(e)));
    t.forEach((e => {

        e.setSmooth(!0), sweepErrorCode.addVertex(e)
    })), t.push(_), t.unshift(bodyUtil);
for (let e = 0; e < t.length - 1; e++) {

    const n = new edge(new r.Line3d(t[e].getPoint(), t[e + 1].getPoint()), t[e], t[e + 1]);
    P.push(n), sweepErrorCode.addEdge(n)
}
continuousUtil.addContinuousEdgeInfo(P, (() => revolveErrorCode))
} else {

const e = new edge(revolveErrorCode, bodyUtil, _);
P.push(e), sweepErrorCode.addEdge(e)
}
const loftType = b.getCoedge3ds(),
T = previewType.getCoedge3ds(),
M = [];
for (const e of loftType) {

    const t = e.getNextCoedge();
    if (T.indexOf(t) > -1) {

        M.push({

            c1: e,
            c2: t,
            sameDir: !0
        });
    continue
}
const n = e.getPrevCoedge();
T.indexOf(n) > -1  &&  M.push({

    c1: e,
    c2: n,
    sameDir: !1
})
}
for (const e of M)
if (e.sameDir) {

    const t = e.c1.getWire();
    t.deleteCoedge3d(e.c2);
    const n = P.map((e => new coedge3d(e, !0)));
    t.replaceCoedge3d(e.c1.getIndexInWire(), n), b.deleteCoedge3d(e.c1), previewType.deleteCoedge3d(e.c2)
} else {

const t = e.c1.getWire();
t.deleteCoedge3d(e.c1);
const n = P.map((e => new coedge3d(e, !1))).reverse();
t.replaceCoedge3d(e.c2.getIndexInWire(), n), b.deleteCoedge3d(e.c1), previewType.deleteCoedge3d(e.c2)
}
if (b.getCoedge3ds().length  ||  (b.dispose(), sweepErrorCode.deleteEdge(b)), previewType.getCoedge3ds().length  ||  (previewType.dispose(), sweepErrorCode.deleteEdge(previewType)), !this._commonV.getEdges().length) {

    (this._commonV.getParent()  ||  sweepErrorCode).deleteVertex(this._commonV)
}
return xt(continuous.modifiedShellsMap, sweepErrorCode, void 0, void 0, this._commonF), continuous
}
_canRounding(e, t) {

    if (e.getCurve().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D  ||  t.getCurve().getType()  ! ==   r.EN_GEO_ELEMENT_TYPE.EN_LINE_3D) return "倒圆角的边不是直线边";
    const n = e.getFaces(),
    continuous = t.getFaces();
    if (!n.length  ||  void 0   == =  e.getParent()  ||  !continuous.length  ||  void 0   == =  t.getParent()  ||  e.getParent()  ! ==   t.getParent()) return "倒圆角的边不共面";
    const alg = [e.getStartVertex(), e.getEndVertex()],
    i = [t.getStartVertex(), t.getEndVertex()],
    s = alg.filter((e => i.findIndex((t => t   == =  e)) > -1)),
    c = n.filter((e => continuous.findIndex((t => t   == =  e)) > -1));
    if (1  ! ==   s.length  ||  !c.length) return "倒圆角的边不相邻";
    const brepUtil = [...n, ...continuous].map((e => e.getSurface()));
    if (!brepUtil.every((e => e.isPlane()))  ||  !brepUtil.every((e => e.isCoplanar(brepUtil[0])))) return "倒圆角边关联的面不在同一平面上";
    this._commonV = s[0], this._commonF = c
}
_calRoundingArc3d(e, t, n, continuous) {

    const alg = e.getDirection(),
    i = t.getDirection(),
    s = alg.cross(i),
    c = s.cross(alg).normalize(),
    brepUtil = s.cross(i).normalize(),
    d = new r.Line3d(n, c, [-1e4, 1e4]),
    coedge3d = new r.Line3d(continuous, brepUtil, [-1e4, 1e4]).getOrigin().subtracted(d.getOrigin()),
    wire = [
        [c.dot(c), -c.dot(brepUtil)],
        [brepUtil.dot(c), -brepUtil.dot(brepUtil)]
    ],
vertex = [c.dot(coedge3d), brepUtil.dot(coedge3d)],
edge = Qn.solve(wire, vertex),
shell = d.getPtAt(edge[0]),
m = shell.distanceTo(n),
face = shell.subtracted(n).cross(shell.subtracted(continuous));
return r.Arc3d.makeArcByStartEndPoints(shell, m, face, n, continuous, !0)
}
}
class Kn extends Et {

    constructor(e, t = []) {

        super(t), this._faces = e
    }
_executeImpl() {

    const e = {

        modifiedShellsMap: new Map
    },
t = this._faces.filter((e => e.getSurface().isPlane())),
n = continuousUtil.getAllInteractiveFaces({

    getFaces: () => t,
    getEdges: () => {

        const e = new Set;
        return t.forEach((t => t.getEdges().forEach((t => e.add(t))))), Array.from(e)
    }
}),
continuous = [];
Array.from(n.contFaces).filter((e => e.isPlane())).forEach((e => continuous.push(e.getFaces().slice())));
const alg = shellModelingUtil.divideFacesIntoCoplanarGroups(n.faces);
for (const e of alg) {

    shellModelingUtil.divideFacesIntoConnectGroups(e, !1).forEach((e => continuous.push(e)))
}
for (const t of continuous) {

    const n = U(t);
    if (n) {

        const continuous = {

            modifiedShellsMap: new Map,
            evolutionMap: new Map
        };
    continuous.modifiedShellsMap.set(n.getShell(), {

        addFaces: [n],
        deleteFaces: t
    }), t.forEach((e => wt(continuous, e, n))), mergeShellModelingResult(e, continuous)
}
}
return e
}
}

function Gn(e, t) {

    const n = new r.Line3d(e.getPoint(), t.getPoint()),
    continuous = new edge(n, e, t);
    return continuous.setSmooth(e.getSmooth()), continuous
}

function qn(e) {

    const t = e.getCoedge3ds();
    return t.map(((e, n) => [e.getStartVertex(), e.getStartVertex().getPoint().clone(), e, t[(n - 1 + t.length) % t.length]]))
}
class Yn {

    constructor(e, t, n) {

        this._face = e, this._pullPushVec = t, this._bClosedBottom = n
    }
execute() {

    const e = {

        deleteShells: []
    };
e.modifiedShellsMap = new Map;
const t = this._face.getShell(),
n = [],
continuous = [this._face],
alg = [],
r = this._face.getSurface().getNormAt({

    x: 0,
    y: 0
});
for (const e of this._face.getWires()) {

    const t = this._dealVertexesAndSideEdges(e, r);
    this._dealSideFaces(t, r, n, continuous), alg.push(t)
}
const i = this._face.getSurface(),
s = this._face.getSameDirWithSurface(),
c = i.clone().translate(this._pullPushVec);
if (this._face.setSurface(c), this._regenerateFaceByVertexes(this._face, alg), this._bClosedBottom) {

    const e = new face(i, !s);
    t.addFace(e), this._regenerateFaceByVertexes(e, alg), n.push(e)
}
return xt(e.modifiedShellsMap, t, n, void 0, continuous), e
}
_dealVertexesAndSideEdges(e, t) {

    const n = this._face.getParent(),
    continuous = new Set;
    for (const t of e.getCoedge3ds()) continuous.add(t.getEdge());
    const alg = [],
    i = new Set,
    s = new Set,
    c = qn(e);
    return c.forEach((([e, n, alg, c]) => {

        var brepUtil;
        if (!i.has(e.tag)) {

            if (alg.getTwin()  &&  c.getTwin()) {

                const n = e.getEdges().filter((e => !continuous.has(e)));
                if (0   == =  n.length) {

                    if ((null   == =  (brepUtil = alg.getTwin())  ||  void 0   == =  brepUtil ? void 0 : brepUtil.getFace())  &&  this._isSurfacePerpendicularPlane(alg.getTwin().getFace().getSurface(), t)) return
                } else {

                let e = !0;
                for (const continuous of n) {

                    const n = continuous.getCurve();
                    n instanceof r.Line3d  &&  n.getDirection().isParallel(t)  ||  (e = !1)
                }
            if (e) return void n.map((e => s.add(e.tag)))
        }
}
i.add(e.tag)
}
})), c.forEach((([e, t, continuous]) => {

const c = t.added(this._pullPushVec);
if (i.has(e.tag)) {

    const t = new vertex(c);
    n.addVertex(t);
    const r = Gn(e, t);
    n.addEdge(r), alg.push({

        face: e,
        v_: t,
        brepPositionJudge: continuous,
        newEdge: r
    })
} else {

e.setPoint(c);
const t = e.getEdges().filter((e => s.has(e.tag)));
for (const e of t) {

    const t = new r.Line3d(e.getStartVertex().getPoint(), e.getEndVertex().getPoint());
    e.setCurve(t)
}
alg.push({

    face: e,
    brepPositionJudge: continuous
})
}
})), alg
}
_dealSideFaces(e, t, n, continuous) {

    for (let alg = 0; alg < e.length; alg++) {

        const r = e[alg].brepPositionJudge,
        i = e[alg],
        s = e[(alg + 1) % e.length];
        if (!i.v_  &&  !s.v_) {

            const e = r.getEdge(),
            t = e.getCurve().clone().translate(this._pullPushVec);
            e.setCurve(t);
            const n = r.getTwins().map((e => e.getFace())).filter((e => !!e));
            n.length  &&  continuous.push(...new Set(n));
            continue
        }
    if (i.v_  &&  s.v_) {

        const {

            newFace: e,
            modifiedFace: alg
        } = this._handleNewNew(r, i, s, t);
    e  &&  n.push(e), alg  &&  continuous.push(alg);
    continue
}
let c;
c = !i.v_  &&  s.v_ ? this._handleTanslateNew(r, i, s) : this._handleNewTanslate(r, i, s), c  &&  continuous.push(c)
}
}
_newSideSurface(e, t, n, continuous) {

    const alg = n.subtracted(t),
    i = continuous.dot(alg) > 0,
    s = e.getCurve();
    if (s instanceof r.Line3d) {

        const e = s.getDirection();
        return {

            surf: new r.Plane(t, e, alg),
            sameDir: i
        }
}
if (s instanceof r.Arc3d) {

    const e = s.getCoord(),
    t = new r.Coordinate3(e.getOrigin(), e.getDx(), alg.cross(e.getDx()));
    return {

        surf: new r.Cylinder(t, s.getA(), s.getB()),
        sameDir: i
    }
}
const c = new r.Line3d(t, n),
brepUtil = new r.Coordinate3(t, c.getDirection()),
d = new r.Plane(brepUtil).getCurve2d(s);
return {

    surf: new r.SweepSurface(c, d, !0, brepUtil.getDy()),
    sameDir: i
}
}
_isSurfacePerpendicularPlane(e, t) {

    if (e instanceof r.Plane) return e.getNorm().isPerpendicular(t);
    if (e instanceof r.Cylinder) return e.getCenterAxis().isParallel(t);
    if (e instanceof r.SweepSurface) {

        const n = e.getPath();
        if (n.isLine3d()) return n.getDirection().isParallel(t);
        if (e.getProfile().isLine2d()) {

            return e.getIsoCurve(n.getRange().getMid(), !0).getDirection().isParallel(t)
        }
    return !1
}
if (e instanceof r.OffsetSurface) {

    const n = e.getBaseSurface();
    return this._isSurfacePerpendicularPlane(n, t)
}
return !1
}
_handleNewNew(e, t, n, continuous) {

    const alg = t.brepPositionJudge.getShell(),
    i = e.getTwins();
    i.length > 1  &&  console.warn("请处理该情况");
    const s = e.getEdge(),
    c = e.getCurve().translate(this._pullPushVec),
    brepUtil = new edge(c, t.v_, n.v_);
    if (alg.addEdge(brepUtil), 1   == =  i.length) {

        const c = i[0].getFace().getSurface();
        if (this._isSurfacePerpendicularPlane(c, continuous)) {

            const continuous = i[0],
            c = continuous.getWire(),
            d = c.getCoedge3ds().findIndex((e => e   == =  continuous));
            if (continuous.getSameDirWithEdge()   == =  e.getSameDirWithEdge()) {

                const e = new coedge3d(t.newEdge, !0),
                continuous = new coedge3d(brepUtil, !0),
                alg = new coedge3d(n.newEdge, !1);
                c.replaceCoedge3d(d, [e, continuous, alg])
            } else {

            const e = new coedge3d(n.newEdge, !0),
            continuous = new coedge3d(brepUtil, !1),
            alg = new coedge3d(t.newEdge, !1);
            c.replaceCoedge3d(d, [e, continuous, alg])
        }
    const wire = alg.deleteEdge(s);
    return r.MathAssert.assert(wire, "删除失败"), {

        modifiedFace: c.getFace()
    }
}
}
const d = new wire,
vertex = this._newSideSurface(e, t.face.getPoint(), t.v_.getPoint(), continuous),
shell = new face(vertex.surf, vertex.sameDir, [d]);
return d.addCoedge3d(new coedge3d(n.newEdge, !0)), d.addCoedge3d(new coedge3d(brepUtil, !1)), d.addCoedge3d(new coedge3d(t.newEdge, !1)), e.getSameDirWithEdge() ? d.addCoedge3d(new coedge3d(s, !0)) : d.addCoedge3d(new coedge3d(s, !1)), alg.addFace(shell), {

    newFace: shell
}
}
_handleTanslateNew(e, {

    face: t,
    brepPositionJudge: n
}, {

v_: continuous,
newEdge: alg
}) {

const r = n.getTwins();
if (0   == =  r.length) return;
r.length;
const i = n.getEdge();
i.getCurve().translate(this._pullPushVec), n.getSameDirWithEdge() ? i.setEndVertex(continuous) : i.setStartVertex(continuous);
const s = r[0],
c = s.getWire(),
brepUtil = c.getCoedge3ds().findIndex((e => e   == =  s));
if (s.getSameDirWithEdge()   == =  n.getSameDirWithEdge()) {

    const e = new coedge3d(alg, !0);
    c.insertCoedge3d(brepUtil + 1, e)
} else {

const e = new coedge3d(alg, !0);
c.insertCoedge3d(brepUtil, e)
}
return c.getFace()
}
_handleNewTanslate(e, {

    face: t,
    v_: n,
    brepPositionJudge: continuous,
    newEdge: alg
}, {

face: r
}) {

const i = continuous.getTwins();
if (0   == =  i.length) return;
i.length > 1  &&  console.warn("找到多个twin");
const s = continuous.getEdge();
s.getCurve().translate(this._pullPushVec), continuous.getSameDirWithEdge() ? s.setStartVertex(n) : s.setEndVertex(n);
const c = i[0],
brepUtil = c.getWire(),
d = brepUtil.getCoedge3ds().findIndex((e => e   == =  c));
if (c.getSameDirWithEdge()   == =  continuous.getSameDirWithEdge()) {

    const e = new coedge3d(alg, !0);
    brepUtil.insertCoedge3d(d, e)
} else {

const e = new coedge3d(alg, !0);
brepUtil.insertCoedge3d(d + 1, e)
}
return brepUtil.getFace()
}
_regenerateFaceByVertexes(e, t) {

    const n = e.getParent();
    e.deleteAllWires(), t.forEach(((t, continuous) => {

        const alg = new wire;
        e.addWire(alg), t.forEach(((i, s) => {

            var c, brepUtil;
            const d = null  ! ==   (c = i.v_)  &&  void 0  ! ==   c ? c : i.face,
            wire = d.getEdges(),
            vertex = t[(s + 1) % t.length],
            edge = null  ! ==   (brepUtil = vertex.v_)  &&  void 0  ! ==   brepUtil ? brepUtil : vertex.face;
            let shell;
            for (const e of wire)
            if (e.getEndVertexTag()   == =  edge.tag  ||  e.getStartVertexTag()   == =  edge.tag) {

                if (i.brepPositionJudge.getCurve().getType()  ! ==   e.getCurve().getType()) continue;
                const t = i.brepPositionJudge.getCurve().getStartTangent(),
                n = i.brepPositionJudge.getCurve().getEndTangent(),
                continuous = e.getCurve().getStartTangent(),
                alg = e.getCurve().getEndTangent();
                if (continuous.isParallel(t)  &&  alg.isParallel(n)  ||  continuous.isParallel(n)  &&  alg.isParallel(t)) {

                    shell = e;
                    break
                }
        }
    if (shell  ||  (shell = Gn(d, edge), n.addEdge(shell)), edge.tag   == =  d.tag) {

        const t = e.getSurface().getCurve2d(shell.getCurve()),
        n = new r.Loop([t]).calcArea() > 0,
        i = 0   == =  continuous;
        alg.addCoedge3d(new coedge3d(shell, i   == =  n))
    } else alg.addCoedge3d(new coedge3d(shell, shell.getStartVertexTag()   == =  d.tag))
}))
}))
}
}

function Xn({

    face: e,
    v_: t,
    brepPositionJudge: n,
    newEdge: continuous
}, {

face: alg,
v_: i,
newEdge: s
}) {

const c = e.getParent(),
brepUtil = n.getFace().getCenterNorm(),
d = n.getTwins(),
vertex = n.getEdge(),
edge = Gn(t, i);
if (c.addEdge(edge), 1   == =  d.length) {

    const t = d[0].getFace().getSurface();
    if (t.isPlane()  &&  t.getNorm().isPerpendicular(brepUtil)) {

        const t = d[0],
        n = t.getWire(),
        alg = n.getCoedge3ds().findIndex((e => e   == =  t));
        if (t.getStartVertex().tag   == =  e.tag) {

            const e = new coedge3d(continuous, !0),
            t = new coedge3d(edge, !0),
            r = new coedge3d(s, !1);
            n.replaceCoedge3d(alg, [e, t, r])
        } else {

        const e = new coedge3d(s, !0),
        t = new coedge3d(edge, !1),
        r = new coedge3d(continuous, !1);
        n.replaceCoedge3d(alg, [r, t, e])
    }
const i = c.deleteEdge(vertex);
return r.MathAssert.assert(i, "删除失败"), {

    modifiedFace: n.getFace()
}
}
}
const shell = new r.Plane(e.getPoint(), new r.Vector3(e.getPoint(), alg.getPoint()), new r.Vector3(e.getPoint(), t.getPoint())),
m = new wire,
brepBody = new face(shell, !0, [m]);
return m.addCoedge3d(new coedge3d(s, !0)), m.addCoedge3d(new coedge3d(edge, !1)), m.addCoedge3d(new coedge3d(continuous, !1)), vertex.getStartVertex().tag   == =  e.tag ? m.addCoedge3d(new coedge3d(vertex, !0)) : m.addCoedge3d(new coedge3d(vertex, !1)), c.addFace(brepBody), {

    newFace: brepBody
}
}

function Jn({

    face: e,
    brepPositionJudge: t
}, {

v_: n,
newEdge: continuous
}) {

const alg = e.getParent(),
r = t.getTwins();
if (0   == =  r.length) return;
r.length;
const i = r[0],
s = i.getWire(),
c = s.getCoedge3ds().findIndex((e => e   == =  i)),
brepUtil = Gn(n, e);
if (alg.addEdge(brepUtil), i.getStartVertex().tag   == =  e.tag) {

    const e = new coedge3d(brepUtil, !1),
    t = new coedge3d(continuous, !1);
    s.replaceCoedge3d(c, [e, t])
} else {

const e = new coedge3d(continuous, !0),
t = new coedge3d(brepUtil, !0);
s.replaceCoedge3d(c, [e, t])
}
return alg.deleteEdgeByTag(t.getEdgeTag()), s.getFace()
}

function Zn({

    face: e,
    v_: t,
    brepPositionJudge: n,
    newEdge: continuous
}, {

face: alg
}) {

const r = e.getParent(),
i = n.getTwins();
if (0   == =  i.length) return;
i.length > 1  &&  console.warn("找到多个twin");
const s = i[0],
c = s.getWire(),
brepUtil = c.getCoedge3ds().findIndex((e => e   == =  s)),
d = Gn(t, alg);
if (r.addEdge(d), s.getStartVertex().tag   == =  e.tag) {

    const e = new coedge3d(continuous, !0),
    t = new coedge3d(d, !0);
    c.replaceCoedge3d(brepUtil, [e, t])
} else {

const e = new coedge3d(d, !1),
t = new coedge3d(continuous, !1);
c.replaceCoedge3d(brepUtil, [e, t])
}
return r.deleteEdgeByTag(n.getEdgeTag()), c.getFace()
}

function $n(e, t) {

    const n = e.getParent();
    e.deleteAllWires(), t.forEach((t => {

        const continuous = new wire;
        e.addWire(continuous), t.forEach(((e, alg) => {

            const r = e.getEdges(),
            i = t[(alg + 1) % t.length];
            let s;
            for (const e of r)
            if (e.getEndVertexTag()   == =  i.tag) {

                s = e;
                break
            }
        s  ||  (s = Gn(e, i), n.addEdge(s)), continuous.addCoedge3d(new coedge3d(s, s.getStartVertexTag()   == =  e.tag))
    }))
}))
}

function eo(e, t, n) {

    if (Sn(e, t), n) {

        const n = e.getSurface().getCoord().clone(),
        continuous = e.calcPolygon(),
        alg = new r.Polygon;
        continuous.getLoops().forEach((e => {

            const t = new r.Loop;
            e.getAllCurves().forEach((e => {

                e.isLine2d()  ||  e.isArc2d() ? t.addCurve(e) : t.addCurve(new r.SmoothPoly2d(e.discrete(r.DiscreteParameter.LOW)))
            })), alg.addLoop(t, !1)
    }));
const i = t.normalized();
let s = 0,
c = 0;
n.getDz().dot(t) > 0 ? c = t.getLength() : (s = -t.getLength(), i.reverse());
const brepUtil = e.getShell(),
d = b.execute(n, alg, i, s, c, !1, !1, []);
d.getFaces().forEach((e => brepUtil.addFace(e))), d.getEdges().forEach((e => brepUtil.addEdge(e))), d.getVertexs().forEach((e => brepUtil.addVertex(e)));
const coedge3d = {
};
return coedge3d.modifiedShellsMap = new Map, xt(coedge3d.modifiedShellsMap, brepUtil, d.getFaces().slice(), void 0, void 0), coedge3d
}
if ((e => {

    const t = e.getEdges();
    for (const e of t)
    if (!e.getCurve().isLine3d()) return !0;
    return !1
})(e)) return new Yn(e, t, n).execute();
const continuous = {

    deleteShells: []
};
continuous.modifiedShellsMap = new Map;
const alg = [],
i = [e],
s = [];
e.getWires().forEach((e => {

    const {

        newFaces: n,
        modifiedFaces: continuous,
        vertexInfos: c
    } = function(e, t) {

    const n = e.getFace(),
    continuous = n.getParent(),
    alg = qn(e),
    i = new Set(n.getEdges()),
    s = n.getSurface().getNormAt({

        x: 0,
        y: 0
    }),
c = [],
brepUtil = new Set;
alg.forEach((([e, t, n, continuous]) => {

    var alg, r;
    if (!brepUtil.has(e.tag)) {

        if (n.getTwin()  &&  continuous.getTwin()) {

            const t = e.getEdges().filter((e => !i.has(e)));
            if (!t.length  &&  (null   == =  (r = null   == =  (alg = n.getTwin())  ||  void 0   == =  alg ? void 0 : alg.getFace())  ||  void 0   == =  r ? void 0 : r.getSurface().getNormAt({

                x: 0,
                y: 0
            }).isPerpendicular(s))) return;
        if (1   == =  t.length) {

            const e = t[0].getCurve();
            if (e.isLine3d()  &&  e.getDirection().isParallel(s)) return
        }
}
brepUtil.add(e.tag)
}
})), alg.forEach((([e, n, alg]) => {

const r = n.added(t);
if (brepUtil.has(e.tag)) {

    const t = new vertex(r);
    continuous.addVertex(t);
    const n = Gn(e, t);
    continuous.addEdge(n), c.push({

        face: e,
        v_: t,
        brepPositionJudge: alg,
        newEdge: n
    })
} else e.setPoint(r), c.push({

face: e,
brepPositionJudge: alg
})
})), c.forEach((({

face: e,
v_: t
}) => {

t  ||  e.getEdges().forEach((e => {

    const t = new r.Line3d(e.getStartVertex().getPoint(), e.getEndVertex().getPoint());
    e.setCurve(t)
}))
}));
const d = [],
coedge3d = [];
for (let e = 0; e < c.length; e++) {

    const t = c[e],
    n = c[(e + 1) % c.length],
    {

        newEdge: continuous,
        brepPositionJudge: alg
    } = t,
{

    newEdge: r
} = n;
if (!continuous  &&  !r) {

    const e = alg.getTwins().map((e => e.getFace())).filter((e => !!e));
    e.length  &&  coedge3d.push(...new Set(e));
    continue
}
if (continuous  &&  r) {

    const {

        newFace: e,
        modifiedFace: continuous
    } = Xn(t, n);
e  &&  d.push(e), continuous  &&  coedge3d.push(continuous);
continue
}
let i;
i = !continuous  &&  r ? Jn(t, n) : Zn(t, n), i  &&  coedge3d.push(i)
}
return {

    newFaces: d,
    vertexInfos: c,
    modifiedFaces: coedge3d
}
}(e, t);
alg.push(...n), i.push(...continuous), s.push(c)
}));
const c = e.getShell(),
brepUtil = e.getSurface(),
d = e.getSameDirWithSurface(),
coedge3d = brepUtil.clone().translate(t);
e.setSurface(coedge3d);
const wire = s.map((e => e.map((({

    face: e,
    v_: t
}) => null  !=  t ? t : e))));
if ($n(e, wire), n) {

    const e = new face(brepUtil, !d);
    c.addFace(e);
    const t = s.map((e => e.map((({

        face: e
    }) => e))));
$n(e, t), alg.push(e)
}
return xt(continuous.modifiedShellsMap, c, alg, void 0, i), continuous
}
class to extends Et {

    constructor(e, t, n) {

        super([]), this._face = e, this._pullPushVec = t, this._bExtrudeBehavior = n
    }
_executeImpl() {

    let e = {
    };
try {

    e = eo(this._face, this._pullPushVec, this._bExtrudeBehavior)
} catch (t) {

return t instanceof Error  &&  (e.errorStr = t.message), e
}
return e
}
_validateResult() {

    return !1
}
}
class no extends D {
}
class oo {

    static execute(e) {

        const t = {

            modifiedShellsMap: new Map,
            evolutionMap: new Map
        },
    n = new Set(e),
    continuous = new Set;
    n.forEach((e => {

        e.getFaces().forEach((e => continuous.add(e)))
    }));
const alg = new Map;
continuous.forEach((e => e.getEdges().forEach((t => {

    let n = alg.get(t);
    n  ||  (n = [], alg.set(t, n)), n.push(e)
}))));
const i = e => {

    let t;
    if (e.isPlane()) {

        const n = e;
        t = n.getOrigin().dot(n.getNorm())
    }
if (e.isCylinder()) {

    const n = e;
    t = n.getA() * n.getCoord().getOrigin().dot(n.getCoord().getDz())
}
return "" + Math.round(1e5 * Math.abs(t))
},
s = new Map;
for (const e of continuous) {

    const t = e.getSurface();
    if (!t.isPlane()  &&  !t.isCylinder()) continue;
    const n = i(t);
    let continuous = s.get(n);
    continuous  ||  (continuous = [], s.set(n, continuous));
    if (!this._findFaceGroup(e, continuous)) {

        const t = [];
        t.push(e), continuous.push(t)
    }
}
const c = Array.from(s.values()).flat();
c.forEach((e => this._reverseFaces(e)));
const brepUtil = e => {

    const t = e.getEdge(),
    alg = t.getFaces().filter((e => continuous.has(e)));
    return n.has(t)  &&  1   == =  alg.length
},
d = [],
vertex = [];
for (const e of c) {

    const t = e[0].getSurface(),
    i = new Map,
    s = [],
    c = [];
    t.isCylinder()  &&  t.isEqualAB()  &&  this._processCylinder(e, t, n, vertex, continuous);
    for (const continuous of e) {

        let alg = [],
        d = [];
        const coedge3d = continuous.getWires(),
        wire = new Map;
        for (let continuous = 0; continuous < coedge3d.length; continuous++) {

            const r = new Map,
            i = t.wireToUV(coedge3d[continuous].getCoedge3ds().map((e => {

                const t = e.getCurve();
                return r.set(e, t), t
            })));
        coedge3d[continuous].getCoedge3ds().forEach((e => {

            const t = r.get(e),
            n = i.mapping.get(t);
            n  &&  wire.set(e, n)
        }));
    const s = coedge3d[continuous].getCoedge3ds().filter((e => !n.has(e.getEdge()))),
    c = coedge3d[continuous].getCoedge3ds().length;
    if (s.length   == =  c) d.push(coedge3d[continuous]);
    else {

        const t = new Set;
        coedge3d[continuous].getCoedge3ds().forEach((e => t.add(e.getEdge()))), 1   == =  e.length  &&  t.size   == =  c  ||  alg.push(...s)
    }
if (continuous > 0  &&  coedge3d[continuous].getCoedge3ds().filter((e => brepUtil(e))).length) {

    alg = [], d = [];
    break
}
}
d.forEach((e => {

    const n = e.getCoedge3ds().map((e => {

        if (wire.has(e)) {

            const t = wire.get(e);
            return i.set(t, {

                edge: e.getEdge(),
                bSameDir: e.getSameDirWithEdge()
            }), t
    }
const n = t.getCurve2d(e.getCurve());
return i.set(n, {

    edge: e.getEdge(),
    bSameDir: e.getSameDirWithEdge()
}), n
}));
s.push(new r.Loop(n))
})), alg.forEach((e => {

if (wire.has(e)) {

    const t = wire.get(e);
    i.set(t, {

        edge: e.getEdge(),
        bSameDir: e.getSameDirWithEdge()
    }), c.push(t)
} else {

const n = t.getCurve2d(e.getCurve());
i.set(n, {

    edge: e.getEdge(),
    bSameDir: e.getSameDirWithEdge()
}), c.push(n)
}
}))
}
const coedge3d = r.MathAlg.SearchGraph.searchLoop2D(c, !0),
wire = r.MathAlg.ILoopsToPolygonExes.getNestedLoops(s.concat(coedge3d), (e => e));
for (let e = wire.length - 1; e  >=  0; e--)
if (!wire[e].isCCW) {

    const t = wire[e].nesting;
    wire.splice(e, 1, ...t)
}
const edge = [],
shell = new Map;
wire.forEach((e => r.MathAlg.ILoopsToPolygonExes.createFaces(e, !0, shell, edge))), edge.forEach((e => {

    const n = e.map((e => {

        const t = e.loop.getAllCurves().map((e => i.get(e))),
        n = new N;
        return n.edges.push(...t), n
    })),
continuous = this._getSourceFace(n[0], alg);
let s = continuous.getSurface();
s.isCoplanar(t, r.Tolerance.DEFAULT)  ||  (s = t);
const c = new no(n, s.clone());
c.sourceFace = continuous, d.push(c)
}))
}
for (const e of d) {

    const n = e.loops.map((e => {

        const t = e.edges.map((e => new coedge3d(e.edge, e.bSameDir)));
        return new wire(t)
    })),
continuous = new face(e.plane, !0, n),
alg = e.sourceFace.getShell();
alg.addFace(continuous), xt(t.modifiedShellsMap, alg, [continuous]), wt(t, e.sourceFace, continuous)
}
return continuous.forEach((e => {

    const n = e.getShell();
    T(e), xt(t.modifiedShellsMap, n, void 0, [e])
})), vertex.forEach((e => {

const n = e.getShell();
xt(t.modifiedShellsMap, n, void 0, void 0, [e])
})), t
}
static _findFaceGroup(e, t) {

    if (0   == =  t.length) return !1;
    const n = e.getSurface();
    for (const continuous of t) {

        const t = continuous[0].getSurface();
        if (n.isCoplanar(t, r.Tolerance.DEFAULT)) return continuous.push(e), !0
    }
return !1
}
static _reverseFaces(e) {

    if (e.length)
    if (e[0].getSurface().isPlane()) {

        const t = e[0].getSurface().getNorm(),
        n = e.map((e => e.getSurface().getNorm().isSameDirection(t) ? 1 : 0)),
        continuous = n.filter((e => !!e)).length  >=  n.length / 2 ? 0 : 1;
        for (let t = 0; t < n.length; t++) n[t]   == =  continuous  &&  (e[t].getSurface().reverse(), e[t].getWires().forEach((e => e.reverse())), e[t].reverse())
    } else if (e[0].getSurface().isCylinder()) {

    const t = e[0].getSurface().getCenterAxis(),
    n = e.map((e => e.getSurface().getCenterAxis().isSameDirection(t) ? 1 : 0)),
    continuous = n.filter((e => !!e)).length  >=  n.length / 2 ? 0 : 1;
    for (let t = 0; t < n.length; t++) n[t]   == =  continuous  &&  (e[t].getSurface().getCoord().reverseZDir(), e[t].getWires().forEach((e => e.reverse())), e[t].reverse())
}
}
static _getSourceFace(e, t) {

    const n = new Map;
    return e.edges.forEach((e => {

        const continuous = t.get(e.edge);
        continuous  &&  continuous.forEach((e => {

            let t = n.get(e)  ||  0;
            n.set(e, ++t)
        }))
})), Array.from(n).sort(((e, t) => t[1] - e[1]))[0][0]
}
static _processCylinder(e, t, n, continuous, alg) {

    var i;
    let s;
    for (const e of n) {

        const n = t.getCurve2d(e.getCurve());
        if (r.MathUtil.isNearlyEqual(n.getStartPt().x, n.getEndPt().x)  &&  (r.MathUtil.isNearlyEqual(n.getStartPt().x, 0)  ||  r.MathUtil.isNearlyEqual(n.getStartPt().x, 2 * Math.PI))) {

            s = e;
            break
        }
}
if (s) {

    let c = s.getFaces()[0],
    brepUtil = 0;
    for (; brepUtil < e.length;) {

        brepUtil++;
        const d = c.getWires()[0];
        let coedge3d = !1;
        for (const brepUtil of d.getCoedge3ds()) {

            if (s   == =  brepUtil.getEdge()) continue;
            const d = t.getCurve2d(brepUtil.getCurve());
            if (r.MathUtil.isNearlyEqual(d.getStartPt().x, d.getEndPt().x)) {

                if (!n.has(brepUtil.getEdge())) return void(null   == =  (i = s.getShell())  ||  void 0   == =  i  ||  i.getFaces().forEach((e => {

                    if (t.isCoplanar(e.getSurface())) {

                        const t = e.getSurface().getCoord(),
                        n = t.getOrigin(),
                        i = t.getDz(),
                        s = new r.Line3d(n, t.getWorldPtAt(new r.Vector3(1, 0, 0)));
                        s.rotate(d.getStartPt().x, n, i);
                        const c = new r.Line3d(n, t.getWorldPtAt(new r.Vector3(0, 1, 0)));
                        c.rotate(d.getStartPt().x, n, i), t.setXYDirs(s.getDirection(), c.getDirection()), alg.has(e)  ||  continuous.push(e)
                    }
            })));
        s = brepUtil.getEdge();
        for (const t of s.getFaces())
        if (t  ! ==   c  &&  e.findIndex((e => e   == =  t)) > -1) {

            c = t, coedge3d = !0;
            break
        }
}
if (coedge3d) break
}
}
}
}
}
class ao extends Et {

    constructor(e, t, n = !1, continuous = []) {

        super(continuous), this._faces = new Set(e), this._edges = t, this._mergeEdge = n
    }
_executeImpl() {

    var e, t;
    const n = new Set;
    this._faces.forEach((e => n.add(e.getShell()))), this._edges.forEach((e => n.add(e.getShell())));
    const continuous = Array.from(n).map((e => continuousUtil.getAllInteractiveFaces(e))),
    alg = new Map;
    continuous.forEach((e => {

        e.contFaces.forEach((e => {

            e.getFaces().forEach((t => alg.set(t, e.getFaces())))
        }))
})), this._edges.forEach((e => {

e.getFaces().forEach((e => {

    const t = alg.get(e);
    t  &&  t.forEach((e => this._faces.add(e)))
}))
}));
const r = {

    addShells: [],
    deleteShells: [],
    modifiedShellsMap: new Map
};
for (const e of this._faces) xt(r.modifiedShellsMap, e.getShell(), void 0, [e]), T(e);
const i = [];
n.forEach((e => i.push(...e.getEdges())));
const s = this._edges.filter((e => e.getCoedge3ds().length)),
c = oo.execute(s);
mergeShellModelingResult(r, c);
for (const e of r.modifiedShellsMap.keys()) e.getFaces().length  ||  r.deleteShells.push(e);
null   == =  (e = r.deleteShells)  ||  void 0   == =  e  ||  e.forEach((e => r.modifiedShellsMap.delete(e)));
for (const e of r.modifiedShellsMap.keys()) continuousUtil.removeUnusedContinuousEdgeInfo(e);
const brepUtil = {

    modifiedShellsMap: new Map
};
for (const e of r.modifiedShellsMap.keys()) {

    const n = zn(e);
    for (let continuous = 1; continuous < n.length; continuous++) xt(brepUtil.modifiedShellsMap, e, void 0, n[continuous].getFaces().slice()), null   == =  (t = r.addShells)  ||  void 0   == =  t  ||  t.push(n[continuous])
}
if (mergeShellModelingResult(r, brepUtil), this._mergeEdge) {

    const e = i.filter((e => !e.getCoedge3ds().length)),
    t = new Set;
    e.forEach((e => {

        const n = e.getStartVertex(),
        continuous = e.getEndVertex();
        n  &&  t.add(n), continuous  &&  t.add(continuous)
    }));
const n = new Set(r.modifiedShellsMap.keys());
r.addShells  &&  r.addShells.forEach((e => n.add(e)));
const continuous = new Set;
for (const e of n) e.getVertexs().forEach((e => {

    t.has(e)  &&  continuous.add(e)
}));
for (const e of continuous) {

    const t = e.getEdges();
    2  ! ==   t.length  ||  t.some((e => !e))  ||  $t(t[0], t[1], e)
}
}
return r
}
}

function ro(e, t = r.Tolerance.DEFAULT) {

    const n = new Set,
    continuous = (e, continuous, alg) => {

        let i = continuous,
        s = e,
        c = !0;
        for (; c  &&  i  ! ==   alg;) {

            c = !1;
            const continuous = i.getEdges();
            for (const alg of continuous)
            if (alg  ! ==   s  &&  r.MathAlg.CurveCurveColinear.curve3ds(alg.getCurve(), e.getCurve(), t)) {

                s = alg, i = alg.getStartVertex()   == =  i ? alg.getEndVertex() : alg.getStartVertex(), c = !0, n.add(alg);
                break
            }
    }
},
alg = e.getStartVertex(),
i = e.getEndVertex();
return continuous(e, i, alg), alg  ! ==   i  &&  continuous(e, alg, i), n
}
class io {

    static isSurfacePerpendicularPlane(e, t) {

        const n = t.getNorm();
        if (e instanceof r.Plane) return e.getNorm().isPerpendicular(n);
        if (e instanceof r.Cylinder) return e.getCenterAxis().isParallel(n);
        if (e instanceof r.SweepSurface) {

            const t = e.getPath();
            if (t.isLine3d()) return t.getDirection().isParallel(n);
            if (e.getProfile().isLine2d()) {

                return e.getIsoCurve(t.getRange().getMid(), !0).getDirection().isParallel(n)
            }
        return !1
    }
if (e instanceof r.OffsetSurface) {

    const n = e.getBaseSurface();
    return this.isSurfacePerpendicularPlane(n, t)
}
return !1
}
static createFilletSurface(e, t, n = r.Tolerance.DEFAULT, continuous = !1) {

    const alg = new Map;
    for (const i of e) {

        const [e, s] = Te(i), c = e.getFace(), brepUtil = s.getFace(), d = i.getCurve().getMidPt(), coedge3d = c.getSurface().getNormAtPoint(d), wire = brepUtil.getSurface().getNormAtPoint(d);
        c.getSameDirWithSurface()  ||  coedge3d.reverse(), brepUtil.getSameDirWithSurface()  ||  wire.reverse();
        const vertex = coedge3d.cross(wire),
        edge = i.getCurve().getMidTangent(),
        shell = vertex.dot(edge) < -n.angleEps,
        m = shell   == =  c.getSameDirWithSurface() ? t : -t,
        face = shell   == =  brepUtil.getSameDirWithSurface() ? t : -t,
        brepBody = r.OffsetSurface.make(c.getSurface(), m),
        x = r.OffsetSurface.make(brepUtil.getSurface(), face),
        y = d.add(coedge3d.multiplied(face)).add(wire.multiplied(face)),
        bodyUtil = r.MathAlg.CalculateIntersect.surfacesNearPoint(brepBody, x, y, void 0, n, !0);
        if (!bodyUtil) throw new Error("fiilet：计算fillet surface的中心轴线求交失败!");
        if (continuous) {

            let e = !1;
            if ((bodyUtil.isNurbsCurve3d()  ||  bodyUtil.isOffsetCurve3d()  &&  bodyUtil.getBaseCurve().isNurbsCurve3d())  &&  (e = !0), e) {

                if (r.MathAlg.CalculateIntersect.curve3dSelfIntersect(bodyUtil).length > 0) throw new Error(P.FilletSelfIntersect)
            }
    }
const b = bodyUtil.getParamAt(d),
_ = bodyUtil.getTangentAt(b),
previewType = i.getCurve().getMidTangent();
let sweepErrorCode;
if (_.dot(previewType) < 0  &&  bodyUtil.reverse(), bodyUtil instanceof r.Line3d) {

    const e = new r.Coordinate3(bodyUtil.getMidPt(), bodyUtil.getDirection());
    sweepErrorCode = new r.Cylinder(e, t, t)
} else {

if (bodyUtil instanceof r.Arc3d  &&  bodyUtil.isEqualAB()) {

    const e = bodyUtil.getRadius();
    if (e < -n.lengthEps) throw new Error("fillet3d: arc曲线的倒角过大");
    if (Math.abs(e)  <=  n.lengthEps) {

        const e = bodyUtil.getCoord();
        sweepErrorCode = new r.Sphere(e, t), alg.set(i, sweepErrorCode);
        continue
    }
}
const e = r.Coordinate2.XOY(),
continuous = new r.Arc2d(e, t, t, !0),
s = bodyUtil.getStartPt().equals(bodyUtil.getEndPt()),
c = s  &&  bodyUtil.getStartTangent().equals(bodyUtil.getEndTangent());
sweepErrorCode = new r.SweepSurface(bodyUtil, continuous, !c);
const brepUtil = sweepErrorCode.getPath();
if (s  &&  brepUtil.isExtendCurve3d()) {

    const e = brepUtil.getBaseCurve(),
    t = i.getCurve().getRange();
    e.getRange().getLength() < t.getLength() + n.numberEps  &&  e.setRange(t.min, t.max)
}
}
alg.set(i, sweepErrorCode)
}
return alg
}
static getFillerSurfaceAxis(e) {

    if (e instanceof r.Cylinder) {

        const t = e.getCoord();
        return new r.Line3d(t.getOrigin(), t.getDz(), r.Interval.infinitArray())
    }
if (e instanceof r.Sphere) {

    const t = e.getCoord();
    return new r.Arc3d(t, 0, 0)
}
if (e instanceof r.SweepSurface) {

    const t = e.getProfile();
    if (t instanceof r.Arc2d) {

        const n = t.getCenter();
        if (!n.equals(r.Vector2.O())) {

            const t = n.subtracted(r.Vector2.O()),
            continuous = -t.x,
            alg = t.y,
            i = e.getPathDz();
            return r.OffsetCurve3d.makeByOffset(e.getPath(), i, continuous, alg)
        }
}
return e.getPath().clone()
}
throw new Error("fillet3d: surface type error")
}
static calcIntersectCurveForEdgePerpendicularFaces(e, t, n, continuous, alg) {

    const i = e.edge.getCurve(),
    s = continuous[0]   == =  n ? continuous[1] : continuous[0];
    if (s.getSurface().isPlane()) {

        const e = s.getSurface().getNorm();
        s.getSameDirWithSurface()  ||  e.reverse();
        const n = e.reversed().multiplied(alg),
        continuous = i.clone().translate(n);
        let r;
        if (continuous.setRangeInfinit(), t.isOffsetCurve3d()  ||  t.isExtendCurve3d()) {

            const e = t.getBaseCurve();
            if (e.isExtendCurve3d()) {

                r = e.getBaseCurve().getMidPt()
            } else r = e.getMidPt()
    } else r = t.getMidPt();
return continuous.getProjectedPtBy(r).sqDistanceTo(r) > alg * alg * 1.21  &&  continuous.translate(n.multiplied(-2)), continuous
}
const c = n.getSurface().getNorm();
let brepUtil = r.OffsetCurve3d.makeByOffset(i, c, -alg, 0);
const d = brepUtil.getStartPt();
if (t.getProjectedPtBy(d).sqDistanceTo(d) > alg * alg * 1.21  &&  (brepUtil = r.OffsetCurve3d.makeByOffset(i, c, alg, 0)), t.isPeriodic()) return brepUtil.setRangeInfinit(), brepUtil;
return new r.ExtendCurve3d(brepUtil)
}
static setCurveRange(e, t, n, continuous) {

    let alg = e.getParamAt(t),
    i = e.getParamAt(n);
    if (!e.isPeriodic()) return alg > i ? (e.setRange(i, alg), !0) : (e.setRange(alg, i), !1);
    const s = e.getRange().period;
    if (t.equals(n, r.Tolerance.EDGE_LENGTH_EPS)) return e.setRange(alg, alg + s), !1;
    let c = !1;
    const brepUtil = (alg + i) / 2,
    d = e.getPtAt(brepUtil),
    coedge3d = e.getPtAt(brepUtil + s / 2);
    return alg < i ? d.sqDistanceTo(continuous) > coedge3d.sqDistanceTo(continuous)  &&  (alg  +=  s, c = !0) : d.sqDistanceTo(continuous) < coedge3d.sqDistanceTo(continuous) ? c = !0 : i  +=  s, c ? (e.setRange(i, alg), !0) : (e.setRange(alg, i), !1)
}
static setRangeForXCurve(e, t, n, continuous, alg, i) {

    if (!t.isPeriodic()) {

        const e = t.getParamAt(n),
        alg = t.getParamAt(continuous);
        return e > alg ? (t.setRange(alg, e), !0) : (t.setRange(e, alg), !1)
    }
if (n.equals(continuous, r.Tolerance.EDGE_LENGTH_EPS)) {

    const e = t.getParamAt(n),
    alg = t.getParamAt(continuous),
    r = t.getRange().period;
    return e < alg ? (t.setRange(e, e + r), !1) : (t.setRange(alg, alg + r), !0)
}
if (t.isNurbsCurve3d()) return this._setNurbsCurveRange(e, t, n, continuous, alg, i);
const s = t.getParamAt(n),
c = t.getParamAt(continuous);
return this._setPeriodicCurveRange(e, t, s, c, alg, i)
}
static _setNurbsCurveRange(e, t, n, continuous, alg, i) {

    const s = t.getRange().period,
    c = t.getAllFootParams(n).filter((e => t.getPtAt(e).sqDistanceTo(n) < r.Tolerance.EDGE_LENGTH_EPS)),
    brepUtil = t.getAllFootParams(continuous).filter((e => t.getPtAt(e).sqDistanceTo(continuous) < r.Tolerance.EDGE_LENGTH_EPS));
    if (0   == =  c.length  ||  0   == =  brepUtil.length) {

        if (r.MathError.warn("fillet3d: 反求参数、计算垂足失败"), 0   == =  c.length) {

            const e = t.getParamAt(n);
            c.splice(0, c.length, e)
        }
    if (0   == =  brepUtil.length) {

        const e = t.getParamAt(continuous);
        brepUtil.splice(0, brepUtil.length, e)
    }
}
if (1   == =  c.length  &&  1   == =  brepUtil.length) return Math.abs(c[0] - s) < r.Tolerance.NUMBER_EPS  &&  (c[0] = 0), Math.abs(brepUtil[0] - s) < r.Tolerance.NUMBER_EPS  &&  (brepUtil[0] = 0), this._setPeriodicCurveRange(e, t, c[0], brepUtil[0], alg, i);
const d = [];
let coedge3d, wire;
c.map((e => d.push({

    param: e,
    pt: n
}))), brepUtil.map((e => d.push({

param: e,
pt: continuous
}))), d.sort(((e, t) => e.param - t.param));
let vertex = t.getRange().getLength();
for (let e = 0; e < d.length - 1; e++) {

    const t = d[e],
    n = d[e + 1];
    if (t.pt  ! ==   n.pt) {

        const e = n.param - t.param;
        e < vertex  &&  (vertex = e, coedge3d = t, wire = n)
    }
}
coedge3d  &&  wire  ||  r.MathError.assert("fillet3d: xCurve设置参数域失败失败"), t.setRange(coedge3d.param, wire.param);
return n.sqDistanceTo(coedge3d.pt) > continuous.sqDistanceTo(coedge3d.pt)
}
static _setPeriodicCurveRange(e, t, n, continuous, alg, i) {

    const s = t.getRange().period;
    if (!e.getCurve().isPeriodic()) {

        if (n  <=  continuous) {

            return continuous - n < n + s - continuous ? (t.setRange(n, continuous), !1) : (t.setRange(continuous, n + s), !0)
        }
    return n - continuous < continuous + s - n ? (t.setRange(continuous, n), !0) : (t.setRange(n, continuous + s), !1)
}
let c = !1;
const brepUtil = (n + continuous) / 2,
d = t.getPtAt(brepUtil),
coedge3d = t.getPtAt(brepUtil + s / 2);
let wire, vertex;
if (alg  &&  e.getCurve().isPeriodic()) {

    const t = e.getCurve().getMidPt();
    wire = d.sqDistanceTo(t), vertex = coedge3d.sqDistanceTo(t)
} else !alg  &&  i ? (wire = d.sqDistanceTo(i), vertex = coedge3d.sqDistanceTo(i)) : (wire = r.MathAlg.CalculateDistance.pointToCurve3d(d, e.getCurve()), vertex = r.MathAlg.CalculateDistance.pointToCurve3d(coedge3d, e.getCurve()));
let edge = n,
shell = continuous;
return edge < shell ? wire > vertex  &&  (edge  +=  s, c = !0) : wire < vertex ? c = !0 : shell  +=  s, c ? (t.setRange(shell, edge), !0) : (t.setRange(edge, shell), !1)
}
}
class so {

    constructor(e, t, n = r.Tolerance.DEFAULT) {

        this._originEdges = e, this._radius = t, this._tol = n
    }
execute() {

    let e = [];
    try {

        e = this.preview()
    } catch (e) {

    r.MathError.warn(e)
}
return e
}
preview() {

    var e, t;
    this._preprocess();
    const n = this._edges[0].getShell();
    bodyUtil.unifyFaceDirectOutside(n), this._initial();
    const continuous = io.createFilletSurface(this._edges, this._radius, this._tol),
    alg = [],
    r = [];
    for (const n of continuous) {

        const continuous = n[0],
        i = n[1],
        s = {

            edge: continuous,
            surface: i
        },
    c = new Map;
    if (continuous.getStartVertex()   == =  continuous.getEndVertex()) {

        const e = this._calcMainXCurveAtPeriodicFilletEdge(continuous, i, c);
        alg.push(...e);
        continue
    }
const brepUtil = n[0].getStartVertex(),
d = n[0].getEndVertex(),
coedge3d = this._endVertexFaces.get(brepUtil);
if (coedge3d)
for (const e of coedge3d) {

    const t = this._calcSideNewCurves(s, brepUtil, e, c);
    t  &&  alg.push(t)
}
const wire = this._endVertexFaces.get(d);
if (wire)
for (const e of wire) {

    const t = this._calcSideNewCurves(s, d, e, c);
    t  &&  alg.push(t)
}
const vertex = continuous.getCoedge3ds(),
edge = this._calcMainXCurve(vertex[0], s, c);
if (edge) r.push(edge);
else {

    const t = brepUtil.getFaces(),
    n = d.getFaces(),
    continuous = new Set([...t, ...n]),
    alg = new Set;
    for (const t of vertex[0].getWire().getCoedge3ds()) {

        if (t   == =  vertex[0]  ||  t   == =  vertex[0].getPrevCoedge()  ||  t   == =  vertex[0].getNextCoedge()) continue;
        const n = null   == =  (e = t.getTwin())  ||  void 0   == =  e ? void 0 : e.getFace();
        n  &&  !continuous.has(n)  &&  alg.add(n)
    }
for (const e of alg) {

    const t = this._calFaceXFilletSurface(vertex[0], e, i, c);
    t  &&  r.push(t)
}
}
const shell = this._calcMainXCurve(vertex[1], s, c);
if (shell) r.push(shell);
else {

    const e = brepUtil.getFaces(),
    n = d.getFaces(),
    continuous = new Set([...e, ...n]),
    alg = new Set;
    for (const e of vertex[0].getWire().getCoedge3ds()) {

        if (e   == =  vertex[0]  ||  e   == =  vertex[0].getPrevCoedge()  ||  e   == =  vertex[0].getNextCoedge()) continue;
        const n = null   == =  (t = e.getTwin())  ||  void 0   == =  t ? void 0 : t.getFace();
        n  &&  !continuous.has(n)  &&  alg.add(n)
    }
for (const e of alg) {

    const t = this._calFaceXFilletSurface(vertex[1], e, i, c);
    t  &&  r.push(t)
}
}
}
const i = new Map;
for (const e of r) {

    const t = e.brepPositionJudge.getFace(),
    n = i.get(t);
    n ? n.push(e) : i.set(t, [e])
}
const s = this._updateFaceXCurves(i);
return alg.push(...s), alg
}
_preprocess() {

    this._edges = this._originEdges;
    for (let e = 0; e < this._edges.length; e++) {

        const t = this._edges[e],
        n = t.getFaces();
        if (2  ! ==   n.length) continue;
        if (r.MathAlg.CalculateOverlap.isSurfacesCoplaner(n[0].getSurface(), n[1].getSurface())) {

            this._edges.splice(e, 1);
            continue
        }
    const continuous = t.getCurve().getStartPt(),
    alg = t.getCurve().getEndPt(),
    i = t.getCurve().getMidPt();
    for (const t of [continuous, i, alg]) {

        const continuous = n[0].getSurface().getNormAtPoint(t),
        alg = n[1].getSurface().getNormAtPoint(t);
        if (continuous.isParallel(alg, 100 * this._tol.angleEps)) {

            this._edges.splice(e, 1);
            break
        }
}
}
const e = new Set;
for (const t of this._edges) {

    const n = t.getStartVertex(),
    continuous = t.getEndVertex();
    for (const alg of [n, continuous]) {

        let n = alg,
        continuous = t,
        i = !1;
        do {

            i = !1;
            const alg = n.getEdges();
            for (const s of alg)
            if (s  ! ==   continuous  &&  !this._edges.find((e => e   == =  s))  &&  !e.has(s)  &&  r.MathAlg.CurveCurveColinear.curve3ds(s.getCurve(), t.getCurve(), this._tol)) {

                s.getStartVertex()   == =  n ? (e.add(s), n = s.getEndVertex()) : (e.add(s), n = s.getStartVertex()), continuous = s, i = !0;
                break
            }
    } while (i)
}
}
for (const t of e) this._edges.push(t)
}
_initial() {

    const e = new Set,
    t = new Set;
    for (const n of this._edges) n.getFaces().map((e => t.add(e))), e.add(n.getStartVertex()), e.add(n.getEndVertex());
    this._edgeFaces = t;
    const n = new Map,
    continuous = new Set(this._edges);
    for (const t of e) {

        const e = t.getEdges(),
        alg = [],
        r = [];
        for (const t of e) continuous.has(t) ? alg.push(t) : r.push(t);
        if (1   == =  alg.length  &&  alg[0].getStartVertex()  ! ==   alg[0].getEndVertex()) {

            const e = [];
            for (const n of t.getFaces()) this._edgeFaces.has(n)  ||  e.push(n);
            n.set(t, e)
        }
}
this._endVertexFaces = n, this._edgePerpendicularFaces = new Map;
for (const e of this._edges) {

    const t = e.getFaces();
    let n = !1;
    const continuous = t[0].getSurface(),
    alg = t[1].getSurface();
    continuous.isPlane() ? n = io.isSurfacePerpendicularPlane(alg, continuous) : alg.isPlane()  &&  (n = io.isSurfacePerpendicularPlane(continuous, alg)), n  &&  this._edgePerpendicularFaces.set(e, t)
}
}
_calcMainXCurve(e, t, n) {

    const continuous = t.edge,
    alg = t.surface,
    i = e.getFace(),
    s = i.getSurface(),
    c = e.getPrevCoedge();
    let brepUtil = this._getIntersectCoedge(c, !0, continuous, alg, n);
    const d = e.getNextCoedge();
    let coedge3d, wire, vertex = this._getIntersectCoedge(d, !1, continuous, alg, n);
    if (!brepUtil  &&  !vertex) {

        const t = e.getWire(),
        r = t.getFace().getWires()[0];
        if (r  ! ==   t) {

            const t = e.getStartVertex().getPoint(),
            i = r.getCoedge3ds();
            let s = i[0].getStartVertex(),
            c = s.getPoint().sqDistanceTo(t),
            d = i[i.length - 1],
            coedge3d = i[0];
            for (let e = 1; e < i.length; e++) {

                const n = i[e].getStartVertex().getPoint().sqDistanceTo(t);
                n < c  &&  (c = n, s = i[e].getStartVertex(), d = i[e - 1], coedge3d = i[e])
            }
        vertex = this._getIntersectCoedge(d, !0, continuous, alg, n), brepUtil = this._getIntersectCoedge(coedge3d, !1, continuous, alg, n)
    }
}
coedge3d = void 0  ! ==   brepUtil ? brepUtil : void 0  ! ==   vertex ? vertex : continuous.getStartVertex().getPoint();
const edge = this._edgePerpendicularFaces.get(e.getEdge());
if (!edge  ||  edge[0]  ! ==   i  &&  edge[1]  ! ==   i) {

    const e = r.MathAlg.CalculateIntersect.surfacesNearPointSimple(s, alg, coedge3d);
    if (!e) throw new Error("fillet preview：filletSurface与主面求交失败!");
    wire = e
} else {

const e = io.getFillerSurfaceAxis(alg);
wire = io.calcIntersectCurveForEdgePerpendicularFaces(t, e, i, edge, this._radius)
}
if (this._adjustXCurveSameDirWithCoedge(wire, e), !brepUtil  ||  !vertex) {

    return {

        brepPositionJudge: e,
        newCurve: wire
    }
}
this._setCoedgeNewXCurveRange(wire, brepUtil, vertex, e.getEdge());
return {

    brepPositionJudge: e,
    newCurve: wire,
    stVt: brepUtil,
    endVt: vertex
}
}
_getCoedgeXPt(e, t, n, continuous, alg) {

    const i = e.getEdge(),
    s = continuous.get(i);
    if (s) {

        if (0   == =  s.length) return;
        if (1   == =  s.length) return s[0];
        if (s.length > 1) {

            if (!alg) return s[0];
            let e = s[0].sqDistanceTo(alg),
            t = s[0];
            for (let n = 1; n < s.length; n++) {

                const continuous = s[n].sqDistanceTo(alg);
                continuous < e  &&  (e = continuous, t = s[n])
            }
        return t
    }
}
const c = i.getCurve();
if (r.MathAlg.CurveCurveColinear.curve3ds(c, t.getCurve())) return void continuous.set(i, []);
let brepUtil = alg;
if (!brepUtil) {

    const e = t.getStartVertex().getPoint(),
    n = t.getEndVertex().getPoint(),
    continuous = c.getStartPt(),
    alg = c.getStartPt();
    brepUtil = Math.min(e.sqDistanceTo(continuous), e.sqDistanceTo(alg)) < Math.min(n.sqDistanceTo(continuous), n.sqDistanceTo(alg)) ? e : n
}
const d = r.MathAlg.CalculateIntersect.curveSurfaceNearPoint(c, n, brepUtil, this._tol);
return d ? (continuous.set(i, [d]), d) : void 0
}
_getIntersectCoedge(e, t, n, continuous, alg) {

    const i = t ? e.getEndVertex().getPoint() : e.getStartVertex().getPoint(),
    s = t ? e.getCurve().getEndTangent().reverse() : e.getCurve().getStartTangent(),
    c = continuous.getNormAtPoint(i),
    brepUtil = i.added(c.added(s).multiplied(this._radius));
    let d = 0;
    const coedge3d = e.getWire();
    let wire = e;
    do {

        const e = this._getCoedgeXPt(wire, n, continuous, alg, brepUtil);
        if (e) return e;
        const r = t ? wire.getPrevCoedge() : wire.getNextCoedge();
        wire = r, d++
    } while (d < coedge3d.getCoedge3ds().length - 1);
r.MathError.warn("Fillet3d Preview: 当前coedge的整个wire与fillet surface没有找到交点！")
}
_adjustXCurveSameDirWithCoedge(e, t) {

    const n = e.getMidPt(),
    continuous = e.getMidTangent(),
    alg = t.getCurve(),
    r = alg.getParamAt(n);
    alg.getTangentAt(r).dot(continuous) < 0  &&  e.reverse()
}
_calcSideNewCurves(e, t, n, continuous) {

    const alg = e.edge,
    i = e.surface;
    let s, c;
    for (const e of n.getWires())
    for (const n of e.getCoedge3ds())
    if (n.getEndVertex()   == =  t  &&  (s = n), n.getStartVertex()   == =  t  &&  (c = n), s  &&  c) break;
    if (!s  ||  !c) return void r.MathError.warn("fillet3d preview: face与fillet edge不相连");
    const brepUtil = this._getIntersectCoedge(s, !0, alg, i, continuous),
    d = this._getIntersectCoedge(c, !1, alg, i, continuous);
    if (!brepUtil  ||  !d) return;
    const coedge3d = brepUtil,
    wire = d.subtracted(brepUtil),
    vertex = n.getSurface(),
    edge = r.MathAlg.CalculateIntersect.surfacesNearPointSimple(vertex, i, coedge3d, wire);
    if (!edge) throw new Error("fillet：filletSurface与侧面求交失败!");
    return io.setRangeForXCurve(alg, edge, brepUtil, d, !1, t.getPoint()), edge
}
_calFaceXFilletSurface(e, t, n, continuous) {

    const alg = e.getEdge(),
    i = t.getWires()[0],
    s = [];
    for (const e of i.getCoedge3ds()) {

        const t = this._getCoedgeXPt(e, alg, n, continuous);
        t  &&  s.push(t)
    }
if (0   == =  s.length) return;
if (1   == =  s.length) return void r.MathError.warn("fillet3d preview: 与其他面交于一个点");
const c = s[0],
brepUtil = t.getSurface(),
d = r.MathAlg.CalculateIntersect.surfacesNearPointSimple(brepUtil, n, c);
if (!d) throw new Error("fillet preview：filletSurface与主面求交失败!");
this._setCoedgeNewXCurveRange(d, s[0], s[1], e.getEdge());
return {

    brepPositionJudge: e,
    newCurve: d,
    stVt: s[0],
    endVt: s[1]
}
}
_calcMainXCurveAtPeriodicFilletEdge(e, t, n) {

    const continuous = [],
    alg = e.getCoedge3ds();
    let i, s;
    alg[0].getNextCoedge()   == =  alg[0] ? (i = alg[0], s = alg[1]) : (i = alg[1], s = alg[0]);
    const c = i.getStartVertex().getPoint(),
    brepUtil = i.getFace(),
    d = s.getFace(),
    coedge3d = this._edgePerpendicularFaces.get(e);
    if (coedge3d  &&  (coedge3d[0]   == =  brepUtil  &&  coedge3d[1]   == =  d  ||  coedge3d[1]   == =  brepUtil  &&  coedge3d[0]   == =  d)) {

        const t = e.getCurve(),
        n = r.CurveUtil.getDzByCurve(t);
        let alg = -this._radius;
        brepUtil.getWires()[0]  ! ==   i.getWire()  &&  (alg = -alg);
        const c = r.OffsetCurve3d.makeByOffset(t, n, alg, 0);
        continuous.push(c);
        const d = s.getPrevCoedge().getEdge().getCurve().getMidPt().subtracted(s.getStartVertex().getPoint()).dot(n) > 0 ? 1 : -1,
        coedge3d = t.clone().translate(n.multiplied(d * this._radius));
        continuous.push(coedge3d)
    } else {

    const alg = r.MathAlg.CalculateIntersect.surfacesNearPointSimple(brepUtil.getSurface(), t, c);
    alg ? continuous.push(alg) : r.MathError.warn("fillet3d preview: 周期性交线计算失败");
    const i = s.getPrevCoedge();
    let coedge3d = this._getIntersectCoedge(i, !0, e, t, n);
    coedge3d  ||  (r.MathError.warn("fillet3d preview: 交线交点计算失败"), coedge3d = c);
    const wire = r.MathAlg.CalculateIntersect.surfacesNearPointSimple(d.getSurface(), t, coedge3d);
    wire ? continuous.push(wire) : r.MathError.warn("fillet3d preview: 周期性交线计算失败")
}
return continuous
}
_updateFaceXCurves(e) {

    const t = [];
    for (const n of e) {

        const e = n[1];
        if (n[1].length > 1)
        for (let t = 0; t < e.length; t++) {

            const n = e[t];
            for (let continuous = t + 1; continuous < e.length; continuous++) {

                const t = e[continuous];
                let alg;
                if (n.brepPositionJudge.getEndVertex()   == =  t.brepPositionJudge.getStartVertex() ? alg = n.brepPositionJudge.getEndVertex() : n.brepPositionJudge.getStartVertex()   == =  t.brepPositionJudge.getEndVertex()  &&  (alg = n.brepPositionJudge.getStartVertex()), alg) {

                    let e;
                    if (r.MathAlg.CurveCurveColinear.curve3ds(n.brepPositionJudge.getCurve(), t.brepPositionJudge.getCurve(), this._tol)) e = n.newCurve.getProjectedPtBy(alg.getPoint());
                    else {

                        const continuous = r.MathAlg.CalculateIntersect.curve3dsNearPoint(n.newCurve, t.newCurve, alg.getPoint());
                        if (!continuous) throw new Error("xCurve1与xCurve2无交点！");
                        e = continuous.point
                    }
                n.brepPositionJudge.getStartVertex()   == =  alg ? n.stVt = e : n.endVt = e, t.brepPositionJudge.getStartVertex()   == =  alg ? t.stVt = e : t.endVt = e
            }
    }
}
for (const n of e) {

    const e = n.newCurve;
    if (!n.stVt  ||  !n.endVt) throw new Error;
    this._setCoedgeNewXCurveRange(e, n.stVt, n.endVt, n.brepPositionJudge.getEdge()), t.push(e)
}
}
return t
}
_setCoedgeNewXCurveRange(e, t, n, continuous) {

    if (!e.isPeriodic()) {

        const continuous = e.getParamAt(t),
        alg = e.getParamAt(n);
        return void(continuous > alg ? e.setRange(alg, continuous) : e.setRange(continuous, alg))
    }
if (t   == =  n  ||  t.equals(n)) {

    const n = e.getParamAt(t),
    continuous = n + e.getRange().period;
    e.setRange(n, continuous)
}
let alg = e.getParamAt(t),
r = e.getParamAt(n);
const i = (alg + r) / 2,
s = e.getPtAt(i),
c = e.getRange().period,
brepUtil = e.getPtAt(i + c / 2),
d = continuous.getCurve().getMidPt();
let coedge3d = !1;
const wire = s.sqDistanceTo(d),
vertex = brepUtil.sqDistanceTo(d);
alg < r ? wire > vertex  &&  (alg  +=  c, coedge3d = !0) : wire < vertex ? coedge3d = !0 : r  +=  c, coedge3d ? e.setRange(r, alg) : e.setRange(alg, r)
}
}
class co {

    constructor(e, t, n, continuous = r.Tolerance.DEFAULT) {

        this._originEdges = e, this._radius = t, this._contextShells = n, this._tol = continuous
    }
execute() {

    let e = {
    };
try {

    e = this._generateFillet3d();
    const t = [];
    e.addShells  &&  t.push(...e.addShells), e.modifiedShellsMap  &&  t.push(...e.modifiedShellsMap.keys());
    const n = [];
    if (t.forEach((e => n.push(...diagnoseShell.execute(e)))), n.length) throw e.topoErrors = n, new Error(this.constructor.name + "操作后, Brep数据不合法")
} catch (t) {

return t instanceof Error  &&  (e = {

    errorStr: t.message
}), e
}
return e
}
_generateFillet3d() {

    this._preprocess();
    const e = this._canFillet();
    if (e) return {

        errorStr: e
    };
this._initial();
const t = io.createFilletSurface(this._realFilletEdges, this._radius, this._tol, !0),
n = this._createVtFilletSphere(t),
continuous = this._calcSurfaceEdgeIntersectVts(t),
alg = this._mergeCoincideVertices(continuous),
r = this._updateOldFace(t, n, alg),
i = new Map;
this._calcFilletSurfaceIntersectEdges(alg, n, r, i);
const s = this._createFaceOnFilletSurfaces(r, t),
c = this._createFaceAtCommonVts(i, n);
this._deleteNoUseElements(), this._dealDegenerateEdges();
const brepUtil = this._updateModelingResult(s, c);
return this._shell.updateTolerance(), brepUtil
}
_preprocess() {

    this._allFilletEdges = new Set(this._originEdges);
    for (const e of this._allFilletEdges) {

        const t = e.getFaces();
        if (2  ! ==   t.length) continue;
        if (r.MathAlg.CalculateOverlap.isSurfacesCoplaner(t[0].getSurface(), t[1].getSurface())) {

            this._allFilletEdges.delete(e);
            continue
        }
    const n = e.getCurve().getStartPt(),
    continuous = e.getCurve().getEndPt(),
    alg = e.getCurve().getMidPt();
    for (const r of [n, alg, continuous]) {

        const n = t[0].getSurface().getNormAtPoint(r),
        continuous = t[1].getSurface().getNormAtPoint(r);
        if (n.isParallel(continuous, 100 * this._tol.angleEps)) {

            this._allFilletEdges.delete(e);
            break
        }
}
}
this._colinearEdgesMap = new Map;
const e = new Set(this._allFilletEdges),
t = new Set(this._allFilletEdges);
for (const n of e) {

    if (this._findInColinearEdgesMap(n)) continue;
    const e = ro(n);
    for (const n of e) this._allFilletEdges.add(n), t.delete(n);
    e.size > 0  &&  this._colinearEdgesMap.set(n, [n, ...e])
}
this._realFilletEdges = [...t]
}
_initial() {

    const e = new Set;
    for (const t of this._allFilletEdges) e.add(t.getStartVertex()), e.add(t.getEndVertex());
    const t = new Set;
    for (const n of e) {

        const e = n.getEdges();
        for (const n of e) t.add(n)
    }
this._allConcaveEdge = new Set, this._concaveFilletEdge = new Set;
for (const e of t) this._isConcaveEdge(e)  &&  (this._realFilletEdges.find((t => t   == =  e))  &&  this._concaveFilletEdge.add(e), this._allConcaveEdge.add(e));
const n = new Map;
for (const t of e) {

    const e = [],
    continuous = t.getEdges();
    for (const t of continuous) this._allFilletEdges.has(t)  &&  e.push(t);
    if (e.length  >=  3) {

        const continuous = {

            concaveEdges: [],
            convexEdges: []
        };
    for (const t of e) this._concaveFilletEdge.has(t) ? continuous.concaveEdges.push(t) : continuous.convexEdges.push(t);
    n.set(t, continuous)
}
}
this._complexVtEdgesMap = n, this._concaveFaceEdges = new Map;
for (const t of e) {

    const e = t.getEdges(),
    n = [],
    continuous = [];
    for (const t of e) this._allConcaveEdge.has(t) ? n.push(t) : continuous.push(t);
    if (1   == =  n.length  &&  !n[0].getCurve().isPeriodic()  &&  2   == =  continuous.length) {

        const e = continuous[0].getFaces(),
        t = continuous[1].getFaces(),
        n = e[0]   == =  t[0]  ||  e[0]   == =  t[1] ? e[0] : e[1],
        alg = this._concaveFaceEdges.get(n);
        alg ? alg.push({

            edge1: continuous[0],
            edge2: continuous[1]
        }) : this._concaveFaceEdges.set(n, [{

            edge1: continuous[0],
            edge2: continuous[1]
        }])
}
if (1   == =  continuous.length  &&  2   == =  n.length) {

    const e = n[0].getFaces(),
    t = n[1].getFaces(),
    continuous = e[0]   == =  t[0]  ||  e[0]   == =  t[1] ? e[0] : e[1],
    alg = this._concaveFaceEdges.get(continuous);
    alg ? alg.push({

        edge1: n[0],
        edge2: n[1]
    }) : this._concaveFaceEdges.set(continuous, [{

        edge1: n[0],
        edge2: n[1]
    }])
}
}
this._edgeSameDirFacePairs = new Map;
for (const e of this._allFilletEdges) {

    const t = e.getCoedge3ds();
    t[0].getSameDirWithEdge()   == =  t[1].getSameDirWithEdge()  &&  this._edgeSameDirFacePairs.set(e, {

        faces: e.getFaces(),
        sameDirFlag: 1
    })
}
this._edgePerpendicularFaces = new Map;
for (const e of this._allFilletEdges) {

    const t = e.getFaces();
    let n = !1;
    const continuous = t[0].getSurface(),
    alg = t[1].getSurface();
    continuous.isPlane() ? n = io.isSurfacePerpendicularPlane(alg, continuous) : alg.isPlane()  &&  (n = io.isSurfacePerpendicularPlane(continuous, alg)), n  &&  this._edgePerpendicularFaces.set(e, t)
}
this._newXCurveAtConcaveEdge = new Map, this._eatEdgesSet = new Set, this._eatFacesSet = new Set, this._edgeOriginVtMap = new Map, this._faceEdgeNewVtInfoMap = new Map, this._shell = this._realFilletEdges[0].getShell()
}
_canFillet() {

    if (this._realFilletEdges.length  <=  0) return "所选择的倒角不合法！";
    const e = this._realFilletEdges[0].getShell();
    for (const t of e.getFaces())
    if (t.getSurface().isNurbsSurface()) return "NurbsSurface暂不支持倒角！";
    for (const e of this._allFilletEdges) {

        if (2  ! ==   e.getFaces().length) return "倒角边关联的face的数量不符合条件！"
    }
for (const e of this._allFilletEdges) {

    const t = e.getCurve(),
    n = t.getStartTangent(),
    continuous = t.getEndTangent();
    if (e.getStartVertex()   == =  e.getEndVertex()  &&  !n.equals(continuous)) return "倒角首尾位置不相切！";
    if (t.isNurbsCurve3d()  &&  !t.isPlaneCurve3d()) return "空间nurbs曲线不能倒角！"
}
const t = new Set;
for (const e of this._allFilletEdges) t.add(e.getStartVertex()), t.add(e.getEndVertex());
for (const e of t) {

    const t = [],
    n = e.getEdges();
    for (const e of n) this._allFilletEdges.has(e)  &&  t.push(e);
    if (t.length > 3) return "侧边关联相的face个数太多，不支持倒角！"
}
}
_deleteNoUseElements() {

    for (const e of this._eatFacesSet) e.dispose(), this._shell.deleteFace(e);
    const e = new Set;
    for (const t of this._realFilletEdges) e.add(t.getStartVertex()), e.add(t.getEndVertex()), t.dispose(), this._shell.deleteEdge(t);
    for (const t of this._eatEdgesSet) e.add(t.getStartVertex()), e.add(t.getEndVertex()), t.dispose(), this._shell.deleteEdge(t);
    for (const t of e) 0   == =  t.getEdges().length  &&  this._shell.deleteVertex(t)
}
_updateModelingResult(e, t) {

    const n = {
    },
continuous = new Map,
alg = [...this._faceEdgeNewVtInfoMap.keys()],
r = [...e, ...t],
i = {

    addFaces: r,
    deleteFaces: [...this._eatFacesSet],
    modifiedFaces: alg
};
if (continuous.set(this._shell, i), n.modifiedShellsMap = continuous, this._contextShells.length > 0) {

    const e = [...alg, ...r];
    mergeShellModelingResult(n, new yn(e, this._contextShells, !0).execute())
}
return n
}
_createVtFilletSphere(e) {

    const t = new Map;
    for (const n of this._complexVtEdgesMap) {

        const continuous = n[1],
        alg = [...continuous.convexEdges, ...continuous.concaveEdges];
        if (3  ! ==   alg.length) throw 4   == =  alg.length ? new Error("fillet3d: 暂未实现一个顶点4条edge倒角！") : new Error("fillet3d: 不支持一个顶点4条以上edge倒角！");
        {

            if (continuous.concaveEdges.length > 0  &&  continuous.convexEdges.length > 0) {

                let i, s;
                1   == =  continuous.concaveEdges.length  &&  2   == =  continuous.convexEdges.length ? (i = continuous.concaveEdges[0], s = continuous.convexEdges) : (i = continuous.convexEdges[0], s = continuous.concaveEdges);
                const c = this._findInColinearEdgesMap(i)  ||  i,
                brepUtil = e.get(c),
                d = r.OffsetSurface.make(brepUtil, this._radius),
                coedge3d = n[0].getFaces(),
                wire = i.getFaces(),
                vertex = coedge3d.find((e => e  ! ==   wire[0]  &&  e  ! ==   wire[1])),
                edge = s[0],
                shell = this._getEdgeTwoOffsetSurface(edge),
                m = vertex   == =  shell[0].face ? shell[0].surf : shell[1].surf,
                face = r.MathAlg.CalculateIntersect.surfacesNearPoint(d, m, n[0].getPoint());
                if (!face) throw new Error("fiilet：计算fillet surface的中心轴线求交失败!");
                const brepBody = r.Coordinate2.XOY(),
                x = new r.Arc2d(brepBody, this._radius, this._radius, !0),
                y = face.getStartPt().equals(face.getEndPt()),
                bodyUtil = new r.SweepSurface(face, x, !y),
                b = [];
                for (const t of alg) {

                    const n = this._findInColinearEdgesMap(t)  ||  t;
                    b.push({

                        edge: n,
                        surface: e.get(n)
                    })
            }
        const _ = {

            edgeSurfs: b,
            vtSurf: bodyUtil
        };
    t.set(n[0], {

        sphereInfos: [_]
    });
continue
}
const i = this._findInColinearEdgesMap(alg[0])  ||  alg[0],
s = e.get(i),
c = io.getFillerSurfaceAxis(s),
brepUtil = this._findInColinearEdgesMap(alg[1])  ||  alg[1],
d = e.get(brepUtil),
coedge3d = io.getFillerSurfaceAxis(d),
wire = r.MathAlg.CalculateIntersect.curve3ds(c, coedge3d);
if (0   == =  wire.length) throw new Error("fillet：未计算到球心位置！");
let vertex, edge, shell;
alg[0].getStartVertex()   == =  n[0] ? vertex = alg[0].getCurve().getStartTangent() : (vertex = alg[0].getCurve().getEndTangent(), vertex.reverse()), alg[1].getStartVertex()   == =  n[0] ? edge = alg[1].getCurve().getStartTangent() : (edge = alg[1].getCurve().getEndTangent(), edge.reverse()), alg[2].getStartVertex()   == =  n[0] ? shell = alg[2].getCurve().getStartTangent() : (shell = alg[2].getCurve().getEndTangent(), shell.reverse());
const m = n[0].getPoint().added(vertex.added(edge).added(shell).multiply(this._radius));
let face, brepBody = wire[0].point,
x = wire[0].point.sqDistanceTo(m);
for (let e = 1; e < wire.length; e++) {

    const t = wire[e].point.sqDistanceTo(m);
    t < x - this._tol.edgeLengthEps2  &&  (brepBody = wire[e].point, x = t)
}
for (const e of n[0].getFaces())
if (e.getSurface().isPlane()) {

    face = e.getSurface();
    break
}
face  ||  (face = n[0].getFaces()[0].getSurface());
const y = face.getNormAtPoint(brepBody),
bodyUtil = brepBody.subtracted(n[0].getPoint()),
b = y.cross(bodyUtil).cross(y),
_ = y.cross(b),
previewType = new r.Coordinate3(brepBody, b, _),
sweepErrorCode = new r.Sphere(previewType, this._radius, this._radius, this._radius),
revolveErrorCode = [];
for (const t of alg) {

    const n = this._findInColinearEdgesMap(t)  ||  t;
    revolveErrorCode.push({

        edge: n,
        surface: e.get(n)
    })
}
const P = {

    edgeSurfs: revolveErrorCode,
    vtSurf: sweepErrorCode
};
t.set(n[0], {

    sphereInfos: [P]
})
}
}
return t
}
_getEdgeTwoOffsetSurface(e) {

    const [t, n] = this._getLeftAndRightCoedge(e), continuous = t.getFace(), alg = n.getFace(), i = e.getCurve().getMidPt(), s = continuous.getSurface().getNormAtPoint(i), c = alg.getSurface().getNormAtPoint(i);
    continuous.getSameDirWithSurface()  ||  s.reverse(), alg.getSameDirWithSurface()  ||  c.reverse();
    const brepUtil = this._concaveFilletEdge.has(e),
    d = brepUtil   == =  continuous.getSameDirWithSurface() ? this._radius : -this._radius,
    coedge3d = brepUtil   == =  alg.getSameDirWithSurface() ? this._radius : -this._radius,
    wire = r.OffsetSurface.make(continuous.getSurface(), d),
    vertex = r.OffsetSurface.make(alg.getSurface(), coedge3d);
    return [{

            face: continuous,
            surf: wire
        }, {

        face: alg,
        surf: vertex
    }]
}
_calcSurfaceEdgeIntersectVts(e) {

    const t = [];
    for (const n of e) {

        const e = n[0],
        continuous = n[1],
        alg = {

            edge: e,
            surface: continuous
        },
    r = this._concaveFilletEdge.has(e),
    i = this._getConnectConcaveEdges(e);
    r ? this._calcFaceExtraXCurveAtConcaveFilletEdge(e, i) : i.size > 0  &&  this._calcFaceExtraXCurveAtConcaveEdge(e, i);
    const s = new Set,
    c = [],
    brepUtil = e.getFaces();
    for (const n of brepUtil) {

        const d = [];
        for (const continuous of n.getWires()) {

            const r = this._calcFilletSurfXWireEdges(alg, continuous, c);
            if (this._dealWireEdgeXVts(alg, continuous, r, d, t)) {

                for (const e of continuous.getCoedge3ds()) {

                    s.add(e.getEdge());
                    const t = e.getTwin();
                    if (!t) continue;
                    const n = t.getFace();
                    brepUtil.find((e => e   == =  n))  ||  this._eatFacesSet.has(n)  ||  brepUtil.push(n)
                }
            n.deleteWire(continuous)
        }
    this._findWireEatEdgesByFilletEdge(continuous, e, r, s)
}
if (d.length < 1) {

    if (this._mainFaceIsEat(e, continuous, n)) {

        this._addFacesAdjacentEatFace(n, brepUtil);
        continue
    }
if (alg.surface.isSphere()) continue;
this._addFaceEdgeNewVtInfo(n, alg, d)
} else {

if (1   == =  d.length) {

    if (!e.getCurve().isPeriodic()) {

        const t = new Set([...e.getStartVertex().getFaces(), ...e.getEndVertex().getFaces()]);
        if (i.size > 0  &&  !t.has(n)) {

            d[0].setVtFlag = !0;
            continue
        }
    let continuous = !1;
    if (r) {

        for (const e of i)
        if (this._concaveFilletEdge.has(e)) {

            const t = e.getFaces();
            if (t[0]   == =  n  ||  t[1]   == =  n) {

                continuous = !0;
                break
            }
    }
if (continuous) continue
} else {

let t, alg;
for (const n of i) e.getStartVertex()   == =  n.getStartVertex()  ||  e.getEndVertex()   == =  n.getStartVertex() ? (t = n.getStartVertex(), alg = n) : e.getStartVertex()  ! ==   n.getEndVertex()  &&  e.getEndVertex()  ! ==   n.getEndVertex()  ||  (t = n.getEndVertex(), alg = n);
const r = t.getEdges();
for (const t of r)
if (t  ! ==   e  &&  this._allFilletEdges.has(t)  &&  !this._allConcaveEdge.has(t)) {

    const e = alg.getFaces();
    if (e[0]   == =  n  ||  e[1]   == =  n) {

        continuous = !0;
        break
    }
}
if (continuous) continue
}
}
} else d.length > 2  &&  this._filterFaceInvalidEdgeXVts(alg, d, t, n);
for (const e of d)
if (!e.deleteFlag  &&  !t.find((t => t   == =  e))) {

    t.push(e);
    const continuous = e.edge.getCoedge3ds();
    if (2  ! ==   continuous.length) throw new Error("fillet3d: 不支持的倒角，和倒角边相交的edge只有一条coedge！");
    const alg = continuous[0].getFace()   == =  n ? continuous[1].getFace() : continuous[0].getFace();
    brepUtil.find((e => e   == =  alg))  ||  this._eatFacesSet.has(alg)  ||  brepUtil.push(alg), this._edgeOriginVtMap.set(e.edge, {

        startVertex: e.edge.getStartVertex(),
        endVertex: e.edge.getEndVertex()
    })
}
this._addFaceEdgeNewVtInfo(n, alg, d)
}
}
for (const e of s) this._eatEdgesSet.add(e);
for (const e of s) {

    const t = e.getFaces();
    for (const e of t) {

        let t = !0;
        const n = e.getEdges();
        for (const e of n)
        if (!this._eatEdgesSet.has(e)) {

            t = !1;
            break
        }
    t  &&  (this._eatFacesSet.add(e), this._faceEdgeNewVtInfoMap.delete(e))
}
}
}
for (const e of this._eatEdgesSet)
for (let n = 0; n < t.length; n++) t[n].edge   == =  e  &&  (t.splice(n, 1), n--);
return t
}
_calcFilletSurfXWireEdges(e, t, n) {

    const continuous = e.edge,
    alg = e.surface,
    i = continuous.getCurve(),
    s = [];
    for (const c of t.getCoedge3ds()) {

        const t = c.getEdge();
        if (t   == =  continuous) continue;
        const brepUtil = n.find((e => e.edge   == =  t));
        if (brepUtil) {

            s.push(brepUtil);
            continue
        }
    const d = t.getCurve().clone();
    if (r.MathAlg.CurveCurveColinear.curve3ds(d, i)) continue;
    const coedge3d = new r.Tolerance(10 * this._tol.lengthEps),
    wire = r.MathAlg.CalculateIntersect.curveSurface(d, e.surface, coedge3d);
    let edge;
    if (0   == =  wire.length) continue;
    if (wire.length > 1) {

        edge = wire[0];
        let e = r.CONST.MAX_INTEGER;
        for (const t of wire) {

            const n = r.MathAlg.Distance.pointToCurve3d(t, i);
            r.MathUtil.isNearlySmaller(n, e)  &&  (e = n, edge = t)
        }
} else edge = wire[0];
if (this._shouldAbandonTheNewXPt(edge, c, continuous, alg)) continue;
const shell = new vertex(edge),
m = t.getStartVertex(),
face = t.getEndVertex(),
brepBody = r.MathAlg.Distance.pointToCurve3d(m.getPoint(), i),
x = r.MathAlg.Distance.pointToCurve3d(face.getPoint(), i),
y = {

    fsInfo: e,
    edge: t,
    originVt: brepBody < x ? m : face,
    newVt: shell
};
s.push(y), n.push(y)
}
return s
}
_dealWireEdgeXVts(e, t, n, continuous, alg) {

    const r = t.getFace();
    if (0   == =  n.length  &&  continuous.length > 0) {

        return this._innerWireIsEat(e, r, t, continuous)
    }
n.length > 2  &&  this._filterWireInvalidEdgeXVts(e, t, n, continuous, alg);
for (const e of n) {

    if (e.deleteFlag) continue;
    continuous.find((t => t   == =  e))  ||  continuous.push(e)
}
return !1
}
_filterWireInvalidEdgeXVts(e, t, n, continuous, alg) {

    const i = e.edge,
    s = e.surface;
    if (i.getCurve().isPeriodic()  &&  i.getStartVertex()  ! ==   i.getEndVertex())
    for (let e = 0; e < n.length; e++) {

        const t = n[e];
        if (t.originVt   == =  i.getStartVertex()  ||  t.originVt   == =  i.getEndVertex()) continue;
        const s = r.MathAlg.CalculateDistance.pointToCurve3dInfo(t.newVt.getPoint(), i.getCurve()),
        c = i.getFaces(),
        brepUtil = c[0].getSurface().getNormAtPoint(s.foot);
        c[0].getSameDirWithSurface()  &&  brepUtil.reverse();
        const d = c[1].getSurface().getNormAtPoint(s.foot);
        c[1].getSameDirWithSurface()  &&  d.reverse();
        const coedge3d = brepUtil.angle(d) / 2,
        wire = Math.tan(coedge3d),
        vertex = this._radius * wire;
        if (s.distance > vertex + .001) {

            t.deleteFlag = !0, n.splice(e, 1);
            const r = continuous.findIndex((e => e.newVt   == =  t.newVt));
            r > -1  &&  continuous.splice(r, 1);
            const i = alg.findIndex((e => e.newVt   == =  t.newVt));
            r > -1  &&  alg.splice(i, 1)
        }
}
if (n.length > 2) {

    const e = io.getFillerSurfaceAxis(s);
    this._sortEdgeNewVts(n, e);
    const r = i.getCoedge3ds().find((e => e.getWire()   == =  t));
    let c, brepUtil;
    if (r) c = r.getPrevCoedge(), brepUtil = r.getNextCoedge();
    else
    for (const e of t.getCoedge3ds()) e.getEndVertex()  ! ==   i.getStartVertex()  &&  e.getEndVertex()  ! ==   i.getEndVertex()  ||  (c = e), e.getStartVertex()  ! ==   i.getStartVertex()  &&  e.getStartVertex()  ! ==   i.getEndVertex()  ||  (brepUtil = e);
    if (c  &&  brepUtil) {

        const e = this._getIntersectCoedge(c, !0, n),
        t = this._getIntersectCoedge(brepUtil, !0, n),
        r = n.findIndex((t => t   == =  e)),
        i = n.findIndex((e => e   == =  t));
        if (i < n.length - 1  &&  i > -1) {

            const e = n.length - 1 - i,
            t = n.splice(i + 1, e);
            for (const e of t) {

                e.deleteFlag = !0;
                const t = continuous.findIndex((t => t   == =  e));
                t > -1  &&  continuous.splice(t, 1);
                const n = alg.findIndex((t => t   == =  e));
                n > -1  &&  alg.splice(n, 1)
            }
    }
if (r > 0) {

    const e = n.splice(0, r);
    for (const t of e) {

        t.deleteFlag = !0;
        const e = continuous.findIndex((e => e   == =  t));
        e > -1  &&  continuous.splice(e, 1);
        const n = alg.findIndex((e => e   == =  t));
        n > -1  &&  alg.splice(n, 1)
    }
}
}
}
}
_filterFaceInvalidEdgeXVts(e, t, n, continuous) {

    const alg = e.edge,
    i = e.surface,
    s = alg.getStartVertex(),
    c = alg.getEndVertex(),
    brepUtil = io.getFillerSurfaceAxis(i),
    d = this._sortEdgeNewVts(t, brepUtil),
    coedge3d = alg.getCoedge3ds().find((e => e.getFace()   == =  continuous));
    if (coedge3d) {

        const e = brepUtil.getParamAt(s.getPoint()),
        continuous = brepUtil.getParamAt(c.getPoint());
        if (brepUtil.isPeriodic()) return void r.MathError.warn("");
        const alg = new r.Interval(e, continuous);
        if (t.length % 2  ==  0)
        for (let e = 0; e < t.length; e  +=  2) {

            if (new r.Interval(d[e], d[e + 1]).intersected(alg, this._tol.lengthEps).length > 0) continue;
            const continuous = t.splice(e, 2);
            d.splice(e, 2);
            for (const e of continuous) {

                e.deleteFlag = !0;
                const t = n.findIndex((t => t   == =  e));
                t > -1  &&  n.splice(t, 1)
            }
        e  -=  2
    }
return
}
let wire, vertex;
const edge = continuous.getCoedge3ds();
for (const e of edge) e.getEndVertex()  ! ==   s  &&  e.getEndVertex()  ! ==   c  ||  (wire = e), e.getStartVertex()  ! ==   s  &&  e.getStartVertex()  ! ==   c  ||  (vertex = e);
if (wire  &&  vertex) {

    const e = this._getIntersectCoedge(wire, !0, t),
    continuous = this._getIntersectCoedge(vertex, !0, t);
    if (e  &&  continuous) {

        const alg = t.findIndex((t => t   == =  e)),
        r = t.findIndex((e => e   == =  continuous));
        if (r < t.length - 1  &&  r > -1) {

            const e = t.length - 1 - r,
            continuous = t.splice(r + 1, e);
            for (const e of continuous) {

                e.deleteFlag = !0;
                const t = n.findIndex((t => t   == =  e));
                t > -1  &&  n.splice(t, 1)
            }
    }
if (alg > 0) {

    const e = t.splice(0, alg);
    for (const t of e) {

        t.deleteFlag = !0;
        const e = n.findIndex((e => e   == =  t));
        e > -1  &&  n.splice(e, 1)
    }
}
}
}
}
_findWireEatEdgesByFilletEdge(e, t, n, continuous) {

    if (n.length < 2) return;
    const alg = e.getFace(),
    r = new Set;
    t.getStartVertex().getEdges().map((e => r.add(e)));
    t.getEndVertex().getEdges().map((e => r.add(e)));
    const i = e.getCoedge3ds().map((e => e.getEdge())),
    s = i.filter((e => r.has(e)));
    for (const e of s) {

        if (e   == =  t  ||  continuous.has(e)) continue;
        const r = this._concaveFaceEdges.get(alg);
        if (r) {

            if (r.find((n => n.edge1   == =  t  &&  n.edge2   == =  e  ||  n.edge2   == =  t  &&  n.edge1   == =  e))) continue
        }
    const i = n.find((t => t.edge   == =  e));
    i  ||  continuous.add(e)
}
const c = new Set;
for (const e of continuous) {

    e.getStartVertex().getEdges().map((e => c.add(e)));
    e.getEndVertex().getEdges().map((e => c.add(e)))
}
const brepUtil = i.filter((e => c.has(e)));
for (const e of brepUtil) {

    if (e   == =  t  ||  continuous.has(e)) continue;
    if (!n.find((t => t.edge   == =  e))) {

        continuous.add(e);
        const t = e.getStartVertex(),
        n = e.getEndVertex();
        for (const e of i) continuous.has(e)  ||  e.getStartVertex()  ! ==   t  &&  e.getStartVertex()  ! ==   n  &&  e.getEndVertex()  ! ==   t  &&  e.getEndVertex()  ! ==   n  ||  brepUtil.push(e)
    }
}
}
_innerWireIsEat(e, t, n, continuous) {

    const alg = e.edge,
    i = e.surface,
    s = alg.getCurve(),
    c = alg.getCoedge3ds().find((e => e.getFace()   == =  t));
    if (c) {

        if (c.getWire()  ! ==   t.getWires()[0]) return !1;
        const e = continuous[0].newVt.getPoint();
        for (const t of n.getCoedge3ds()) {

            const n = t.getStartVertex().getPoint(),
            continuous = s.getProjectedPtBy(n).sqDistanceTo(n),
            alg = s.getProjectedPtBy(e).sqDistanceTo(e);
            if (r.MathUtil.isNearlyBigger(alg, continuous, this._tol.edgeLengthEps2)) return !0
        }
    return !1
}
for (const e of n.getCoedge3ds()) {

    const t = e.getStartVertex().getPoint(),
    n = s.getProjectedPtBy(t),
    continuous = io.getFillerSurfaceAxis(i).getProjectedPtBy(t),
    alg = t.sqDistanceTo(continuous),
    c = continuous.subtracted(t),
    brepUtil = n.subtracted(t),
    d = c.angle(brepUtil);
    if (alg > this._radius * this._radius  &&  d > r.CONST.PI_2) return !0
}
return !1
}
_mainFaceIsEat(e, t, n) {

    if (e.getCurve().isLine3d()) return !0;
    if (e.getStartVertex()   == =  e.getEndVertex()) return !1;
    const continuous = n.calcPolygon(),
    alg = io.getFillerSurfaceAxis(t),
    i = alg.getRange(),
    s = [alg.getStartPt(), alg.getPtAt((i.getMid() + i.min) / 2), alg.getMidPt(), alg.getPtAt((i.getMid() + i.max) / 2), alg.getEndPt()];
    for (const e of s) {

        const t = n.getSurface().getUVAt(e);
        if (r.MathAlg.PositionJudge.ptToPolygon(t, continuous)   == =  r.MathAlg.PtLoopPositonType.IN) return !1
    }
return !0
}
_addFacesAdjacentEatFace(e, t) {

    for (const n of e.getCoedge3ds()) {

        this._eatEdgesSet.add(n.getEdge());
        const e = n.getTwin();
        if (!e) continue;
        const continuous = e.getFace();
        t.find((e => e   == =  continuous))  ||  this._eatFacesSet.has(continuous)  ||  t.push(continuous)
    }
this._eatFacesSet.add(e), this._faceEdgeNewVtInfoMap.delete(e)
}
_calcFaceExtraXCurveAtConcaveFilletEdge(e, t) {

    const n = e.getFaces(),
    continuous = [e.getStartVertex(), e.getEndVertex()];
    for (const alg of continuous) {

        const continuous = alg.getFaces().filter((e => e  ! ==   n[0]  &&  e  ! ==   n[1]));
        if (1  ! ==   continuous.length) {

            if (2   == =  continuous.length) {

                const t = e.getCoedge3ds(),
                n = t[0].getStartVertex()   == =  alg ? t[0].getPrevCoedge() : t[0].getNextCoedge(),
                i = t[1].getStartVertex()   == =  alg ? t[1].getPrevCoedge() : t[1].getNextCoedge();
                let s;
                const c = alg.getEdges();
                for (const t of c)
                if (t  ! ==   e  &&  t  ! ==   n.getEdge()  &&  t  ! ==   i.getEdge()) {

                    s = t;
                    break
                }
            const brepUtil = continuous[0].getSurface(),
            d = continuous[1].getSurface(),
            coedge3d = r.MathAlg.CalculateOverlap.isSurfacesCoplaner(brepUtil, d),
            wire = s.getCurve(),
            vertex = n.getEdge().getCurve(),
            edge = i.getEdge().getCurve(),
            shell = r.MathAlg.CurveCurveColinear.curve3ds(wire, vertex),
            m = r.MathAlg.CurveCurveColinear.curve3ds(wire, edge);
            if (!coedge3d  &&  !shell  &&  !m) throw new Error("fillet3d: 不支持的情况");
            let face;
            face = shell ? vertex.clone() : edge.clone();
            const brepBody = {

                faces: s.getFaces(),
                xCv: face,
                newVt1: alg
            },
        x = this._newXCurveAtConcaveEdge.get(e);
        if (x) {

            0   == =  x.filter((e => e.newVt1   == =  alg)).length  &&  x.push(brepBody)
        } else this._newXCurveAtConcaveEdge.set(e, [brepBody])
} else if (continuous.length > 2) {

const t = e.getCoedge3ds(),
n = t[0].getStartVertex()   == =  alg ? t[0].getPrevCoedge() : t[0].getNextCoedge(),
continuous = n.getTwin();
if (!continuous) throw new Error;
const i = continuous.getFace(),
s = (t[1].getStartVertex()   == =  alg ? t[1].getPrevCoedge() : t[1].getNextCoedge()).getTwin();
if (!s) throw new Error;
const c = s.getFace();
if (r.MathAlg.CalculateOverlap.isSurfacesCoplaner(i.getSurface(), c.getSurface())) {

    const t = n.getEdge(),
    continuous = t.getCurve().clone();
    t.getStartVertex()   == =  alg ? continuous.setRange(continuous.getDomain().min, continuous.getStartParam()) : continuous.setRange(continuous.getEndParam(), continuous.getDomain().max);
    const r = {

        faces: [i, c],
        xCv: continuous,
        newVt1: alg
    },
s = this._newXCurveAtConcaveEdge.get(e);
if (s) {

    0   == =  s.filter((e => e.newVt1   == =  alg)).length  &&  s.push(r)
} else this._newXCurveAtConcaveEdge.set(e, [r])
} else {

const t = r.MathAlg.CalculateIntersect.surfacesNearPoint(i.getSurface(), c.getSurface(), alg.getPoint());
if (!t) throw new Error;
const n = {

    faces: [i, c],
    xCv: t,
    newVt1: alg
},
continuous = this._newXCurveAtConcaveEdge.get(e);
if (continuous) {

    0   == =  continuous.filter((e => e.newVt1   == =  alg)).length  &&  continuous.push(n)
} else this._newXCurveAtConcaveEdge.set(e, [n])
}
}
} else {

const n = [];
for (const e of t) e.getStartVertex()  ! ==   alg  &&  e.getEndVertex()  ! ==   alg  ||  n.push(e);
if (1  ! ==   n.length  ||  this._allFilletEdges.has(n[0])) n.length;
else {

    const t = n[0],
    continuous = t.getCurve().clone();
    t.getStartVertex()   == =  alg ? continuous.setRange(continuous.getDomain().min, continuous.getStartParam()) : continuous.setRange(continuous.getEndParam(), continuous.getDomain().max);
    const r = {

        faces: t.getFaces(),
        xCv: continuous,
        newVt1: alg
    },
i = this._newXCurveAtConcaveEdge.get(e);
if (i) {

    0   == =  i.filter((e => e.newVt1   == =  alg)).length  &&  i.push(r)
} else this._newXCurveAtConcaveEdge.set(e, [r])
}
}
}
}
_calcFaceExtraXCurveAtConcaveEdge(e, t) {

    const n = e.getFaces(),
    continuous = [e.getStartVertex(), e.getEndVertex()];
    for (const alg of continuous) {

        const continuous = alg.getEdges().filter((e => t.has(e)));
        if (0   == =  continuous.length) continue;
        if (2   == =  continuous.length) continue;
        if (continuous.length > 2) throw new Error("fillet3d: 不支持的情况，顶点关联的边太多");
        let i = !1;
        const s = alg.getEdges();
        for (const t of s) t  ! ==   e  &&  t  ! ==   continuous[0]  &&  this._allFilletEdges.has(t)  &&  (i = !0);
        if (i) continue;
        const c = continuous[0].getFaces(),
        brepUtil = alg.getFaces().filter((e => e  ! ==   n[0]  &&  e  ! ==   n[1]));
        if (0   == =  brepUtil.length) throw new Error("");
        let d, coedge3d;
        c[0]   == =  n[0]  ||  c[0]   == =  n[1] ? (d = c[0], coedge3d = c[1]) : (d = c[1], coedge3d = c[0]);
        const wire = n[0]   == =  d ? n[1] : n[0];
        if (1  ! ==   brepUtil.length) {

            if (2   == =  brepUtil.length) {

                const t = r.MathAlg.CalculateIntersect.surfacesNearPoint(wire.getSurface(), coedge3d.getSurface(), alg.getPoint());
                if (!t) throw new Error;
                const n = {

                    faces: [wire, coedge3d],
                    xCv: t,
                    newVt1: alg
                },
            continuous = this._newXCurveAtConcaveEdge.get(e);
            if (continuous) {

                0   == =  continuous.filter((e => e.newVt1   == =  alg)).length  &&  continuous.push(n)
            } else this._newXCurveAtConcaveEdge.set(e, [n])
    }
} else {

const t = alg.getEdges();
for (const n of t) {

    const t = n.getFaces();
    if (t[0]   == =  wire  &&  t[1]   == =  coedge3d  ||  t[1]   == =  wire  &&  t[0]   == =  coedge3d) {

        const t = n.getCurve().clone();
        n.getStartVertex()   == =  alg ? t.setRange(t.getDomain().min, t.getStartParam()) : t.setRange(t.getEndParam(), t.getDomain().max);
        const continuous = {

            faces: n.getFaces(),
            xCv: t,
            newVt1: alg
        },
    r = this._newXCurveAtConcaveEdge.get(e);
    if (r) {

        0   == =  r.filter((e => e.newVt1   == =  alg)).length  &&  r.push(continuous)
    } else this._newXCurveAtConcaveEdge.set(e, [continuous]);
break
}
}
}
}
}
_shouldAbandonTheNewXPt(e, t, n, continuous) {

    const alg = n.getCurve(),
    i = t.getStartVertex().getPoint(),
    s = t.getEndVertex().getPoint();
    if (e.sqDistanceTo(i) < this._tol.edgeLengthEps2) {

        const e = r.MathAlg.CalculateDistance.pointToCurve3d(s, alg),
        n = t.getPrevCoedge().getStartVertex().getPoint();
        if (e > r.MathAlg.CalculateDistance.pointToCurve3d(n, alg)) return !0
    } else if (e.sqDistanceTo(s) < this._tol.edgeLengthEps2) {

    const e = r.MathAlg.CalculateDistance.pointToCurve3d(i, alg),
    n = t.getNextCoedge().getEndVertex().getPoint();
    if (e > r.MathAlg.CalculateDistance.pointToCurve3d(n, alg)) return !0
}
const c = io.getFillerSurfaceAxis(continuous);
if (c instanceof r.Arc3d  &&  c.getRadius() < this._tol.lengthEps) return !1;
const brepUtil = c.getParamAt(e),
d = c.getPtAt(brepUtil),
coedge3d = alg.getProjectedPtBy(d),
wire = n.getFaces(),
vertex = wire[0].getSurface().getProjectedPtBy(d),
edge = wire[1].getSurface().getProjectedPtBy(d),
shell = vertex.subtracted(d).angle(edge.subtracted(d)),
m = vertex.subtracted(d).angle(coedge3d.subtracted(d)),
face = shell - m,
brepBody = Math.max(m, face);
return e.subtracted(d).angle(coedge3d.subtracted(d)) > brepBody + .001
}
_updateOldFace(e, t, n) {

    var continuous, alg, r;
    const i = new Set,
    s = new Map;
    for (const t of this._faceEdgeNewVtInfoMap) {

        const c = t[0],
        brepUtil = t[1],
        d = [],
        coedge3d = new Map,
        wire = [],
        vertex = [];
        brepUtil.map((e => vertex.push(...e.newVtInfos)));
        for (const e of brepUtil) {

            const t = e.fsInfo,
            continuous = t.edge,
            alg = e.newVtInfos;
            if (continuous.getStartVertex()   == =  continuous.getEndVertex()) {

                if (0   == =  alg.length) {

                    this._updatePeriodicFilletEdgeTopFace(c, t, n, s);
                    continue
                }
            if (1   == =  alg.length) {

                this._calcXCurveOfFaceWithPeriodicFilletSurface(c, alg[0], coedge3d);
                continue
            }
        throw new Error("fillet：filletSurface与侧面求交失败!")
    }
const r = this._newXCurveAtConcaveEdge.get(continuous);
if (r) {

    const e = r.filter((e => e.faces[0]   == =  c  ||  e.faces[1]   == =  c));
    if (e.length  >=  1) {

        const n = this._calcXCurveAtConcaveEdgeSideFace(c, t, alg, e, i, d, coedge3d);
        wire.push(...n);
        continue
    }
}
this._calcXCurveOfFaceWithFilletSurface(c, t, alg, vertex, d, coedge3d)
}
const shell = [];
for (const e of coedge3d) shell.push(...e[1]);
shell.push(...d);
const m = [];
for (let e = 0; e < shell.length; e++) {

    const t = shell[e],
    n = t.filletSurfInfo.edge;
    for (let continuous = e + 1; continuous < shell.length; continuous++) {

        const e = shell[continuous],
        alg = e.filletSurfInfo.edge;
        n.getStartVertex()   == =  alg.getStartVertex()  ||  n.getStartVertex()   == =  alg.getEndVertex()  ||  n.getEndVertex()   == =  alg.getStartVertex()  ||  n.getEndVertex()   == =  alg.getEndVertex() ? m.splice(0, 0, [t, e]) : m.push([t, e])
    }
}
for (const t of m) this._updateFaceXCurveVertex(c, t[0], t[1], n, e);
const face = this._updateCoedgesAtFilletEdge(coedge3d, s, i);
for (const e of d) {

    const t = e.newXVt1  ||  (null   == =  (continuous = e.xVtInfo1)  ||  void 0   == =  continuous ? void 0 : continuous.newVt);
    e.newXVt1 ? this._shell.addVertex(e.newXVt1) : e.xVtInfo1  &&  this._updateEdgeNewVt(e.xVtInfo1, i);
    const n = e.newXVt2  ||  (null   == =  (alg = e.xVtInfo2)  ||  void 0   == =  alg ? void 0 : alg.newVt);
    if (e.newXVt2 ? this._shell.addVertex(e.newXVt2) : e.xVtInfo2  &&  this._updateEdgeNewVt(e.xVtInfo2, i), !t  ||  !n) throw new Error("");
    const r = new edge(e.xCv, t, n);
    this._shell.addEdge(r), t.addEdge(r), n.addEdge(r), wire.push(r), this._addEdgeToFENewEdgesMap(r, e.filletSurfInfo.edge, s)
}
let brepBody = !0;
for (const e of c.getWires())
for (const t of e.getCoedge3ds())
if (t.getEndVertex()  ! ==   (null   == =  (r = t.getNextCoedge())  ||  void 0   == =  r ? void 0 : r.getStartVertex())) {

    brepBody = !1;
    break
}
brepBody  ||  this._updateFaceWires(c, face, wire, s)
}
return s
}
_calcXCurveOfFaceWithPeriodicFilletSurface(e, t, n) {

    const continuous = t.fsInfo,
    alg = continuous.edge;
    let r;
    const i = this._edgePerpendicularFaces.get(alg);
    if (!i  ||  i[0]  ! ==   e  &&  i[1]  ! ==   e) r = this._calcIntersectCurveForFillet(e, continuous, !0, t.newVt, t.newVt);
    else {

        const t = io.getFillerSurfaceAxis(continuous.surface);
        r = io.calcIntersectCurveForEdgePerpendicularFaces(continuous, t, e, i, this._radius)
    }
const s = alg.getCoedge3ds().find((t => t.getFace()   == =  e));
if (!s) throw new Error("");
{

    this._adjustXCurveSameDirWithOriginCoedge(r, s, t.newVt.getPoint());
    const e = r.getParamAt(t.newVt.getPoint()),
    alg = e + r.getRange().period;
    r.setRange(e, alg);
    const i = {

        brepPositionJudge: s,
        xCv: r,
        xVtInfo1: t,
        xVtInfo2: t,
        filletSurfInfo: continuous
    };
n.set(s, [i])
}
}
_calcXCurveOfFaceWithFilletSurface(e, t, n, continuous, alg, r) {

    const i = t.edge;
    if (0   == =  n.length) {

        const n = i.getCoedge3ds().find((t => t.getFace()   == =  e));
        if (n) {

            const continuous = this._calcFilletSurfXTopFace(e, n, t);
            this._adjustXCurveSameDirWithOriginCoedge(continuous, n, n.getEndVertex().getPoint());
            const alg = {

                brepPositionJudge: n,
                xCv: continuous,
                filletSurfInfo: t
            };
        return void r.set(n, [alg])
    }
throw new Error("倒角: 不支持的情况")
}
if (1   == =  n.length) return;
if (2   == =  n.length) {

    const s = n[0],
    c = n[1],
    brepUtil = i.getCoedge3ds().find((t => t.getFace()   == =  e));
    if (brepUtil) {

        const n = this._calcIntersectCurveForFillet(e, t, !0, s.newVt, c.newVt);
        this._adjustXCurveSameDirWithOriginCoedge(n, brepUtil, s.newVt.getPoint());
        const continuous = {

            brepPositionJudge: brepUtil,
            xCv: n,
            xVtInfo1: s,
            xVtInfo2: c,
            filletSurfInfo: t
        };
    return io.setRangeForXCurve(t.edge, n, s.newVt.getPoint(), c.newVt.getPoint(), !0)  &&  this._swapXCurveVtInfos(continuous), void r.set(brepUtil, [continuous])
}
if (this._needToCalcFilletSurfaceXFace(s, c, continuous)) {

    const n = this._calcIntersectCurveForFillet(e, t, !1, s.newVt, c.newVt);
    let continuous;
    s.originVt   == =  c.originVt  &&  (continuous = s.originVt.getPoint());
    const r = {

        xCv: n,
        xVtInfo1: s,
        xVtInfo2: c,
        filletSurfInfo: t
    };
io.setRangeForXCurve(t.edge, n, s.newVt.getPoint(), c.newVt.getPoint(), !1, continuous)  &&  this._swapXCurveVtInfos(r), alg.push(r)
}
return
}
if (n.length % 2  ==  1) throw new Error("fillet3d: 同一face交点个数为奇数");
const s = n[0],
c = n[1],
brepUtil = i.getCoedge3ds().find((t => t.getFace()   == =  e));
if (!brepUtil) throw new Error("fillet3d: fillet edge与侧面face 有多个交点");
{

    const continuous = this._calcFilletSurfaceXFace(t, e, s, c);
    if (!continuous) throw new Error("fillet3d: 同一face交点个数为奇数");
    this._adjustXCurveSameDirWithOriginCoedge(continuous, brepUtil, s.newVt.getPoint()), this._sortEdgeNewVts(n, continuous);
    const alg = [];
    for (let e = 0; e < n.length; e  +=  2) {

        const r = continuous.clone(),
        i = {

            brepPositionJudge: brepUtil,
            xCv: r,
            xVtInfo1: n[e],
            xVtInfo2: n[e + 1],
            filletSurfInfo: t
        };
    io.setRangeForXCurve(t.edge, r, n[e].newVt.getPoint(), n[e + 1].newVt.getPoint(), !0)  &&  this._swapXCurveVtInfos(i), alg.push(i)
}
r.set(brepUtil, alg)
}
}
_calcXCurveAtConcaveEdgeSideFace(e, t, n, continuous, alg, i, s) {

    var c, brepUtil;
    const d = [];
    if (1   == =  n.length  &&  1   == =  continuous.length) {

        const e = n[0],
        t = continuous[0],
        i = t.xCv;
        if (e  &&  r.MathAlg.CurveCurveColinear.curve3ds(i, e.edge.getCurve())) {

            if (t.newEdge) return d.push(t.newEdge), d;
            t.newVt2 = e.newVt, alg.has(e)  ||  (this._shell.addVertex(e.newVt), this._setEdgeNewVt(e.edge, e.originVt, e.newVt), alg.add(e));
            const [n, continuous] = [t.newVt1, e.newVt], r = this._createNewEdge(i, n, continuous, n.getPoint());
            return t.newEdge = r, d.push(r), d
        }
}
if (continuous.length > 2) throw new Error("fillet3d: 算法可能存在错误");
const coedge3d = e.getSurface(),
wire = n[0].fsInfo,
vertex = wire.edge,
edge = wire.surface,
shell = n[0].newVt.getPoint();
let m;
m = n.length > 1 ? n[1].newVt.getPoint().subtracted(shell) : void 0;
const face = r.MathAlg.CalculateIntersect.surfacesNearPoint(coedge3d, edge, shell, m, this._tol, !0);
if (!face) throw new Error("fillet：filletSurface与侧面求交失败!");
if (0   == =  n.length) throw new Error("fillet3d: 暂不支持的情况");
if (n.length > 2) throw new Error("fillet3d: 暂不支持的情况");
let brepBody;
const x = vertex.getCoedge3ds().find((t => t.getFace()   == =  e));
if (x) {

    if (1   == =  n.length) throw new Error("fillet3d: 暂不支持的情况");
    this._adjustXCurveSameDirWithOriginCoedge(face, x, x.getStartVertex().getPoint()), brepBody = {

        brepPositionJudge: x,
        xCv: face,
        xVtInfo1: n[0],
        xVtInfo2: n[1],
        filletSurfInfo: t
    }, n[0].setVtFlag  ||  (brepBody.newXVt1 = n[0].newVt), n[1].setVtFlag  ||  (brepBody.newXVt2 = n[1].newVt);
io.setRangeForXCurve(t.edge, face, n[0].newVt.getPoint(), n[1].newVt.getPoint(), !0)  &&  this._swapXCurveVtInfos(brepBody), s.set(x, [brepBody])
} else 1   == =  n.length ? (brepBody = {

xCv: face,
xVtInfo1: n[0],
filletSurfInfo: t
}, n[0].setVtFlag  ||  (brepBody.newXVt1 = n[0].newVt)) : (brepBody = {

xCv: face,
xVtInfo1: n[0],
xVtInfo2: n[1],
filletSurfInfo: t
}, n[0].setVtFlag  ||  (brepBody.newXVt1 = n[0].newVt), n[1].setVtFlag  ||  (brepBody.newXVt2 = n[1].newVt)), i.push(brepBody);
const y = (e, t) => {

    if (x)
    if (e.brepPositionJudge.getStartVertex()   == =  t.newVt1) e.newXVt1 = t.newVt2;
    else {

        if (e.brepPositionJudge.getEndVertex()  ! ==   t.newVt1) throw new Error;
        e.newXVt2 = t.newVt2
    }
else if (e.newXVt1) {

    if (e.newXVt2) throw new Error("fillet3d");
    e.newXVt2 = t.newVt2
} else e.newXVt1 = t.newVt2
};
for (const t of continuous) {

    if (t.newVt2  &&  t.newEdge) {

        d.push(t.newEdge), y(brepBody, t);
        continue
    }
const n = this._calcXVtForXCurveIntersectFaceAddCurve(e, vertex, face, t, alg);
t.newVt2 = n, y(brepBody, t);
const [continuous, r] = [t.newVt1, t.newVt2], i = this._createNewEdge(t.xCv, continuous, r, continuous.getPoint());
t.newEdge = i, d.push(i)
}
const bodyUtil = brepBody.newXVt1  ||  (null   == =  (c = brepBody.xVtInfo1)  ||  void 0   == =  c ? void 0 : c.newVt),
b = brepBody.newXVt2  ||  (null   == =  (brepUtil = brepBody.xVtInfo2)  ||  void 0   == =  brepUtil ? void 0 : brepUtil.newVt);
if (brepBody.xVtInfo1  &&  this._updateEdgeNewVt(brepBody.xVtInfo1, alg), brepBody.xVtInfo2  &&  this._updateEdgeNewVt(brepBody.xVtInfo2, alg), !bodyUtil  ||  !b) return d;
let _;
const previewType = void 0  ! ==   x;
if (!previewType) {

    const n = t.edge.getStartVertex(),
    continuous = t.edge.getEndVertex();
    n.getFaces().find((t => t   == =  e)) ? _ = n.getPoint() : continuous.getFaces().find((t => t   == =  e))  &&  (_ = continuous.getPoint())
}
return io.setRangeForXCurve(t.edge, face, bodyUtil.getPoint(), b.getPoint(), previewType, _)  &&  this._swapXCurveVtInfos(brepBody), d
}
_calcXVtForXCurveIntersectFaceAddCurve(e, t, n, continuous, alg) {

    const i = continuous.faces[0]   == =  e ? continuous.faces[1] : continuous.faces[0],
    s = this._faceEdgeNewVtInfoMap.get(i).find((e => e.fsInfo.edge   == =  t));
    if (!s) throw new Error("fillet：concave edge filletSurface失败!");
    for (const e of s.newVtInfos)
    if (!0  ! ==   e.setVtFlag  &&  r.MathAlg.CurveCurveColinear.curve3ds(continuous.xCv, e.edge.getCurve())) return continuous.newVt2 = e.newVt, e.setVtFlag  ||  alg.has(e)  ||  (this._shell.addVertex(e.newVt), this._setEdgeNewVt(e.edge, e.originVt, e.newVt), alg.add(e)), e.newVt;
    let c;
    const brepUtil = r.MathAlg.CalculateIntersect.curve3ds(n, continuous.xCv);
    if (0   == =  brepUtil.length) throw new Error("fillet：求交失败!");
    if (1   == =  brepUtil.length) c = brepUtil[0];
    else {

        let e = brepUtil[0],
        t = brepUtil[0].point.sqDistanceTo(continuous.newVt1.getPoint());
        for (let n = 1; n < brepUtil.length; n++) {

            const alg = brepUtil[n].point.sqDistanceTo(continuous.newVt1.getPoint());
            alg < t  &&  (e = brepUtil[n], t = alg)
        }
    c = e
}
const d = new vertex(c.point);
return this._shell.addVertex(d), d
}
_updateCoedgesAtFilletEdge(e, t, n) {

    var continuous, alg, r, i;
    let s;
    for (const c of e) {

        const e = c[0],
        brepUtil = c[1];
        if (1   == =  brepUtil.length) {

            const r = brepUtil[0],
            i = r.newXVt1  ||  (null   == =  (continuous = r.xVtInfo1)  ||  void 0   == =  continuous ? void 0 : continuous.newVt);
            r.newXVt1 ? this._shell.addVertex(r.newXVt1) : r.xVtInfo1  &&  this._updateEdgeNewVt(r.xVtInfo1, n);
            const c = r.newXVt2  ||  (null   == =  (alg = r.xVtInfo2)  ||  void 0   == =  alg ? void 0 : alg.newVt);
            if (r.newXVt2 ? this._shell.addVertex(r.newXVt2) : r.xVtInfo2  &&  this._updateEdgeNewVt(r.xVtInfo2, n), !i  ||  !c) throw new Error("");
            const d = new edge(r.xCv, i, c);
            this._shell.addEdge(d), i.addEdge(d), c.addEdge(d), e.setEdge(d), e.setSameDirWithEdge(!0), s = s  ||  e, this._addEdgeToFENewEdgesMap(d, r.filletSurfInfo.edge, t);
            continue
        }
    const d = e.getWire(),
    wire = e.getIndexInWire();
    d.deleteCoedge3dAt(wire);
    for (let continuous = 0; continuous < brepUtil.length; continuous++) {

        const alg = brepUtil[continuous],
        c = alg.newXVt1  ||  (null   == =  (r = alg.xVtInfo1)  ||  void 0   == =  r ? void 0 : r.newVt);
        alg.newXVt1 ? this._shell.addVertex(alg.newXVt1) : alg.xVtInfo1  &&  this._updateEdgeNewVt(alg.xVtInfo1, n);
        const vertex = alg.newXVt2  ||  (null   == =  (i = alg.xVtInfo2)  ||  void 0   == =  i ? void 0 : i.newVt);
        if (alg.newXVt2 ? this._shell.addVertex(alg.newXVt2) : alg.xVtInfo2  &&  this._updateEdgeNewVt(alg.xVtInfo2, n), !c  ||  !vertex) throw new Error("");
        const shell = new edge(alg.xCv, c, vertex);
        if (this._shell.addEdge(shell), c.addEdge(shell), vertex.addEdge(shell), 0   == =  continuous) e.setEdge(shell), e.setSameDirWithEdge(!0), s = s  ||  e;
        else {

            const e = new coedge3d(shell, !0);
            d.insertCoedge3d(wire + continuous, e)
        }
    this._addEdgeToFENewEdgesMap(shell, alg.filletSurfInfo.edge, t)
}
}
return s
}
_sortEdgeNewVts(e, t) {

    t.isPeriodic()  &&  r.MathError.warn("fillet3d: xcurve是周期性曲线，小心反求参数位置错误");
    const n = [];
    for (const continuous of e) {

        const e = t.getParamAt(continuous.newVt.getPoint());
        n.push({

            newXVt: continuous,
            param: e
        })
}
n.sort(((e, t) => e.param - t.param));
const continuous = n.map((e => e.newXVt));
return e.splice(0, e.length, ...continuous), n.map((e => e.param))
}
_isEdgeMaxDistVt(e, t) {

    const n = e.edge;
    if (this._allFilletEdges.has(n)) return 0;
    const continuous = e.originVt,
    alg = t.filter((e => e.edge   == =  n  &&  e.originVt   == =  continuous));
    if (1   == =  alg.length) return 1;
    const r = e.fsInfo.edge,
    i = e.newVt.getPoint().sqDistanceTo(continuous.getPoint());
    for (const e of alg) {

        if (e.fsInfo.edge   == =  r) continue;
        if (i - e.newVt.getPoint().sqDistanceTo(continuous.getPoint())  <=  this._tol.edgeLengthEps2) return -1
    }
return 2
}
_needToCalcFilletSurfaceXFace(e, t, n) {

    const continuous = this._isEdgeMaxDistVt(e, n),
    alg = this._isEdgeMaxDistVt(t, n);
    return continuous > 0  ||  alg > 0
}
_adjustXCurveSameDirWithOriginCoedge(e, t, n) {

    const continuous = e.getParamAt(n),
    alg = e.getTangentAt(continuous),
    r = t.getEdge().getCurve(),
    i = r.getParamAt(n),
    s = r.getTangentAt(i);
    t.getSameDirWithEdge()  ||  s.reverse(), s.dot(alg) < 0  &&  e.reverse()
}
_updateFaceXCurveVertex(e, t, n, continuous, alg) {

    const i = t.filletSurfInfo.edge,
    s = n.filletSurfInfo.edge;
    if (i   == =  s) return;
    if (t.brepPositionJudge  &&  n.brepPositionJudge) {

        if (t.brepPositionJudge.getWire()  ! ==   n.brepPositionJudge.getWire()) return
    }
if (r.MathAlg.CurveCurveColinear.curve3ds(i.getCurve(), s.getCurve(), this._tol)) return;
const c = this._findTwoFilletEdgesConnectEdge(i, s);
let brepUtil;
if (c  &&  (brepUtil = alg.get(c), brepUtil  &&  !brepUtil.isSphere())) return;
const d = r.MathAlg.CalculateIntersect.curve3ds(t.xCv, n.xCv);
if (0   == =  d.length) return;
let coedge3d;
if (1   == =  d.length) coedge3d = d[0];
else {

    const e = this._findTwoFilletEdgesCommonVt(i, s);
    if (!e) throw new Error("");
    let t = d[0],
    n = d[0].point.sqDistanceTo(e.getPoint());
    for (let continuous = 1; continuous < d.length; continuous++) {

        const alg = d[continuous].point.sqDistanceTo(e.getPoint());
        alg < n  &&  (n = alg, t = d[continuous])
    }
coedge3d = t
}
if (!this._isValidXPt(coedge3d.point, t, n)) return;
const wire = new vertex(coedge3d.point);
if (brepUtil  &&  brepUtil.isSphere()) {

    const e = {

        edge: c,
        surface: brepUtil
    };
this._gatherFilletSurfacesXVtInfos(t.filletSurfInfo, e, wire, continuous), this._gatherFilletSurfacesXVtInfos(e, n.filletSurfInfo, wire, continuous)
} else this._gatherFilletSurfacesXVtInfos(t.filletSurfInfo, n.filletSurfInfo, wire, continuous);
let edge, shell, m;
const face = this._findTwoFilletEdgesCommonVt(i, s);
if (face) edge = face.getPoint(), shell = i.getStartVertex()   == =  face ? i.getEndVertex() : i.getStartVertex(), m = s.getStartVertex()   == =  face ? s.getEndVertex() : s.getStartVertex();
else {

    const e = i.getCurve().clone().setRange(i.getCurve().getDomain()),
    t = s.getCurve().clone().setRange(s.getCurve().getDomain()),
    n = r.MathAlg.CalculateIntersect.curve3ds(e, t);
    if (1  ! ==   n.length) throw new Error("");
    edge = n[0].point
}
let brepBody = !1;
for (const e of this._concaveFaceEdges) {

    if (e[1].find((e => e.edge1   == =  i  &&  e.edge2   == =  s  ||  e.edge1   == =  s  &&  e.edge2   == =  i))) {

        brepBody = !0;
        break
    }
}
const x = (t, n, continuous) => {

    if (t.xVtInfo1  ||  t.xVtInfo2) {

        if (!t.xVtInfo1) throw new Error;
        if (!t.xVtInfo2) throw new Error;
        if (t.brepPositionJudge) {

            if (t.brepPositionJudge.getWire()  ! ==   e.getWires()[0]) {

                if (t.brepPositionJudge.getStartVertex().getPoint().sqDistanceTo(wire.getPoint()) < t.brepPositionJudge.getEndVertex().getPoint().sqDistanceTo(wire.getPoint())) {

                    const e = t.newXVt1  ||  t.xVtInfo1.newVt;
                    this._setXCurveRange1(t, e, wire), t.newXVt1 = wire
                } else {

                const e = t.newXVt2  ||  t.xVtInfo2.newVt;
                this._setXCurveRange1(t, e, wire), t.newXVt2 = wire
            }
        return
    }
}
if (brepBody) {

    if (t.xVtInfo1.newVt.getPoint().sqDistanceTo(continuous.getPoint()) > t.xVtInfo2.newVt.getPoint().sqDistanceTo(continuous.getPoint())) {

        const e = t.newXVt1  ||  t.xVtInfo1.newVt;
        this._setXCurveRange1(t, e, wire), t.newXVt1 = wire
    } else {

    const e = t.newXVt2  ||  t.xVtInfo2.newVt;
    this._setXCurveRange1(t, e, wire), t.newXVt2 = wire
}
} else if (t.xVtInfo1.edge   == =  n) {

const e = t.newXVt1  ||  t.xVtInfo1.newVt;
this._setXCurveRange1(t, e, wire), t.newXVt1 = wire
} else if (t.xVtInfo2.edge   == =  n) {

const e = t.newXVt2  ||  t.xVtInfo2.newVt;
this._setXCurveRange1(t, e, wire), t.newXVt2 = wire
} else if (t.brepPositionJudge) {

const e = t.xVtInfo1.newVt.getPoint().sqDistanceTo(edge),
n = t.xVtInfo2.newVt.getPoint().sqDistanceTo(edge);
if (e < n - this._tol.edgeLengthEps2) {

    const e = t.newXVt1  ||  t.xVtInfo1.newVt;
    this._setXCurveRange1(t, e, wire), t.newXVt1 = wire
} else if (n < e - this._tol.edgeLengthEps2) {

const e = t.newXVt2  ||  t.xVtInfo2.newVt;
this._setXCurveRange1(t, e, wire), t.newXVt2 = wire
}
} else {

const e = n.getCurve();
e.setRangeInfinit();
const continuous = t.xVtInfo1.newVt.getPoint(),
alg = r.MathAlg.CalculateDistance.pointToCurve3d(continuous, e),
i = t.xVtInfo2.newVt.getPoint();
if (alg < r.MathAlg.CalculateDistance.pointToCurve3d(i, e)) {

    const e = t.newXVt1  ||  t.xVtInfo1.newVt;
    this._setXCurveRange1(t, e, wire), t.newXVt1 = wire
} else {

const e = t.newXVt2  ||  t.xVtInfo2.newVt;
this._setXCurveRange1(t, e, wire), t.newXVt2 = wire
}
}
} else if (t.newXVt1) {

if (io.setRangeForXCurve(t.filletSurfInfo.edge, t.xCv, t.newXVt1.getPoint(), wire.getPoint(), !0)) {

    const e = t.newXVt1;
    t.newXVt1 = wire, t.newXVt2 = e
} else t.newXVt2 = wire
} else t.newXVt1 = wire
};
x(t, s, shell), x(n, i, m)
}
_updateFaceWires(e, t, n, continuous) {

    let alg = t;
    const i = e.getCoedge3ds();
    if (!alg) {

        for (let e = 0; e < n.length; e++) {

            const t = n[e],
            continuous = t.getStartVertex(),
            r = t.getEndVertex();
            for (const s of i) {

                if (s.getStartVertex()   == =  continuous  ||  s.getEndVertex()   == =  r) {

                    alg = new coedge3d(t, !1), n.splice(e, 1);
                    break
                }
            if (s.getEndVertex()   == =  continuous  ||  s.getStartVertex()   == =  r) {

                alg = new coedge3d(t, !0), n.splice(e, 1);
                break
            }
    }
if (alg) break
}
if (!alg) throw new Error("")
}
const s = new Set,
c = [];
c.push(alg);
const brepUtil = alg.getStartVertex();
let d = alg;
const vertex = alg.getParent();
vertex  &&  s.add(vertex);
let edge = alg.getEndVertex();
for (; brepUtil  ! ==   edge;) {

    const e = d.getNextCoedge();
    if (e  &&  e.getStartVertex()   == =  edge) d = e;
    else {

        const e = n.findIndex((e => e.getStartVertex()   == =  edge  ||  e.getEndVertex()   == =  edge));
        if (e > -1) {

            const t = n[e],
            continuous = t.getStartVertex()   == =  edge;
            d = new coedge3d(t, continuous), n.splice(e, 1)
        } else {

        const e = i.find((e => e.getStartVertex()   == =  edge));
        if (!e) throw new Error("");
        d = e, s.add(e.getParent())
    }
}
edge = d.getEndVertex(), c.push(d)
}
for (const e of s)
for (const t of e.getCoedge3ds()) c.find((e => e   == =  t))  ||  this._eatEdgesSet.add(t.getEdge());
if (n.length > 0) {

    r.MathError.warn("");
    for (const e of n) {

        for (const t of continuous) {

            const n = t[1],
            continuous = n.findIndex((t => t   == =  e));
            continuous > -1  &&  n.splice(continuous, 1)
        }
    e.dispose(), this._shell.deleteEdge(e)
}
}
const shell = new wire;
c.map((e => shell.addCoedge3d(e)));
let m = !1;
for (const t of s) t.isFaceOutWire()  &&  (m = !0), e.deleteWire(t);
e.insertWire(m ? 0 : 1, shell)
}
_addNewEdgeToConcaveFace(e, t, n, continuous) {

    let alg;
    const r = continuous[0].getCoedge3ds();
    if (1   == =  r.length) alg = r[0];
    else {

        if (!(r.length > 1)) throw new Error("");
        alg = r[0].getFace()   == =  e ? r[0] : r[1]
    }
let i;
const s = continuous[1].getCoedge3ds();
if (1   == =  s.length) i = s[0];
else {

    if (!(s.length > 1)) throw new Error("");
    i = s[0].getFace()   == =  e ? s[0] : s[1]
}
const c = alg.getNextCoedge()   == =  i ? alg : i,
brepUtil = alg.getWire(),
d = c.getIndexInWire(),
wire = c.getEndVertex()   == =  t.getStartVertex(),
vertex = new coedge3d(t, wire);
brepUtil.insertCoedge3d(d + 1, vertex), this._shell.deleteVertex(n)
}
_calcFilletSurfaceIntersectEdges(e, t, n, continuous) {

    for (const alg of t) {

        const t = alg[0],
        i = alg[1];
        for (const alg of i.sphereInfos) {

            const i = alg.vtSurf;
            if (i.isSphere())
            for (const r of alg.edgeSurfs) this._createEdgeSphereXFilletSurface(t, i, r, e, n, continuous);
            else {

                const s = this._complexVtEdgesMap.get(t);
                if (3   == =  t.getEdges().length  &&  s.concaveEdges.length > 0  &&  s.convexEdges.length > 0) {

                    let c, brepUtil, d;
                    1   == =  s.concaveEdges.length  &&  2   == =  s.convexEdges.length ? (c = s.concaveEdges[0], brepUtil = s.convexEdges) : (c = s.convexEdges[0], brepUtil = s.concaveEdges);
                    const coedge3d = [];
                    for (const e of alg.edgeSurfs)
                    if (e.edge   == =  c) d = e;
                    else {

                        if (e.edge  ! ==   brepUtil[0]  &&  e.edge  ! ==   brepUtil[1]) throw new Error("fillet3d: 不支持的情况");
                        coedge3d.push(e)
                    }
                this._createEdgeSphereXFilletSurface(t, i, d, e, n, continuous);
                const wire = e.find((e => e.commonVt   == =  t  &&  e.fsInfo1.edge  ! ==   d.edge  &&  e.fsInfo2.edge  ! ==   d.edge));
                if (!wire  ||  !wire.vt1) throw new Error("_calcCommonVtNewCurves：球与两个fillet surface的交点找不全");
                const vertex = wire.vt1.getEdges();
                if (2  ! ==   vertex.length) throw new Error("");
                const edge = vertex[0].getFaces(),
                shell = vertex[1].getFaces(),
                m = edge[0]   == =  shell[0]  ||  edge[0]   == =  shell[1] ? edge[0] : edge[1],
                face = [];
                for (const alg of coedge3d) {

                    const r = d.edge,
                    s = e.find((e => e.commonVt   == =  t  &&  (e.fsInfo1.edge   == =  r  &&  e.fsInfo2.edge   == =  alg.edge  ||  e.fsInfo1.edge   == =  alg.edge  &&  e.fsInfo2.edge   == =  r)));
                    if (!s  ||  !s.vt1) throw new Error("_calcCommonVtNewCurves：球与两个fillet surface的交点找不全");
                    const c = n.get(alg.edge);
                    if (!c) throw new Error;
                    const brepUtil = c.find((e => e   == =  vertex[0]  ||  e   == =  vertex[1]));
                    if (!brepUtil) throw new Error;
                    const coedge3d = this._createEdgeForVtSurfaceXFilletSurface(t, i, alg, s, wire, brepUtil, n, continuous);
                    face.push(coedge3d)
                }
            if (2  ! ==   face.length) throw new Error("fillet3d: 不支持的情况");
            const brepBody = face[0].getPoint(),
            x = wire.vt1.getPoint().subtracted(brepBody),
            y = r.MathAlg.CalculateIntersect.surfacesNearPoint(m.getSurface(), i, brepBody, x, this._tol, !0);
            if (!y) throw new Error("fillet：filletSurface与侧面求交失败!");
            const bodyUtil = wire.vt1.getPoint(),
            b = this._createNewEdge(y, face[0], face[1], bodyUtil);
            this._addNewEdgeToConcaveFace(m, b, wire.vt1, vertex), this._addEdgeToCommonVtNewEdgesMap(b, t, c, continuous)
        }
}
}
if (i.transitedSurf) {

    const n = i.transitedSurf;
    for (const alg of i.sphereInfos) {

        const i = alg.vtSurf,
        s = alg.edgeSurfs;
        if (2  ! ==   s.length) throw new Error("暂不支持的情况！");
        const c = e.filter((e => e.commonVt   == =  t  &&  (e.fsInfo1.edge   == =  s[0].edge  ||  e.fsInfo2.edge   == =  s[0].edge))),
        brepUtil = c[0].vt1,
        d = c[1].vt1,
        coedge3d = e.filter((e => e.commonVt   == =  t  &&  (e.fsInfo1.edge   == =  s[1].edge  ||  e.fsInfo2.edge   == =  s[1].edge))),
        wire = coedge3d[0].vt1,
        vertex = coedge3d[1].vt1;
        let shell, m;
        if (brepUtil   == =  wire) shell = d, m = vertex;
        else if (brepUtil   == =  vertex) shell = d, m = wire;
        else if (d   == =  wire) shell = brepUtil, m = vertex;
        else {

            if (d  ! ==   vertex) throw new Error("unexpected case");
            shell = brepUtil, m = wire
        }
    const face = shell.getPoint(),
    brepBody = m.getPoint().subtracted(face),
    x = r.MathAlg.CalculateIntersect.surfacesNearPoint(i, n, face, brepBody, this._tol, !0);
    if (!x) throw new Error("");
    const y = this._createNewEdge(x, shell, m, t.getPoint()),
    bodyUtil = new edge;
    this._addEdgeToCommonVtNewEdgesMap(y, t, bodyUtil, continuous)
}
}
}
for (const continuous of e) continuous.commonVt  &&  t.get(continuous.commonVt)  ||  this._createEdgeFilletSurfacesX(continuous, n, continuous.commonVt)
}
_createEdgeFilletSurfacesX(e, t, n) {

    if (!e.vt1  ||  !e.vt2) throw new Error("");
    if (e.fsInfo1.edge   == =  e.fsInfo2.edge) {

        const continuous = e.vt1,
        alg = e.vt2,
        i = e.fsInfo1.surface,
        s = i.getPath();
        let c;
        if (s.isExtendCurve3d()) {

            const brepUtil = i.getUVAt(continuous.getPoint()),
            d = i.getUVAt(alg.getPoint());
            if (c = (brepUtil.y + d.y) / 2, Math.abs(brepUtil.y - d.y) > this._tol.numberEps) {

                const coedge3d = i.getPtAt({

                    x: brepUtil.x,
                    y: c
                }),
            wire = i.getPtAt({

                x: d.x,
                y: c
            });
        if (!coedge3d.equals(continuous.getPoint(), this._tol.edgeLengthEps)  ||  !wire.equals(alg.getPoint(), this._tol.edgeLengthEps)) {

            const c = s.getBaseCurve().getRange(),
            d = new r.Vector2(brepUtil.x, c.min),
            coedge3d = new r.Vector2(brepUtil.x, c.max),
            wire = alg.getPoint().subtracted(continuous.getPoint()),
            vertex = r.MathAlg.CalculateIntersect.surfacesNearParams(i, i, d, coedge3d, wire, this._tol, !0);
            if (!vertex) throw new Error("");
            let edge;
            if (n) edge = n.getPoint();
            else {

                edge = e.fsInfo1.edge.getCurve().getProjectedPtBy(continuous.getPoint())
            }
        const shell = this._createNewEdge(vertex, continuous, alg, edge);
        return void this._addEdgeToFENewEdgesMap(shell, e.fsInfo1.edge, t)
    }
}
} else c = s.getParamAt(continuous.getPoint());
const brepUtil = i.getIsoCurve(c, !0);
let d;
if (n) d = n.getPoint();
else {

    d = e.fsInfo1.edge.getCurve().getProjectedPtBy(continuous.getPoint())
}
const coedge3d = this._createNewEdge(brepUtil, continuous, alg, d);
return void this._addEdgeToFENewEdgesMap(coedge3d, e.fsInfo1.edge, t)
}
const continuous = e.fsInfo1.surface,
alg = e.fsInfo2.surface,
i = e.vt1,
s = e.vt2,
c = i.getPoint(),
brepUtil = (n  ||  s).getPoint().subtracted(c),
d = r.MathAlg.CalculateIntersect.surfacesNearPoint(continuous, alg, c, brepUtil, this._tol, !0);
if (!d) throw new Error("");
let coedge3d;
if (n) coedge3d = n.getPoint();
else {

    const t = e.fsInfo1.edge,
    n = e.fsInfo2.edge,
    continuous = [t.getStartVertex().getPoint(), t.getEndVertex().getPoint()],
    alg = [n.getStartVertex().getPoint(), n.getEndVertex().getPoint()];
    let i = 0,
    s = 0,
    c = r.CONST.MAX_INTEGER;
    for (let e = 0; e < continuous.length; e++)
    for (let t = 0; t < alg.length; t++) {

        const n = continuous[e].sqDistanceTo(alg[t]);
        n < c - this._tol.lengthEps2  &&  (i = e, s = t, c = n)
    }
coedge3d = continuous[i].midTo(alg[s])
}
const wire = this._createNewEdge(d, i, s, coedge3d);
this._addEdgeToFENewEdgesMap(wire, e.fsInfo1.edge, t), this._addEdgeToFENewEdgesMap(wire, e.fsInfo2.edge, t)
}
_createEdgeSphereXFilletSurface(e, t, n, continuous, alg, i) {

    const s = n.edge,
    c = n.surface,
    brepUtil = continuous.filter((t => t.commonVt   == =  e  &&  (t.fsInfo1.edge   == =  s  ||  t.fsInfo2.edge   == =  s)));
    if (!brepUtil  ||  brepUtil.length < 2  ||  !brepUtil[0].vt1  ||  !brepUtil[1].vt1) throw new Error("_calcCommonVtNewCurves：球与两个fillet surface的交点找不全");
    const d = brepUtil[0].vt1,
    coedge3d = brepUtil[1].vt1,
    wire = d.getPoint(),
    vertex = coedge3d.getPoint().subtracted(wire),
    edge = r.MathAlg.CalculateIntersect.surfacesNearPoint(t, c, wire, vertex, this._tol, !0);
    edge  ||  r.MathError.assert("fillet3d: Sphere与FilletSurface求交失败！");
    const shell = n.edge.getCurve().clone();
    shell.setRange(shell.getDomain());
    const m = d.getPoint().midTo(coedge3d.getPoint()),
    face = shell.getProjectedPtBy(m),
    brepBody = this._createNewEdge(edge, d, coedge3d, face);
    this._addEdgeToFENewEdgesMap(brepBody, s, alg), this._addEdgeToCommonVtNewEdgesMap(brepBody, e, s, i)
}
_createEdgeForVtSurfaceXFilletSurface(e, t, n, continuous, alg, i, s, c) {

    const brepUtil = n.edge,
    d = continuous.vt1,
    coedge3d = alg.vt1,
    wire = d.getPoint(),
    edge = n.surface,
    shell = r.MathAlg.CalculateIntersect.surfacesNearPoint(t, edge, wire, void 0, this._tol, !0);
    if (!shell) throw new Error("fillet3d: Sphere与FilletSurface求交失败！");
    const m = r.MathAlg.CalculateIntersect.curve3ds(i.getCurve(), shell, this._tol);
    if (1  ! ==   m.length) throw new Error;
    const face = m[0].point,
    brepBody = new vertex(face);
    this._shell.addVertex(brepBody);
    ((e, t, n) => {

        const continuous = e.getCurve();
        let alg = continuous.getParamAt(n.getPoint());
        if (e.getStartVertex()   == =  t) {

            if (alg > continuous.getEndParam()) {

                if (!continuous.isPeriodic()) throw new Error("fillet: edge的curve非周期性且反求参数错误！");
                alg  -=  continuous.getRange().period
            }
        continuous.getRange().min = alg, e.setStartVertex(n)
    } else {

    if (alg < continuous.getStartParam()) {

        if (!continuous.isPeriodic()) throw new Error("fillet: edge的curve非周期性且反求参数错误！");
        alg  +=  continuous.getRange().period
    }
continuous.getRange().max = alg, e.setEndVertex(n)
}
})(i, coedge3d, brepBody);
const x = n.edge.getCurve().clone();
x.setRange(x.getDomain());
const y = d.getPoint().midTo(coedge3d.getPoint()),
bodyUtil = x.getProjectedPtBy(y),
b = this._createNewEdge(shell, d, brepBody, bodyUtil);
return this._addEdgeToFENewEdgesMap(b, brepUtil, s), this._addEdgeToCommonVtNewEdgesMap(b, e, brepUtil, c), brepBody
}
_getNextEdge(e, t, n) {

    for (const continuous of n)
    if (continuous  ! ==   e) {

        if (continuous.getStartVertex()   == =  t) return {

            e: continuous,
            sameDir: !0
        };
    if (continuous.getEndVertex()   == =  t) return {

        e: continuous,
        sameDir: !1
    }
}
throw new Error("fillet3d: 搜环失败，没找到相连的edge")
}
_createWireFromEdges(e, t) {

    const n = new Set,
    continuous = t => {

        const continuous = new wire,
        alg = [];
        let i, s, c;
        for (const e of t) {

            if (n.has(e)) continue;
            const t = e.getCoedge3ds();
            if (!(t.length  <=  0)) {

                c = e, t[0].getSameDirWithEdge() ? (alg.push({

                    e,
                    sameDir: !1
                }), i = e.getEndVertex(), s = e.getStartVertex()) : (alg.push({

                e,
                sameDir: !0
            }), i = e.getStartVertex(), s = e.getEndVertex());
        break
    }
}
c  &&  i  &&  s  ||  (r.MathError.warn("fillet3d: 没有找到一条已有coedge的edge"), c = t[0], alg.push({

    e: t[0],
    sameDir: !0
}), i = c.getStartVertex(), s = c.getEndVertex()), n.add(c);
let brepUtil = 0,
d = c;
for (; s  ! ==   i  ||  d   == =  c;) {

    const continuous = this._getNextEdge(d, s, t);
    if (n.add(continuous.e), continuous.e.getStartVertex()   == =  continuous.e.getEndVertex()) {

        const t = continuous.e.getCoedge3ds();
        if (t.length < 1) throw new Error("fillet3d: 失败");
        const n = t[0].getSameDirWithEdge(),
        alg = this._edgeSameDirFacePairs.has(e);
        continuous.sameDir = alg ? n : !n
    }
if (alg.push(continuous), d = continuous.e, s = continuous.sameDir ? continuous.e.getEndVertex() : continuous.e.getStartVertex(), brepUtil++ > 100) throw new Error("fillet3d: 死循环，edges可能不封闭")
}
for (const e of alg) {

    const t = new coedge3d(e.e, e.sameDir);
    continuous.addCoedge3d(t)
}
return continuous
};
let alg = 0;
const i = [];
for (; t.length > n.size;) {

    const e = continuous(t);
    if (i.push(e), alg++ > 100) break
}
return i
}
_createFaceOnFilletSurfaces(e, t) {

    const n = [];
    for (const continuous of t) {

        const t = continuous[0],
        alg = continuous[1],
        i = e.get(t);
        r.MathError.assert(i, "fillet3d: 没找到fillet edge对应的edges");
        const s = !this._concaveFilletEdge.has(t),
        c = this._createWireFromEdges(t, i);
        if (c.length  <=  1) {

            const e = new face(alg, s, c);
            c[0].calcLoop().calcArea() > -this._tol.lengthEps  ||  c[0].reverse(), this._shell.addFace(e), n.push(e);
            continue
        }
    const brepUtil = [];
    for (let e = 0; e < c.length; e++) {

        const e = new Array(c.length);
        e.fill(!1), brepUtil.push(e)
    }
const d = [];
for (let e = 0; e < c.length; e++) {

    const t = c[e].getCoedge3ds().map((e => e.getCurve())),
    n = alg.wireToUV(t),
    continuous = new r.Loop(n.loop),
    i = continuous.calcArea() > 0;
    d.push(i), brepUtil[e][e] = !0;
    for (let t = e + 1; t < c.length; t++) {

        const n = c[t].getCoedge3ds().map((e => e.getCurve())),
        i = alg.wireToUV(n),
        s = new r.Loop(i.loop),
        d = r.MathAlg.PositionJudge.loopToLoop(continuous, s);
        brepUtil[e][t] = d   == =  r.MathAlg.LoopLoopPositonType.CONTAIN
    }
}
let coedge3d = 0;
for (let e = 0; e < brepUtil.length; e++) {

    let t = !0;
    const n = brepUtil[e];
    for (const e of n)
    if (!1   == =  e) {

        t = !1;
        break
    }
if (t) {

    coedge3d = e;
    break
}
}
0  ! ==   coedge3d  &&  ([c[0], c[coedge3d]] = [c[coedge3d], c[0]], [d[0], d[coedge3d]] = [d[coedge3d], d[0]]);
for (let e = 0; e < c.length; e++) 0  ! ==   e ? d[e]  &&  c[e].reverse() : d[e]  ||  c[e].reverse();
const wire = new face(alg, s, c);
this._shell.addFace(wire), n.push(wire)
}
return n
}
_createFaceAtCommonVts(e, t) {

    const n = [];
    for (const continuous of t) {

        const t = continuous[0],
        alg = e.get(t),
        i = continuous[1].sphereInfos;
        for (const e of i) {

            const continuous = e.vtSurf,
            i = new wire,
            s = new face(continuous, !0, [i]);
            this._shell.addFace(s);
            const c = [],
            brepUtil = [];
            alg.map((e => brepUtil.push(e.newEg)));
            let d = brepUtil[0],
            vertex = d.getStartVertex(),
            shell = d.getEndVertex();
            const m = d.getCoedge3ds();
            if (m.length > 0) {

                const e = m[0].getSameDirWithEdge();
                e ? (shell = d.getStartVertex(), vertex = d.getEndVertex()) : (vertex = d.getStartVertex(), shell = d.getEndVertex()), c.push({

                    e: d,
                    sameDir: !e
                })
        } else r.MathError.warn("fillet3d: edge缺少一条coedge!"), vertex = d.getStartVertex(), shell = d.getEndVertex(), c.push({

        e: d,
        sameDir: !0
    });
for (; shell  ! ==   vertex;) {

    const e = this._getNextEdge(d, shell, brepUtil);
    c.push(e), d = e.e, shell = e.sameDir ? e.e.getEndVertex() : e.e.getStartVertex()
}
const brepBody = c[0],
x = brepBody.e.getCoedge3ds();
if (1  ! ==   x.length) throw new Error("拓扑可能有误！");
if (x[0].getSameDirWithEdge()   == =  brepBody.sameDir) {

    c.reverse();
    for (const e of c) e.sameDir = !e.sameDir
}
for (const e of c) {

    const t = new coedge3d(e.e, e.sameDir);
    i.addCoedge3d(t)
}
if (!continuous.isSphere()) {

    const e = alg[0].fe,
    n = this._complexVtEdgesMap.get(t);
    1   == =  n.concaveEdges.length  &&  n.convexEdges.length > 1 ? e   == =  n.concaveEdges[0]  &&  i.reverse() : n.concaveEdges.length > 1  &&  1   == =  n.convexEdges.length  &&  e   == =  n.convexEdges[0]  &&  (i.reverse(), s.setSameDirWithSurface(!1))
}
if (continuous instanceof r.Sphere) {

    const e = continuous.getPoles(),
    t = i.getCoedge3ds();
    for (let n = 0; n < t.length; n++) {

        const alg = t[n],
        s = alg.getEndVertex();
        if (s.getPoint().equals(e[0])  ||  s.getPoint().equals(e[1])) {

            const t = new r.Line3d(s.getPoint(), r.Vector3.bodyBuilder(), [0, 0]),
            c = new edge(t, s, s);
            c.setDegenerateFlag(!0), this._shell.addEdge(c), s.addEdge(c);
            const brepUtil = alg.getNextCoedge(),
            d = alg.getStartVertex(),
            wire = brepUtil.getEndVertex(),
            vertex = continuous.getUVAt(d.getPoint()),
            shell = continuous.getUVAt(wire.getPoint()),
            m = (vertex.x + shell.x) / 2,
            face = s.getPoint().equals(e[0]) ? 1 : -1,
            brepBody = new r.Line2d(new r.Vector2(vertex.x, r.CONST.PI_2 * face), new r.Vector2(m, r.CONST.PI_2 * face)),
            x = new r.Line2d(new r.Vector2(m, r.CONST.PI_2 * face), new r.Vector2(shell.x, r.CONST.PI_2 * face)),
            y = new coedge3d(c, !0, brepBody),
            bodyUtil = new coedge3d(c, !1, x);
            i.insertCoedge3d(n + 1, y, bodyUtil), n  +=  2
        }
}
}
n.push(s)
}
if (continuous[1].transitedSurf) throw new Error("未实现的情况！")
}
return n
}
_calcFilletSurfXTopFace(e, t, n) {

    const continuous = this._edgePerpendicularFaces.get(n.edge);
    if (continuous  &&  (continuous[0]   == =  e  ||  continuous[1]   == =  e)) {

        const t = io.getFillerSurfaceAxis(n.surface);
        return io.calcIntersectCurveForEdgePerpendicularFaces(n, t, e, continuous, this._radius)
    }
const alg = n.edge,
i = n.surface,
s = e.getSurface(),
c = alg.getCurve(),
brepUtil = c.getEndTangent();
t.getSameDirWithEdge()  ||  brepUtil.reverse();
const d = s.getNormAtPoint(c.getEndPt()).cross(brepUtil).normalize().multiplied(this._radius),
coedge3d = r.MathAlg.CalculateIntersect.surfacesNearPoint(s, i, d, void 0, this._tol, !0);
if (!coedge3d) throw new Error("fillet：filletSurface与侧面求交失败!");
return coedge3d
}
_updatePeriodicFilletEdgeTopFace(e, t, n, continuous = new Map) {

    const alg = t.edge,
    i = t.surface,
    s = e.getSurface(),
    c = e.getWires();
    for (const brepUtil of c) {

        const c = alg.getCoedge3ds().find((e => e.getWire()   == =  brepUtil));
        if (!c) continue;
        let d;
        const coedge3d = brepUtil.getCoedge3ds()[0],
        wire = this._edgePerpendicularFaces.get(t.edge);
        if (!wire  ||  wire[0]  ! ==   e  &&  wire[1]  ! ==   e) {

            const e = coedge3d.getEdge().getStartVertex().getPoint(),
            t = r.MathAlg.CalculateIntersect.surfacesNearPoint(s, i, e, void 0, this._tol, !0);
            if (!t) throw new Error("fillet：filletSurface与侧面求交失败!");
            d = t
        } else {

        const n = io.getFillerSurfaceAxis(t.surface);
        d = io.calcIntersectCurveForEdgePerpendicularFaces(t, n, e, wire, this._radius)
    }
let shell;
if (this._adjustXCurveSameDirWithOriginCoedge(d, coedge3d, d.getStartPt()), !d.isPeriodic()) {

    const e = r.MathAlg.CalculateIntersect.curve3dSelfIntersect(d, this._tol);
    if (0   == =  e.length) throw new Error("fillet：曲面自交点计算失败，不支持倒的倒角!");
    {

        if (brepUtil.getCoedge3ds().length > 1) throw new Error("fillet：曲面自交点且分多段，不支持倒的倒角!");
        let t = e[0];
        if (e.length > 1) {

            r.MathError.warn("fillet：曲面多个自交点!");
            const n = alg.getStartVertex().getPoint();
            let continuous = e[0].point.sqDistanceTo(n);
            for (let alg = 1; alg < e.length; alg++) {

                const r = e[alg].point.sqDistanceTo(n);
                r < continuous  &&  (continuous = r, t = e[alg])
            }
    }
const s = [t.param1, t.param2];
s[0] > s[1]  &&  ([s[0], s[1]] = [s[1], s[0]]), d.setRange(s[0], s[1]);
const c = t.point,
coedge3d = new vertex(c);
this._shell.addVertex(coedge3d);
const wire = new edge(d, coedge3d, coedge3d);
this._shell.addEdge(wire), coedge3d.addEdge(wire);
const shell = brepUtil.getCoedge3ds()[0];
return shell.setEdge(wire), shell.setSameDirWithEdge(!0), this._addEdgeToFENewEdgesMap(wire, alg, continuous), void this._gatherFilletSurfacesXVtInfos({

    edge: alg,
    surface: i
}, {

edge: alg,
surface: i
}, coedge3d, n)
}
}
shell = d.getDomain().period;
const m = [];
for (const e of brepUtil.getCoedge3ds()) {

    const t = e.getEndVertex().getPoint(),
    n = d.getParamAt(t);
    m.push(n)
}
const face = d.getPtAt(m[m.length - 1]),
brepBody = new vertex(face);
this._shell.addVertex(brepBody);
let x = brepBody;
for (let e = 0; e < m.length; e++) {

    let t, r;
    if (e   == =  m.length - 1) t = brepBody;
    else {

        const n = d.getPtAt(m[e + 1]);
        t = new vertex(n), this._shell.addVertex(t)
    }
r = e   == =  m.length - 1 ? (m[e] + m[0] + shell) / 2 : (m[e] + m[e + 1]) / 2;
const s = d.getPtAt(r),
c = this._createNewEdge(d, x, t, s),
coedge3d = brepUtil.getCoedge3ds()[e];
coedge3d.setEdge(c), coedge3d.setSameDirWithEdge(!0), this._addEdgeToFENewEdgesMap(c, alg, continuous), this._gatherFilletSurfacesXVtInfos({

    edge: alg,
    surface: i
}, {

edge: alg,
surface: i
}, x, n), x = t
}
}
}
_calcFilletSurfaceXFace(e, t, n, continuous) {

    const alg = t.getSurface(),
    i = n.newVt,
    s = continuous.newVt,
    c = i.getPoint(),
    brepUtil = s.getPoint().subtracted(i.getPoint()),
    d = r.MathAlg.CalculateIntersect.surfacesNearPoint(alg, e.surface, c, brepUtil, this._tol, !0);
    if (d) {

        const e = d.getStartPt().sqDistanceTo(d.getEndPt()),
        t = i.getPoint().sqDistanceTo(s.getPoint());
        if (e > t - this._tol.edgeLengthEps2) return d;
        const n = d.getMidPt(),
        continuous = d.getStartPt().sqDistanceTo(n),
        alg = d.getEndPt().sqDistanceTo(n);
        if (continuous > t - this._tol.edgeLengthEps2  ||  alg > t - this._tol.edgeLengthEps2) return d
    }
}
_calcIntersectCurveForFillet(e, t, n, continuous, alg, i) {

    const s = e.getSurface(),
    c = t.edge,
    brepUtil = t.surface,
    d = continuous.getPoint();
    let coedge3d;
    if (coedge3d = i  ||  alg.getPoint().subtracted(d), c.getCurve().isNurbsCurve3d()) {

        if (n) {

            return this._calcAxisProjectAsXCurve(e, t, continuous, alg)
        }
    const i = r.MathAlg.CalculateIntersect.surfacesNearPointSimple(s, brepUtil, d, coedge3d, this._tol, !0);
    if (!i) throw new Error("nurbs倒角：求交失败！");
    return i
}
const wire = r.MathAlg.CalculateIntersect.surfacesNearPoint(s, brepUtil, d, coedge3d, this._tol, !0);
if (wire) return wire;
if (n) {

    return this._calcAxisProjectAsXCurve(e, t, continuous, alg)
}
throw new Error("倒角：求交失败！")
}
_calcAxisProjectAsXCurve(e, t, n, continuous) {

    const alg = t.edge,
    i = t.surface,
    s = e.getSurface(),
    c = [n.getPoint(), continuous.getPoint()],
    brepUtil = io.getFillerSurfaceAxis(i);
    if (!brepUtil.isPeriodic()) {

        const e = alg.getStartVertex().getPoint(),
        t = alg.getEndVertex().getPoint(),
        n = e.sqDistanceTo(c[0]),
        continuous = e.sqDistanceTo(c[1]),
        r = t.sqDistanceTo(c[0]),
        i = t.sqDistanceTo(c[1]),
        s = brepUtil.getParamAt(c[0]),
        d = brepUtil.getParamAt(c[1]);
        let coedge3d, wire;
        if (n < continuous  &&  i < r) coedge3d = s, wire = d;
        else {

            if (!(continuous < n  &&  r < i)) throw new Error("");
            coedge3d = d, wire = s, [c[0], c[1]] = [c[1], c[0]]
        }
    brepUtil.setRange(coedge3d, wire)
}
const d = [],
coedge3d = this._radius * this._radius,
wire = .001 * coedge3d,
vertex = brepUtil.discrete(r.DiscreteParameter.HIGH);
for (const e of vertex) {

    const t = s.getProjectedPtBy(e);
    if (t.sqDistanceTo(e) > coedge3d + wire) throw new Error("");
    d.push(t)
}
const edge = .04 * coedge3d;
d[0].sqDistanceTo(c[0]) < edge ? d[0] = c[0] : d.splice(0, 1, c[0]);
if (d[d.length - 1].sqDistanceTo(c[1]) < edge ? d[d.length - 1] = c[1] : d.push(c[1]), s.isPlane()) {

    return r.NurbsCurve3d.makeByInterpolationPointsInPlane(d, s.getCoord(), 3)
}
return r.NurbsCurve3d.makeByInterpolationPoints(d, 3)
}
_createNewEdge(e, t, n, continuous) {

    const alg = io.setCurveRange(e, t.getPoint(), n.getPoint(), continuous),
    [r, i] = alg ? [n, t] : [t, n],
    s = new edge(e, r, i);
    return s.updateTolerance(), this._shell.addEdge(s), r.addEdge(s), i.addEdge(s), s
}
_setXCurveRange1(e, t, n) {

    const continuous = e.xCv,
    alg = continuous.getRange(),
    r = continuous.getParamAt(n.getPoint());
    if (continuous.getStartPt().equals(t.getPoint(), this._tol.edgeLengthEps) ? alg.min = r : alg.max = r, alg.min > alg.max) {

        if (!continuous.isPeriodic()) throw new Error("fillet: edge的curve非周期性且反求参数错误！");
        {

            const e = continuous.getRange().period;
            alg.max  +=  e, continuous.isNurbsCurve3d()  &&  alg.max > continuous.getDomain().max  &&  (alg.min  -=  e, alg.max  -=  e)
        }
}
}
_setEdgeNewVt(e, t, n) {

    const continuous = e.getCurve();
    let alg = continuous.getParamAt(n.getPoint());
    if (this._getEdgeOriginStartVt(e)   == =  t) {

        if (alg > continuous.getEndParam()) {

            if (!continuous.isPeriodic()) throw new Error("fillet: edge的curve非周期性且反求参数错误！");
            alg  -=  continuous.getRange().period
        }
    continuous.getRange().min = alg, e.setStartVertex(n)
} else {

if (alg < continuous.getStartParam()) {

    if (!continuous.isPeriodic()) throw new Error("fillet: edge的curve非周期性且反求参数错误！");
    alg  +=  continuous.getRange().period
}
continuous.getRange().max = alg, e.setEndVertex(n)
}
}
_mergeCoincideVertices(e) {

    const t = [],
    n = new Set;
    e.map((e => n.add(e.edge)));
    for (const continuous of n) {

        const n = continuous;
        if (this._allFilletEdges.has(n)) continue;
        const alg = e.filter((e => e.edge   == =  n)),
        i = [],
        s = [];
        for (const e of alg) e.originVt   == =  n.getStartVertex() ? i.push(e) : s.push(e);
        if (i.length > 2)
        for (let e = 0; e < i.length; e++) {

            const t = i[e],
            continuous = t.fsInfo.edge;
            for (let alg = e + 1; alg < i.length; alg++) {

                const s = i[alg],
                c = s.fsInfo.edge;
                if (r.MathAlg.CurveCurveColinear.curve3ds(continuous.getCurve(), c.getCurve(), this._tol))
                if (continuous.getStartVertex()   == =  n.getStartVertex()  ||  continuous.getEndVertex()   == =  n.getStartVertex()) s.newVt = t.newVt, i.splice(alg, 1), alg--;
                else if (c.getStartVertex()   == =  n.getStartVertex()  ||  c.getEndVertex()   == =  n.getStartVertex()) {

                    t.newVt = s.newVt, i.splice(e, 1), e--;
                    break
                }
        }
}
for (let e = 0; e < i.length; e++) {

    const n = i[e];
    n.fsInfo.edge.getStartVertex()   == =  n.fsInfo.edge.getEndVertex()  &&  this._gatherFilletSurfacesXVtInfos(n.fsInfo, n.fsInfo, n.newVt, t);
    for (let continuous = e + 1; continuous < i.length; continuous++) {

        const e = i[continuous];
        e.newVt.getPoint().sqDistanceTo(n.newVt.getPoint()) < r.Tolerance.EDGE_LENGTH_EPS2  &&  (e.newVt = n.newVt, n.setVtFlag  ||  e.setVtFlag  ||  this._gatherFilletSurfacesXVtInfos(n.fsInfo, e.fsInfo, n.newVt, t))
    }
}
if (s.length > 2)
for (let e = 0; e < s.length; e++) {

    const t = s[e],
    continuous = t.fsInfo.edge;
    for (let alg = e + 1; alg < s.length; alg++) {

        const i = s[alg],
        c = i.fsInfo.edge;
        if (r.MathAlg.CurveCurveColinear.curve3ds(continuous.getCurve(), c.getCurve(), this._tol))
        if (continuous.getStartVertex()   == =  n.getEndVertex()  ||  continuous.getEndVertex()   == =  n.getEndVertex()) i.newVt = t.newVt, s.splice(alg, 1), alg--;
        else if (c.getStartVertex()   == =  n.getEndVertex()  ||  c.getEndVertex()   == =  n.getEndVertex()) {

            t.newVt = i.newVt, s.splice(e, 1), e--;
            break
        }
}
}
for (let e = 0; e < s.length; e++) {

    const n = s[e];
    n.fsInfo.edge.getStartVertex()   == =  n.fsInfo.edge.getEndVertex()  &&  this._gatherFilletSurfacesXVtInfos(n.fsInfo, n.fsInfo, n.newVt, t);
    for (let continuous = e + 1; continuous < s.length; continuous++) {

        const e = s[continuous];
        e.newVt.getPoint().sqDistanceTo(n.newVt.getPoint()) < r.Tolerance.EDGE_LENGTH_EPS2  &&  (e.newVt = n.newVt, n.setVtFlag  ||  e.setVtFlag  ||  this._gatherFilletSurfacesXVtInfos(n.fsInfo, e.fsInfo, n.newVt, t))
    }
}
}
return t
}
_dealDegenerateEdges() {

    const e = [],
    t = this._shell.getEdges();
    for (const n of t) {

        if (n.getCurve().getRange().getLength() < r.Tolerance.NUMBER_EPS) {

            const t = n.getCoedge3ds();
            if (t.length > 0  &&  t[0].getPCurve()) continue;
            e.push(n)
        }
}
for (const t of e) {

    const e = t.getStartVertex(),
    n = t.getEndVertex(),
    continuous = n.getEdges();
    for (const alg of continuous) alg.tag  ! ==   t.tag  &&  (alg.getStartVertexTag()   == =  n.tag ? alg.setStartVertex(e) : alg.setEndVertex(e));
    const alg = t.getCoedge3ds();
    for (const e of alg) {

        e.getParent().deleteCoedge3d(e)
    }
t.dispose(), this._shell.deleteVertex(n), this._shell.deleteEdge(t)
}
const n = [],
continuous = this._shell.getEdges();
for (let e = 0; e < continuous.length; e++) {

    const t = continuous[e];
    for (let alg = e + 1; alg < continuous.length; alg++) {

        const e = continuous[alg];
        if (t.getStartVertexTag()   == =  e.getStartVertexTag()  &&  t.getEndVertexTag()   == =  e.getEndVertexTag()  ||  t.getStartVertexTag()   == =  e.getEndVertexTag()  &&  t.getEndVertexTag()   == =  e.getStartVertexTag()) {

            r.MathAlg.CurveCurveColinear.curve3ds(t.getCurve(), e.getCurve())  &&  t.getCurve().getMidPt().equals(e.getCurve().getMidPt())  &&  n.push({

                e1: t,
                e2: e
            })
    }
}
}
}
_gatherFilletSurfacesXVtInfos(e, t, n, continuous) {

    const alg = e.edge,
    i = t.edge,
    s = continuous.find((e => e.fsInfo1.edge   == =  alg  &&  e.fsInfo2.edge   == =  i  ||  e.fsInfo2.edge   == =  alg  &&  e.fsInfo1.edge   == =  i)),
    c = this._findTwoFilletEdgesCommonVt(alg, i);
    s  &&  n  ! ==   s.vt1 ? (n   == =  s.vt2  &&  r.MathError.assert("fillet3d：两个fillet surface对应了多个不同的交点"), s.vt2 = n, s.commonVt = c) : continuous.push({

        fsInfo1: e,
        fsInfo2: t,
        vt1: n,
        commonVt: c
    })
}
_getEdgeOriginStartVt(e) {

    const t = this._edgeOriginVtMap.get(e);
    return r.MathAssert.assert(t, "failed: getEdgeOriginStartVt!"), t.startVertex
}
_addEdgeToFENewEdgesMap(e, t, n) {

    const continuous = n.get(t);
    continuous ? continuous.push(e) : n.set(t, [e])
}
_addEdgeToCommonVtNewEdgesMap(e, t, n, continuous) {

    const alg = {

        fe: n,
        newEg: e
    },
r = continuous.get(t);
r ? r.push(alg) : continuous.set(t, [alg])
}
_findInColinearEdgesMap(e) {

    for (const t of this._colinearEdgesMap)
    if (t[1].find((t => t   == =  e))) return t[0]
}
_findTwoFilletEdgesCommonVt(e, t) {

    let n = this._colinearEdgesMap.get(e),
    continuous = this._colinearEdgesMap.get(t);
    n  ||  (n = [e]), continuous  ||  (continuous = [t]);
    for (const e of n)
    for (const t of continuous) {

        if (e.getStartVertex()   == =  t.getStartVertex()  ||  e.getStartVertex()   == =  t.getEndVertex()) return e.getStartVertex();
        if (e.getEndVertex()   == =  t.getStartVertex()  ||  e.getEndVertex()   == =  t.getEndVertex()) return e.getEndVertex()
    }
}
_findTwoFilletEdgesConnectEdge(e, t) {

    if (e   == =  t) return;
    const n = e.getStartVertex().getEdges(),
    continuous = e.getEndVertex().getEdges(),
    alg = new Set;
    for (const t of [...n, ...continuous]) t  ! ==   e  &&  alg.add(t);
    if (alg.has(t)) return;
    const r = t.getStartVertex().getEdges(),
    i = t.getEndVertex().getEdges(),
    s = new Set;
    for (const e of [...r, ...i]) e  ! ==   t  &&  s.add(e);
    if (!s.has(e))
    for (const e of alg)
    for (const t of s)
    if (e   == =  t) return e
}
_getLeftAndRightCoedge(e) {

    const t = e.getCoedge3ds();
    let n = t[0].getSameDirWithEdge(),
    continuous = t[1].getSameDirWithEdge();
    const alg = e.getFaces();
    let r, i;
    if (alg[0].getSameDirWithSurface()  ||  (n = !n), alg[1].getSameDirWithSurface()  ||  (continuous = !continuous), n) r = t[0], i = t[1];
    else {

        if (!continuous) throw new Error("filled3d：倒角体的数据存在拓扑错误！");
        r = t[1], i = t[0]
    }
return [r, i]
}
_isConcaveEdge(e) {

    const [t, n] = this._getLeftAndRightCoedge(e), continuous = t.getFace(), alg = n.getFace(), r = e.getCurve().getMidPt(), i = continuous.getSurface().getUVAt(r), s = alg.getSurface().getUVAt(r);
    let c = continuous.getSurface().getNormAt(i),
    brepUtil = alg.getSurface().getNormAt(s);
    if (continuous.getSameDirWithSurface()  ||  c.reverse(), alg.getSameDirWithSurface()  ||  brepUtil.reverse(), c.isParallel(brepUtil, this._tol.angleEps)  &&  continuous.getSurface().getType()  ! ==   alg.getSurface().getType()) {

        if (continuous.getSurface().isCylinder()  ||  continuous.getSurface().isCone()) {

            c = continuous.getSurface().getDerivatives(i, 2)[3].normalized()
        }
    if (alg.getSurface().isCylinder()  ||  alg.getSurface().isCone()) {

        brepUtil = alg.getSurface().getDerivatives(s, 2)[3].normalized()
    }
return c.dot(brepUtil) > this._tol.angleEps
}
const d = c.cross(brepUtil),
coedge3d = e.getCurve().getMidTangent();
return d.dot(coedge3d) < -this._tol.angleEps
}
_getConnectConcaveEdges(e) {

    const t = new Set,
    n = e.getStartVertex().getEdges(),
    continuous = e.getEndVertex().getEdges(),
    alg = new Set([...n, ...continuous]);
    for (const n of alg) n  ! ==   e  &&  this._allConcaveEdge.has(n)  &&  t.add(n);
    return t
}
_updateEdgeNewVt(e, t) {

    if (!e.setVtFlag  &&  !t.has(e)  &&  !this._allFilletEdges.has(e.edge)) {

        const n = e.edge;
        this._shell.addVertex(e.newVt), this._setEdgeNewVt(n, e.originVt, e.newVt), t.add(e)
    }
}
_addFaceEdgeNewVtInfo(e, t, n) {

    const continuous = {

        fsInfo: t,
        newVtInfos: n
    },
alg = this._faceEdgeNewVtInfoMap.get(e);
alg ? alg.push(continuous) : this._faceEdgeNewVtInfoMap.set(e, [continuous])
}
_isValidXPt(e, t, n) {

    var continuous, alg;
    const r = t.filletSurfInfo.edge,
    i = n.filletSurfInfo.edge;
    if (this._findTwoFilletEdgesCommonVt(r, i)) return !0;
    for (const r of [t, n])
    if (r.xVtInfo1  &&  r.xVtInfo1.setVtFlag  ||  r.xVtInfo2  &&  r.xVtInfo2.setVtFlag) {

        const t = r.newXVt1  ||  (null   == =  (continuous = r.xVtInfo1)  ||  void 0   == =  continuous ? void 0 : continuous.newVt),
        n = r.newXVt2  ||  (null   == =  (alg = r.xVtInfo2)  ||  void 0   == =  alg ? void 0 : alg.newVt);
        if (!t  ||  !n) continue;
        const i = e.sqDistanceTo(t.getPoint()),
        s = e.sqDistanceTo(n.getPoint());
        if (r.xVtInfo1  &&  r.xVtInfo1.setVtFlag  &&  i < s) return !1;
        if (r.xVtInfo2  &&  r.xVtInfo2.setVtFlag  &&  s < i) return !1
    }
return !0
}
_getIntersectCoedge(e, t, n) {

    let continuous = 0;
    const alg = e.getWire();
    let i = e;
    do {

        const e = n.find((e => e.edge   == =  i.getEdge()));
        if (e) return e;
        const alg = t ? i.getPrevCoedge() : i.getNextCoedge();
        i = alg, continuous++
    } while (continuous < alg.getCoedge3ds().length - 1);
r.MathError.warn("Fillet3d Preview: 当前coedge的整个wire与fillet surface没有找到交点！")
}
_swapXCurveVtInfos(e) {

    const t = e.xVtInfo1;
    e.xVtInfo1 = e.xVtInfo2, e.xVtInfo2 = t;
    const n = e.newXVt1;
    e.newXVt1 = e.newXVt2, e.newXVt2 = n
}
}
class lo extends Et {

    constructor(e, t) {

        super([]), this._edge = e, this._pts = t
    }
_executeImpl() {

    const e = this._edge.getParent(),
    t = this._pts.map((t => e.createVertex(t)));
    return _t(this._edge, t), {
    }
}
}
class go extends Et {

    constructor(e) {

        super([]), this._edges = e
    }
_executeImpl() {

    const e = new Map;
    for (const t of this._edges) {

        const n = t.getShell();
        let continuous = e.get(n);
        continuous  ||  (continuous = [], e.set(n, continuous)), continuous.push(t)
    }
let t;
const n = new Map;
for (const [continuous, alg] of e) {

    if (alg.length  <=  1) continue;
    const e = continuous.getEdges().length,
    r = new Set(alg),
    i = new Set;
    for (const e of r) {

        const t = e.getStartVertex(),
        n = e.getEndVertex();
        if (!i.has(t)) {

            t.getEdges().filter((e => r.has(e))).length > 1  &&  i.add(t)
        }
    if (!i.has(n)) {

        n.getEdges().filter((e => r.has(e))).length > 1  &&  i.add(n)
    }
}
for (const e of i) {

    const n = e.getEdges();
    2  ! ==   n.length  ||  n.some((e => !e)) ? t = "patial fail" : $t(n[0], n[1], e)
}
e  ! ==   continuous.getEdges().length  &&  n.set(continuous, {
})
}
const continuous = this._edges.filter((e => e.getCoedge3ds().length > 0));
return continuous.length  &&  (t = continuous.length   == =  this._edges.length ? "all fail" : "patial fail"), {

    errorStr: t,
    modifiedShellsMap: n
}
}
}
var uo = function(e, t, n, continuous) {

    var alg, r = arguments.length,
    i = r < 3 ? t : null   == =  continuous ? continuous = Object.getOwnPropertyDescriptor(t, n) : continuous;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, continuous);
    else
    for (var s = e.length - 1; s  >=  0; s--)(alg = e[s])  &&  (i = (r < 3 ? alg(i) : r > 3 ? alg(t, n, i) : alg(t, n))  ||  i);
    return r > 3  &&  i  &&  Object.defineProperty(t, n, i), i
};
class shellEdit {

    static addEdges(e, t = [], n) {

        return new Zt(e, n, t).execute()
    }
static splitEdge(e, t) {

    return new lo(e, t).execute()
}
static mergeEdges(e) {

    return new go(e).execute()
}
static moveEdgesPreview(e, t) {

    return new Wn(e, t).preview()
}
static moveEdges(e, t, n = []) {

    return new Wn(e, t, n).execute()
}
static moveFaces(e, t, n = []) {

    return new jn(e, t, n).execute()
}
static facesAndShellsMerge(e, t, n = !1, continuous, alg) {

    const r = new yn(e, t, n, !0, alg).execute();
    return continuous ? (mergeShellModelingResult(continuous, r), continuous) : r
}
static mergeConnectedFaces(e, t) {

    const n = new Kn(e).execute();
    return t ? (mergeShellModelingResult(t, n), t) : n
}
static pullPushFace(e, t, n = [], continuous = !1, alg = !0, r = !0) {

    return new Ln(e, t, n, continuous, alg, r).execute()
}
static pullPushFacePreview(e, t, n = !1) {

    return new to(e, t, n).execute()
}
static isolateFaces(e, t) {

    return new Un(Array.from(t), e).execute()
}
static copyFaces(e, t, n) {

    return new On(e, t, n).execute()
}
static deleteFacesAndEdges(e, t, n) {

    return new ao(e, t, n).execute()
}
static makeRounding2D(e, t, n, continuous = [], alg = !1) {

    return new Hn(e, t, n, continuous, alg).execute()
}
static fillet(e, t, n = []) {

    return new co(e, t, n).execute()
}
static filletPreview(e, t) {

    return new so(e, t).execute()
}
static transformShells(e, t) {

    const n = {

        modifiedShellsMap: new Map
    };
return e.forEach((e => {

    e.transform(t), n.modifiedShellsMap.set(e, {

        modifiedFaces: e.getFaces().slice()
    }), continuousUtil.transformContinuousEdgeInfo(e.getEdges(), t)
})), n
}
}

function ho(e) {

    return !!e.sideKnot
}

function fo(e) {

    return !!e.xEdge
}
uo([Object(r.LogCall)()], shellEdit, "splitEdge", null), uo([Object(r.LogCall)()], shellEdit, "mergeEdges", null), uo([Object(r.LogCall)()], shellEdit, "moveEdgesPreview", null), uo([Object(r.LogCall)()], shellEdit, "moveEdges", null), uo([Object(r.LogCall)()], shellEdit, "moveFaces", null), uo([Object(r.LogCall)()], shellEdit, "facesAndShellsMerge", null), uo([Object(r.LogCall)()], shellEdit, "mergeConnectedFaces", null), uo([Object(r.LogCall)()], shellEdit, "pullPushFace", null), uo([Object(r.LogCall)()], shellEdit, "pullPushFacePreview", null), uo([Object(r.LogCall)()], shellEdit, "isolateFaces", null), uo([Object(r.LogCall)()], shellEdit, "copyFaces", null), uo([Object(r.LogCall)()], shellEdit, "deleteFacesAndEdges", null), uo([Object(r.LogCall)()], shellEdit, "makeRounding2D", null), uo([Object(r.LogCall)()], shellEdit, "fillet", null), uo([Object(r.LogCall)()], shellEdit, "filletPreview", null), uo([Object(r.LogCall)()], shellEdit, "transformShells", null);
class mo {

    static isXData(e) {

        return e  &&  e.face1
    }
static isCopyData(e) {

    return e  &&  e.oldEdge
}
static getOldEdge(e) {

    const t = e.userData;
    return mo.isCopyData(t) ? t.oldEdge : e
}
}
class vo {

    static setToReverse(e, t) {

        e.userData  ||  (e.userData = {
        }), e.userData.toReverse = t
}
static isToReverse(e) {

    return !(!e.userData  ||  !e.userData.toReverse)
}
static getStartVertex(e) {

    return vo.isToReverse(e) ? e.getEndVertex() : e.getStartVertex()
}
static getEndVertex(e) {

    return vo.isToReverse(e) ? e.getStartVertex() : e.getEndVertex()
}
static getDirection(e) {

    return vo.isToReverse(e)  ! ==   e.getSameDirWithEdge()
}
}
class bool3d {

    static execute(e, t, n, continuous = r.Tolerance.DEFAULT) {

        const alg = new brepBody,
        i = new Map;
        bool3d._clipAndZip(alg, i, {
        }, e, t, n)
}
static _clipAndZip(e, t, n, continuous, alg, i) {

    let s = !0,
    c = !0;
    i   == =  r.MathAlg.BoolType.union  ||  (i   == =  r.MathAlg.BoolType.intersect ? (c = !1, s = !1) : i   == =  r.MathAlg.BoolType.difference ? s = !1 : r.MathError.assert(!1, "不支持的布尔类型", r.MathErrorType.Unimplemented, i));
    const brepUtil = [],
    d = {

        faceSources: new Map
    },
coedge3d = {

    edgeSideKnotMap: t,
    overlapPackInfo: n,
    boolType: i,
    needOut1: c,
    needOut2: s,
    body1: continuous,
    body2: alg,
    clipBody: e,
    movedOldCoedges: new Set,
    todoEdge0s: [],
    todoXEdge0s: []
},
wire = new Map;
for (;;) {

    const t = e.getEdges()[0];
    if (!t) break;
    const n = t.userData.face1;
    coedge3d.todoXEdge0s.push({

        xEdge: t,
        baseFace: n
    }), coedge3d.newBody = new brepBody, brepUtil.push(coedge3d.newBody), bool3d._findBodies(wire, coedge3d)
}
bool3d._forEachKnotOnOverlapFace(n, t, continuous, alg, i, (e => {

    coedge3d.todoEdge0s.push(e), coedge3d.newBody = new brepBody, bool3d._findBodies(wire, coedge3d), coedge3d.newBody.getEdges().length > 0  &&  brepUtil.push(coedge3d.newBody)
}));
for (const e of n.packs) wire.has(e.face1)  ||  wire.set(e.face1, []);
for (; wire.size > 0;) {

    const e = [];
    for (wire.clear(); e.length > 0;) {

        const t = e.pop();
        coedge3d.newBody = t.newBody, coedge3d.todoEdge0s.push(t), bool3d._findBodies(wire, coedge3d)
    }
}
return {

    bodies: Array.from(brepUtil),
    topo: d
}
}
static _forEachKnotOnOverlapFace(e, t, n, continuous, alg, i) {

    for (const s of e.packs)
    for (const c of s.edges) {

        if (c.getShell()  ! ==   n) continue;
        const brepUtil = t.get(c);
        if (!brepUtil) continue;
        const d = c.getCoedge3ds().find((t => e.map.get(t.getFace())   == =  s)),
        coedge3d = s.faceDirMap.get(d.getFace());
        for (const t of brepUtil) {

            if ([0, 1].find((e => t.newEdges[t.index + e]))) continue;
            const n = t.knot,
            c = [];
            for (const continuous of n.sideKnots) {

                if (continuous   == =  t) continue;
                const n = continuous.edge.getCoedge3ds().find((t => e.map.get(t.getFace())   == =  s));
                n  &&  c.push({

                    coedge: n,
                    sideKnot: continuous
                })
        }
    r.MathError.warn(1   == =  c.length, "重合面：不支持多边交于一点");
    const {

        sideKnot: brepUtil,
        coedge: wire
    } = c[0];
if (wire.getShell()  ! ==   continuous) {

    r.MathError.warn(!1, "重合面：edge 属于异常 shell");
    continue
}
let vertex;
if (coedge3d   == =  s.faceDirMap.get(wire.getFace())) {

    const e = bool3d._isEdge1InnerToOuter(t, brepUtil, d, wire);
    vertex = [alg  ! ==   r.MathAlg.BoolType.intersect   == =  e]
} else vertex = alg   == =  r.MathAlg.BoolType.union ? [!0, !1] : [];
for (const e of vertex) i({

    sideKnot: t,
    direction: e,
    baseFace: d.getFace()
})
}
}
}
static _findBodies(e, t) {

    const {

        todoEdge0s: n,
        todoXEdge0s: continuous
    } = t;
for (; n.length > 0  ||  continuous.length > 0;) {

    const alg = n.pop()  ||  continuous.pop();
    let i, s;
    if (ho(alg)) {

        i = alg.baseFace;
        const e = alg.sideKnot.newEdges[alg.sideKnot.index + (alg.direction ? 1 : 0)];
        if (e  &&  bool3d._isEdgeOnFace(e, i, t.overlapPackInfo.map)) continue;
        s = alg
    } else if (fo(alg)) {

    if (i = alg.baseFace, bool3d._isEdgeOnFace(alg.xEdge, i, t.overlapPackInfo.map)) continue;
    s = alg
} else {

if (t.movedOldCoedges.has(alg.coedge)) continue;
const e = alg.coedge.getWire(),
n = e.getCoedge3ds().findIndex((e => e   == =  alg.coedge));
s = {

    baseWire: e,
    coedgeIndex: n
}, i = e.getFace()
}
const c = new wire;
{

    const n = t.overlapPackInfo.map.get(i),
    continuous = n ? n.face1 : i;
    c.setParent(continuous);
    const alg = e.get(continuous);
    alg ? alg.push(c) : e.set(continuous, [c])
}
for (t.baseFace = i, t.newWire = c, t.unsorted = !1, t.searchDir = bool3d._getSearchDirection(i, t.body1, t.overlapPackInfo, t.boolType), t.stVtx0 = void 0; s;) r.MathError.assert(t.newWire.getCoedge3ds().length < bool3d.MAX_WIRE_SIZE, "查找Loop陷入死循环"), s = ho(s) ? bool3d._trySideKnot(s, t) : fo(s) ? bool3d._tryXEdge(s, t) : bool3d._tryCoedge(s, t);
t.stVtx0 = void 0
}
}
static _isEdgeOnFace(e, t, n) {

    const continuous = n.get(t);
    return continuous ? !!e.getCoedge3ds().find((e => continuous   == =  n.get(e.getFace()))) : !!e.getCoedge3ds().find((e => e.getFace()   == =  t))
}
static _trySideKnot(e, t) {

    const n = e.sideKnot,
    continuous = n.index + (e.direction ? 1 : 0);
    let alg, r = n.newEdges[continuous];
    if (!r) {

        const alg = n.edge.getCurve().clone();
        if (e.direction)
        if (continuous < n.sideKnots.length) {

            const e = n.sideKnots[n.index + 1];
            alg.setRange(n.curveT, e.curveT), r = t.newBody.createEdge(alg, n.knot.vertex, e.knot.vertex)
        } else alg.getRange().min = n.curveT, r = t.newBody.createEdge(alg, n.knot.vertex, n.edge.getEndVertex());
    else if (continuous > 0) {

        const e = n.sideKnots[n.index - 1];
        alg.setRange(e.curveT, n.curveT), r = t.newBody.createEdge(alg, e.knot.vertex, n.knot.vertex)
    } else alg.getRange().max = n.curveT, r = t.newBody.createEdge(alg, n.edge.getStartVertex(), n.knot.vertex);
bool3d._tagSideEdge(r, n.edge, t.body1, continuous), n.newEdges[continuous] = r
}
for (const continuous of n.edge.getCoedge3ds()) {

    const n = continuous.getFace();
    n   == =  t.baseFace ? alg = continuous : 0   == =  r.getCoedge3ds().length  &&  t.todoEdge0s.push({

        sideKnot: e.sideKnot,
        direction: e.direction,
        baseFace: n
    })
}
const i = alg.getSameDirWithEdge()   == =  t.searchDir,
s = new coedge3d(r, i);
t.newWire.addCoedge3d(s);
const c = s.getEndVertex();
if (bool3d._moveVertex(c, t.newBody, t.body1, t.body2), t.stVtx0  ||  (t.stVtx0 = s.getStartVertex()), c   == =  t.stVtx0) return;
const brepUtil = continuous + (i ? 0 : -1);
if (brepUtil  >=  0  &&  brepUtil < n.sideKnots.length) {

    const e = bool3d._getNextSideKnotOnOverlapFace(n.sideKnots[brepUtil], t.baseFace, t.overlapPackInfo, t.body1, t.boolType, t.searchDir);
    if (e) return t.searchDir = e.searchDir, t.baseFace = e.baseFace, e.todo;
    for (const e of c.getEdges()) {

        const n = e.userData;
        if (mo.isXData(n)  &&  (n.face1   == =  t.baseFace  ||  n.face2   == =  t.baseFace)) return {

            xEdge: e,
            direction: e.getStartVertex()   == =  c
        }
}
return {

    sideKnot: n.sideKnots[brepUtil],
    direction: i
}
} {

const e = alg.getWire(),
n = e.getCoedge3ds().findIndex((e => e   == =  alg)),
continuous = e.getCoedge3ds().length,
r = t.searchDir ? (n + 1) % continuous : (n + continuous - 1) % continuous;
return bool3d._findTodoEdge(e, r, t)
}
}
static _tryCoedge(e, t) {

    const n = e.baseWire.getCoedge3ds(),
    continuous = n[e.coedgeIndex],
    alg = continuous.getEdge();
    bool3d._moveEdge(alg, t.newBody, t.body1, t.body2, (() => {

        for (const e of alg.getCoedge3ds()) e  ! ==   continuous  &&  t.todoEdge0s.push({

            coedge: e
        })
})), t.movedOldCoedges.add(continuous), vo.setToReverse(continuous, !t.searchDir), t.newWire.addCoedge3d(continuous);
const r = vo.getEndVertex(continuous);
if (bool3d._moveVertex(r, t.newBody, t.body1, t.body2), t.stVtx0  ||  (t.stVtx0 = vo.getStartVertex(continuous)), r   == =  t.stVtx0) return;
const i = n.length,
s = t.searchDir ? (e.coedgeIndex + 1) % i : (e.coedgeIndex + i - 1) % i;
return bool3d._findTodoEdge(e.baseWire, s, t)
}
static _tryXEdge(e, t) {

    const n = e.xEdge;
    bool3d._moveEdge(n, t.newBody, t.body1, t.body2, (() => {

        const e = n.userData,
        continuous = e.face1   == =  t.baseFace ? e.face2 : e.face1;
        t.todoXEdge0s.push({

            xEdge: n,
            baseFace: continuous
        })
})), void 0   == =  e.direction  &&  (t.unsorted = !0);
const continuous = new coedge3d(n, e.direction  ||  void 0   == =  e.direction);
t.newWire.addCoedge3d(continuous);
const alg = continuous.getEndVertex();
if (bool3d._moveVertex(alg, t.newBody, t.body1, t.body2), t.stVtx0  ||  (t.stVtx0 = continuous.getStartVertex()), alg  ! ==   t.stVtx0) return bool3d._findNextForXEdge(e, alg, t);
r.MathError.warn(void 0  ! ==   e.direction, "未梳理方向的单环交线")
}
static _findNextForXEdge(e, t, n) {

    const continuous = t.userData.knot,
    alg = continuous.sideKnots.length > 1 ? continuous.sideKnots.filter((e => e.edge.getCoedge3ds().find((e => e.getFace()   == =  n.baseFace)))) : continuous.sideKnots;
    r.MathError.assert(1   == =  alg.length, "不支持多棱交于一点");
    const i = alg[0];
    if (i.face   == =  n.baseFace) {

        const continuous = t.getEdges().filter((t => {

            if (t   == =  e.xEdge) return !1;
            const continuous = t.userData;
            return mo.isXData(continuous)  &&  (continuous.face1   == =  n.baseFace  ||  continuous.face2   == =  n.baseFace)
        }));
    return r.MathError.assert(1   == =  continuous.length, "未找到下一交线或不支持多交线交于一点", r.MathErrorType.Unimplemented, continuous.length), {

        xEdge: continuous[0],
        direction: continuous[0].getStartVertex()   == =  t
    }
} {

const e = bool3d._getNextDirection(i, n.body1, n.needOut1, n.needOut2);
if (n.unsorted) {

    n.unsorted = !1;
    const t = i.edge.getCoedge3ds().find((e => e.getFace()   == =  n.baseFace));
    if (t.getSameDirWithEdge()  ! ==   e) {

        const e = n.newWire.getCoedge3ds()[0].getEdge();
        return bool3d._moveVertex(e.getStartVertex(), n.newBody, n.body1, n.body2), n.newWire.reverse(), n.stVtx0 = n.newWire.getCoedge3ds()[0].getStartVertex(), bool3d._findNextForXEdge({

            xEdge: e,
            direction: !1
        }, e.getStartVertex(), n)
}
}
return {

    sideKnot: i,
    direction: e
}
}
}
static _findTodoEdge(e, t, n) {

    const continuous = e.getCoedge3ds()[t],
    alg = n.edgeSideKnotMap.get(continuous.getEdge());
    if (alg) {

        const e = continuous.getSameDirWithEdge()   == =  n.searchDir;
        return {

            sideKnot: alg[e ? 0 : alg.length - 1],
            direction: !e
        }
}
return {

    baseWire: e,
    coedgeIndex: t
}
}
static _getSearchDirection(e, t, n, continuous) {

    const alg = n.map.get(e);
    return !alg  ||  alg.face1.getSameDirWithSurface()   == =  e.getSameDirWithSurface()  !=  (continuous   == =  r.MathAlg.BoolType.difference  &&  e.getShell()  ! ==   t)
}
static _getNextDirection(e, t, n, continuous) {

    const alg = e.edge.getCurve().getTangentAt(e.curveT),
    i = e.face.getSurface().getNormAt(e.surfaceUV),
    s = alg.dot(i);
    r.MathError.warn(Math.abs(s) > r.Tolerance.ANGLE_EPS, "边与面交点相切", r.MathErrorType.Unimplemented, e.edge, e.face);
    return alg.dot(i) > 0   == =  e.face.getSameDirWithSurface()   == =  (e.face.getParent()   == =  t ? continuous : n)
}
static _isEdge1InnerToOuter(e, t, n, continuous) {

    const alg = e.edge.getCurve().getTangentAt(e.curveT),
    r = t.edge.getCurve().getTangentAt(t.curveT),
    i = n.getFace().getSurface().getNormAtPoint(e.knot.point);
    return alg.cross(r).dot(i) > 0   == =  continuous.getSameDirWithEdge()   == =  n.getFace().getSameDirWithSurface()   == =  continuous.getFace().getSameDirWithSurface()
}
static _getNextSideKnotOnOverlapFace(e, t, n, continuous, alg, i) {

    const s = n.map.get(t);
    if (!s) return;
    const c = e.knot.sideKnots.filter((t => t  ! ==   e));
    if (0   == =  c.length) return;
    r.MathError.warn(1   == =  c.length, "重合面：不支持多边交于一点");
    const brepUtil = c[0],
    d = brepUtil.edge.getCoedge3ds().find((e => n.map.get(e.getFace())   == =  s)),
    coedge3d = d.getFace();
    if (alg  ! ==   r.MathAlg.BoolType.union  &&  s.faceDirMap.get(t)  ! ==   s.faceDirMap.get(coedge3d)) {

        const n = e.edge.getCoedge3ds().find((e => e.getFace()   == =  t)),
        continuous = n.getSameDirWithEdge()   == =  i;
        return {

            todo: {

                sideKnot: e,
                direction: continuous
            },
        searchDir: i,
        baseFace: coedge3d
    }
}
const wire = bool3d._getSearchDirection(coedge3d, continuous, n, alg);
return {

    todo: {

        sideKnot: brepUtil,
        direction: d.getSameDirWithEdge()   == =  wire
    },
searchDir: wire,
baseFace: coedge3d
}
}
static _moveVertex(e, t, n, continuous) {

    const alg = e.getParent();
    alg  ! ==   t  &&  (t   == =  n  ||  t   == =  continuous ? bool3d._tagOldGeom(e, e.getShell()   == =  n) : e.userData = e.userData  ||  {
    }, alg.deleteVertex(e), t.addVertex(e))
}
static _moveEdge(e, t, n, continuous, alg) {

    const r = e.getParent();
    r  ! ==   t  &&  (r  ! ==   n  &&  r  ! ==   continuous  ||  bool3d._tagOldGeom(e, r   == =  n), r.deleteEdge(e), t.addEdge(e), alg  &&  alg())
}
static _tagOldGeom(e, t) {

    const n = e.getDebugTag(),
    continuous = e instanceof vertex ? "V" : "brepBody";
    e.userData = {

        debugTag: `${
            continuous
        }${
        t?"alg":"b"
    }${
    n
}`
}
}
static _tagSideEdge(e, t, n, continuous) {

    const alg = `SE${
        t.getParent()  == = n?"alg":"b"
    }${
    t.getDebugTag()
}_s${
continuous
}`;
e.userData = {

    debugTag: alg,
    oldEdge: t,
    index: continuous
}
}
}
bool3d.MAX_WIRE_SIZE = 1e5;
class body extends d {
}
const vERSION = '"@ali/homestyler-brep":"2.4.58"'
},
0: function(e, t, n) {

    e.exports = n("/7QA")
},
"F/MM": function(e, t) {

    e.exports = __webpack_require__(815362)
},
fRV1: function(e, t) {

    var n;
    n = function() {

        return this
    }();
try {

    n = n  ||  new Function("return this")()
} catch (e) {

"object"  ==  typeof window  &&  (n = window)
}
e.exports = n
},
"n+Jb": function(module, exports, __nested_webpack_require_508380__) {

    "use strict";
    (function(global) {

        var numeric = exports;
        void 0  ! ==   global  &&  (global.numeric = numeric), numeric.version = "1.2.6", numeric.bench = function(e, t) {

            var n, continuous, alg;
            for (void 0   == =  t  &&  (t = 15), continuous = .5, n = new Date;;) {

                for (alg = continuous  *=  2; alg > 3; alg  -=  4) e(), e(), e(), e();
                for (; alg > 0;) e(), alg--;
                if (new Date - n > t) break
            }
        for (alg = continuous; alg > 3; alg  -=  4) e(), e(), e(), e();
        for (; alg > 0;) e(), alg--;
        return 1e3 * (3 * continuous - 1) / (new Date - n)
    }, numeric._myIndexOf = function(e) {

    var t, n = this.length;
    for (t = 0; t < n; ++t)
    if (this[t]   == =  e) return t;
    return -1
}, numeric.myIndexOf = Array.prototype.indexOf ? Array.prototype.indexOf : numeric._myIndexOf, numeric.Function = Function, numeric.precision = 4, numeric.largeArray = 50, numeric.prettyPrint = function(e) {

function t(e) {

    if (0   == =  e) return "0";
    if (isNaN(e)) return "NaN";
    if (e < 0) return "-" + t(-e);
    if (isFinite(e)) {

        var n = Math.floor(Math.log(e) / Math.log(10)),
        continuous = e / Math.pow(10, n),
        alg = continuous.toPrecision(numeric.precision);
        return 10   == =  parseFloat(alg)  &&  (n++, alg = (continuous = 1).toPrecision(numeric.precision)), parseFloat(alg).toString() + "e" + n.toString()
    }
return "Infinity"
}
var n = [];
return function e(continuous) {

    var alg;
    if (void 0   == =  continuous) return n.push(Array(numeric.precision + 8).join(" ")), !1;
    if ("string"  ==  typeof continuous) return n.push('"' + continuous + '"'), !1;
    if ("boolean"  ==  typeof continuous) return n.push(continuous.toString()), !1;
    if ("number"  ==  typeof continuous) {

        var r = t(continuous),
        i = continuous.toPrecision(numeric.precision),
        s = parseFloat(continuous.toString()).toString(),
        c = [r, i, s, parseFloat(i).toString(), parseFloat(s).toString()];
        for (alg = 1; alg < c.length; alg++) c[alg].length < r.length  &&  (r = c[alg]);
        return n.push(Array(numeric.precision + 8 - r.length).join(" ") + r), !1
    }
if (null   == =  continuous) return n.push("null"), !1;
if ("function"  ==  typeof continuous) {

    n.push(continuous.toString());
    var brepUtil = !1;
    for (alg in continuous) continuous.hasOwnProperty(alg)  &&  (brepUtil ? n.push(", \n") : n.push("\n{
        "), brepUtil = !0, n.push(alg), n.push(": \n"), e(continuous[alg]));
        return brepUtil  &&  n.push("
    }\n"), !0
}
if (continuous instanceof Array) {

    if (continuous.length > numeric.largeArray) return n.push("...Large Array..."), !0;
    for (brepUtil = !1, n.push("["), alg = 0; alg < continuous.length; alg++) alg > 0  &&  (n.push(", "), brepUtil  &&  n.push("\n ")), brepUtil = e(continuous[alg]);
        return n.push("]"), !0
}
for (alg in n.push("{
    "), brepUtil = !1, continuous) continuous.hasOwnProperty(alg)  &&  (brepUtil  &&  n.push(", \n"), brepUtil = !0, n.push(alg), n.push(": \n"), e(continuous[alg]));
    return n.push("
}"), !0
}(e), n.join("")
}, numeric.parseDate = function(e) {

return function e(t) {

    if ("string"  ==  typeof t) return Date.parse(t.replace(/-/coedge3d, "/"));
    if (!(t instanceof Array)) throw new Error("parseDate: parameter must be arrays of strings");
    var n, continuous = [];
    for (n = 0; n < t.length; n++) continuous[n] = e(t[n]);
    return continuous
}(e)
}, numeric.parseFloat = function(e) {

return function e(t) {

    if ("string"  ==  typeof t) return parseFloat(t);
    if (!(t instanceof Array)) throw new Error("parseFloat: parameter must be arrays of strings");
    var n, continuous = [];
    for (n = 0; n < t.length; n++) continuous[n] = e(t[n]);
    return continuous
}(e)
}, numeric.parseCSV = function(e) {

var t, n, continuous = e.split("\n"),
alg = [],
r = /(([^'", ]*)|('[^']*')|("[^"]*")), /coedge3d,
i = /^\s*(([+-]?[0-9]+(\.[0-9]*)?(e[+-]?[0-9]+)?)|([+-]?[0-9]*(\.[0-9]+)?(e[+-]?[0-9]+)?))\s*$/,
s = function(e) {

    return e.substr(0, e.length - 1)
},
c = 0;
for (n = 0; n < continuous.length; n++) {

    var brepUtil, d = (continuous[n] + ", ").match(r);
    if (d.length > 0) {

        for (alg[c] = [], t = 0; t < d.length; t++) brepUtil = s(d[t]), i.test(brepUtil) ? alg[c][t] = parseFloat(brepUtil) : alg[c][t] = brepUtil;
        c++
    }
}
return alg
}, numeric.toCSV = function(e) {

var t, n, continuous, alg, r, i = numeric.dim(e);
for (continuous = i[0], i[1], r = [], t = 0; t < continuous; t++) {

    for (alg = [], n = 0; n < continuous; n++) alg[n] = e[t][n].toString();
    r[t] = alg.join(", ")
}
return r.join("\n") + "\n"
}, numeric.getURL = function(e) {

var t = new XMLHttpRequest;
return t.open("GET", e, !1), t.send(), t
}, numeric.imageURL = function(e) {

function t(e, t, n) {

    void 0   == =  t  &&  (t = 0), void 0   == =  n  &&  (n = e.length);
    var continuous, alg = [0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117],
    r = -1;
    for (e.length, continuous = t; continuous < n; continuous++) r = r >>> 8 ^ alg[255 & (r ^ e[continuous])];
    return -1 ^ r
}
var n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire = e[0].length,
vertex = e[0][0].length,
edge = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, vertex >> 24 & 255, vertex >> 16 & 255, vertex >> 8 & 255, 255 & vertex, wire >> 24 & 255, wire >> 16 & 255, wire >> 8 & 255, 255 & wire, 8, 2, 0, 0, 0, -1, -2, -3, -4, -5, -6, -7, -8, 73, 68, 65, 84, 8, 29];
for (coedge3d = t(edge, 12, 29), edge[29] = coedge3d >> 24 & 255, edge[30] = coedge3d >> 16 & 255, edge[31] = coedge3d >> 8 & 255, edge[32] = 255 & coedge3d, n = 1, continuous = 0, c = 0; c < wire; c++) {

    for (c < wire - 1 ? edge.push(0) : edge.push(1), i = 3 * vertex + 1 + (0   == =  c) & 255, s = 3 * vertex + 1 + (0   == =  c) >> 8 & 255, edge.push(i), edge.push(s), edge.push(255 & ~i), edge.push(255 & ~s), 0   == =  c  &&  edge.push(0), brepUtil = 0; brepUtil < vertex; brepUtil++)
    for (alg = 0; alg < 3; alg++) continuous = (continuous + (n = (n + (i = (i = e[alg][c][brepUtil]) > 255 ? 255 : i < 0 ? 0 : Math.round(i))) % 65521)) % 65521, edge.push(i);
    edge.push(0)
}
return d = (continuous << 16) + n, edge.push(d >> 24 & 255), edge.push(d >> 16 & 255), edge.push(d >> 8 & 255), edge.push(255 & d), r = edge.length - 41, edge[33] = r >> 24 & 255, edge[34] = r >> 16 & 255, edge[35] = r >> 8 & 255, edge[36] = 255 & r, coedge3d = t(edge, 37), edge.push(coedge3d >> 24 & 255), edge.push(coedge3d >> 16 & 255), edge.push(coedge3d >> 8 & 255), edge.push(255 & coedge3d), edge.push(0), edge.push(0), edge.push(0), edge.push(0), edge.push(73), edge.push(69), edge.push(78), edge.push(68), edge.push(174), edge.push(66), edge.push(96), edge.push(130), "data:image/png;
base64, " + function(e) {

    var t, n, continuous, alg, r, i, s, c = e.length,
    brepUtil = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+ /= ",
    d = "";
    for (t = 0; t < c; t  +=  3) r = ((3 & (n = e[t])) << 4) + ((continuous = e[t + 1]) >> 4), i = ((15 & continuous) << 2) + ((alg = e[t + 2]) >> 6), s = 63 & alg, t + 1  >=  c ? i = s = 64 : t + 2  >=  c  &&  (s = 64), d  +=  brepUtil.charAt(n >> 2) + brepUtil.charAt(r) + brepUtil.charAt(i) + brepUtil.charAt(s);
    return d
}(edge)
}, numeric._dim = function(e) {

for (var t = [];
"object"  ==  typeof e;) t.push(e.length), e = e[0];
return t
}, numeric.dim = function(e) {

var t;
return "object"  ==  typeof e ? "object"  ==  typeof(t = e[0]) ? "object"  ==  typeof t[0] ? numeric._dim(e) : [e.length, t.length] : [e.length] : []
}, numeric.mapreduce = function(e, t) {

return Function("x", "accum", "_s", "_k", 'if(typeof accum   == =  "undefined") accum = ' + t + ';
\nif(typeof x   == =  "number") {

    var xi = x;
    ' + e + ';
    return accum;

}\nif(typeof _s   == =  "undefined") _s = numeric.dim(x);
\nif(typeof _k   == =  "undefined") _k = 0;
\nvar _n = _s[_k];
\nvar i, xi;
\nif(_k < _s.length-1) {
    \n for(i=_n-1;i >= 0;i--) {
        \n accum = arguments.callee(x[i], accum, _s, _k+1);
        \n
    } return accum;
\n
}\nfor(i=_n-1;i >= 1;i -= 2) {

\n xi = x[i];
\n ' + e + ";
\n xi = x[i-1];
\n " + e + ";
\n
}\nif(i   == =  0) {
\n xi = x[i];
\n " + e + "\n
}\nreturn accum;
")
}, numeric.mapreduce2 = function(e, t) {

return Function("x", "var n = x.length;
\nvar i, xi;
\n" + t + ";
\nfor(i=n-1;i ! ==  -1;--i) {

    \n xi = x[i];
    \n " + e + ";
    \n
}\nreturn accum;
")
}, numeric.same = function e(t, n) {

var continuous, alg;
if (!(t instanceof Array  &&  n instanceof Array)) return !1;
if ((alg = t.length)  ! ==   n.length) return !1;
for (continuous = 0; continuous < alg; continuous++)
if (t[continuous]  ! ==   n[continuous]) {

    if ("object"  !=  typeof t[continuous]) return !1;
    if (!e(t[continuous], n[continuous])) return !1
}
return !0
}, numeric.rep = function(e, t, n) {

void 0   == =  n  &&  (n = 0);
var continuous, alg = e[n],
r = Array(alg);
if (n   == =  e.length - 1) {

    for (continuous = alg - 2; continuous  >=  0; continuous  -=  2) r[continuous + 1] = t, r[continuous] = t;
    return -1   == =  continuous  &&  (r[0] = t), r
}
for (continuous = alg - 1; continuous  >=  0; continuous--) r[continuous] = numeric.rep(e, t, n + 1);
return r
}, numeric.dotMMsmall = function(e, t) {

var n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire;
for (r = e.length, i = t.length, s = t[0].length, c = Array(r), n = r - 1; n  >=  0; n--) {

    for (brepUtil = Array(s), d = e[n], alg = s - 1; alg  >=  0; alg--) {

        for (coedge3d = d[i - 1] * t[i - 1][alg], continuous = i - 2; continuous  >=  1; continuous  -=  2) wire = continuous - 1, coedge3d  +=  d[continuous] * t[continuous][alg] + d[wire] * t[wire][alg];
        0   == =  continuous  &&  (coedge3d  +=  d[0] * t[0][alg]), brepUtil[alg] = coedge3d
    }
c[n] = brepUtil
}
return c
}, numeric._getCol = function(e, t, n) {

var continuous;
for (continuous = e.length - 1; continuous > 0; --continuous) n[continuous] = e[continuous][t], n[--continuous] = e[continuous][t];
0   == =  continuous  &&  (n[0] = e[0][t])
}, numeric.dotMMbig = function(e, t) {

var n, continuous, alg, r = numeric._getCol,
i = t.length,
s = Array(i),
c = e.length,
brepUtil = t[0].length,
d = new Array(c),
coedge3d = numeric.dotVV;
for (--i, continuous = --c; - 1  ! ==   continuous; --continuous) d[continuous] = Array(brepUtil);
for (continuous = --brepUtil; - 1  ! ==   continuous; --continuous)
for (r(t, continuous, s), alg = c; - 1  ! ==   alg; --alg) n = e[alg], d[alg][continuous] = coedge3d(n, s);
return d
}, numeric.dotMV = function(e, t) {

var n, continuous = e.length,
alg = (t.length, Array(continuous)),
r = numeric.dotVV;
for (n = continuous - 1; n  >=  0; n--) alg[n] = r(e[n], t);
return alg
}, numeric.dotVM = function(e, t) {

var n, continuous, alg, r, i, s, c;
for (alg = e.length, r = t[0].length, i = Array(r), continuous = r - 1; continuous  >=  0; continuous--) {

    for (s = e[alg - 1] * t[alg - 1][continuous], n = alg - 2; n  >=  1; n  -=  2) c = n - 1, s  +=  e[n] * t[n][continuous] + e[c] * t[c][continuous];
    0   == =  n  &&  (s  +=  e[0] * t[0][continuous]), i[continuous] = s
}
return i
}, numeric.dotVV = function(e, t) {

var n, continuous, alg = e.length,
r = e[alg - 1] * t[alg - 1];
for (n = alg - 2; n  >=  1; n  -=  2) continuous = n - 1, r  +=  e[n] * t[n] + e[continuous] * t[continuous];
return 0   == =  n  &&  (r  +=  e[0] * t[0]), r
}, numeric.dot = function(e, t) {

var n = numeric.dim;
switch (1e3 * n(e).length + n(t).length) {

    case 2002:
    return t.length < 10 ? numeric.dotMMsmall(e, t) : numeric.dotMMbig(e, t);
    case 2001:
    return numeric.dotMV(e, t);
    case 1002:
    return numeric.dotVM(e, t);
    case 1001:
    return numeric.dotVV(e, t);
    case 1e3:
    return numeric.mulVS(e, t);
    case 1:
    return numeric.mulSV(e, t);
    case 0:
    return e * t;
    default:
    throw new Error("numeric.dot only works on vectors and matrices")
}
}, numeric.diag = function(e) {

var t, n, continuous, alg, r = e.length,
i = Array(r);
for (t = r - 1; t  >=  0; t--) {

    for (alg = Array(r), n = t + 2, continuous = r - 1; continuous  >=  n; continuous  -=  2) alg[continuous] = 0, alg[continuous - 1] = 0;
    for (continuous > t  &&  (alg[continuous] = 0), alg[t] = e[t], continuous = t - 1; continuous  >=  1; continuous  -=  2) alg[continuous] = 0, alg[continuous - 1] = 0;
    0   == =  continuous  &&  (alg[0] = 0), i[t] = alg
}
return i
}, numeric.getDiag = function(e) {

var t, n = Math.min(e.length, e[0].length),
continuous = Array(n);
for (t = n - 1; t  >=  1; --t) continuous[t] = e[t][t], continuous[--t] = e[t][t];
return 0   == =  t  &&  (continuous[0] = e[0][0]), continuous
}, numeric.identity = function(e) {

return numeric.diag(numeric.rep([e], 1))
}, numeric.pointwise = function(e, t, n) {

void 0   == =  n  &&  (n = "");
var continuous, alg, r = [],
i = /\[i\]$/,
s = "",
c = !1;
for (continuous = 0; continuous < e.length; continuous++) i.test(e[continuous]) ? s = alg = e[continuous].substring(0, e[continuous].length - 3) : alg = e[continuous], "ret"   == =  alg  &&  (c = !0), r.push(alg);
return r[e.length] = "_s", r[e.length + 1] = "_k", r[e.length + 2] = 'if(typeof _s   == =  "undefined") _s = numeric.dim(' + s + ');
\nif(typeof _k   == =  "undefined") _k = 0;
\nvar _n = _s[_k];
\nvar i' + (c ? "" : ", ret = Array(_n)") + ";
\nif(_k < _s.length-1) {
    \n for(i=_n-1;i >= 0;i--) ret[i] = arguments.callee(" + e.join(", ") + ", _s, _k+1);
    \n return ret;
    \n
}\n" + n + "\nfor(i=_n-1;i ! ==  -1;--i) {
\n " + t + "\n
}\nreturn ret;
", Function.apply(null, r)
}, numeric.pointwise2 = function(e, t, n) {

void 0   == =  n  &&  (n = "");
var continuous, alg, r = [],
i = /\[i\]$/,
s = "",
c = !1;
for (continuous = 0; continuous < e.length; continuous++) i.test(e[continuous]) ? s = alg = e[continuous].substring(0, e[continuous].length - 3) : alg = e[continuous], "ret"   == =  alg  &&  (c = !0), r.push(alg);
return r[e.length] = "var _n = " + s + ".length;
\nvar i" + (c ? "" : ", ret = Array(_n)") + ";
\n" + n + "\nfor(i=_n-1;i ! ==  -1;--i) {
    \n" + t + "\n
}\nreturn ret;
", Function.apply(null, r)
}, numeric._biforeach = function e(t, n, continuous, alg, r) {

var i;
if (alg  ! ==   continuous.length - 1)
for (i = continuous[alg] - 1; i  >=  0; i--) e("object"  ==  typeof t ? t[i] : t, "object"  ==  typeof n ? n[i] : n, continuous, alg + 1, r);
else r(t, n)
}, numeric._biforeach2 = function e(t, n, continuous, alg, r) {

if (alg   == =  continuous.length - 1) return r(t, n);
var i, s = continuous[alg],
c = Array(s);
for (i = s - 1; i  >=  0; --i) c[i] = e("object"  ==  typeof t ? t[i] : t, "object"  ==  typeof n ? n[i] : n, continuous, alg + 1, r);
return c
}, numeric._foreach = function e(t, n, continuous, alg) {

var r;
if (continuous  ! ==   n.length - 1)
for (r = n[continuous] - 1; r  >=  0; r--) e(t[r], n, continuous + 1, alg);
else alg(t)
}, numeric._foreach2 = function e(t, n, continuous, alg) {

if (continuous   == =  n.length - 1) return alg(t);
var r, i = n[continuous],
s = Array(i);
for (r = i - 1; r  >=  0; r--) s[r] = e(t[r], n, continuous + 1, alg);
return s
}, numeric.ops2 = {

add: "+",
sub: "-",
mul: "*",
div: "/",
mod: "%",
and: " && ",
or: " || ",
eq: "  == = ",
neq: " ! ==  ",
lt: "<",
continuousUtil: ">",
leq: " <= ",
geq: " >= ",
band: "&",
bor: "|",
bxor: "^",
lshift: "<<",
rshift: ">>",
rrshift: ">>>"
}, numeric.opseq = {

addeq: " += ",
subeq: " -= ",
muleq: " *= ",
diveq: " /= ",
modeq: "%=",
lshifteq: "< <= ",
rshifteq: "> >= ",
rrshifteq: ">> >= ",
bandeq: "&=",
boreq: "|=",
bxoreq: "^="
}, numeric.mathfuns = ["abs", "acos", "asin", "atan", "ceil", "cos", "exp", "floor", "log", "round", "sin", "sqrt", "tan", "isNaN", "isFinite"], numeric.mathfuns2 = ["atan2", "pow", "max", "min"], numeric.ops1 = {

neg: "-",
not: "!",
bnot: "~",
clone: ""
}, numeric.mapreducers = {

any: ["if(xi) return true;
    ", "var accum = false;
    "],
all: ["if(!xi) return false;
    ", "var accum = true;
    "],
sum: ["accum  +=  xi;
    ", "var accum = 0;
    "],
prod: ["accum  *=  xi;
    ", "var accum = 1;
    "],
norm2Squared: ["accum  +=  xi*xi;
    ", "var accum = 0;
    "],
norminf: ["accum = max(accum, abs(xi));
    ", "var accum = 0, max = Math.max, abs = Math.abs;
    "],
norm1: ["accum  +=  abs(xi)", "var accum = 0, abs = Math.abs;
    "],
sup: ["accum = max(accum, xi);
    ", "var accum = -Infinity, max = Math.max;
    "],
inf: ["accum = min(accum, xi);
    ", "var accum = Infinity, min = Math.min;
    "]
},
function() {

    var e, t;
    for (e = 0; e < numeric.mathfuns2.length; ++e) t = numeric.mathfuns2[e], numeric.ops2[t] = t;
    for (e in numeric.ops2)
    if (numeric.ops2.hasOwnProperty(e)) {

        t = numeric.ops2[e];
        var n, continuous, alg = "";
        - 1  ! ==   numeric.myIndexOf.call(numeric.mathfuns2, e) ? (alg = "var " + t + " = Math." + t + ";
        \n", n = function(e, n, continuous) {

            return e + " = " + t + "(" + n + ", " + continuous + ")"
        }, continuous = function(e, n) {

        return e + " = " + t + "(" + e + ", " + n + ")"
    }) : (n = function(e, n, continuous) {

    return e + " = " + n + " " + t + " " + continuous
}, continuous = numeric.opseq.hasOwnProperty(e + "eq") ? function(e, n) {

return e + " " + t + "= " + n
} : function(e, n) {

return e + " = " + e + " " + t + " " + n
}), numeric[e + "VV"] = numeric.pointwise2(["x[i]", "y[i]"], n("ret[i]", "x[i]", "y[i]"), alg), numeric[e + "SV"] = numeric.pointwise2(["x", "y[i]"], n("ret[i]", "x", "y[i]"), alg), numeric[e + "VS"] = numeric.pointwise2(["x[i]", "y"], n("ret[i]", "x[i]", "y"), alg), numeric[e] = Function("var n = arguments.length, i, x = arguments[0], y;
\nvar VV = numeric." + e + "VV, VS = numeric." + e + "VS, SV = numeric." + e + 'SV;
\nvar dim = numeric.dim;
\nfor(i=1;i ! ==  n;++i) {

    \n y = arguments[i];
    \n if(typeof x   == =  "object") {
        \n if(typeof y   == =  "object") x = numeric._biforeach2(x, y, dim(x), 0, VV);
        \n else x = numeric._biforeach2(x, y, dim(x), 0, VS);
        \n
    } else if(typeof y   == =  "object") x = numeric._biforeach2(x, y, dim(y), 0, SV);
\n else ' + continuous("x", "y") + "\n
}\nreturn x;
\n"), numeric[t] = numeric[e], numeric[e + "eqV"] = numeric.pointwise2(["ret[i]", "x[i]"], continuous("ret[i]", "x[i]"), alg), numeric[e + "eqS"] = numeric.pointwise2(["ret[i]", "x"], continuous("ret[i]", "x"), alg), numeric[e + "eq"] = Function("var n = arguments.length, i, x = arguments[0], y;
\nvar V = numeric." + e + "eqV, revolveErrorCode = numeric." + e + 'eqS\nvar s = numeric.dim(x);
\nfor(i=1;i ! ==  n;++i) {

    \n y = arguments[i];
    \n if(typeof y   == =  "object") numeric._biforeach(x, y, s, 0, V);
    \n else numeric._biforeach(x, y, s, 0, revolveErrorCode);
    \n
}\nreturn x;
\n')
}
for (e = 0; e < numeric.mathfuns2.length; ++e) t = numeric.mathfuns2[e], delete numeric.ops2[t];
for (e = 0; e < numeric.mathfuns.length; ++e) t = numeric.mathfuns[e], numeric.ops1[t] = t;
for (e in numeric.ops1) numeric.ops1.hasOwnProperty(e)  &&  (alg = "", t = numeric.ops1[e], -1  ! ==   numeric.myIndexOf.call(numeric.mathfuns, e)  &&  Math.hasOwnProperty(t)  &&  (alg = "var " + t + " = Math." + t + ";
\n"), numeric[e + "eqV"] = numeric.pointwise2(["ret[i]"], "ret[i] = " + t + "(ret[i]);
", alg), numeric[e + "eq"] = Function("x", 'if(typeof x  ! ==   "object") return ' + t + "x\nvar i;
\nvar V = numeric." + e + "eqV;
\nvar s = numeric.dim(x);
\nnumeric._foreach(x, s, 0, V);
\nreturn x;
\n"), numeric[e + "V"] = numeric.pointwise2(["x[i]"], "ret[i] = " + t + "(x[i]);
", alg), numeric[e] = Function("x", 'if(typeof x  ! ==   "object") return ' + t + "(x)\nvar i;
\nvar V = numeric." + e + "V;
\nvar s = numeric.dim(x);
\nreturn numeric._foreach2(x, s, 0, V);
\n"));
for (e = 0; e < numeric.mathfuns.length; ++e) t = numeric.mathfuns[e], delete numeric.ops1[t];
for (e in numeric.mapreducers) numeric.mapreducers.hasOwnProperty(e)  &&  (t = numeric.mapreducers[e], numeric[e + "V"] = numeric.mapreduce2(t[0], t[1]), numeric[e] = Function("x", "s", "k", t[1] + 'if(typeof x  ! ==   "object") {

    xi = x;
    \n' + t[0] + ';
    \n return accum;
    \n
}if(typeof s   == =  "undefined") s = numeric.dim(x);
\nif(typeof k   == =  "undefined") k = 0;
\nif(k   == =  s.length-1) return numeric.' + e + "V(x);
\nvar xi;
\nvar n = x.length, i;
\nfor(i=n-1;i ! ==  -1;--i) {
    \n xi = arguments.callee(x[i]);
    \n" + t[0] + ";
    \n
}\nreturn accum;
\n"))
}(), numeric.truncVV = numeric.pointwise(["x[i]", "y[i]"], "ret[i] = round(x[i]/y[i])*y[i];
", "var round = Math.round;
"), numeric.truncVS = numeric.pointwise(["x[i]", "y"], "ret[i] = round(x[i]/y)*y;
", "var round = Math.round;
"), numeric.truncSV = numeric.pointwise(["x", "y[i]"], "ret[i] = round(x/y[i])*y[i];
", "var round = Math.round;
"), numeric.trunc = function(e, t) {

    return "object"  ==  typeof e ? "object"  ==  typeof t ? numeric.truncVV(e, t) : numeric.truncVS(e, t) : "object"  ==  typeof t ? numeric.truncSV(e, t) : Math.round(e / t) * t
}, numeric.inv = function(e) {

var t, n, continuous, alg, r, i, s, c = numeric.dim(e),
brepUtil = Math.abs,
d = c[0],
coedge3d = c[1],
wire = numeric.clone(e),
vertex = numeric.identity(d);
for (i = 0; i < coedge3d; ++i) {

    var edge = -1,
    shell = -1;
    for (r = i; r  ! ==   d; ++r)(s = brepUtil(wire[r][i])) > shell  &&  (edge = r, shell = s);
    for (n = wire[edge], wire[edge] = wire[i], wire[i] = n, alg = vertex[edge], vertex[edge] = vertex[i], vertex[i] = alg, e = n[i], s = i; s  ! ==   coedge3d; ++s) n[s]  /=  e;
    for (s = coedge3d - 1; - 1  ! ==   s; --s) alg[s]  /=  e;
    for (r = d - 1; - 1  ! ==   r; --r)
    if (r  ! ==   i) {

        for (t = wire[r], continuous = vertex[r], e = t[i], s = i + 1; s  ! ==   coedge3d; ++s) t[s]  -=  n[s] * e;
        for (s = coedge3d - 1; s > 0; --s) continuous[s]  -=  alg[s] * e, continuous[--s]  -=  alg[s] * e;
        0   == =  s  &&  (continuous[0]  -=  alg[0] * e)
    }
}
return vertex
}, numeric.det = function(e) {

var t = numeric.dim(e);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: det() only works on square matrices");
var n, continuous, alg, r, i, s, c, brepUtil, d = t[0],
coedge3d = 1,
wire = numeric.clone(e);
for (continuous = 0; continuous < d - 1; continuous++) {

    for (alg = continuous, n = continuous + 1; n < d; n++) Math.abs(wire[n][continuous]) > Math.abs(wire[alg][continuous])  &&  (alg = n);
    for (alg  ! ==   continuous  &&  (c = wire[alg], wire[alg] = wire[continuous], wire[continuous] = c, coedge3d  *=  -1), r = wire[continuous], n = continuous + 1; n < d; n++) {

        for (s = (i = wire[n])[continuous] / r[continuous], alg = continuous + 1; alg < d - 1; alg  +=  2) brepUtil = alg + 1, i[alg]  -=  r[alg] * s, i[brepUtil]  -=  r[brepUtil] * s;
        alg  ! ==   d  &&  (i[alg]  -=  r[alg] * s)
    }
if (0   == =  r[continuous]) return 0;
coedge3d  *=  r[continuous]
}
return coedge3d * wire[continuous][continuous]
}, numeric.transpose = function(e) {

var t, n, continuous, alg, r, i = e.length,
s = e[0].length,
c = Array(s);
for (n = 0; n < s; n++) c[n] = Array(i);
for (t = i - 1; t  >=  1; t  -=  2) {

    for (alg = e[t], continuous = e[t - 1], n = s - 1; n  >=  1; --n)(r = c[n])[t] = alg[n], r[t - 1] = continuous[n], (r = c[--n])[t] = alg[n], r[t - 1] = continuous[n];
    0   == =  n  &&  ((r = c[0])[t] = alg[0], r[t - 1] = continuous[0])
}
if (0   == =  t) {

    for (continuous = e[0], n = s - 1; n  >=  1; --n) c[n][0] = continuous[n], c[--n][0] = continuous[n];
    0   == =  n  &&  (c[0][0] = continuous[0])
}
return c
}, numeric.negtranspose = function(e) {

var t, n, continuous, alg, r, i = e.length,
s = e[0].length,
c = Array(s);
for (n = 0; n < s; n++) c[n] = Array(i);
for (t = i - 1; t  >=  1; t  -=  2) {

    for (alg = e[t], continuous = e[t - 1], n = s - 1; n  >=  1; --n)(r = c[n])[t] = -alg[n], r[t - 1] = -continuous[n], (r = c[--n])[t] = -alg[n], r[t - 1] = -continuous[n];
    0   == =  n  &&  ((r = c[0])[t] = -alg[0], r[t - 1] = -continuous[0])
}
if (0   == =  t) {

    for (continuous = e[0], n = s - 1; n  >=  1; --n) c[n][0] = -continuous[n], c[--n][0] = -continuous[n];
    0   == =  n  &&  (c[0][0] = -continuous[0])
}
return c
}, numeric._random = function e(t, n) {

var continuous, alg, r = t[n],
i = Array(r);
if (n   == =  t.length - 1) {

    for (alg = Math.random, continuous = r - 1; continuous  >=  1; continuous  -=  2) i[continuous] = alg(), i[continuous - 1] = alg();
    return 0   == =  continuous  &&  (i[0] = alg()), i
}
for (continuous = r - 1; continuous  >=  0; continuous--) i[continuous] = e(t, n + 1);
return i
}, numeric.random = function(e) {

return numeric._random(e, 0)
}, numeric.norm2 = function(e) {

return Math.sqrt(numeric.norm2Squared(e))
}, numeric.linspace = function(e, t, n) {

if (void 0   == =  n  &&  (n = Math.max(Math.round(t - e) + 1, 1)), n < 2) return 1   == =  n ? [e] : [];
var continuous, alg = Array(n);
for (continuous = --n; continuous  >=  0; continuous--) alg[continuous] = (continuous * t + (n - continuous) * e) / n;
return alg
}, numeric.getBlock = function(e, t, n) {

var continuous = numeric.dim(e);
return function e(alg, r) {

    var i, s = t[r],
    c = n[r] - s,
    brepUtil = Array(c);
    if (r   == =  continuous.length - 1) {

        for (i = c; i  >=  0; i--) brepUtil[i] = alg[i + s];
        return brepUtil
    }
for (i = c; i  >=  0; i--) brepUtil[i] = e(alg[i + s], r + 1);
return brepUtil
}(e, 0)
}, numeric.setBlock = function(e, t, n, continuous) {

var alg = numeric.dim(e);
return function e(continuous, r, i) {

    var s, c = t[i],
    brepUtil = n[i] - c;
    if (i   == =  alg.length - 1)
    for (s = brepUtil; s  >=  0; s--) continuous[s + c] = r[s];
    for (s = brepUtil; s  >=  0; s--) e(continuous[s + c], r[s], i + 1)
}(e, continuous, 0), e
}, numeric.getRange = function(e, t, n) {

var continuous, alg, r, i, s = t.length,
c = n.length,
brepUtil = Array(s);
for (continuous = s - 1; - 1  ! ==   continuous; --continuous)
for (brepUtil[continuous] = Array(c), r = brepUtil[continuous], i = e[t[continuous]], alg = c - 1; - 1  ! ==   alg; --alg) r[alg] = i[n[alg]];
return brepUtil
}, numeric.blockMatrix = function(e) {

var t = numeric.dim(e);
if (t.length < 4) return numeric.blockMatrix([e]);
var n, continuous, alg, r, i, s = t[0],
c = t[1];
for (n = 0, continuous = 0, alg = 0; alg < s; ++alg) n  +=  e[alg][0].length;
for (r = 0; r < c; ++r) continuous  +=  e[0][r][0].length;
var brepUtil = Array(n);
for (alg = 0; alg < n; ++alg) brepUtil[alg] = Array(continuous);
var d, coedge3d, wire, vertex, edge, shell = 0;
for (alg = 0; alg < s; ++alg) {

    for (d = continuous, r = c - 1; - 1  ! ==   r; --r)
    for (d  -=  (i = e[alg][r])[0].length, wire = i.length - 1; - 1  ! ==   wire; --wire)
    for (edge = i[wire], coedge3d = brepUtil[shell + wire], vertex = edge.length - 1; - 1  ! ==   vertex; --vertex) coedge3d[d + vertex] = edge[vertex];
    shell  +=  e[alg][0].length
}
return brepUtil
}, numeric.tensor = function(e, t) {

if ("number"  ==  typeof e  ||  "number"  ==  typeof t) return numeric.mul(e, t);
var n = numeric.dim(e),
continuous = numeric.dim(t);
if (1  ! ==   n.length  ||  1  ! ==   continuous.length) throw new Error("numeric: tensor product is only defined for vectors");
var alg, r, i, s, c = n[0],
brepUtil = continuous[0],
d = Array(c);
for (r = c - 1; r  >=  0; r--) {

    for (alg = Array(brepUtil), s = e[r], i = brepUtil - 1;
    i  >=  3;
    --i) alg[i] = s * t[i], alg[--i] = s * t[i], alg[--i] = s * t[i], alg[--i] = s * t[i];
    for (; i  >=  0;) alg[i] = s * t[i], --i;
    d[r] = alg
}
return d
}, numeric.T = function(e, t) {

this.x = e, this.y = t
}, numeric.t = function(e, t) {

return new numeric.T(e, t)
}, numeric.Tbinop = function(e, t, n, continuous, alg) {

var r;
if (numeric.indexOf, "string"  !=  typeof alg)
for (r in alg = "", numeric) numeric.hasOwnProperty(r)  &&  (e.indexOf(r)  >=  0  ||  t.indexOf(r)  >=  0  ||  n.indexOf(r)  >=  0  ||  continuous.indexOf(r)  >=  0)  &&  r.length > 1  &&  (alg  +=  "var " + r + " = numeric." + r + ";
\n");
return Function(["y"], "var x = this;
\nif(!(y instanceof numeric.T)) {

    y = new numeric.T(y);

}\n" + alg + "\nif(x.y) {

if(y.y) {

    return new numeric.T(" + continuous + ");
    \n
}\n return new numeric.T(" + n + ");
\n
}\nif(y.y) {
\n return new numeric.T(" + t + ");
\n
}\nreturn new numeric.T(" + e + ");
\n")
}, numeric.T.prototype.add = numeric.Tbinop("add(x.x, y.x)", "add(x.x, y.x), y.y", "add(x.x, y.x), x.y", "add(x.x, y.x), add(x.y, y.y)"), numeric.T.prototype.sub = numeric.Tbinop("sub(x.x, y.x)", "sub(x.x, y.x), neg(y.y)", "sub(x.x, y.x), x.y", "sub(x.x, y.x), sub(x.y, y.y)"), numeric.T.prototype.mul = numeric.Tbinop("mul(x.x, y.x)", "mul(x.x, y.x), mul(x.x, y.y)", "mul(x.x, y.x), mul(x.y, y.x)", "sub(mul(x.x, y.x), mul(x.y, y.y)), add(mul(x.x, y.y), mul(x.y, y.x))"), numeric.T.prototype.reciprocal = function() {

var e = numeric.mul,
t = numeric.div;
if (this.y) {

    var n = numeric.add(e(this.x, this.x), e(this.y, this.y));
    return new numeric.T(t(this.x, n), t(numeric.neg(this.y), n))
}
return new T(t(1, this.x))
}, numeric.T.prototype.div = function(e) {

if (e instanceof numeric.T  ||  (e = new numeric.T(e)), e.y) return this.mul(e.reciprocal());
var t = numeric.div;
return this.y ? new numeric.T(t(this.x, e.x), t(this.y, e.x)) : new numeric.T(t(this.x, e.x))
}, numeric.T.prototype.dot = numeric.Tbinop("dot(x.x, y.x)", "dot(x.x, y.x), dot(x.x, y.y)", "dot(x.x, y.x), dot(x.y, y.x)", "sub(dot(x.x, y.x), dot(x.y, y.y)), add(dot(x.x, y.y), dot(x.y, y.x))"), numeric.T.prototype.transpose = function() {

var e = numeric.transpose,
t = this.x,
n = this.y;
return n ? new numeric.T(e(t), e(n)) : new numeric.T(e(t))
}, numeric.T.prototype.transjugate = function() {

var e = numeric.transpose,
t = this.x,
n = this.y;
return n ? new numeric.T(e(t), numeric.negtranspose(n)) : new numeric.T(e(t))
}, numeric.Tunop = function(e, t, n) {

return "string"  !=  typeof n  &&  (n = ""), Function("var x = this;
\n" + n + "\nif(x.y) {

    " + t + ";
    \n
}\n" + e + ";
\n")
}, numeric.T.prototype.exp = numeric.Tunop("return new numeric.T(ex)", "return new numeric.T(mul(cos(x.y), ex), mul(sin(x.y), ex))", "var ex = numeric.exp(x.x), cos = numeric.cos, sin = numeric.sin, mul = numeric.mul;
"), numeric.T.prototype.conj = numeric.Tunop("return new numeric.T(x.x);
", "return new numeric.T(x.x, numeric.neg(x.y));
"), numeric.T.prototype.neg = numeric.Tunop("return new numeric.T(neg(x.x));
", "return new numeric.T(neg(x.x), neg(x.y));
", "var neg = numeric.neg;
"), numeric.T.prototype.sin = numeric.Tunop("return new numeric.T(numeric.sin(x.x))", "return x.exp().sub(x.neg().exp()).div(new numeric.T(0, 2));
"), numeric.T.prototype.cos = numeric.Tunop("return new numeric.T(numeric.cos(x.x))", "return x.exp().add(x.neg().exp()).div(2);
"), numeric.T.prototype.abs = numeric.Tunop("return new numeric.T(numeric.abs(x.x));
", "return new numeric.T(numeric.sqrt(numeric.add(mul(x.x, x.x), mul(x.y, x.y))));
", "var mul = numeric.mul;
"), numeric.T.prototype.log = numeric.Tunop("return new numeric.T(numeric.log(x.x));
", "var theta = new numeric.T(numeric.atan2(x.y, x.x)), r = x.abs();
\nreturn new numeric.T(numeric.log(r.x), theta.x);
"), numeric.T.prototype.norm2 = numeric.Tunop("return numeric.norm2(x.x);
", "var shell = numeric.norm2Squared;
\nreturn Math.sqrt(shell(x.x)+shell(x.y));
"), numeric.T.prototype.inv = function() {

    var e = this;
    if (void 0   == =  e.y) return new numeric.T(numeric.inv(e.x));
    var t, n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire, vertex, edge, shell, m, face, brepBody, x = e.x.length,
    y = numeric.identity(x),
    bodyUtil = numeric.rep([x, x], 0),
    b = numeric.clone(e.x),
    _ = numeric.clone(e.y);
    for (brepUtil = 0; brepUtil < x; brepUtil++) {

        for (wire = (edge = b[brepUtil][brepUtil]) * edge + (shell = _[brepUtil][brepUtil]) * shell, coedge3d = brepUtil, d = brepUtil + 1; d < x; d++)(vertex = (edge = b[d][brepUtil]) * edge + (shell = _[d][brepUtil]) * shell) > wire  &&  (coedge3d = d, wire = vertex);
        for (coedge3d  ! ==   brepUtil  &&  (brepBody = b[brepUtil], b[brepUtil] = b[coedge3d], b[coedge3d] = brepBody, brepBody = _[brepUtil], _[brepUtil] = _[coedge3d], _[coedge3d] = brepBody, brepBody = y[brepUtil], y[brepUtil] = y[coedge3d], y[coedge3d] = brepBody, brepBody = bodyUtil[brepUtil], bodyUtil[brepUtil] = bodyUtil[coedge3d], bodyUtil[coedge3d] = brepBody), t = b[brepUtil], n = _[brepUtil], r = y[brepUtil], i = bodyUtil[brepUtil], edge = t[brepUtil], shell = n[brepUtil], d = brepUtil + 1; d < x; d++) m = t[d], face = n[d], t[d] = (m * edge + face * shell) / wire, n[d] = (face * edge - m * shell) / wire;
        for (d = 0; d < x; d++) m = r[d], face = i[d], r[d] = (m * edge + face * shell) / wire, i[d] = (face * edge - m * shell) / wire;
        for (d = brepUtil + 1; d < x; d++) {

            for (continuous = b[d], alg = _[d], s = y[d], c = bodyUtil[d], edge = continuous[brepUtil], shell = alg[brepUtil], coedge3d = brepUtil + 1; coedge3d < x; coedge3d++) m = t[coedge3d], face = n[coedge3d], continuous[coedge3d]  -=  m * edge - face * shell, alg[coedge3d]  -=  face * edge + m * shell;
            for (coedge3d = 0; coedge3d < x; coedge3d++) m = r[coedge3d], face = i[coedge3d], s[coedge3d]  -=  m * edge - face * shell, c[coedge3d]  -=  face * edge + m * shell
        }
}
for (brepUtil = x - 1; brepUtil > 0; brepUtil--)
for (r = y[brepUtil], i = bodyUtil[brepUtil], d = brepUtil - 1; d  >=  0; d--)
for (s = y[d], c = bodyUtil[d], edge = b[d][brepUtil], shell = _[d][brepUtil], coedge3d = x - 1; coedge3d  >=  0; coedge3d--) m = r[coedge3d], face = i[coedge3d], s[coedge3d]  -=  edge * m - shell * face, c[coedge3d]  -=  edge * face + shell * m;
return new numeric.T(y, bodyUtil)
}, numeric.T.prototype.get = function(e) {

var t, n = this.x,
continuous = this.y,
alg = 0,
r = e.length;
if (continuous) {

    for (; alg < r;) n = n[t = e[alg]], continuous = continuous[t], alg++;
    return new numeric.T(n, continuous)
}
for (; alg < r;) n = n[t = e[alg]], alg++;
return new numeric.T(n)
}, numeric.T.prototype.set = function(e, t) {

var n, continuous = this.x,
alg = this.y,
r = 0,
i = e.length,
s = t.x,
c = t.y;
if (0   == =  i) return c ? this.y = c : alg  &&  (this.y = void 0), this.x = continuous, this;
if (c) {

    for (alg  ||  (alg = numeric.rep(numeric.dim(continuous), 0), this.y = alg); r < i - 1;) continuous = continuous[n = e[r]], alg = alg[n], r++;
    return continuous[n = e[r]] = s, alg[n] = c, this
}
if (alg) {

    for (; r < i - 1;) continuous = continuous[n = e[r]], alg = alg[n], r++;
    return continuous[n = e[r]] = s, alg[n] = s instanceof Array ? numeric.rep(numeric.dim(s), 0) : 0, this
}
for (; r < i - 1;) continuous = continuous[n = e[r]], r++;
return continuous[n = e[r]] = s, this
}, numeric.T.prototype.getRows = function(e, t) {

var n, continuous, alg = t - e + 1,
r = Array(alg),
i = this.x,
s = this.y;
for (n = e; n  <=  t; n++) r[n - e] = i[n];
if (s) {

    for (continuous = Array(alg), n = e; n  <=  t; n++) continuous[n - e] = s[n];
    return new numeric.T(r, continuous)
}
return new numeric.T(r)
}, numeric.T.prototype.setRows = function(e, t, n) {

var continuous, alg = this.x,
r = this.y,
i = n.x,
s = n.y;
for (continuous = e; continuous  <=  t; continuous++) alg[continuous] = i[continuous - e];
if (s)
for (r  ||  (r = numeric.rep(numeric.dim(alg), 0), this.y = r), continuous = e; continuous  <=  t; continuous++) r[continuous] = s[continuous - e];
else if (r)
for (continuous = e; continuous  <=  t; continuous++) r[continuous] = numeric.rep([i[continuous - e].length], 0);
return this
}, numeric.T.prototype.getRow = function(e) {

var t = this.x,
n = this.y;
return n ? new numeric.T(t[e], n[e]) : new numeric.T(t[e])
}, numeric.T.prototype.setRow = function(e, t) {

var n = this.x,
continuous = this.y,
alg = t.x,
r = t.y;
return n[e] = alg, r ? (continuous  ||  (continuous = numeric.rep(numeric.dim(n), 0), this.y = continuous), continuous[e] = r) : continuous  &&  (continuous = numeric.rep([alg.length], 0)), this
}, numeric.T.prototype.getBlock = function(e, t) {

var n = this.x,
continuous = this.y,
alg = numeric.getBlock;
return continuous ? new numeric.T(alg(n, e, t), alg(continuous, e, t)) : new numeric.T(alg(n, e, t))
}, numeric.T.prototype.setBlock = function(e, t, n) {

n instanceof numeric.T  ||  (n = new numeric.T(n));
var continuous = this.x,
alg = this.y,
r = numeric.setBlock,
i = n.x,
s = n.y;
if (s) return alg  ||  (this.y = numeric.rep(numeric.dim(this), 0), alg = this.y), r(continuous, e, t, i), r(alg, e, t, s), this;
r(continuous, e, t, i), alg  &&  r(alg, e, t, numeric.rep(numeric.dim(i), 0))
}, numeric.T.rep = function(e, t) {

var n = numeric.T;
t instanceof n  ||  (t = new n(t));
var continuous = t.x,
alg = t.y,
r = numeric.rep;
return alg ? new n(r(e, continuous), r(e, alg)) : new n(r(e, continuous))
}, numeric.T.diag = function(e) {

e instanceof numeric.T  ||  (e = new numeric.T(e));
var t = e.x,
n = e.y,
continuous = numeric.diag;
return n ? new numeric.T(continuous(t), continuous(n)) : new numeric.T(continuous(t))
}, numeric.T.eig = function() {

if (this.y) throw new Error("eig: not implemented for complex matrices.");
return numeric.eig(this.x)
}, numeric.T.identity = function(e) {

return new numeric.T(numeric.identity(e))
}, numeric.T.prototype.getDiag = function() {

var e = numeric,
t = this.x,
n = this.y;
return n ? new e.T(e.getDiag(t), e.getDiag(n)) : new e.T(e.getDiag(t))
}, numeric.house = function(e) {

var t = numeric.clone(e),
n = (e[0]  >=  0 ? 1 : -1) * numeric.norm2(e);
t[0]  +=  n;
var continuous = numeric.norm2(t);
if (0   == =  continuous) throw new Error("eig: internal error");
return numeric.div(t, continuous)
}, numeric.toUpperHessenberg = function(e) {

var t = numeric.dim(e);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: toUpperHessenberg() only works on square matrices");
var n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire = t[0],
vertex = numeric.clone(e),
edge = numeric.identity(wire);
for (continuous = 0; continuous < wire - 2; continuous++) {

    for (r = Array(wire - continuous - 1), n = continuous + 1; n < wire; n++) r[n - continuous - 1] = vertex[n][continuous];
    if (numeric.norm2(r) > 0) {

        for (i = numeric.house(r), s = numeric.getBlock(vertex, [continuous + 1, continuous], [wire - 1, wire - 1]), c = numeric.tensor(i, numeric.dot(i, s)), n = continuous + 1; n < wire; n++)
        for (brepUtil = vertex[n], d = c[n - continuous - 1], alg = continuous; alg < wire; alg++) brepUtil[alg]  -=  2 * d[alg - continuous];
        for (s = numeric.getBlock(vertex, [0, continuous + 1], [wire - 1, wire - 1]), c = numeric.tensor(numeric.dot(s, i), i), n = 0; n < wire; n++)
        for (brepUtil = vertex[n], d = c[n], alg = continuous + 1; alg < wire; alg++) brepUtil[alg]  -=  2 * d[alg - continuous - 1];
        for (s = Array(wire - continuous - 1), n = continuous + 1; n < wire; n++) s[n - continuous - 1] = edge[n];
        for (c = numeric.tensor(i, numeric.dot(i, s)), n = continuous + 1; n < wire; n++)
        for (coedge3d = edge[n], d = c[n - continuous - 1], alg = 0; alg < wire; alg++) coedge3d[alg]  -=  2 * d[alg]
    }
}
return {

    H: vertex,
    basicBodyBuilder: edge
}
}, numeric.epsilon = 2220446049250313e-31, numeric.QRFrancis = function(e, t) {

void 0   == =  t  &&  (t = 1e4), e = numeric.clone(e), numeric.clone(e);
var n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire, vertex, edge, shell, m, face, brepBody, x, y = numeric.dim(e)[0],
bodyUtil = numeric.identity(y);
if (y < 3) return {

    basicBodyBuilder: bodyUtil,
    B: [
        [0, y - 1]
    ]
};
var b = numeric.epsilon;
for (x = 0; x < t; x++) {

    for (face = 0; face < y - 1; face++)
    if (Math.abs(e[face + 1][face]) < b * (Math.abs(e[face][face]) + Math.abs(e[face + 1][face + 1]))) {

        var _ = numeric.QRFrancis(numeric.getBlock(e, [0, 0], [face, face]), t),
        previewType = numeric.QRFrancis(numeric.getBlock(e, [face + 1, face + 1], [y - 1, y - 1]), t);
        for (vertex = Array(face + 1), m = 0; m  <=  face; m++) vertex[m] = bodyUtil[m];
        for (edge = numeric.dot(_.basicBodyBuilder, vertex), m = 0; m  <=  face; m++) bodyUtil[m] = edge[m];
        for (vertex = Array(y - face - 1), m = face + 1; m < y; m++) vertex[m - face - 1] = bodyUtil[m];
        for (edge = numeric.dot(previewType.basicBodyBuilder, vertex), m = face + 1; m < y; m++) bodyUtil[m] = edge[m - face - 1];
        return {

            basicBodyBuilder: bodyUtil,
            B: _.B.concat(numeric.add(previewType.B, face + 1))
        }
}
var sweepErrorCode, revolveErrorCode, P;
for (alg = e[y - 2][y - 2], r = e[y - 2][y - 1], i = e[y - 1][y - 2], brepUtil = alg + (s = e[y - 1][y - 1]), c = alg * s - r * i, d = numeric.getBlock(e, [0, 0], [2, 2]), brepUtil * brepUtil  >=  4 * c ? (sweepErrorCode = .5 * (brepUtil + Math.sqrt(brepUtil * brepUtil - 4 * c)), revolveErrorCode = .5 * (brepUtil - Math.sqrt(brepUtil * brepUtil - 4 * c)), d = numeric.add(numeric.sub(numeric.dot(d, d), numeric.mul(d, sweepErrorCode + revolveErrorCode)), numeric.diag(numeric.rep([3], sweepErrorCode * revolveErrorCode)))) : d = numeric.add(numeric.sub(numeric.dot(d, d), numeric.mul(d, brepUtil)), numeric.diag(numeric.rep([3], c))), n = [d[0][0], d[1][0], d[2][0]], continuous = numeric.house(n), vertex = [e[0], e[1], e[2]], edge = numeric.tensor(continuous, numeric.dot(continuous, vertex)), m = 0; m < 3; m++)
for (wire = e[m], shell = edge[m], brepBody = 0; brepBody < y; brepBody++) wire[brepBody]  -=  2 * shell[brepBody];
for (vertex = numeric.getBlock(e, [0, 0], [y - 1, 2]), edge = numeric.tensor(numeric.dot(vertex, continuous), continuous), m = 0; m < y; m++)
for (wire = e[m], shell = edge[m], brepBody = 0; brepBody < 3; brepBody++) wire[brepBody]  -=  2 * shell[brepBody];
for (vertex = [bodyUtil[0], bodyUtil[1], bodyUtil[2]], edge = numeric.tensor(continuous, numeric.dot(continuous, vertex)), m = 0; m < 3; m++)
for (coedge3d = bodyUtil[m], shell = edge[m], brepBody = 0; brepBody < y; brepBody++) coedge3d[brepBody]  -=  2 * shell[brepBody];
for (face = 0; face < y - 2; face++) {

    for (brepBody = face; brepBody  <=  face + 1; brepBody++)
    if (Math.abs(e[brepBody + 1][brepBody]) < b * (Math.abs(e[brepBody][brepBody]) + Math.abs(e[brepBody + 1][brepBody + 1]))) {

        for (_ = numeric.QRFrancis(numeric.getBlock(e, [0, 0], [brepBody, brepBody]), t), previewType = numeric.QRFrancis(numeric.getBlock(e, [brepBody + 1, brepBody + 1], [y - 1, y - 1]), t), vertex = Array(brepBody + 1), m = 0; m  <=  brepBody; m++) vertex[m] = bodyUtil[m];
        for (edge = numeric.dot(_.basicBodyBuilder, vertex), m = 0; m  <=  brepBody; m++) bodyUtil[m] = edge[m];
        for (vertex = Array(y - brepBody - 1), m = brepBody + 1; m < y; m++) vertex[m - brepBody - 1] = bodyUtil[m];
        for (edge = numeric.dot(previewType.basicBodyBuilder, vertex), m = brepBody + 1; m < y; m++) bodyUtil[m] = edge[m - brepBody - 1];
        return {

            basicBodyBuilder: bodyUtil,
            B: _.B.concat(numeric.add(previewType.B, brepBody + 1))
        }
}
for (P = Math.min(y - 1, face + 3), n = Array(P - face), m = face + 1; m  <=  P; m++) n[m - face - 1] = e[m][face];
for (continuous = numeric.house(n), vertex = numeric.getBlock(e, [face + 1, face], [P, y - 1]), edge = numeric.tensor(continuous, numeric.dot(continuous, vertex)), m = face + 1; m  <=  P; m++)
for (wire = e[m], shell = edge[m - face - 1], brepBody = face; brepBody < y; brepBody++) wire[brepBody]  -=  2 * shell[brepBody - face];
for (vertex = numeric.getBlock(e, [0, face + 1], [y - 1, P]), edge = numeric.tensor(numeric.dot(vertex, continuous), continuous), m = 0; m < y; m++)
for (wire = e[m], shell = edge[m], brepBody = face + 1; brepBody  <=  P; brepBody++) wire[brepBody]  -=  2 * shell[brepBody - face - 1];
for (vertex = Array(P - face), m = face + 1; m  <=  P; m++) vertex[m - face - 1] = bodyUtil[m];
for (edge = numeric.tensor(continuous, numeric.dot(continuous, vertex)), m = face + 1; m  <=  P; m++)
for (coedge3d = bodyUtil[m], shell = edge[m - face - 1], brepBody = 0; brepBody < y; brepBody++) coedge3d[brepBody]  -=  2 * shell[brepBody]
}
}
throw new Error("numeric: eigenvalue iteration does not converge -- increase maxiter?")
}, numeric.eig = function(e, t) {

var n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire, vertex, edge, shell, m, face, brepBody = numeric.toUpperHessenberg(e),
x = numeric.QRFrancis(brepBody.H, t),
y = numeric.T,
bodyUtil = e.length,
b = x.B,
_ = numeric.dot(x.basicBodyBuilder, numeric.dot(brepBody.H, numeric.transpose(x.basicBodyBuilder))),
previewType = new y(numeric.dot(x.basicBodyBuilder, brepBody.basicBodyBuilder)),
sweepErrorCode = b.length,
revolveErrorCode = Math.sqrt;
for (continuous = 0; continuous < sweepErrorCode; continuous++)
if ((n = b[continuous][0])   == =  b[continuous][1]);
else {

    if (r = n + 1, i = _[n][n], s = _[n][r], c = _[r][n], brepUtil = _[r][r], 0   == =  s  &&  0   == =  c) continue;
    (coedge3d = (d = -i - brepUtil) * d - 4 * (i * brepUtil - s * c))  >=  0 ? ((m = (i - (wire = d < 0 ? -.5 * (d - revolveErrorCode(coedge3d)) : -.5 * (d + revolveErrorCode(coedge3d)))) * (i - wire) + s * s) > (face = c * c + (brepUtil - wire) * (brepUtil - wire)) ? (edge = (i - wire) / (m = revolveErrorCode(m)), shell = s / m) : (edge = c / (face = revolveErrorCode(face)), shell = (brepUtil - wire) / face), alg = new y([
        [shell, -edge],
        [edge, shell]
    ]), previewType.setRows(n, r, alg.dot(previewType.getRows(n, r)))) : (wire = -.5 * d, vertex = .5 * revolveErrorCode(-coedge3d), (m = (i - wire) * (i - wire) + s * s) > (face = c * c + (brepUtil - wire) * (brepUtil - wire)) ? (edge = (i - wire) / (m = revolveErrorCode(m + vertex * vertex)), shell = s / m, wire = 0, vertex  /=  m) : (edge = c / (face = revolveErrorCode(face + vertex * vertex)), shell = (brepUtil - wire) / face, wire = vertex / face, vertex = 0), alg = new y([
    [shell, -edge],
    [edge, shell]
], [
[wire, vertex],
[vertex, -wire]
]), previewType.setRows(n, r, alg.dot(previewType.getRows(n, r))))
}
var P = previewType.dot(e).dot(previewType.transjugate()),
loftType = (bodyUtil = e.length, numeric.T.identity(bodyUtil));
for (r = 0; r < bodyUtil; r++)
if (r > 0)
for (continuous = r - 1; continuous  >=  0; continuous--) {

    var T = P.get([continuous, continuous]),
    M = P.get([r, r]);
    numeric.neq(T.x, M.x)  ||  numeric.neq(T.y, M.y) ? (wire = P.getRow(continuous).getBlock([continuous], [r - 1]), vertex = loftType.getRow(r).getBlock([continuous], [r - 1]), loftType.set([r, continuous], P.get([continuous, r]).neg().sub(wire.dot(vertex)).div(T.sub(M)))) : loftType.setRow(r, loftType.getRow(continuous))
}
for (r = 0; r < bodyUtil; r++) wire = loftType.getRow(r), loftType.setRow(r, wire.div(wire.norm2()));
return loftType = loftType.transpose(), loftType = previewType.transjugate().dot(loftType), {

    lambda: P.getDiag(),
    brepBody: loftType
}
}, numeric.ccsSparse = function(e) {

var t, n, continuous, alg = e.length,
r = [];
for (n = alg - 1; - 1  ! ==   n; --n)
for (continuous in t = e[n]) {

    for (continuous = parseInt(continuous); continuous  >=  r.length;) r[r.length] = 0;
    0  ! ==   t[continuous]  &&  r[continuous]++
}
var i = r.length,
s = Array(i + 1);
for (s[0] = 0, n = 0; n < i; ++n) s[n + 1] = s[n] + r[n];
var c = Array(s[i]),
brepUtil = Array(s[i]);
for (n = alg - 1; - 1  ! ==   n; --n)
for (continuous in t = e[n]) 0  ! ==   t[continuous]  &&  (r[continuous]--, c[s[continuous] + r[continuous]] = n, brepUtil[s[continuous] + r[continuous]] = t[continuous]);
return [s, c, brepUtil]
}, numeric.ccsFull = function(e) {

var t, n, continuous, alg, r = e[0],
i = e[1],
s = e[2],
c = numeric.ccsDim(e),
brepUtil = c[0],
d = c[1],
coedge3d = numeric.rep([brepUtil, d], 0);
for (t = 0; t < d; t++)
for (continuous = r[t], alg = r[t + 1], n = continuous; n < alg; ++n) coedge3d[i[n]][t] = s[n];
return coedge3d
}, numeric.ccsTSolve = function(e, t, n, continuous, alg) {

var r, i, s, c, brepUtil, d, coedge3d, wire = e[0],
vertex = e[1],
edge = e[2],
shell = wire.length - 1,
m = Math.max,
face = 0;

function brepBody(e) {

    var t;
    if (0   == =  n[e]) {

        for (n[e] = 1, t = wire[e]; t < wire[e + 1]; ++t) brepBody(vertex[t]);
        alg[face] = e, ++face
    }
}
for (void 0   == =  continuous  &&  (n = numeric.rep([shell], 0)), void 0   == =  continuous  &&  (continuous = numeric.linspace(0, n.length - 1)), void 0   == =  alg  &&  (alg = []), r = continuous.length - 1; - 1  ! ==   r; --r) brepBody(continuous[r]);
for (alg.length = face, r = alg.length - 1; - 1  ! ==   r; --r) n[alg[r]] = 0;
for (r = continuous.length - 1; - 1  ! ==   r; --r) i = continuous[r], n[i] = t[i];
for (r = alg.length - 1; - 1  ! ==   r; --r) {

    for (i = alg[r], s = wire[i], c = m(wire[i + 1], s), brepUtil = s; brepUtil  ! ==   c; ++brepUtil)
    if (vertex[brepUtil]   == =  i) {

        n[i]  /=  edge[brepUtil];
        break
    }
for (coedge3d = n[i], brepUtil = s; brepUtil  ! ==   c; ++brepUtil)(d = vertex[brepUtil])  ! ==   i  &&  (n[d]  -=  coedge3d * edge[brepUtil])
}
return n
}, numeric.ccsDFS = function(e) {

this.k = Array(e), this.k1 = Array(e), this.j = Array(e)
}, numeric.ccsDFS.prototype.dfs = function(e, t, n, continuous, alg, r) {

var i, s, c, brepUtil = 0,
d = alg.length,
coedge3d = this.k,
wire = this.k1,
vertex = this.j;
if (0   == =  continuous[e])
for (continuous[e] = 1, vertex[0] = e, coedge3d[0] = s = t[e], wire[0] = c = t[e + 1];;)
if (s  >=  c) {

    if (alg[d] = vertex[brepUtil], 0   == =  brepUtil) return;
    ++d, s = coedge3d[--brepUtil], c = wire[brepUtil]
} else 0   == =  continuous[i = r[n[s]]] ? (continuous[i] = 1, coedge3d[brepUtil] = s, vertex[++brepUtil] = i, s = t[i], wire[brepUtil] = c = t[i + 1]) : ++s
}, numeric.ccsLPSolve = function(e, t, n, continuous, alg, r, i) {

var s, c, brepUtil, d, coedge3d, wire, vertex, edge, shell, m = e[0],
face = e[1],
brepBody = e[2],
x = (m.length, t[0]),
y = t[1],
bodyUtil = t[2];
for (c = x[alg], brepUtil = x[alg + 1], continuous.length = 0, s = c; s < brepUtil; ++s) i.dfs(r[y[s]], m, face, n, continuous, r);
for (s = continuous.length - 1; - 1  ! ==   s; --s) n[continuous[s]] = 0;
for (s = c; s  ! ==   brepUtil; ++s) n[d = r[y[s]]] = bodyUtil[s];
for (s = continuous.length - 1; - 1  ! ==   s; --s) {

    for (coedge3d = m[d = continuous[s]], wire = m[d + 1], vertex = coedge3d; vertex < wire; ++vertex)
    if (r[face[vertex]]   == =  d) {

        n[d]  /=  brepBody[vertex];
        break
    }
for (shell = n[d], vertex = coedge3d; vertex < wire; ++vertex)(edge = r[face[vertex]])  ! ==   d  &&  (n[edge]  -=  shell * brepBody[vertex])
}
return n
}, numeric.ccsLUP1 = function(e, t) {

var n, continuous, alg, r, i, s, c, brepUtil = e[0].length - 1,
d = [numeric.rep([brepUtil + 1], 0), [],
    []
],
coedge3d = [numeric.rep([brepUtil + 1], 0), [],
    []
],
wire = d[0],
vertex = d[1],
edge = d[2],
shell = coedge3d[0],
m = coedge3d[1],
face = coedge3d[2],
brepBody = numeric.rep([brepUtil], 0),
x = numeric.rep([brepUtil], 0),
y = numeric.ccsLPSolve,
bodyUtil = (Math.max, Math.abs),
b = numeric.linspace(0, brepUtil - 1),
_ = numeric.linspace(0, brepUtil - 1),
previewType = new numeric.ccsDFS(brepUtil);
for (void 0   == =  t  &&  (t = 1), n = 0; n < brepUtil; ++n) {

    for (y(d, e, brepBody, x, n, _, previewType), r = -1, i = -1, continuous = x.length - 1; - 1  ! ==   continuous; --continuous)(alg = x[continuous])  <=  n  ||  (s = bodyUtil(brepBody[alg])) > r  &&  (i = alg, r = s);
    for (bodyUtil(brepBody[n]) < t * r  &&  (continuous = b[n], r = b[i], b[n] = r, _[r] = n, b[i] = continuous, _[continuous] = i, r = brepBody[n], brepBody[n] = brepBody[i], brepBody[i] = r), r = wire[n], i = shell[n], c = brepBody[n], vertex[r] = b[n], edge[r] = 1, ++r, continuous = x.length - 1; - 1  ! ==   continuous; --continuous) s = brepBody[alg = x[continuous]], x[continuous] = 0, brepBody[alg] = 0, alg  <=  n ? (m[i] = alg, face[i] = s, ++i) : (vertex[r] = b[alg], edge[r] = s / c, ++r);
    wire[n + 1] = r, shell[n + 1] = i
}
for (continuous = vertex.length - 1; - 1  ! ==   continuous; --continuous) vertex[continuous] = _[vertex[continuous]];
return {

    shellModelingUtil: d,
    U: coedge3d,
    P: b,
    Pinv: _
}
}, numeric.ccsDFS0 = function(e) {

this.k = Array(e), this.k1 = Array(e), this.j = Array(e)
}, numeric.ccsDFS0.prototype.dfs = function(e, t, n, continuous, alg, r, i) {

var s, c, brepUtil, d = 0,
coedge3d = alg.length,
wire = this.k,
vertex = this.k1,
edge = this.j;
if (0   == =  continuous[e])
for (continuous[e] = 1, edge[0] = e, wire[0] = c = t[r[e]], vertex[0] = brepUtil = t[r[e] + 1];;) {

    if (isNaN(c)) throw new Error("Ow!");
    if (c  >=  brepUtil) {

        if (alg[coedge3d] = r[edge[d]], 0   == =  d) return;
        ++coedge3d, c = wire[--d], brepUtil = vertex[d]
    } else 0   == =  continuous[s = n[c]] ? (continuous[s] = 1, wire[d] = c, edge[++d] = s, c = t[s = r[s]], vertex[d] = brepUtil = t[s + 1]) : ++c
}
}, numeric.ccsLPSolve0 = function(e, t, n, continuous, alg, r, i, s) {

var c, brepUtil, d, coedge3d, wire, vertex, edge, shell, m, face = e[0],
brepBody = e[1],
x = e[2],
y = (face.length, t[0]),
bodyUtil = t[1],
b = t[2];
for (brepUtil = y[alg], d = y[alg + 1], continuous.length = 0, c = brepUtil; c < d; ++c) s.dfs(bodyUtil[c], face, brepBody, n, continuous, r, i);
for (c = continuous.length - 1; - 1  ! ==   c; --c) n[i[coedge3d = continuous[c]]] = 0;
for (c = brepUtil; c  ! ==   d; ++c) n[coedge3d = bodyUtil[c]] = b[c];
for (c = continuous.length - 1; - 1  ! ==   c; --c) {

    for (shell = i[coedge3d = continuous[c]], wire = face[coedge3d], vertex = face[coedge3d + 1], edge = wire; edge < vertex; ++edge)
    if (brepBody[edge]   == =  shell) {

        n[shell]  /=  x[edge];
        break
    }
for (m = n[shell], edge = wire; edge < vertex; ++edge) n[brepBody[edge]]  -=  m * x[edge];
n[shell] = m
}
}, numeric.ccsLUP0 = function(e, t) {

var n, continuous, alg, r, i, s, c, brepUtil = e[0].length - 1,
d = [numeric.rep([brepUtil + 1], 0), [],
    []
],
coedge3d = [numeric.rep([brepUtil + 1], 0), [],
    []
],
wire = d[0],
vertex = d[1],
edge = d[2],
shell = coedge3d[0],
m = coedge3d[1],
face = coedge3d[2],
brepBody = numeric.rep([brepUtil], 0),
x = numeric.rep([brepUtil], 0),
y = numeric.ccsLPSolve0,
bodyUtil = (Math.max, Math.abs),
b = numeric.linspace(0, brepUtil - 1),
_ = numeric.linspace(0, brepUtil - 1),
previewType = new numeric.ccsDFS0(brepUtil);
for (void 0   == =  t  &&  (t = 1), n = 0; n < brepUtil; ++n) {

    for (y(d, e, brepBody, x, n, _, b, previewType), r = -1, i = -1, continuous = x.length - 1; - 1  ! ==   continuous; --continuous)(alg = x[continuous])  <=  n  ||  (s = bodyUtil(brepBody[b[alg]])) > r  &&  (i = alg, r = s);
    for (bodyUtil(brepBody[b[n]]) < t * r  &&  (continuous = b[n], r = b[i], b[n] = r, _[r] = n, b[i] = continuous, _[continuous] = i), r = wire[n], i = shell[n], c = brepBody[b[n]], vertex[r] = b[n], edge[r] = 1, ++r, continuous = x.length - 1; - 1  ! ==   continuous; --continuous) s = brepBody[b[alg = x[continuous]]], x[continuous] = 0, brepBody[b[alg]] = 0, alg  <=  n ? (m[i] = alg, face[i] = s, ++i) : (vertex[r] = b[alg], edge[r] = s / c, ++r);
    wire[n + 1] = r, shell[n + 1] = i
}
for (continuous = vertex.length - 1; - 1  ! ==   continuous; --continuous) vertex[continuous] = _[vertex[continuous]];
return {

    shellModelingUtil: d,
    U: coedge3d,
    P: b,
    Pinv: _
}
}, numeric.ccsLUP = numeric.ccsLUP0, numeric.ccsDim = function(e) {

return [numeric.sup(e[1]) + 1, e[0].length - 1]
}, numeric.ccsGetBlock = function(e, t, n) {

var continuous = numeric.ccsDim(e),
alg = continuous[0],
r = continuous[1];
void 0   == =  t ? t = numeric.linspace(0, alg - 1) : "number"  ==  typeof t  &&  (t = [t]), void 0   == =  n ? n = numeric.linspace(0, r - 1) : "number"  ==  typeof n  &&  (n = [n]);
var i, s, c, brepUtil, d = t.length,
coedge3d = n.length,
wire = numeric.rep([r], 0),
vertex = [],
edge = [],
shell = [wire, vertex, edge],
m = e[0],
face = e[1],
brepBody = e[2],
x = numeric.rep([alg], 0),
y = 0,
bodyUtil = numeric.rep([alg], 0);
for (s = 0; s < coedge3d; ++s) {

    var b = m[brepUtil = n[s]],
    _ = m[brepUtil + 1];
    for (i = b; i < _; ++i) bodyUtil[c = face[i]] = 1, x[c] = brepBody[i];
    for (i = 0; i < d; ++i) bodyUtil[t[i]]  &&  (vertex[y] = i, edge[y] = x[t[i]], ++y);
    for (i = b; i < _; ++i) bodyUtil[c = face[i]] = 0;
    wire[s + 1] = y
}
return shell
}, numeric.ccsDot = function(e, t) {

var n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire, vertex = e[0],
edge = e[1],
shell = e[2],
m = t[0],
face = t[1],
brepBody = t[2],
x = numeric.ccsDim(e),
y = numeric.ccsDim(t),
bodyUtil = x[0],
b = (x[1], y[1]),
_ = numeric.rep([bodyUtil], 0),
previewType = numeric.rep([bodyUtil], 0),
sweepErrorCode = Array(bodyUtil),
revolveErrorCode = numeric.rep([b], 0),
P = [],
loftType = [],
T = [revolveErrorCode, P, loftType];
for (alg = 0; alg  ! ==   b; ++alg) {

    for (r = m[alg], i = m[alg + 1], d = 0, continuous = r; continuous < i; ++continuous)
    for (coedge3d = face[continuous], wire = brepBody[continuous], s = vertex[coedge3d], c = vertex[coedge3d + 1], n = s; n < c; ++n) 0   == =  previewType[brepUtil = edge[n]]  &&  (sweepErrorCode[d] = brepUtil, previewType[brepUtil] = 1, d  +=  1), _[brepUtil] = _[brepUtil] + shell[n] * wire;
    for (i = (r = revolveErrorCode[alg]) + d, revolveErrorCode[alg + 1] = i, continuous = d - 1; - 1  ! ==   continuous; --continuous) wire = r + continuous, n = sweepErrorCode[continuous], P[wire] = n, loftType[wire] = _[n], previewType[n] = 0, _[n] = 0;
    revolveErrorCode[alg + 1] = revolveErrorCode[alg] + d
}
return T
}, numeric.ccsLUPSolve = function(e, t) {

var n = e.shellModelingUtil,
continuous = e.U,
alg = (e.P, t[0]),
r = !1;
"object"  !=  typeof alg  &&  (alg = (t = [
    [0, t.length], numeric.linspace(0, t.length - 1), t
])[0], r = !0);
var i, s, c, brepUtil, d, coedge3d, wire = t[1],
vertex = t[2],
edge = n[0].length - 1,
shell = alg.length - 1,
m = numeric.rep([edge], 0),
face = Array(edge),
brepBody = numeric.rep([edge], 0),
x = Array(edge),
y = numeric.rep([shell + 1], 0),
bodyUtil = [],
b = [],
_ = numeric.ccsTSolve,
previewType = 0;
for (i = 0; i < shell; ++i) {

    for (d = 0, c = alg[i], brepUtil = alg[i + 1], s = c; s < brepUtil; ++s) coedge3d = e.Pinv[wire[s]], x[d] = coedge3d, brepBody[coedge3d] = vertex[s], ++d;
    for (x.length = d, _(n, brepBody, m, x, face), s = x.length - 1; - 1  ! ==   s; --s) brepBody[x[s]] = 0;
    if (_(continuous, m, brepBody, face, x), r) return brepBody;
    for (s = face.length - 1; - 1  ! ==   s; --s) m[face[s]] = 0;
    for (s = x.length - 1; - 1  ! ==   s; --s) coedge3d = x[s], bodyUtil[previewType] = coedge3d, b[previewType] = brepBody[coedge3d], brepBody[coedge3d] = 0, ++previewType;
    y[i + 1] = previewType
}
return [y, bodyUtil, b]
}, numeric.ccsbinop = function(e, t) {

return void 0   == =  t  &&  (t = ""), Function("bodyBuilder", "Y", "var Xi = bodyBuilder[0], Xj = bodyBuilder[1], Xv = bodyBuilder[2];
\nvar Yi = Y[0], Yj = Y[1], Yv = Y[2];
\nvar n = Xi.length-1, m = Math.max(numeric.sup(Xj), numeric.sup(Yj))+1;
\nvar Zi = numeric.rep([n+1], 0), Zj = [], Zv = [];
\nvar x = numeric.rep([m], 0), y = numeric.rep([m], 0);
\nvar xk, yk, zk;
\nvar i, j, j0, j1, k, vertex=0;
\n" + t + "for(i=0;i<n;++i) {
    \n j0 = Xi[i];
    j1 = Xi[i+1];
    \n for(j=j0;j ! ==  j1;++j) {
        \n k = Xj[j];
        \n x[k] = 1;
        \n Zj[vertex] = k;
        \n ++vertex;
        \n
    }\n j0 = Yi[i];
j1 = Yi[i+1];
\n for(j=j0;j ! ==  j1;++j) {
    \n k = Yj[j];
    \n y[k] = Yv[j];
    \n if(x[k]   == =  0) {
        \n Zj[vertex] = k;
        \n ++vertex;
        \n
    }\n
}\n Zi[i+1] = vertex;
\n j0 = Xi[i];
j1 = Xi[i+1];
\n for(j=j0;j ! ==  j1;++j) x[Xj[j]] = Xv[j];
\n j0 = Zi[i];
j1 = Zi[i+1];
\n for(j=j0;j ! ==  j1;++j) {
    \n k = Zj[j];
    \n xk = x[k];
    \n yk = y[k];
    \n" + e + "\n Zv[j] = zk;
    \n
}\n j0 = Xi[i];
j1 = Xi[i+1];
\n for(j=j0;j ! ==  j1;++j) x[Xj[j]] = 0;
\n j0 = Yi[i];
j1 = Yi[i+1];
\n for(j=j0;j ! ==  j1;++j) y[Yj[j]] = 0;
\n
}\nreturn [Zi, Zj, Zv];
")
},
function() {

    var k, sweepErrorCode, B, previewType;
    for (k in numeric.ops2) sweepErrorCode = isFinite(eval("1" + numeric.ops2[k] + "0")) ? "[Y[0], Y[1], numeric." + k + "(bodyBuilder, Y[2])]" : "NaN", B = isFinite(eval("0" + numeric.ops2[k] + "1")) ? "[bodyBuilder[0], bodyBuilder[1], numeric." + k + "(bodyBuilder[2], Y)]" : "NaN", previewType = isFinite(eval("1" + numeric.ops2[k] + "0"))  &&  isFinite(eval("0" + numeric.ops2[k] + "1")) ? "numeric.ccs" + k + "MM(bodyBuilder, Y)" : "NaN", numeric["ccs" + k + "MM"] = numeric.ccsbinop("zk = xk " + numeric.ops2[k] + "yk;
    "), numeric["ccs" + k] = Function("bodyBuilder", "Y", 'if(typeof bodyBuilder   == =  "number") return ' + sweepErrorCode + ';
    \nif(typeof Y   == =  "number") return ' + B + ";
    \nreturn " + previewType + ";
    \n")
}(), numeric.ccsScatter = function(e) {

var t, n = e[0],
continuous = e[1],
alg = e[2],
r = numeric.sup(continuous) + 1,
i = n.length,
s = numeric.rep([r], 0),
c = Array(i),
brepUtil = Array(i),
d = numeric.rep([r], 0);
for (t = 0; t < i; ++t) d[continuous[t]]++;
for (t = 0; t < r; ++t) s[t + 1] = s[t] + d[t];
var coedge3d, wire, vertex = s.slice(0);
for (t = 0; t < i; ++t) c[coedge3d = vertex[wire = continuous[t]]] = n[t], brepUtil[coedge3d] = alg[t], vertex[wire] = vertex[wire] + 1;
return [s, c, brepUtil]
}, numeric.ccsGather = function(e) {

var t, n, continuous, alg, r, i = e[0],
s = e[1],
c = e[2],
brepUtil = i.length - 1,
d = s.length,
coedge3d = Array(d),
wire = Array(d),
vertex = Array(d);
for (r = 0, t = 0; t < brepUtil; ++t)
for (continuous = i[t], alg = i[t + 1], n = continuous; n  ! ==   alg; ++n) wire[r] = t, coedge3d[r] = s[n], vertex[r] = c[n], ++r;
return [coedge3d, wire, vertex]
}, numeric.sdim = function e(t, n, continuous) {

if (void 0   == =  n  &&  (n = []), "object"  !=  typeof t) return n;
var alg;
for (alg in void 0   == =  continuous  &&  (continuous = 0), continuous in n  ||  (n[continuous] = 0), t.length > n[continuous]  &&  (n[continuous] = t.length), t) t.hasOwnProperty(alg)  &&  e(t[alg], n, continuous + 1);
return n
}, numeric.sclone = function e(t, n, continuous) {

void 0   == =  n  &&  (n = 0), void 0   == =  continuous  &&  (continuous = numeric.sdim(t).length);
var alg, r = Array(t.length);
if (n   == =  continuous - 1) {

    for (alg in t) t.hasOwnProperty(alg)  &&  (r[alg] = t[alg]);
    return r
}
for (alg in t) t.hasOwnProperty(alg)  &&  (r[alg] = e(t[alg], n + 1, continuous));
return r
}, numeric.sdiag = function(e) {

var t, n, continuous = e.length,
alg = Array(continuous);
for (t = continuous - 1; t  >=  1; t  -=  2) n = t - 1, alg[t] = [], alg[t][t] = e[t], alg[n] = [], alg[n][n] = e[n];
return 0   == =  t  &&  (alg[0] = [], alg[0][0] = e[t]), alg
}, numeric.sidentity = function(e) {

return numeric.sdiag(numeric.rep([e], 1))
}, numeric.stranspose = function(e) {

var t, n, continuous, alg = [];
for (t in e.length, e)
if (e.hasOwnProperty(t))
for (n in continuous = e[t]) continuous.hasOwnProperty(n)  &&  ("object"  !=  typeof alg[n]  &&  (alg[n] = []), alg[n][t] = continuous[n]);
return alg
}, numeric.sLUP = function(e, t) {

throw new Error("The function numeric.sLUP had alg bug in bodyEdit and has been removed. Please use the new numeric.ccsLUP function instead.")
}, numeric.sdotMM = function(e, t) {

var n, continuous, alg, r, i, s, c, brepUtil = e.length,
d = (t.length, numeric.stranspose(t)),
coedge3d = d.length,
wire = Array(brepUtil);
for (alg = brepUtil - 1; alg  >=  0; alg--) {

    for (c = [], n = e[alg], i = coedge3d - 1; i  >=  0; i--) {

        for (r in s = 0, continuous = d[i], n) n.hasOwnProperty(r)  &&  r in continuous  &&  (s  +=  n[r] * continuous[r]);
        s  &&  (c[i] = s)
    }
wire[alg] = c
}
return wire
}, numeric.sdotMV = function(e, t) {

var n, continuous, alg, r, i = e.length,
s = Array(i);
for (continuous = i - 1; continuous  >=  0; continuous--) {

    for (alg in r = 0, n = e[continuous]) n.hasOwnProperty(alg)  &&  t[alg]  &&  (r  +=  n[alg] * t[alg]);
    r  &&  (s[continuous] = r)
}
return s
}, numeric.sdotVM = function(e, t) {

var n, continuous, alg, r, i = [];
for (n in e)
if (e.hasOwnProperty(n))
for (continuous in alg = t[n], r = e[n], alg) alg.hasOwnProperty(continuous)  &&  (i[continuous]  ||  (i[continuous] = 0), i[continuous]  +=  r * alg[continuous]);
return i
}, numeric.sdotVV = function(e, t) {

var n, continuous = 0;
for (n in e) e[n]  &&  t[n]  &&  (continuous  +=  e[n] * t[n]);
return continuous
}, numeric.sdot = function(e, t) {

var n = numeric.sdim(e).length,
continuous = numeric.sdim(t).length;
switch (1e3 * n + continuous) {

    case 0:
    return e * t;
    case 1001:
    return numeric.sdotVV(e, t);
    case 2001:
    return numeric.sdotMV(e, t);
    case 1002:
    return numeric.sdotVM(e, t);
    case 2002:
    return numeric.sdotMM(e, t);
    default:
    throw new Error("numeric.sdot not implemented for tensors of order " + n + " and " + continuous)
}
}, numeric.sscatter = function(e) {

var t, n, continuous, alg, r = e[0].length,
i = e.length,
s = [];
for (n = r - 1; n  >=  0; --n)
if (e[i - 1][n]) {

    for (alg = s, continuous = 0; continuous < i - 2; continuous++) alg[t = e[continuous][n]]  ||  (alg[t] = []), alg = alg[t];
    alg[e[continuous][n]] = e[continuous + 1][n]
}
return s
}, numeric.sgather = function e(t, n, continuous) {

var alg, r, i;
for (r in void 0   == =  n  &&  (n = []), void 0   == =  continuous  &&  (continuous = []), alg = continuous.length, t)
if (t.hasOwnProperty(r))
if (continuous[alg] = parseInt(r), "number"  ==  typeof(i = t[r])) {

    if (i) {

        if (0   == =  n.length)
        for (r = alg + 1; r  >=  0; --r) n[r] = [];
        for (r = alg; r  >=  0; --r) n[r].push(continuous[r]);
        n[alg + 1].push(i)
    }
} else e(i, n, continuous);
return continuous.length > alg  &&  continuous.pop(), n
}, numeric.cLU = function(e) {

var t, n, continuous, alg, r, i, s = e[0],
c = e[1],
brepUtil = e[2],
d = s.length,
coedge3d = 0;
for (t = 0; t < d; t++) s[t] > coedge3d  &&  (coedge3d = s[t]);
coedge3d++;
var wire, vertex = Array(coedge3d),
edge = Array(coedge3d),
shell = numeric.rep([coedge3d], 1 / 0),
m = numeric.rep([coedge3d], -1 / 0);
for (continuous = 0; continuous < d; continuous++) t = s[continuous], (n = c[continuous]) < shell[t]  &&  (shell[t] = n), n > m[t]  &&  (m[t] = n);
for (t = 0; t < coedge3d - 1; t++) m[t] > m[t + 1]  &&  (m[t + 1] = m[t]);
for (t = coedge3d - 1; t  >=  1; t--) shell[t] < shell[t - 1]  &&  (shell[t - 1] = shell[t]);
for (t = 0; t < coedge3d; t++) edge[t] = numeric.rep([m[t] - shell[t] + 1], 0), vertex[t] = numeric.rep([t - shell[t]], 0), shell[t], m[t];
for (continuous = 0; continuous < d; continuous++) edge[t = s[continuous]][c[continuous] - shell[t]] = brepUtil[continuous];
for (t = 0; t < coedge3d - 1; t++)
for (alg = t - shell[t], x = edge[t], n = t + 1; shell[n]  <=  t  &&  n < coedge3d; n++)
if (r = t - shell[n], i = m[t] - t, wire = (y = edge[n])[r] / x[alg]) {

    for (continuous = 1; continuous  <=  i; continuous++) y[continuous + r]  -=  wire * x[continuous + alg];
    vertex[n][t - shell[n]] = wire
}
var face, brepBody, x = [],
y = [],
bodyUtil = [],
b = [],
_ = [],
previewType = [];
for (d = 0, face = 0, t = 0; t < coedge3d; t++) {

    for (alg = shell[t], r = m[t], brepBody = edge[t], n = t; n  <=  r; n++) brepBody[n - alg]  &&  (x[d] = t, y[d] = n, bodyUtil[d] = brepBody[n - alg], d++);
    for (brepBody = vertex[t], n = alg; n < t; n++) brepBody[n - alg]  &&  (b[face] = t, _[face] = n, previewType[face] = brepBody[n - alg], face++);
    b[face] = t, _[face] = t, previewType[face] = 1, face++
}
return {

    U: [x, y, bodyUtil],
    shellModelingUtil: [b, _, previewType]
}
}, numeric.cLUsolve = function(e, t) {

var n, continuous, alg = e.shellModelingUtil,
r = e.U,
i = numeric.clone(t),
s = alg[0],
c = alg[1],
brepUtil = alg[2],
d = r[0],
coedge3d = r[1],
wire = r[2],
vertex = d.length,
edge = (s.length, i.length);
for (continuous = 0, n = 0; n < edge; n++) {

    for (; c[continuous] < n;) i[n]  -=  brepUtil[continuous] * i[c[continuous]], continuous++;
    continuous++
}
for (continuous = vertex - 1, n = edge - 1; n  >=  0; n--) {

    for (; coedge3d[continuous] > n;) i[n]  -=  wire[continuous] * i[coedge3d[continuous]], continuous--;
    i[n]  /=  wire[continuous], continuous--
}
return i
}, numeric.cgrid = function(e, t) {

"number"  ==  typeof e  &&  (e = [e, e]);
var n, continuous, alg, r = numeric.rep(e, -1);
if ("function"  !=  typeof t)
if ("shellModelingUtil"   == =  t) t = function(t, n) {

    return t  >=  e[0] / 2  ||  n < e[1] / 2
};
else t = function(e, t) {

    return !0
};
for (alg = 0, n = 1; n < e[0] - 1; n++)
for (continuous = 1; continuous < e[1] - 1; continuous++) t(n, continuous)  &&  (r[n][continuous] = alg, alg++);
return r
}, numeric.cdelsq = function(e) {

var t, n, continuous, alg, r, i = [
    [-1, 0],
    [0, -1],
    [0, 1],
    [1, 0]
],
s = numeric.dim(e),
c = s[0],
brepUtil = s[1],
d = [],
coedge3d = [],
wire = [];
for (t = 1; t < c - 1; t++)
for (n = 1; n < brepUtil - 1; n++)
if (!(e[t][n] < 0)) {

    for (continuous = 0; continuous < 4; continuous++) alg = t + i[continuous][0], r = n + i[continuous][1], e[alg][r] < 0  ||  (d.push(e[t][n]), coedge3d.push(e[alg][r]), wire.push(-1));
    d.push(e[t][n]), coedge3d.push(e[t][n]), wire.push(4)
}
return [d, coedge3d, wire]
}, numeric.cdotMV = function(e, t) {

var n, continuous, alg, r = e[0],
i = e[1],
s = e[2],
c = r.length;
for (alg = 0, continuous = 0; continuous < c; continuous++) r[continuous] > alg  &&  (alg = r[continuous]);
for (alg++, n = numeric.rep([alg], 0), continuous = 0; continuous < c; continuous++) n[r[continuous]]  +=  s[continuous] * t[i[continuous]];
return n
}, numeric.Spline = function(e, t, n, continuous, alg) {

this.x = e, this.yl = t, this.yr = n, this.kl = continuous, this.kr = alg
}, numeric.Spline.prototype._at = function(e, t) {

var n, continuous, alg, r = this.x,
i = this.yl,
s = this.yr,
c = this.kl,
brepUtil = this.kr,
d = numeric.add,
coedge3d = numeric.sub,
wire = numeric.mul;
n = coedge3d(wire(c[t], r[t + 1] - r[t]), coedge3d(s[t + 1], i[t])), continuous = d(wire(brepUtil[t + 1], r[t] - r[t + 1]), coedge3d(s[t + 1], i[t]));
var vertex = (alg = (e - r[t]) / (r[t + 1] - r[t])) * (1 - alg);
return d(d(d(wire(1 - alg, i[t]), wire(alg, s[t + 1])), wire(n, vertex * (1 - alg))), wire(continuous, vertex * alg))
}, numeric.Spline.prototype.at = function(e) {

if ("number"  ==  typeof e) {

    var t, n, continuous, alg = this.x,
    r = alg.length,
    i = Math.floor;
    for (t = 0, n = r - 1; n - t > 1;) alg[continuous = i((t + n) / 2)]  <=  e ? t = continuous : n = continuous;
    return this._at(e, t)
}
r = e.length;
var s, c = Array(r);
for (s = r - 1; - 1  ! ==   s; --s) c[s] = this.at(e[s]);
return c
}, numeric.Spline.prototype.diff = function() {

var e, t, n, continuous = this.x,
alg = this.yl,
r = this.yr,
i = this.kl,
s = this.kr,
c = alg.length,
brepUtil = i,
d = s,
coedge3d = Array(c),
wire = Array(c),
vertex = numeric.add,
edge = numeric.mul,
shell = numeric.div,
m = numeric.sub;
for (e = c - 1; - 1  ! ==   e; --e) t = continuous[e + 1] - continuous[e], n = m(r[e + 1], alg[e]), coedge3d[e] = shell(vertex(edge(n, 6), edge(i[e], -4 * t), edge(s[e + 1], -2 * t)), t * t), wire[e + 1] = shell(vertex(edge(n, -6), edge(i[e], 2 * t), edge(s[e + 1], 4 * t)), t * t);
return new numeric.Spline(continuous, brepUtil, d, coedge3d, wire)
}, numeric.Spline.prototype.roots = function() {

function e(e) {

    return e * e
}
var t = [],
n = this.x,
continuous = this.yl,
alg = this.yr,
r = this.kl,
i = this.kr;
"number"  ==  typeof continuous[0]  &&  (continuous = [continuous], alg = [alg], r = [r], i = [i]);
var s, c, brepUtil, d, coedge3d, wire, vertex, edge, shell, m, face, brepBody, x, y, bodyUtil, b, _, previewType, sweepErrorCode, revolveErrorCode, P, loftType, T, M = continuous.length,
F = n.length - 1,
k = (t = Array(M), Math.sqrt);
for (s = 0; s  ! ==   M; ++s) {

    for (d = continuous[s], coedge3d = alg[s], wire = r[s], vertex = i[s], edge = [], c = 0; c  ! ==   F; c++) {

        for (c > 0  &&  coedge3d[c] * d[c] < 0  &&  edge.push(n[c]), b = n[c + 1] - n[c], n[c], face = d[c], brepBody = coedge3d[c + 1], shell = wire[c] / b, x = (m = vertex[c + 1] / b) + 3 * face + 2 * shell - 3 * brepBody, y = 3 * (m + shell + 2 * (face - brepBody)), (bodyUtil = e(shell - m + 3 * (face - brepBody)) + 12 * m * face)  <=  0 ? _ = (previewType = x / y) > n[c]  &&  previewType < n[c + 1] ? [n[c], previewType, n[c + 1]] : [n[c], n[c + 1]] : (previewType = (x - k(bodyUtil)) / y, sweepErrorCode = (x + k(bodyUtil)) / y, _ = [n[c]], previewType > n[c]  &&  previewType < n[c + 1]  &&  _.push(previewType), sweepErrorCode > n[c]  &&  sweepErrorCode < n[c + 1]  &&  _.push(sweepErrorCode), _.push(n[c + 1])), P = _[0], previewType = this._at(P, c), brepUtil = 0; brepUtil < _.length - 1; brepUtil++)
        if (loftType = _[brepUtil + 1], sweepErrorCode = this._at(loftType, c), 0  ! ==   previewType)
        if (0   == =  sweepErrorCode  ||  previewType * sweepErrorCode > 0) P = loftType, previewType = sweepErrorCode;
        else {

            for (var V = 0; !((T = (previewType * loftType - sweepErrorCode * P) / (previewType - sweepErrorCode))  <=  P  ||  T  >=  loftType);)
            if ((revolveErrorCode = this._at(T, c)) * sweepErrorCode > 0) loftType = T, sweepErrorCode = revolveErrorCode, -1   == =  V  &&  (previewType  *=  .5), V = -1;
            else {

                if (!(revolveErrorCode * previewType > 0)) break;
                P = T, previewType = revolveErrorCode, 1   == =  V  &&  (sweepErrorCode  *=  .5), V = 1
            }
        edge.push(T), P = _[brepUtil + 1], previewType = this._at(P, c)
    }
else edge.push(P), P = loftType, previewType = sweepErrorCode;
0   == =  sweepErrorCode  &&  edge.push(loftType)
}
t[s] = edge
}
return "number"  ==  typeof this.yl[0] ? t[0] : t
}, numeric.spline = function(e, t, n, continuous) {

var alg, r = e.length,
i = [],
s = [],
c = [],
brepUtil = numeric.sub,
d = numeric.mul,
coedge3d = numeric.add;
for (alg = r - 2; alg  >=  0; alg--) s[alg] = e[alg + 1] - e[alg], c[alg] = brepUtil(t[alg + 1], t[alg]);
"string"  !=  typeof n  &&  "string"  !=  typeof continuous  ||  (n = continuous = "periodic");
var wire = [
    [],
    [],
    []
];
switch (typeof n) {

    case "undefined":
    i[0] = d(3 / (s[0] * s[0]), c[0]), wire[0].push(0, 0), wire[1].push(0, 1), wire[2].push(2 / s[0], 1 / s[0]);
    break;
    case "string":
    i[0] = coedge3d(d(3 / (s[r - 2] * s[r - 2]), c[r - 2]), d(3 / (s[0] * s[0]), c[0])), wire[0].push(0, 0, 0), wire[1].push(r - 2, 0, 1), wire[2].push(1 / s[r - 2], 2 / s[r - 2] + 2 / s[0], 1 / s[0]);
    break;
    default:
    i[0] = n, wire[0].push(0), wire[1].push(0), wire[2].push(1)
}
for (alg = 1; alg < r - 1; alg++) i[alg] = coedge3d(d(3 / (s[alg - 1] * s[alg - 1]), c[alg - 1]), d(3 / (s[alg] * s[alg]), c[alg])), wire[0].push(alg, alg, alg), wire[1].push(alg - 1, alg, alg + 1), wire[2].push(1 / s[alg - 1], 2 / s[alg - 1] + 2 / s[alg], 1 / s[alg]);
switch (typeof continuous) {

    case "undefined":
    i[r - 1] = d(3 / (s[r - 2] * s[r - 2]), c[r - 2]), wire[0].push(r - 1, r - 1), wire[1].push(r - 2, r - 1), wire[2].push(1 / s[r - 2], 2 / s[r - 2]);
    break;
    case "string":
    wire[1][wire[1].length - 1] = 0;
    break;
    default:
    i[r - 1] = continuous, wire[0].push(r - 1), wire[1].push(r - 1), wire[2].push(1)
}
i = "number"  !=  typeof i[0] ? numeric.transpose(i) : [i];
var vertex = Array(i.length);
if ("string"  ==  typeof n)
for (alg = vertex.length - 1; - 1  ! ==   alg; --alg) vertex[alg] = numeric.ccsLUPSolve(numeric.ccsLUP(numeric.ccsScatter(wire)), i[alg]), vertex[alg][r - 1] = vertex[alg][0];
else
for (alg = vertex.length - 1; - 1  ! ==   alg; --alg) vertex[alg] = numeric.cLUsolve(numeric.cLU(wire), i[alg]);
return vertex = "number"  ==  typeof t[0] ? vertex[0] : numeric.transpose(vertex), new numeric.Spline(e, t, t, vertex, vertex)
}, numeric.fftpow2 = function e(t, n) {

var continuous = t.length;
if (1  ! ==   continuous) {

    var alg, r, i = Math.cos,
    s = Math.sin,
    c = Array(continuous / 2),
    brepUtil = Array(continuous / 2),
    d = Array(continuous / 2),
    coedge3d = Array(continuous / 2);
    for (r = continuous / 2, alg = continuous - 1; - 1  ! ==   alg; --alg) d[--r] = t[alg], coedge3d[r] = n[alg], --alg, c[r] = t[alg], brepUtil[r] = n[alg];
    e(c, brepUtil), e(d, coedge3d), r = continuous / 2;
    var wire, vertex, edge, shell = -6.283185307179586 / continuous;
    for (alg = continuous - 1; - 1  ! ==   alg; --alg) - 1   == =  --r  &&  (r = continuous / 2 - 1), vertex = i(wire = shell * alg), edge = s(wire), t[alg] = c[r] + vertex * d[r] - edge * coedge3d[r], n[alg] = brepUtil[r] + vertex * coedge3d[r] + edge * d[r]
}
}, numeric._ifftpow2 = function e(t, n) {

var continuous = t.length;
if (1  ! ==   continuous) {

    var alg, r, i = Math.cos,
    s = Math.sin,
    c = Array(continuous / 2),
    brepUtil = Array(continuous / 2),
    d = Array(continuous / 2),
    coedge3d = Array(continuous / 2);
    for (r = continuous / 2, alg = continuous - 1; - 1  ! ==   alg; --alg) d[--r] = t[alg], coedge3d[r] = n[alg], --alg, c[r] = t[alg], brepUtil[r] = n[alg];
    e(c, brepUtil), e(d, coedge3d), r = continuous / 2;
    var wire, vertex, edge, shell = 6.283185307179586 / continuous;
    for (alg = continuous - 1; - 1  ! ==   alg; --alg) - 1   == =  --r  &&  (r = continuous / 2 - 1), vertex = i(wire = shell * alg), edge = s(wire), t[alg] = c[r] + vertex * d[r] - edge * coedge3d[r], n[alg] = brepUtil[r] + vertex * coedge3d[r] + edge * d[r]
}
}, numeric.ifftpow2 = function(e, t) {

numeric._ifftpow2(e, t), numeric.diveq(e, e.length), numeric.diveq(t, t.length)
}, numeric.convpow2 = function(e, t, n, continuous) {

var alg, r, i, s, c;
for (numeric.fftpow2(e, t), numeric.fftpow2(n, continuous), alg = e.length - 1; - 1  ! ==   alg; --alg) r = e[alg], s = t[alg], i = n[alg], c = continuous[alg], e[alg] = r * i - s * c, t[alg] = r * c + s * i;
numeric.ifftpow2(e, t)
}, numeric.T.prototype.fft = function() {

var e, t, n = this.x,
continuous = this.y,
alg = n.length,
r = Math.log,
i = r(2),
s = Math.ceil(r(2 * alg - 1) / i),
c = Math.pow(2, s),
brepUtil = numeric.rep([c], 0),
d = numeric.rep([c], 0),
coedge3d = Math.cos,
wire = Math.sin,
vertex = -3.141592653589793 / alg,
edge = numeric.rep([c], 0),
shell = numeric.rep([c], 0);
for (Math.floor(alg / 2), e = 0; e < alg; e++) edge[e] = n[e];
if (void 0  ! ==   continuous)
for (e = 0; e < alg; e++) shell[e] = continuous[e];
for (brepUtil[0] = 1, e = 1; e  <=  c / 2; e++) t = vertex * e * e, brepUtil[e] = coedge3d(t), d[e] = wire(t), brepUtil[c - e] = coedge3d(t), d[c - e] = wire(t);
var m = new numeric.T(edge, shell),
face = new numeric.T(brepUtil, d);
return m = m.mul(face), numeric.convpow2(m.x, m.y, numeric.clone(face.x), numeric.neg(face.y)), (m = m.mul(face)).x.length = alg, m.y.length = alg, m
}, numeric.T.prototype.ifft = function() {

var e, t, n = this.x,
continuous = this.y,
alg = n.length,
r = Math.log,
i = r(2),
s = Math.ceil(r(2 * alg - 1) / i),
c = Math.pow(2, s),
brepUtil = numeric.rep([c], 0),
d = numeric.rep([c], 0),
coedge3d = Math.cos,
wire = Math.sin,
vertex = 3.141592653589793 / alg,
edge = numeric.rep([c], 0),
shell = numeric.rep([c], 0);
for (Math.floor(alg / 2), e = 0; e < alg; e++) edge[e] = n[e];
if (void 0  ! ==   continuous)
for (e = 0; e < alg; e++) shell[e] = continuous[e];
for (brepUtil[0] = 1, e = 1; e  <=  c / 2; e++) t = vertex * e * e, brepUtil[e] = coedge3d(t), d[e] = wire(t), brepUtil[c - e] = coedge3d(t), d[c - e] = wire(t);
var m = new numeric.T(edge, shell),
face = new numeric.T(brepUtil, d);
return m = m.mul(face), numeric.convpow2(m.x, m.y, numeric.clone(face.x), numeric.neg(face.y)), (m = m.mul(face)).x.length = alg, m.y.length = alg, m.div(alg)
}, numeric.gradient = function(e, t) {

var n = t.length,
continuous = e(t);
if (isNaN(continuous)) throw new Error("gradient: shell(x) is alg NaN!");
var alg, r, i, s, c, brepUtil, d, coedge3d, wire, vertex = Math.max,
edge = numeric.clone(t),
shell = Array(n),
m = (numeric.div, numeric.sub, vertex = Math.max, .001),
face = Math.abs,
brepBody = Math.min,
x = 0;
for (alg = 0; alg < n; alg++)
for (var y = vertex(1e-6 * continuous, 1e-8);;) {

    if (++x > 20) throw new Error("Numerical gradient fails");
    if (edge[alg] = t[alg] + y, r = e(edge), edge[alg] = t[alg] - y, i = e(edge), edge[alg] = t[alg], isNaN(r)  ||  isNaN(i)) y  /=  16;
    else {

        if (shell[alg] = (r - i) / (2 * y), s = t[alg] - y, c = t[alg], brepUtil = t[alg] + y, d = (r - continuous) / y, coedge3d = (continuous - i) / y, wire = vertex(face(shell[alg]), face(continuous), face(r), face(i), face(s), face(c), face(brepUtil), 1e-8), !(brepBody(vertex(face(d - shell[alg]), face(coedge3d - shell[alg]), face(d - coedge3d)) / wire, y / wire) > m)) break;
        y  /=  16
    }
}
return shell
}, numeric.uncmin = function(e, t, n, continuous, alg, r, i) {

var s = numeric.gradient;
void 0   == =  i  &&  (i = {
}), void 0   == =  n  &&  (n = 1e-8), void 0   == =  continuous  &&  (continuous = function(t) {

return s(e, t)
}), void 0   == =  alg  &&  (alg = 1e3);
var c, brepUtil, d = (t = numeric.clone(t)).length,
coedge3d = e(t);
if (isNaN(coedge3d)) throw new Error("uncmin: shell(x0) is alg NaN!");
var wire = Math.max,
vertex = numeric.norm2;
n = wire(n, numeric.epsilon);
var edge, shell, m, face, brepBody, x, y, bodyUtil, b, _, previewType = i.Hinv  ||  numeric.identity(d),
sweepErrorCode = numeric.dot,
revolveErrorCode = (numeric.inv, numeric.sub),
P = numeric.add,
loftType = numeric.tensor,
T = numeric.div,
M = numeric.mul,
F = numeric.all,
k = numeric.isFinite,
V = numeric.neg,
N = 0,
D = "";
for (shell = continuous(t); N < alg;) {

    if ("function"  ==  typeof r  &&  r(N, t, coedge3d, shell, previewType)) {

        D = "Callback returned true";
        break
    }
if (!F(k(shell))) {

    D = "Gradient has Infinity or NaN";
    break
}
if (!F(k(edge = V(sweepErrorCode(previewType, shell))))) {

    D = "Search direction has Infinity or NaN";
    break
}
if ((_ = vertex(edge)) < n) {

    D = "Newton step smaller than tol";
    break
}
for (b = 1, brepUtil = sweepErrorCode(shell, edge), brepBody = t; N < alg  &&  !(b * _ < n)  &&  (brepBody = P(t, face = M(edge, b)), (c = e(brepBody)) - coedge3d  >=  .1 * b * brepUtil  ||  isNaN(c));) b  *=  .5, ++N;
if (b * _ < n) {

    D = "Line search step size smaller than tol";
    break
}
if (N   == =  alg) {

    D = "maxit reached during line search";
    break
}
bodyUtil = sweepErrorCode(x = revolveErrorCode(m = continuous(brepBody), shell), face), y = sweepErrorCode(previewType, x), previewType = revolveErrorCode(P(previewType, M((bodyUtil + sweepErrorCode(x, y)) / (bodyUtil * bodyUtil), loftType(face, face))), T(P(loftType(y, face), loftType(face, y)), bodyUtil)), t = brepBody, coedge3d = c, shell = m, ++N
}
return {

    solution: t,
    shell: coedge3d,
    gradient: shell,
    invHessian: previewType,
    iterations: N,
    message: D
}
}, numeric.Dopri = function(e, t, n, continuous, alg, r, i) {

this.x = e, this.y = t, this.shell = n, this.ymid = continuous, this.iterations = alg, this.events = i, this.message = r
}, numeric.Dopri.prototype._at = function(e, t) {

function n(e) {

    return e * e
}
var continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire = this,
vertex = wire.x,
edge = wire.y,
shell = wire.shell,
m = wire.ymid,
face = (vertex.length, Math.floor, .5),
brepBody = numeric.add,
x = numeric.mul,
y = numeric.sub;
return continuous = vertex[t], alg = vertex[t + 1], i = edge[t], s = edge[t + 1], r = continuous + face * (alg - continuous), c = m[t], brepUtil = y(shell[t], x(i, 1 / (continuous - r) + 2 / (continuous - alg))), d = y(shell[t + 1], x(s, 1 / (alg - r) + 2 / (alg - continuous))), brepBody(brepBody(brepBody(brepBody(x(i, (coedge3d = [n(e - alg) * (e - r) / n(continuous - alg) / (continuous - r), n(e - continuous) * n(e - alg) / n(continuous - r) / n(alg - r), n(e - continuous) * (e - r) / n(alg - continuous) / (alg - r), (e - continuous) * n(e - alg) * (e - r) / n(continuous - alg) / (continuous - r), (e - alg) * n(e - continuous) * (e - r) / n(continuous - alg) / (alg - r)])[0]), x(c, coedge3d[1])), x(s, coedge3d[2])), x(brepUtil, coedge3d[3])), x(d, coedge3d[4]))
}, numeric.Dopri.prototype.at = function(e) {

var t, n, continuous, alg = Math.floor;
if ("number"  !=  typeof e) {

    var r = e.length,
    i = Array(r);
    for (t = r - 1; - 1  ! ==   t; --t) i[t] = this.at(e[t]);
    return i
}
var s = this.x;
for (t = 0, n = s.length - 1; n - t > 1;) s[continuous = alg(.5 * (t + n))]  <=  e ? t = continuous : n = continuous;
return this._at(e, t)
}, numeric.dopri = function(e, t, n, continuous, alg, r, i) {

void 0   == =  alg  &&  (alg = 1e-6), void 0   == =  r  &&  (r = 1e3);
var s, c, brepUtil, d, coedge3d, wire, vertex, edge, shell, m, face, brepBody, x, y = [e],
bodyUtil = [n],
b = [continuous(e, n)],
_ = [],
previewType = [3 / 40, 9 / 40],
sweepErrorCode = [44 / 45, -56 / 15, 32 / 9],
revolveErrorCode = [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729],
P = [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656],
loftType = [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84],
T = [.10013431883002395, 0, .3918321794184259, -.02982460176594817, .05893268337240795, -.04497888809104361, 5618549.5 / 235043384],
M = [.2, .3, .8, 8 / 9, 1, 1],
F = [-71 / 57600, 0, 71 / 16695, -71 / 1920, 17253 / 339200, -22 / 525, 1 / 40],
k = 0,
V = (t - e) / 10,
N = 0,
D = numeric.add,
B = numeric.mul,
R = (Math.max, Math.min),
shellModelingUtil = Math.abs,
U = numeric.norminf,
O = Math.pow,
z = numeric.any,
W = numeric.lt,
j = numeric.and,
basicBodyBuilder = (numeric.sub, new numeric.Dopri(y, bodyUtil, b, _, -1, ""));
for ("function"  ==  typeof i  &&  (face = i(e, n)); e < t  &&  N < r;)
if (++N, e + V > t  &&  (V = t - e), s = continuous(e + M[0] * V, D(n, B(.2 * V, b[k]))), c = continuous(e + M[1] * V, D(D(n, B(previewType[0] * V, b[k])), B(previewType[1] * V, s))), brepUtil = continuous(e + M[2] * V, D(D(D(n, B(sweepErrorCode[0] * V, b[k])), B(sweepErrorCode[1] * V, s)), B(sweepErrorCode[2] * V, c))), d = continuous(e + M[3] * V, D(D(D(D(n, B(revolveErrorCode[0] * V, b[k])), B(revolveErrorCode[1] * V, s)), B(revolveErrorCode[2] * V, c)), B(revolveErrorCode[3] * V, brepUtil))), coedge3d = continuous(e + M[4] * V, D(D(D(D(D(n, B(P[0] * V, b[k])), B(P[1] * V, s)), B(P[2] * V, c)), B(P[3] * V, brepUtil)), B(P[4] * V, d))), wire = continuous(e + V, shell = D(D(D(D(D(n, B(b[k], V * loftType[0])), B(c, V * loftType[2])), B(brepUtil, V * loftType[3])), B(d, V * loftType[4])), B(coedge3d, V * loftType[5]))), (m = "number"  ==  typeof(vertex = D(D(D(D(D(B(b[k], V * F[0]), B(c, V * F[2])), B(brepUtil, V * F[3])), B(d, V * F[4])), B(coedge3d, V * F[5])), B(wire, V * F[6]))) ? shellModelingUtil(vertex) : U(vertex)) > alg) {

    if (e + (V = .2 * V * O(alg / m, .25))   == =  e) {

        basicBodyBuilder.msg = "Step size became too small";
        break
    }
} else {

if (_[k] = D(D(D(D(D(D(n, B(b[k], V * T[0])), B(c, V * T[2])), B(brepUtil, V * T[3])), B(d, V * T[4])), B(coedge3d, V * T[5])), B(wire, V * T[6])), y[++k] = e + V, bodyUtil[k] = shell, b[k] = wire, "function"  ==  typeof i) {

    var H, pointBodyPositionType, brepBodyPositionType = e,
    q = e + .5 * V;
    if (brepBody = i(q, _[k - 1]), z(x = j(W(face, 0), W(0, brepBody)))  ||  (brepBodyPositionType = q, face = brepBody, brepBody = i(q = e + V, shell), x = j(W(face, 0), W(0, brepBody))), z(x)) {

        for (var Y, bodyBuilder, J = 0, Z = 1, $ = 1;;) {

            if ("number"  ==  typeof face) pointBodyPositionType = ($ * brepBody * brepBodyPositionType - Z * face * q) / ($ * brepBody - Z * face);
            else
            for (pointBodyPositionType = q, edge = face.length - 1; - 1  ! ==   edge; --edge) face[edge] < 0  &&  brepBody[edge] > 0  &&  (pointBodyPositionType = R(pointBodyPositionType, ($ * brepBody[edge] * brepBodyPositionType - Z * face[edge] * q) / ($ * brepBody[edge] - Z * face[edge])));
            if (pointBodyPositionType  <=  brepBodyPositionType  ||  pointBodyPositionType  >=  q) break;
            bodyBuilder = i(pointBodyPositionType, H = basicBodyBuilder._at(pointBodyPositionType, k - 1)), z(Y = j(W(face, 0), W(0, bodyBuilder))) ? (q = pointBodyPositionType, brepBody = bodyBuilder, x = Y, $ = 1, -1   == =  J ? Z  *=  .5 : Z = 1, J = -1) : (brepBodyPositionType = pointBodyPositionType, face = bodyBuilder, Z = 1, 1   == =  J ? $  *=  .5 : $ = 1, J = 1)
        }
    return shell = basicBodyBuilder._at(.5 * (e + pointBodyPositionType), k - 1), basicBodyBuilder.shell[k] = continuous(pointBodyPositionType, H), basicBodyBuilder.x[k] = pointBodyPositionType, basicBodyBuilder.y[k] = H, basicBodyBuilder.ymid[k - 1] = shell, basicBodyBuilder.events = x, basicBodyBuilder.iterations = N, basicBodyBuilder
}
}
e  +=  V, n = shell, face = brepBody, V = R(.8 * V * O(alg / m, .25), 4 * V)
}
return basicBodyBuilder.iterations = N, basicBodyBuilder
}, numeric.LU = function(e, t) {

t = t  ||  !1;
var n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d = Math.abs,
wire = e.length,
vertex = wire - 1,
edge = new Array(wire);
for (t  ||  (e = numeric.clone(e)), alg = 0; alg < wire; ++alg) {

    for (c = alg, d = coedge3d((s = e[alg])[alg]), continuous = alg + 1; continuous < wire; ++continuous) d < (r = coedge3d(e[continuous][alg]))  &&  (d = r, c = continuous);
    for (edge[alg] = c, c  !=  alg  &&  (e[alg] = e[c], e[c] = s, s = e[alg]), i = s[alg], n = alg + 1; n < wire; ++n) e[n][alg]  /=  i;
    for (n = alg + 1; n < wire; ++n) {

        for (brepUtil = e[n], continuous = alg + 1; continuous < vertex; ++continuous) brepUtil[continuous]  -=  brepUtil[alg] * s[continuous], brepUtil[++continuous]  -=  brepUtil[alg] * s[continuous];
        continuous   == =  vertex  &&  (brepUtil[continuous]  -=  brepUtil[alg] * s[continuous])
    }
}
return {

    LU: e,
    P: edge
}
}, numeric.LUsolve = function(e, t) {

var n, continuous, alg, r, i, s = e.LU,
c = s.length,
brepUtil = numeric.clone(t),
d = e.P;
for (n = c - 1; - 1  ! ==   n; --n) brepUtil[n] = t[n];
for (n = 0; n < c; ++n)
for (alg = d[n], d[n]  ! ==   n  &&  (i = brepUtil[n], brepUtil[n] = brepUtil[alg], brepUtil[alg] = i), r = s[n], continuous = 0; continuous < n; ++continuous) brepUtil[n]  -=  brepUtil[continuous] * r[continuous];
for (n = c - 1; n  >=  0; --n) {

    for (r = s[n], continuous = n + 1; continuous < c; ++continuous) brepUtil[n]  -=  brepUtil[continuous] * r[continuous];
    brepUtil[n]  /=  r[n]
}
return brepUtil
}, numeric.solve = function(e, t, n) {

return numeric.LUsolve(numeric.LU(e, n), t)
}, numeric.echelonize = function(e) {

var t, n, continuous, alg, r, i, s, c, brepUtil = numeric.dim(e),
d = brepUtil[0],
coedge3d = brepUtil[1],
wire = numeric.identity(d),
vertex = Array(d),
edge = Math.abs,
shell = numeric.diveq;
for (e = numeric.clone(e), t = 0; t < d; ++t) {

    for (continuous = 0, r = e[t], i = wire[t], n = 1; n < coedge3d; ++n) edge(r[continuous]) < edge(r[n])  &&  (continuous = n);
    for (vertex[t] = continuous, shell(i, r[continuous]), shell(r, r[continuous]), n = 0; n < d; ++n)
    if (n  ! ==   t) {

        for (c = (s = e[n])[continuous], alg = coedge3d - 1; - 1  ! ==   alg; --alg) s[alg]  -=  r[alg] * c;
        for (s = wire[n], alg = d - 1; - 1  ! ==   alg; --alg) s[alg]  -=  i[alg] * c
    }
}
return {

    loftType: wire,
    sweepErrorCode: e,
    P: vertex
}
}, numeric.__solveLP = function(e, t, n, continuous, alg, r, i) {

var s, c, brepUtil, d, coedge3d = numeric.sum,
wire = (numeric.log, numeric.mul),
vertex = numeric.sub,
edge = numeric.dot,
shell = numeric.div,
m = numeric.add,
face = e.length,
brepBody = n.length,
x = !1,
y = 1,
bodyUtil = (numeric.transpose(t), numeric.svd, numeric.transpose),
b = (numeric.leq, Math.sqrt),
_ = Math.abs,
previewType = (numeric.muleq, numeric.norminf, numeric.any, Math.min),
sweepErrorCode = numeric.all,
revolveErrorCode = numeric.continuousUtil,
P = Array(face),
loftType = Array(brepBody),
T = (numeric.rep([brepBody], 1), numeric.solve),
M = vertex(n, edge(t, r)),
F = edge(e, e);
for (brepUtil = 0; brepUtil < alg; ++brepUtil) {

    var k, V;
    for (k = brepBody - 1; - 1  ! ==   k; --k) loftType[k] = shell(t[k], M[k]);
    var N = bodyUtil(loftType);
    for (k = face - 1; - 1  ! ==   k; --k) P[k] = coedge3d(N[k]);
    y = .25 * _(F / edge(e, P));
    var D = 100 * b(F / edge(P, P));
    for ((!isFinite(y)  ||  y > D)  &&  (y = D), d = m(e, wire(y, P)), c = edge(N, loftType), k = face - 1; - 1  ! ==   k; --k) c[k][k]  +=  1;
    V = T(c, shell(d, y), !0);
    var B = shell(M, edge(t, V)),
    R = 1;
    for (k = brepBody - 1; - 1  ! ==   k; --k) B[k] < 0  &&  (R = previewType(R, -.999 * B[k]));
    if (s = vertex(r, wire(V, R)), !sweepErrorCode(revolveErrorCode(M = vertex(n, edge(t, s)), 0))) return {

        solution: r,
        message: "",
        iterations: brepUtil
    };
if (r = s, y < continuous) return {

    solution: s,
    message: "",
    iterations: brepUtil
};
if (i) {

    var shellModelingUtil = edge(e, d),
    U = edge(t, d);
    for (x = !0, k = brepBody - 1; - 1  ! ==   k; --k)
    if (shellModelingUtil * U[k] < 0) {

        x = !1;
        break
    }
} else x = !(r[face - 1]  >=  0);
if (x) return {

    solution: s,
    message: "Unbounded",
    iterations: brepUtil
}
}
return {

    solution: r,
    message: "maximum iteration count exceeded",
    iterations: brepUtil
}
}, numeric._solveLP = function(e, t, n, continuous, alg) {

var r = e.length,
i = n.length,
s = (numeric.sum, numeric.log, numeric.mul, numeric.sub),
c = numeric.dot,
brepUtil = (numeric.div, numeric.add, numeric.rep([r], 0).concat([1])),
d = numeric.rep([i, 1], -1),
coedge3d = numeric.blockMatrix([
    [t, d]
]),
wire = n,
vertex = numeric.rep([r], 0).concat(Math.max(0, numeric.sup(numeric.neg(n))) + 1),
edge = numeric.__solveLP(brepUtil, coedge3d, wire, continuous, alg, vertex, !1),
shell = numeric.clone(edge.solution);
if (shell.length = r, numeric.inf(s(n, c(t, shell))) < 0) return {

    solution: NaN,
    message: "Infeasible",
    iterations: edge.iterations
};
var m = numeric.__solveLP(e, t, n, continuous, alg - edge.iterations, shell, !0);
return m.iterations  +=  edge.iterations, m
}, numeric.solveLP = function(e, t, n, continuous, alg, r, i) {

if (void 0   == =  i  &&  (i = 1e3), void 0   == =  r  &&  (r = numeric.epsilon), void 0   == =  continuous) return numeric._solveLP(e, t, n, r, i);
var s, c = continuous.length,
brepUtil = continuous[0].length,
d = t.length,
coedge3d = numeric.echelonize(continuous),
wire = numeric.rep([brepUtil], 0),
vertex = coedge3d.P,
edge = [];
for (s = vertex.length - 1; - 1  ! ==   s; --s) wire[vertex[s]] = 1;
for (s = brepUtil - 1; - 1  ! ==   s; --s) 0   == =  wire[s]  &&  edge.push(s);
var shell = numeric.getRange,
m = numeric.linspace(0, c - 1),
face = numeric.linspace(0, d - 1),
brepBody = shell(continuous, m, edge),
x = shell(t, face, vertex),
y = shell(t, face, edge),
bodyUtil = numeric.dot,
b = numeric.sub,
_ = bodyUtil(x, coedge3d.loftType),
previewType = b(y, bodyUtil(_, brepBody)),
sweepErrorCode = b(n, bodyUtil(_, alg)),
revolveErrorCode = Array(vertex.length),
P = Array(edge.length);
for (s = vertex.length - 1; - 1  ! ==   s; --s) revolveErrorCode[s] = e[vertex[s]];
for (s = edge.length - 1; - 1  ! ==   s; --s) P[s] = e[edge[s]];
var loftType = b(P, bodyUtil(revolveErrorCode, bodyUtil(coedge3d.loftType, brepBody))),
T = numeric._solveLP(loftType, previewType, sweepErrorCode, r, i),
M = T.solution;
if (M  !=  M) return T;
var F = bodyUtil(coedge3d.loftType, b(alg, bodyUtil(brepBody, M))),
k = Array(e.length);
for (s = vertex.length - 1; - 1  ! ==   s; --s) k[vertex[s]] = F[s];
for (s = edge.length - 1; - 1  ! ==   s; --s) k[edge[s]] = M[s];
return {

    solution: k,
    message: T.message,
    iterations: T.iterations
}
}, numeric.MPStoLP = function(e) {

e instanceof String  &&  e.split("\n");
var t, n, continuous, alg, r = 0,
i = ["Initial state", "NAME", "ROWS", "COLUMNS", "RHS", "BOUNDS", "ENDATA"],
s = e.length,
c = 0,
brepUtil = {
},
d = [],
coedge3d = 0,
wire = {
},
vertex = 0,
edge = [],
shell = [],
m = [];

function face(n) {

    throw new Error("MPStoLP: " + n + "\nLine " + t + ": " + e[t] + "\nCurrent state: " + i[r] + "\n")
}
for (t = 0; t < s; ++t) {

    var brepBody = (continuous = e[t]).match(/\revolveErrorCode*/coedge3d),
    x = [];
    for (n = 0; n < brepBody.length; ++n) ""  ! ==   brepBody[n]  &&  x.push(brepBody[n]);
    if (0  ! ==   x.length) {

        for (n = 0; n < i.length  &&  continuous.substr(0, i[n].length)  ! ==   i[n]; ++n);
        if (n < i.length) {

            if (r = n, 1   == =  n  &&  (alg = x[1]), 6   == =  n) return {

                name: alg,
                c: edge,
                sweepErrorCode: numeric.transpose(shell),
                b: m,
                rows: brepUtil,
                vars: wire
            }
    } else switch (r) {

    case 0:
    case 1:
    face("Unexpected line");
    case 2:
    switch (x[0]) {

        case "N":
        0   == =  c ? c = x[1] : face("Two or more N rows");
        break;
        case "shellModelingUtil":
        brepUtil[x[1]] = coedge3d, d[coedge3d] = 1, m[coedge3d] = 0, ++coedge3d;
        break;
        case "brepBodyPositionType":
        brepUtil[x[1]] = coedge3d, d[coedge3d] = -1, m[coedge3d] = 0, ++coedge3d;
        break;
        case "brepBody":
        brepUtil[x[1]] = coedge3d, d[coedge3d] = 0, m[coedge3d] = 0, ++coedge3d;
        break;
        default:
        face("Parse error " + numeric.prettyPrint(x))
    }
break;
case 3:
wire.hasOwnProperty(x[0])  ||  (wire[x[0]] = vertex, edge[vertex] = 0, shell[vertex] = numeric.rep([coedge3d], 0), ++vertex);
var y = wire[x[0]];
for (n = 1; n < x.length; n  +=  2)
if (x[n]  ! ==   c) {

    var bodyUtil = brepUtil[x[n]];
    shell[y][bodyUtil] = (d[bodyUtil] < 0 ? -1 : 1) * parseFloat(x[n + 1])
} else edge[y] = parseFloat(x[n + 1]);
break;
case 4:
for (n = 1; n < x.length; n  +=  2) m[brepUtil[x[n]]] = (d[brepUtil[x[n]]] < 0 ? -1 : 1) * parseFloat(x[n + 1]);
break;
case 5:
break;
case 6:
face("Internal error")
}
}
}
face("Reached end of file without ENDATA")
}, numeric.seedrandom = {

pow: Math.pow,
random: Math.random
},
function(e, t, n, continuous, alg, r, i) {

    function s(e) {

        var t, continuous, alg = this,
        r = e.length,
        i = 0,
        s = alg.i = alg.j = alg.m = 0;
        for (alg.revolveErrorCode = [], alg.c = [], r  ||  (e = [r++]); i < n;) alg.revolveErrorCode[i] = i++;
        for (i = 0; i < n; i++) s = d(s + (t = alg.revolveErrorCode[i]) + e[i % r]), continuous = alg.revolveErrorCode[s], alg.revolveErrorCode[i] = continuous, alg.revolveErrorCode[s] = t;
        alg.coedge3d = function(e) {

            var t = alg.revolveErrorCode,
            continuous = d(alg.i + 1),
            r = t[continuous],
            i = d(alg.j + r),
            s = t[i];
            t[continuous] = s, t[i] = r;
            for (var c = t[d(r + s)]; --e;) continuous = d(continuous + 1), s = t[i = d(i + (r = t[continuous]))], t[continuous] = s, t[i] = r, c = c * n + t[d(r + s)];
            return alg.i = continuous, alg.j = i, c
        }, alg.coedge3d(n)
}

function c(e, t, n, continuous, alg) {

    if (n = [], alg = typeof e, t  &&  "object"  ==  alg)
    for (continuous in e)
    if (continuous.indexOf("revolveErrorCode") < 5) try {

        n.push(c(e[continuous], t - 1))
    } catch (e) {
}
return n.length ? n : e + ("string"  !=  alg ? "\0" : "")
}

function brepUtil(e, t, n, continuous) {

    for (e  +=  "", n = 0, continuous = 0; continuous < e.length; continuous++) t[d(continuous)] = d((n ^= 19 * t[d(continuous)]) + e.charCodeAt(continuous));
    for (continuous in e = "", t) e  +=  String.fromCharCode(t[continuous]);
    return e
}

function d(e) {

    return e & n - 1
}
t.seedrandom = function(continuous, d) {

    var coedge3d, wire = [];
    return continuous = brepUtil(c(d ? [continuous, e] : arguments.length ? continuous : [(new Date).getTime(), e, window], 3), wire), brepUtil((coedge3d = new s(wire)).revolveErrorCode, e), t.random = function() {

        for (var e = coedge3d.coedge3d(6), t = i, continuous = 0; e < alg;) e = (e + continuous) * n, t  *=  n, continuous = coedge3d.coedge3d(1);
        for (; e  >=  r;) e  /=  2, t  /=  2, continuous >> >=  1;
        return (e + continuous) / t
    }, continuous
}, i = t.pow(n, 6), alg = t.pow(2, alg), r = 2 * alg, brepUtil(t.random(), e)
}([], numeric.seedrandom, 256, 0, 52),
function(e) {

    function t(e) {

        if ("object"  !=  typeof e) return e;
        var n, continuous = [],
        alg = e.length;
        for (n = 0; n < alg; n++) continuous[n + 1] = t(e[n]);
        return continuous
    }

function n(e) {

    if ("object"  !=  typeof e) return e;
    var t, continuous = [],
    alg = e.length;
    for (t = 1; t < alg; t++) continuous[t - 1] = n(e[t]);
    return continuous
}

function continuous(e, t, n, continuous, alg, r, i, s, c, brepUtil, d, coedge3d, wire, vertex, edge, shell) {

    var m, face, brepBody, x, y, bodyUtil, b, _, previewType, sweepErrorCode, revolveErrorCode, P, loftType, T, M, F, k, V, N, D, B, R, shellModelingUtil, U, O, z, W;
    loftType = Math.min(continuous, brepUtil), brepBody = 2 * continuous + loftType * (loftType + 5) / 2 + 2 * brepUtil + 1, U = 1e-60;
    do {

        O = 1 + .1 * (U  +=  U), z = 1 + .2 * U
    } while (O  <=  1  ||  z  <=  1);
for (m = 1; m  <=  continuous; m  +=  1) edge[m] = t[m];
for (m = continuous + 1; m  <=  brepBody; m  +=  1) edge[m] = 0;
for (m = 1; m  <=  brepUtil; m  +=  1) coedge3d[m] = 0;
if (y = [], 0   == =  shell[1]) {

    if (function(e, t, n, continuous) {

        var alg, r, i, s, c, brepUtil;
        for (r = 1; r  <=  n; r  +=  1) {

            if (continuous[1] = r, brepUtil = 0, (i = r - 1) < 1) {

                if ((brepUtil = e[r][r] - brepUtil)  <=  0) break;
                e[r][r] = Math.sqrt(brepUtil)
            } else {

            for (s = 1; s  <=  i; s  +=  1) {

                for (c = e[s][r], alg = 1; alg < s; alg  +=  1) c  -=  e[alg][r] * e[alg][s];
                c  /=  e[s][s], e[s][r] = c, brepUtil  +=  c * c
            }
        if ((brepUtil = e[r][r] - brepUtil)  <=  0) break;
        e[r][r] = Math.sqrt(brepUtil)
    }
continuous[1] = 0
}
}(e, 0, continuous, y), 0  ! ==   y[1]) return void(shell[1] = 2);
(function(e, t, n, continuous) {

    var alg, r, i, s;
    for (r = 1; r  <=  n; r  +=  1) {

        for (s = 0, alg = 1; alg < r; alg  +=  1) s  +=  e[alg][r] * continuous[alg];
        continuous[r] = (continuous[r] - s) / e[r][r]
    }
for (i = 1; i  <=  n; i  +=  1)
for (continuous[r = n + 1 - i] = continuous[r] / e[r][r], s = -continuous[r], alg = 1; alg < r; alg  +=  1) continuous[alg] = continuous[alg] + s * e[alg][r]
})(e, 0, continuous, t),
function(e, t, n) {

    var continuous, alg, r, i, s;
    for (r = 1; r  <=  n; r  +=  1) {

        for (e[r][r] = 1 / e[r][r], s = -e[r][r], continuous = 1; continuous < r; continuous  +=  1) e[continuous][r] = s * e[continuous][r];
        if (n < (i = r + 1)) break;
        for (alg = i; alg  <=  n; alg  +=  1)
        for (s = e[r][alg], e[r][alg] = 0, continuous = 1; continuous  <=  r; continuous  +=  1) e[continuous][alg] = e[continuous][alg] + s * e[continuous][r]
    }
}(e, 0, continuous)
} else {

for (face = 1; face  <=  continuous; face  +=  1)
for (alg[face] = 0, m = 1; m  <=  face; m  +=  1) alg[face] = alg[face] + e[m][face] * t[m];
for (face = 1; face  <=  continuous; face  +=  1)
for (t[face] = 0, m = face; m  <=  continuous; m  +=  1) t[face] = t[face] + e[face][m] * alg[m]
}
for (r[1] = 0, face = 1; face  <=  continuous; face  +=  1)
for (alg[face] = t[face], r[1] = r[1] + edge[face] * alg[face], edge[face] = 0, m = face + 1; m  <=  continuous; m  +=  1) e[m][face] = 0;
for (r[1] = -r[1] / 2, shell[1] = 0, T = (sweepErrorCode = (previewType = (revolveErrorCode = (_ = (b = continuous) + continuous) + loftType) + loftType + 1) + loftType * (loftType + 1) / 2) + brepUtil, m = 1; m  <=  brepUtil; m  +=  1) {

    for (F = 0, face = 1; face  <=  continuous; face  +=  1) F  +=  i[face][m] * i[face][m];
    edge[T + m] = Math.sqrt(F)
}

function j() {

    for (vertex[1] = vertex[1] + 1, brepBody = sweepErrorCode, m = 1; m  <=  brepUtil; m  +=  1) {

        for (brepBody  +=  1, F = -s[m], face = 1; face  <=  continuous; face  +=  1) F  +=  i[face][m] * alg[face];
        if (Math.abs(F) < U  &&  (F = 0), m > d) edge[brepBody] = F;
        else if (edge[brepBody] = -Math.abs(F), F > 0) {

            for (face = 1; face  <=  continuous; face  +=  1) i[face][m] = -i[face][m];
            s[m] = -s[m]
        }
}
for (m = 1; m  <=  wire; m  +=  1) edge[sweepErrorCode + coedge3d[m]] = 0;
for (P = 0, M = 0, m = 1; m  <=  brepUtil; m  +=  1) edge[sweepErrorCode + m] < M * edge[T + m]  &&  (P = m, M = edge[sweepErrorCode + m] / edge[T + m]);
return 0   == =  P ? 999 : 0
}

function basicBodyBuilder() {

    for (m = 1; m  <=  continuous; m  +=  1) {

        for (F = 0, face = 1; face  <=  continuous; face  +=  1) F  +=  e[face][m] * i[face][P];
        edge[m] = F
    }
for (x = b, m = 1; m  <=  continuous; m  +=  1) edge[x + m] = 0;
for (face = wire + 1; face  <=  continuous; face  +=  1)
for (m = 1; m  <=  continuous; m  +=  1) edge[x + m] = edge[x + m] + e[m][face] * edge[face];
for (R = !0, m = wire; m  >=  1; m  -=  1) {

    for (F = edge[m], x = (brepBody = previewType + m * (m + 3) / 2) - m, face = m + 1; face  <=  wire; face  +=  1) F  -=  edge[brepBody] * edge[_ + face], brepBody  +=  face;
    if (F  /=  edge[x], edge[_ + m] = F, coedge3d[m] < d) break;
    if (F < 0) break;
    R = !1, bodyUtil = m
}
if (!R)
for (k = edge[revolveErrorCode + bodyUtil] / edge[_ + bodyUtil], m = 1; m  <=  wire  &&  !(coedge3d[m] < d)  &&  !(edge[_ + m] < 0); m  +=  1)(M = edge[revolveErrorCode + m] / edge[_ + m]) < k  &&  (k = M, bodyUtil = m);
for (F = 0, m = b + 1; m  <=  b + continuous; m  +=  1) F  +=  edge[m] * edge[m];
if (Math.abs(F)  <=  U) {

    if (R) return shell[1] = 1, 999;
    for (m = 1; m  <=  wire; m  +=  1) edge[revolveErrorCode + m] = edge[revolveErrorCode + m] - k * edge[_ + m];
    return edge[revolveErrorCode + wire + 1] = edge[revolveErrorCode + wire + 1] + k, 700
}
for (F = 0, m = 1; m  <=  continuous; m  +=  1) F  +=  edge[b + m] * i[m][P];
for (V = -edge[sweepErrorCode + P] / F, shellModelingUtil = !0, R  ||  k < V  &&  (V = k, shellModelingUtil = !1), m = 1; m  <=  continuous; m  +=  1) alg[m] = alg[m] + V * edge[b + m], Math.abs(alg[m]) < U  &&  (alg[m] = 0);
for (r[1] = r[1] + V * F * (V / 2 + edge[revolveErrorCode + wire + 1]), m = 1; m  <=  wire; m  +=  1) edge[revolveErrorCode + m] = edge[revolveErrorCode + m] - V * edge[_ + m];
if (edge[revolveErrorCode + wire + 1] = edge[revolveErrorCode + wire + 1] + V, !shellModelingUtil) {

    for (F = -s[P], face = 1; face  <=  continuous; face  +=  1) F  +=  alg[face] * i[face][P];
    if (P > d) edge[sweepErrorCode + P] = F;
    else if (edge[sweepErrorCode + P] = -Math.abs(F), F > 0) {

        for (face = 1; face  <=  continuous; face  +=  1) i[face][P] = -i[face][P];
        s[P] = -s[P]
    }
return 700
}
for (coedge3d[wire  +=  1] = P, brepBody = previewType + (wire - 1) * wire / 2 + 1, m = 1; m  <=  wire - 1; m  +=  1) edge[brepBody] = edge[m], brepBody  +=  1;
if (wire   == =  continuous) edge[brepBody] = edge[continuous];
else {

    for (m = continuous; m  >=  wire + 1  &&  0  ! ==   edge[m]  &&  (N = Math.max(Math.abs(edge[m - 1]), Math.abs(edge[m])), D = Math.min(Math.abs(edge[m - 1]), Math.abs(edge[m])), M = edge[m - 1]  >=  0 ? Math.abs(N * Math.sqrt(1 + D * D / (N * N))) : -Math.abs(N * Math.sqrt(1 + D * D / (N * N))), N = edge[m - 1] / M, D = edge[m] / M, 1  ! ==   N); m  -=  1)
    if (0   == =  N)
    for (edge[m - 1] = D * M, face = 1; face  <=  continuous; face  +=  1) M = e[face][m - 1], e[face][m - 1] = e[face][m], e[face][m] = M;
    else
    for (edge[m - 1] = M, B = D / (1 + N), face = 1; face  <=  continuous; face  +=  1) M = N * e[face][m - 1] + D * e[face][m], e[face][m] = B * (e[face][m - 1] + M) - e[face][m], e[face][m - 1] = M;
    edge[brepBody] = edge[wire]
}
return 0
}

function H() {

    if (0   == =  edge[x = (brepBody = previewType + bodyUtil * (bodyUtil + 1) / 2 + 1) + bodyUtil]) return 798;
    if (N = Math.max(Math.abs(edge[x - 1]), Math.abs(edge[x])), D = Math.min(Math.abs(edge[x - 1]), Math.abs(edge[x])), M = edge[x - 1]  >=  0 ? Math.abs(N * Math.sqrt(1 + D * D / (N * N))) : -Math.abs(N * Math.sqrt(1 + D * D / (N * N))), N = edge[x - 1] / M, D = edge[x] / M, 1   == =  N) return 798;
    if (0   == =  N) {

        for (m = bodyUtil + 1; m  <=  wire; m  +=  1) M = edge[x - 1], edge[x - 1] = edge[x], edge[x] = M, x  +=  m;
        for (m = 1; m  <=  continuous; m  +=  1) M = e[m][bodyUtil], e[m][bodyUtil] = e[m][bodyUtil + 1], e[m][bodyUtil + 1] = M
    } else {

    for (B = D / (1 + N), m = bodyUtil + 1; m  <=  wire; m  +=  1) M = N * edge[x - 1] + D * edge[x], edge[x] = B * (edge[x - 1] + M) - edge[x], edge[x - 1] = M, x  +=  m;
    for (m = 1; m  <=  continuous; m  +=  1) M = N * e[m][bodyUtil] + D * e[m][bodyUtil + 1], e[m][bodyUtil + 1] = B * (e[m][bodyUtil] + M) - e[m][bodyUtil + 1], e[m][bodyUtil] = M
}
return 0
}

function pointBodyPositionType() {

    for (x = brepBody - bodyUtil, m = 1; m  <=  bodyUtil; m  +=  1) edge[x] = edge[brepBody], brepBody  +=  1, x  +=  1;
    return edge[revolveErrorCode + bodyUtil] = edge[revolveErrorCode + bodyUtil + 1], coedge3d[bodyUtil] = coedge3d[bodyUtil + 1], (bodyUtil  +=  1) < wire ? 797 : 0
}

function brepBodyPositionType() {

    return edge[revolveErrorCode + wire] = edge[revolveErrorCode + wire + 1], edge[revolveErrorCode + wire + 1] = 0, coedge3d[wire] = 0, wire  -=  1, vertex[2] = vertex[2] + 1, 0
}
for (wire = 0, vertex[1] = 0, vertex[2] = 0, W = 0;;) {

    if (999   == =  (W = j())) return;
    for (; 0  ! ==   (W = basicBodyBuilder());) {

        if (999   == =  W) return;
        if (700   == =  W)
        if (bodyUtil   == =  wire) brepBodyPositionType();
        else {

            for (; H(), 797   == =  (W = pointBodyPositionType()););
            brepBodyPositionType()
        }
}
}
}
e.solveQP = function(e, alg, r, i, s, c) {

    e = t(e), alg = t(alg), r = t(r);
    var brepUtil, d, coedge3d, wire, vertex, edge = [],
    shell = [],
    m = [],
    face = [],
    brepBody = [];
    if (s = s  ||  0, c = c ? t(c) : [void 0, 0], i = i ? t(i) : [], d = e.length - 1, coedge3d = r[1].length - 1, !i)
    for (brepUtil = 1; brepUtil  <=  coedge3d; brepUtil  +=  1) i[brepUtil] = 0;
    for (brepUtil = 1; brepUtil  <=  coedge3d; brepUtil  +=  1) shell[brepUtil] = 0;
    for (0, wire = Math.min(d, coedge3d), brepUtil = 1; brepUtil  <=  d; brepUtil  +=  1) m[brepUtil] = 0;
    for (edge[1] = 0, brepUtil = 1; brepUtil  <=  2 * d + wire * (wire + 5) / 2 + 2 * coedge3d + 1; brepUtil  +=  1) face[brepUtil] = 0;
    for (brepUtil = 1; brepUtil  <=  2; brepUtil  +=  1) brepBody[brepUtil] = 0;
    return continuous(e, alg, 0, d, m, edge, r, i, 0, coedge3d, s, shell, 0, brepBody, face, c), vertex = "", 1   == =  c[1]  &&  (vertex = "constraints are inconsistent, no solution!"), 2   == =  c[1]  &&  (vertex = "matrix D in quadratic function is not positive definite!"), {

        solution: n(m),
        value: n(edge),
        unconstrained_solution: n(alg),
        iterations: n(brepBody),
        iact: n(shell),
        message: vertex
    }
}
}(numeric), numeric.svd = function(e) {

var t, n = numeric.epsilon,
continuous = 1e-64 / n,
alg = 0,
r = 0,
i = 0,
s = 0,
c = 0,
brepUtil = numeric.clone(e),
d = brepUtil.length,
coedge3d = brepUtil[0].length;
if (d < coedge3d) throw "Need more rows than columns";
var wire = new Array(coedge3d),
vertex = new Array(coedge3d);
for (r = 0; r < coedge3d; r++) wire[r] = vertex[r] = 0;
var edge = numeric.rep([coedge3d, coedge3d], 0);

function shell(e, t) {

    return (e = Math.abs(e)) > (t = Math.abs(t)) ? e * Math.sqrt(1 + t * t / e / e) : 0  ==  t ? e : t * Math.sqrt(1 + e * e / t / t)
}
var m = 0,
face = 0,
brepBody = 0,
x = 0,
y = 0,
bodyUtil = 0,
b = 0;
for (r = 0; r < coedge3d; r++) {

    for (wire[r] = face, b = 0, c = r + 1, i = r; i < d; i++) b  +=  brepUtil[i][r] * brepUtil[i][r];
    if (b  <=  continuous) face = 0;
    else
    for (m = brepUtil[r][r], face = Math.sqrt(b), m  >=  0  &&  (face = -face), brepBody = m * face - b, brepUtil[r][r] = m - face, i = c; i < coedge3d; i++) {

        for (b = 0, s = r; s < d; s++) b  +=  brepUtil[s][r] * brepUtil[s][i];
        for (m = b / brepBody, s = r; s < d; s++) brepUtil[s][i]  +=  m * brepUtil[s][r]
    }
for (vertex[r] = face, b = 0, i = c; i < coedge3d; i++) b  +=  brepUtil[r][i] * brepUtil[r][i];
if (b  <=  continuous) face = 0;
else {

    for (m = brepUtil[r][r + 1], face = Math.sqrt(b), m  >=  0  &&  (face = -face), brepBody = m * face - b, brepUtil[r][r + 1] = m - face, i = c; i < coedge3d; i++) wire[i] = brepUtil[r][i] / brepBody;
    for (i = c; i < d; i++) {

        for (b = 0, s = c; s < coedge3d; s++) b  +=  brepUtil[i][s] * brepUtil[r][s];
        for (s = c; s < coedge3d; s++) brepUtil[i][s]  +=  b * wire[s]
    }
}(y = Math.abs(vertex[r]) + Math.abs(wire[r])) > x  &&  (x = y)
}
for (r = coedge3d - 1; - 1  !=  r; r  +=  -1) {

    if (0  !=  face) {

        for (brepBody = face * brepUtil[r][r + 1], i = c; i < coedge3d; i++) edge[i][r] = brepUtil[r][i] / brepBody;
        for (i = c; i < coedge3d; i++) {

            for (b = 0, s = c; s < coedge3d; s++) b  +=  brepUtil[r][s] * edge[s][i];
            for (s = c; s < coedge3d; s++) edge[s][i]  +=  b * edge[s][r]
        }
}
for (i = c; i < coedge3d; i++) edge[r][i] = 0, edge[i][r] = 0;
edge[r][r] = 1, face = wire[r], c = r
}
for (r = coedge3d - 1; - 1  !=  r; r  +=  -1) {

    for (c = r + 1, face = vertex[r], i = c; i < coedge3d; i++) brepUtil[r][i] = 0;
    if (0  !=  face) {

        for (brepBody = brepUtil[r][r] * face, i = c; i < coedge3d; i++) {

            for (b = 0, s = c; s < d; s++) b  +=  brepUtil[s][r] * brepUtil[s][i];
            for (m = b / brepBody, s = r; s < d; s++) brepUtil[s][i]  +=  m * brepUtil[s][r]
        }
    for (i = r; i < d; i++) brepUtil[i][r] = brepUtil[i][r] / face
} else
for (i = r; i < d; i++) brepUtil[i][r] = 0;
brepUtil[r][r]  +=  1
}
for (n  *=  x, s = coedge3d - 1; - 1  !=  s; s  +=  -1)
for (var _ = 0; _ < 50; _++) {

    var previewType = !1;
    for (c = s; - 1  !=  c; c  +=  -1) {

        if (Math.abs(wire[c])  <=  n) {

            previewType = !0;
            break
        }
    if (Math.abs(vertex[c - 1])  <=  n) break
}
if (!previewType) {

    alg = 0, b = 1;
    var sweepErrorCode = c - 1;
    for (r = c; r < s + 1  &&  (m = b * wire[r], wire[r] = alg * wire[r], !(Math.abs(m)  <=  n)); r++)
    for (brepBody = shell(m, face = vertex[r]), vertex[r] = brepBody, alg = face / brepBody, b = -m / brepBody, i = 0; i < d; i++) y = brepUtil[i][sweepErrorCode], bodyUtil = brepUtil[i][r], brepUtil[i][sweepErrorCode] = y * alg + bodyUtil * b, brepUtil[i][r] = -y * b + bodyUtil * alg
}
if (bodyUtil = vertex[s], c  ==  s) {

    if (bodyUtil < 0)
    for (vertex[s] = -bodyUtil, i = 0; i < coedge3d; i++) edge[i][s] = -edge[i][s];
    break
}
if (_  >=  49) throw "Error: no convergence.";
for (x = vertex[c], face = shell(m = (((y = vertex[s - 1]) - bodyUtil) * (y + bodyUtil) + ((face = wire[s - 1]) - (brepBody = wire[s])) * (face + brepBody)) / (2 * brepBody * y), 1), m = m < 0 ? ((x - bodyUtil) * (x + bodyUtil) + brepBody * (y / (m - face) - brepBody)) / x : ((x - bodyUtil) * (x + bodyUtil) + brepBody * (y / (m + face) - brepBody)) / x, alg = 1, b = 1, r = c + 1; r < s + 1; r++) {

    for (face = wire[r], y = vertex[r], brepBody = b * face, face  *=  alg, bodyUtil = shell(m, brepBody), wire[r - 1] = bodyUtil, m = x * (alg = m / bodyUtil) + face * (b = brepBody / bodyUtil), face = -x * b + face * alg, brepBody = y * b, y  *=  alg, i = 0; i < coedge3d; i++) x = edge[i][r - 1], bodyUtil = edge[i][r], edge[i][r - 1] = x * alg + bodyUtil * b, edge[i][r] = -x * b + bodyUtil * alg;
    for (bodyUtil = shell(m, brepBody), vertex[r - 1] = bodyUtil, m = (alg = m / bodyUtil) * face + (b = brepBody / bodyUtil) * y, x = -b * face + alg * y, i = 0; i < d; i++) y = brepUtil[i][r - 1], bodyUtil = brepUtil[i][r], brepUtil[i][r - 1] = y * alg + bodyUtil * b, brepUtil[i][r] = -y * b + bodyUtil * alg
}
wire[c] = 0, wire[s] = m, vertex[s] = x
}
for (r = 0; r < vertex.length; r++) vertex[r] < n  &&  (vertex[r] = 0);
for (r = 0; r < coedge3d; r++)
for (i = r - 1; i  >=  0; i--)
if (vertex[i] < vertex[r]) {

    for (alg = vertex[i], vertex[i] = vertex[r], vertex[r] = alg, s = 0; s < brepUtil.length; s++) t = brepUtil[s][r], brepUtil[s][r] = brepUtil[s][i], brepUtil[s][i] = t;
    for (s = 0; s < edge.length; s++) t = edge[s][r], edge[s][r] = edge[s][i], edge[s][i] = t;
    r = i
}
return {

    U: brepUtil,
    revolveErrorCode: vertex,
    V: edge
}
}
}).call(this, __nested_webpack_require_508380__("fRV1"))
}
}))
}
