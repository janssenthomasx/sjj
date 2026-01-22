/**
 * Module: module_786736
 * Original ID: 786736
 */

(__unused_webpack_module, exports, __webpack_require__) => {

    ! function(A, t) {

        for (var e in t) A[e] = t[e]
    }(exports, function(A) {

    var t = {
    };

function e(g) {

    if (t[g]) return t[g].exports;
    var I = t[g] = {

        iSGeometry: g,
        sPpd: !1,
        exports: {
        }
};
return A[g].call(I.exports, I, I.exports, e), I.sPpd = !0, I.exports
}
return e.m = A, e.iSConstraint = t, e.d = function(A, t, g) {

    e.o(A, t)  ||  Object.defineProperty(A, t, {

        enumerable: !0,
        get: g
    })
}, e.r = function(A) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(A, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(A, "__esModule", {

value: !0
})
}, e.t = function(A, t) {

if (1 & t  &&  (A = e(A)), 8 & t) return A;
if (4 & t  &&  "object"  ==  typeof A  &&  A  &&  A.__esModule) return A;
var g = Object.create(null);
if (e.r(g), Object.defineProperty(g, "default", {

    enumerable: !0,
    value: A
}), 2 & t  &&  "string"  !=  typeof A)
for (var I in A) e.d(g, I, function(t) {

    return A[t]
}.bind(null, I));
return g
}, e.n = function(A) {

var t = A  &&  A.__esModule ? function() {

    return A.default
} : function() {

return A
};
return e.d(t, "sCurve2d", t), t
}, e.o = function(A, t) {

return Object.prototype.hasOwnProperty.call(A, t)
}, e.p = "", e(e.sPoint2d = 0)
}({

"/7QA": function(A, t, e) {

    "use strict";
    e.r(t), e.d(t, "ISGeometry", (function() {

        return iSGeometry
    })), e.d(t, "SPoint2d", (function() {

    return sPoint2d
})), e.d(t, "SCurve2d", (function() {

return sCurve2d
})), e.d(t, "SLine2d", (function() {

return sLine2d
})), e.d(t, "SArc2d", (function() {

return sArc2d
})), e.d(t, "ISConstraint", (function() {

return iSConstraint
})), e.d(t, "SLLAngle", (function() {

return sLLAngle
})), e.d(t, "SPpd", (function() {

return sPpd
})), e.d(t, "SPld", (function() {

return sPld
})), e.d(t, "SEqual", (function() {

return sEqual
})), e.d(t, "SEqualTo", (function() {

return sEqualTo
})), e.d(t, "SParallel", (function() {

return sParallel
})), e.d(t, "SPerpendicular", (function() {

return sPerpendicular
})), e.d(t, "SCoincidence", (function() {

return sCoincidence
})), e.d(t, "SHorizontal", (function() {

return sHorizontal
})), e.d(t, "SVertical", (function() {

return sVertical
})), e.d(t, "SLock", (function() {

return sLock
})), e.d(t, "SArcLineTangent", (function() {

return sArcLineTangent
})), e.d(t, "Solver2D", (function() {

return solver2D
})), e.d(t, "Solver3D", (function() {

return solver3D
})), e.d(t, "SBody", (function() {

return sBody
})), e.d(t, "SPlane", (function() {

return sPlane
})), e.d(t, "SProxyPlane", (function() {

return sProxyPlane
})), e.d(t, "SLine3d", (function() {

return sLine3d
})), e.d(t, "SProxyLine3d", (function() {

return sProxyLine3d
})), e.d(t, "SGeometry3d", (function() {

return sGeometry3d
})), e.d(t, "SProxyGeometry3d", (function() {

return sProxyGeometry3d
})), e.d(t, "SConstraint3d", (function() {

return sConstraint3d
})), e.d(t, "EN_ALIGN_MODE", (function() {

return eN_ALIGN_MODE
}));
const g = {

    curIdx: 0
};
var I;
! function(A) {

    A[A.EN_POINT_2D = 0] = "EN_POINT_2D", A[A.EN_ARC_2D = 1] = "EN_ARC_2D", A[A.EN_LINE_2D = 2] = "EN_LINE_2D"
}(I  ||  (I = {
}));
class iSGeometry {

    constructor() {

        this.id = g.curIdx++
    }
getCstsToKeepShape() {
}
isPoint2d() {

    return this.getType()   == =  I.EN_POINT_2D
}
isLine2d() {

    return this.getType()   == =  I.EN_LINE_2D
}
isArc2d() {

    return this.getType()   == =  I.EN_ARC_2D
}
}
var o = e("F/MM");
const r = 1;
class C {

    constructor(A) {

        this._data = {

            id: g.curIdx++,
            sLock: -1,
            isConst: !1,
            value: 0
        }, this.reset(A)
}
get sLock() {

    return this._data.sLock
}
set sLock(A) {

    this._data.sLock = A
}
get isConst() {

    return this._data.isConst
}
get id() {

    return this._data.id
}
tryToSetWeight(A) {

    return (!this._data.weight  ||  this._data.weight < A)  &&  (this._data.weight = A, !0)
}
getWeight() {

    return this._data.weight ? this._data.weight : 0
}
reset(A) {

    this.set(A), this.sLock = -1
}
set(A) {

    this._data.value = A
}
get() {

    return this._data.value
}
fix(A) {

    this._data.value = A, this._data.isConst = !0, this.tryToSetWeight(50)
}
equals(A) {

    return this._data.id   == =  A._data.id
}
shareDataWith(A) {

    A._data = this._data
}
markConst(A) {

    this._data.isConst = A, A  &&  this.tryToSetWeight(50)
}
}
const n = Symbol("symbolBindTopoInfo");
class sPoint2d extends iSGeometry {

    constructor(A, t) {

        if (super(), void 0   == =  t  &&  void 0  ! ==   A.sEqualTo  &&  void 0  ! ==   A.y) return this._x = new C(A.sEqualTo), void(this._y = new C(A.y));
        this._x = "number"  ==  typeof A ? new C(A) : A, this._y = "number"  ==  typeof t ? new C(t) : t, this.backUpData()
    }
get _loci() {

    const A = this.getParamIdsKey();
    let t = this._x._data[A];
    return t  ||  (t = new Map, this._x._data[A] = t), t
}
getType() {

    return I.EN_POINT_2D
}
backUpData() {

    this._backedUpData = new o.Vector2(this.sEqualTo, this.y)
}
getBackedUpData() {

    return this._backedUpData
}
collectParams() {

    return [this._x, this._y]
}
getParamIdsKey() {

    return `${
        this._x.id
    }, ${
    this._y.id
}`
}
hasConstantParam() {

    return this._x.isConst  ||  this._y.isConst
}
hasLocus(A) {

    return this._loci.has(A)
}
addLocus(A, t, e) {

    return A[n] = e, !this._loci.has(t)  &&  (this._loci.set(t, A), !0)
}
getLoci() {

    const A = [],
    t = [];
    return [...this._loci.values()].forEach((e => {

        e.isLine2d() ? A.push(e) : t.push(e)
    })), this.isFixedInGraph()  ||  (this._x.isConst ? A.push(new o.Line2d(this, o.Vector2.sLLAngle(), [-1e8, 1e8])) : this._y.isConst  &&  A.push(new o.Line2d(this, o.Vector2.X(), [-1e8, 1e8]))), [A, t]
}
get sEqualTo() {

    return this._x.get()
}
set sEqualTo(A) {

    this._x.set(A)
}
get y() {

    return this._y.get()
}
set y(A) {

    this._y.set(A)
}
getX() {

    return this._x
}
getY() {

    return this._y
}
fixPoint({

    sEqualTo: A,
    y: t
}) {

this._x.set(A), this._x.markConst(!0), this._y.set(t), this._y.markConst(!0)
}
isFixedInGraph() {

    return this._x.isConst  &&  this._y.isConst
}
setXY(A) {

    this._x.set(A.sEqualTo), this._y.set(A.y)
}
toIXY() {

    return {

        sEqualTo: this._x.get(),
        y: this._y.get()
    }
}
toMathVector2() {

    return new o.Vector2(this._x.get(), this._y.get())
}
equals(A) {

    return this._x.equals(A._x)  &&  this._y.equals(A._y)
}
dynamicChanged({

    sEqualTo: A,
    y: t
}) {

[
    [this._x, A],
    [this._y, t]
].forEach((([A, t]) => {

A.isConst  ||  (A.set(t), A.tryToSetWeight(40))
}))
}
}
class sCurve2d extends iSGeometry {
}
class sLine2d extends sCurve2d {

    constructor(A, t) {

        super(), A instanceof sPoint2d ? (this.start = A, this.end = t) : (this.start = new sPoint2d(A.sEqualTo, A.y), this.end = new sPoint2d(t.sEqualTo, t.y))
    }
getType() {

    return I.EN_LINE_2D
}
getBackedUpData() {

    return new o.Line2d(this.start.getBackedUpData(), this.end.getBackedUpData())
}
isVertical() {

    return this.start.isFixedInGraph()  &&  this.end.isFixedInGraph() ? Math.abs(this.start.sEqualTo - this.end.sEqualTo) < 1e-8 : this.start.getX().equals(this.end.getX())
}
isHorizontal() {

    return this.start.isFixedInGraph()  &&  this.end.isFixedInGraph() ? Math.abs(this.start.y - this.end.y) < 1e-8 : this.start.getY().equals(this.end.getY())
}
fix(A) {

    this.fixDir(A.getDirection()), this.fixPoint(A.getOrigin())
}
fixDir(A) {

    this._lineFixedInfo = Object.assign(Object.assign({
    }, this._lineFixedInfo), {

    dir: A.clone()
})
}
fixPoint(A) {

    if (this.getFixedCurve()) return;
    const t = this.getFixedPt();
    if (t) {

        if (t.equals(A)) return;
        const e = new o.Vector2(t, A).normalize(),
        g = new o.Vector2(this.start.getBackedUpData(), this.end.getBackedUpData()).normalize();
        return e.dot(g) < 0  &&  e.reverse(), void this.fixDir(e)
    }
this._lineFixedInfo = Object.assign(Object.assign({
}, this._lineFixedInfo), {

origin: new o.Vector2(A)
}), this.isHorizontal() ? this.start.getY().fix(A.y) : this.isVertical()  &&  this.start.getX().fix(A.sEqualTo)
}
isFixedInGraph(A = !0) {

    return !!this.getFixedDir(A)  &&  !!this.getFixedPt()
}
getFixedPt() {

    var A, t, e;
    if (this.start.isFixedInGraph()) return this.start.toMathVector2();
    if (this.end.isFixedInGraph()) return this.end.toMathVector2();
    if (this.isVertical()  &&  this.start.getX().isConst  ||  this.isHorizontal()  &&  this.start.getY().isConst) return this.start.toMathVector2();
    if (null   == =  (A = this._lineFixedInfo)  ||  void 0   == =  A ? void 0 : A.origin) return null   == =  (e = null   == =  (t = this._lineFixedInfo)  ||  void 0   == =  t ? void 0 : t.origin)  ||  void 0   == =  e ? void 0 : e.clone();
    let g;
    const I = this.getFixedDir();
    return I  &&  [this.start, this.end].find((A => {

        const t = A.getLoci()[0][0];
        return !(!(null  ==  t ? void 0 : t.isLine2d())  ||  !t.getDirection().isParallel(I)  ||  (g = t.getOrigin(), 0))
    })), g
}
getFixedDir(A = !0) {

    var t, e, g;
    if (this.start.isFixedInGraph()  &&  this.end.isFixedInGraph()) return new o.Vector2(this.start.toIXY(), this.end.toIXY()).normalize();
    if (null   == =  (t = this._lineFixedInfo)  ||  void 0   == =  t ? void 0 : t.dir) return null   == =  (g = null   == =  (e = this._lineFixedInfo)  ||  void 0   == =  e ? void 0 : e.dir)  ||  void 0   == =  g ? void 0 : g.clone().normalize();
    if (this.isHorizontal()  &&  this.start.getX().isConst  &&  this.end.getX().isConst) return new o.Vector2(this.end.sEqualTo > this.start.sEqualTo ? 1 : -1, 0);
    if (this.isVertical()  &&  this.start.getY().isConst  &&  this.end.getY().isConst) return new o.Vector2(0, this.end.y > this.start.y ? 1 : -1);
    if (A) {

        if (this.isHorizontal()) {

            return this.end.sEqualTo - this.start.sEqualTo > 0 ? o.Vector2.X() : o.Vector2.X(-1)
        }
    if (this.isVertical()) {

        return this.end.y - this.start.y > 0 ? o.Vector2.sLLAngle() : o.Vector2.sLLAngle(-1)
    }
}
}
getFixedCurve(A = !0) {

    const t = this.getFixedPt(),
    e = this.getFixedDir(A);
    if (t  &&  e) return new o.Line2d(t, e, [-1e8, 1e8])
}
collectParams() {

    return [...this.start.collectParams(), ...this.end.collectParams()]
}
toMathCurve() {

    return new o.Line2d(this.start.toIXY(), this.end.toIXY())
}
}

function E(A, t, e) {

    let g, I;
    if (e(A) ? g = A : I = A, e(t) ? g = t : I = t, g  &&  I) return [g, I]
}
var Q;
! function(A) {

    A.EN_INVALID = "invalid", A.EN_END_PT = "ep", A.EN_PPD = "ppd", A.EN_PLD = "pld", A.EN_L_L_ANGLE = "agl", A.EN_EQUAL = "=", A.EN_EQUAL_TO = "=:", A.EN_PARALELL = "//", A.EN_PERPENDICULAR = "-|", A.EN_TANGENT = "tan"
}(Q  ||  (Q = {
}));
class iSConstraint {

    constructor(A) {

        this.id = g.curIdx++, this._value = A
    }
convertToNumeric() {
}
specialSolve() {
}
getFixedValue() {

    return "number"  ==  typeof this._value ? this._value : "object"  ==  typeof this._value  &&  this._value.isConst ? this._value.get() : void 0
}
getGraphEdges() {

    return []
}
convertToEqual() {
}
getValueParam() {

    if ("object"  ==  typeof this._value) return this._value
}
getValue() {

    return "number"  ==  typeof this._value ? this._value : "object"  ==  typeof this._value ? this._value.get() : void 0
}
getStatus(A) {

    return {

        satisfied: !1
    }
}
get params() {

    return []
}
generateUniqueKey() {

    return "" + this.id
}
gradient(A) {

    this.numericGradient(A)
}
prepare() {
}
numericGradient(A) {

    const t = A => {

        const t = this.error();
        this.params[A].set(this.params[A].get() + 1);
        const e = this.error();
        return this.params[A].set(this.params[A].get() - 1), (e - t) / 1
    };
for (let e = 0; e < A.length; e++) A[e] = t(e)
}
isEpCst() {

    return this.getType()   == =  Q.EN_END_PT
}
isParallel() {

    return this.getType()   == =  Q.EN_PARALELL
}
isPpd() {

    return this.getType()   == =  Q.EN_PPD
}
isPld() {

    return this.getType()   == =  Q.EN_PLD
}
isArcLineTangent() {

    return this.getType()   == =  Q.EN_TANGENT
}
}
class sEqual extends iSConstraint {

    constructor(A, t) {

        super(), this.param1 = A, this.param2 = t
    }
get params() {

    return [this.param1, this.param2]
}
getType() {

    return Q.EN_EQUAL
}
error() {

    return this.params[0].get() - this.params[1].get()
}
gradient(A) {

    A[0] = 1, A[1] = -1
}
}
class sPpd extends iSConstraint {

    constructor(A, t, e, g) {

        if (super(e), this.p1 = A, this.p2 = t, this.arc = g, A.backUpData(), t.backUpData(), g  &&  (t   == =  g.center  &&  ([this.p1, this.p2] = [this.p2, this.p1]), g.center  ! ==   this.p1)) throw new Error("param error")
    }
get params() {

    const A = [...this.p1.collectParams(), ...this.p2.collectParams()];
    return this.getValueParam()  &&  A.push(this.getValueParam()), A
}
getType() {

    return Q.EN_PPD
}
getStatus(A) {

    const t = [this.p1, this.p2].every((A => A.isFixedInGraph())),
    e = this.p1.toMathVector2().distanceTo(this.p2.toIXY());
    return {

        refGeosConst: t,
        satisfied: o.MathUtil.isNearlyEqual(e, this.getValue(), A)
    }
}
specialSolve() {

    if (void 0   == =  this.getFixedValue()) return this.p1.isFixedInGraph()  &&  this.p2.isFixedInGraph() ? (this.getValueParam().fix(this.p1.toMathVector2().distanceTo(this.p2)), !0) : void 0;
    const A = E(this.p1, this.p2, (A => A.isFixedInGraph()));
    if (!A  ||  A[1].hasLocus(this.id)) return;
    const t = o.Arc2d.makeArcByStartEndAngles(A[0], this.getValue(), 0, 2 * Math.PI, !0);
    return A[1].addLocus(t, this.id, A[0]), !0
}
convertToEqual() {

    var A;
    if (!("number"  ==  typeof this._value  ||  (null   == =  (A = this._value)  ||  void 0   == =  A ? void 0 : A.isConst))) return;
    const t = this.getValue();
    if (Math.abs(t) < 1e-8) return [new sEqual(this.p1.getX(), this.p2.getX()), new sEqual(this.p1.getY(), this.p2.getY())];
    const e = [];
    if (this.p1.getX().equals(this.p2.getX()) ? e.push({

        p: this.p1.getY(),
        sCoincidence: this.p1.getBackedUpData().y
    }, {

    p: this.p2.getY(),
    sCoincidence: this.p2.getBackedUpData().y
}) : this.p1.getY().equals(this.p2.getY())  &&  e.push({

p: this.p1.getX(),
sCoincidence: this.p1.getBackedUpData().sEqualTo
}, {

p: this.p2.getX(),
sCoincidence: this.p2.getBackedUpData().sEqualTo
}), !e.length) return;
let g, I;
if (e[0].p.isConst  &&  !e[1].p.isConst) g = e[0], I = e[1];
else {

    if (e[0].p.isConst  ||  !e[1].p.isConst) return;
    g = e[1], I = e[0]
}
return I.sCoincidence > g.sCoincidence ? I.p.fix(g.p.get() + t) : I.p.fix(g.p.get() - t), []
}
error() {

    const A = this.params[0].get() - this.params[2].get(),
    t = this.params[1].get() - this.params[3].get();
    return A * A + t * t - this.getValue() * this.getValue()
}
gradient(A) {

    const t = this.params[0].get() - this.params[2].get(),
    e = this.params[1].get() - this.params[3].get();
    A[0] = 2 * t, A[1] = 2 * e, A[2] = -2 * t, A[3] = -2 * e, this.getValueParam()  &&  (A[4] = -2 * this.getValue())
}
getGraphEdges() {

    return [
        [this.p1, this.p2]
    ]
}
generateUniqueKey() {

    return [this.p1, this.p2].map((A => A.getParamIdsKey())).sort().join("*")
}
}

function u(A, t) {

    const e = A.toIXY(),
    g = t.toIXY();
    return {

        sEqualTo: g.sEqualTo - e.sEqualTo,
        y: g.y - e.y
    }
}

function D(A, t, e, g) {

    for (let I = t; I < e; I++) A[I] = g;
    return A
}

function d(A, t) {

    1  ! ==   t  &&  A.forEach(((e, g) => {

        A[g]  *=  t
    }))
}

function f(A, t) {

    return Math.sqrt(function(A, t) {

        const e = A.sEqualTo - t.sEqualTo,
        g = A.y - t.y;
        return e * e + g * g
    }(A, t))
}

function p(A) {

    const t = [];
    t.length = A;
    for (let e = 0; e < A; ++e) t[e] = 0;
    return t
}
class sArc2d extends sCurve2d {

    constructor(A, t, e, g) {

        super(), A instanceof sPoint2d ? (this.center = A, this.start = t, this.end = e) : (this.start = new sPoint2d(t.sEqualTo, t.y), this.end = new sPoint2d(e.sEqualTo, e.y), this.center = new sPoint2d(A.sEqualTo, A.y)), this.isCCW = g;
        const I = f(this.start.toIXY(), this.center.toIXY());
        this.radius = new C(I)
    }
static circle(A, t) {

    const e = new sArc2d(A, {

        sEqualTo: 0,
        y: 0
    }, {

    sEqualTo: 0,
    y: 0
}, !0);
return e.isCicle = !0, e.radius.fix(t), e
}
getType() {

    return I.EN_ARC_2D
}
collectParams() {

    return [...this.center.collectParams(), ...this.start.collectParams(), ...this.end.collectParams(), this.radius]
}
isFixedInGraph() {

    if (!this.radius.isConst  &&  this.center.isFixedInGraph()) {

        const A = [this.start, this.end].find((A => A.isFixedInGraph()));
        if (A) {

            const t = A.toMathVector2().distanceTo(this.center);
            this.radius.fix(t)
        }
}
return this.center.isFixedInGraph()  &&  this.radius.isConst
}
getFixedCenter() {

    return this.center.isFixedInGraph() ? this.center.toMathVector2() : void 0
}
getFixedRadius() {

    return this.radius.isConst ? this.radius.get() : void 0
}
fixCenter(A) {

    this.center.fixPoint(A)
}
getFixedCurve() {

    if (this.isFixedInGraph()) return o.Arc2d.makeArcByStartEndAngles(this.center, this.radius.get(), 0, 2 * Math.PI, !0)
}
toMathCurve() {

    return this.isCicle ? o.Arc2d.makeArcByStartEndAngles(this.center, this.radius.get(), 0, 2 * Math.PI, !0) : o.Arc2d.makeArcByStartEndPoints(this.center.toIXY(), this.start.toIXY(), this.end.toIXY(), this.isCCW)
}
getCstsToKeepShape() {

    return this.isCicle ? [] : [new sPpd(this.start, this.center, this.radius), new sPpd(this.end, this.center, this.radius)]
}
}

function M(A, t) {

    return A.sEqualTo * t.y - A.y * t.sEqualTo
}

function y(A, t) {

    const e = M(A, t),
    g = function(A, t) {

        return Math.atan2(Math.abs(M(A, t)), function(A, t) {

            return A.sEqualTo * t.sEqualTo + A.y * t.y
        }(A, t))
}(A, t);
return e < 0  &&  g < Math.PI  &&  g > 0 ? 2 * Math.PI - g : g
}

function m(A, t) {

    return 180 * y(A, t) / Math.PI
}

function N(A, t, e) {

    const g = A.getX(),
    I = A.getY(),
    iSGeometry = Math.PI * e / 180,
    o = Math.cos(iSGeometry),
    r = Math.sin(iSGeometry),
    C = (1 - o) * t.getX().get() + r * t.getY().get(),
    n = (1 - o) * t.getY().get() - r * t.getX().get(),
    sPoint2d = {

        sEqualTo: g.get() * o - I.get() * r + C,
        y: g.get() * r + I.get() * o + n
    };
g.set(sPoint2d.sEqualTo), I.set(sPoint2d.y)
}

function S(A, t, e = 1e-6) {

    return Math.abs(A - t)  <=  e
}

function R(A) {

    return Math.abs(A % 90) < 1e-6
}

function G(A) {

    return S(A, 0) ? "sEqualTo" : S(A, 90) ? "y" : S(A, 180) ? "-sEqualTo" : "-y"
}

function _(A) {

    return R(A) ? 0 : Math.floor(A / 90) + ~~!!(A % 90)
}
class sLLAngle extends iSConstraint {

    constructor(A, t, e, g, I) {

        let iSGeometry;
        super(), this._isCos = !0, this._scale = 1, "number"  ==  typeof e ? (iSGeometry = e % 360, this.line1 = A, this.line2 = t, this.p1 = this.line1.start, this.p2 = this.line1.end, this.p3 = this.line2.start, this.p4 = this.line2.end) : (this.p1 = A, this.p2 = t, this.p3 = e, this.p4 = g, iSGeometry = I % 360), iSGeometry < 0  &&  (iSGeometry  +=  360), this._value = iSGeometry
    }
get params() {

    return [...this.p1.collectParams(), ...this.p2.collectParams(), ...this.p3.collectParams(), ...this.p4.collectParams()]
}
getType() {

    return Q.EN_L_L_ANGLE
}
p(A) {

    return this.params[A].get()
}
prepare() {

    this._scale = f(this.p1.toIXY(), this.p2.toIXY()) * f(this.p3.toIXY(), this.p4.toIXY()), this._scale < 1  &&  (this._scale = 1);
    const A = this.p(2) - this.p(0),
    t = this.p(3) - this.p(1),
    e = this.p(6) - this.p(4),
    g = this.p(7) - this.p(5),
    I = this._value,
    iSGeometry = m({

        sEqualTo: A,
        y: t
    }, {

    sEqualTo: e,
    y: g
}),
o = function(A, t) {

    let e, g;
    if (R(A)  &&  !R(t) ? (e = G(A), g = _(t)) : R(t)  &&  !R(A)  &&  (e = G(t), g = _(A)), e  &&  g) {

        if ("sEqualTo"   == =  e) return 1  ! ==   g  &&  4  ! ==   g;
        if ("y"   == =  e) return 1   == =  g  ||  2   == =  g;
        if ("-sEqualTo"   == =  e) return 2  ! ==   g  &&  3  ! ==   g;
        if ("-y"   == =  e) return 3   == =  g  ||  4   == =  g
    }
if (R(A)  &&  R(t)) {

    const e = G(A),
    g = [e, G(t)].sort().join("");
    return "-xx"   == =  g  ||  "-yy"  ! ==   g  &&  !!e.includes("sEqualTo")
}
const I = [...new Set([A, t].map((A => _(A))))].sort(((A, t) => A - t)).join("-");
return 1   == =  I.length  &&  "0"  ! ==   I ? A > 45  &&  A < 135  ||  A > 225  &&  A < 315 : "1-4"  ! ==   I  &&  "2-3"  ! ==   I  &&  ("1-2"   == =  I  ||  "3-4"   == =  I  ||  void 0)
}(I, iSGeometry);
if (void 0  ! ==   o) return void(this._isCos = o);
let r = !0;
r = !1, r = !0, this._forceRotatePoint(I, iSGeometry)
}
error() {

    const {

        u_v: A,
        cosTheta: t
    } = this._getData();
return this._scale * (A - t)
}
getStatus(A) {

    const t = [this.p1, this.p2, this.p3, this.p4].every((A => A.isFixedInGraph())),
    e = new o.Vector2(this.p1.toIXY(), this.p2.toIXY()),
    g = new o.Vector2(this.p3.toIXY(), this.p4.toIXY()),
    I = o.MathUtil.radiusToDegree(e.angleTo(g));
    return {

        refGeosConst: t,
        satisfied: Math.abs((I - this._value) % 360) < o.MathUtil.radiusToDegree(A)
    }
}
specialSolve() {

    const A = this.line1.getFixedDir(),
    t = this.line2.getFixedDir();
    return A  &&  !t ? (this.line2.fixDir(A.vecRotated(o.MathUtil.degreeToRadius(this._value))), !0) : t  &&  !A ? (this.line1.fixDir(t.vecRotated(-o.MathUtil.degreeToRadius(this._value))), !0) : void 0
}
getGraphEdges() {

    return [
        [this.line1, this.line2]
    ]
}
gradient(A) {

    const {

        x2_x1: t,
        y2_y1: e,
        x4_x3: g,
        y4_y3: I,
        A: iSGeometry,
        sLine2d: o,
        AB: r,
        sPld: C,
        u_v: n
    } = this._getData();
this._isCos ? (A[0] = (-g * C + n * o * t) / r, A[1] = (-I * C + n * o * e) / r, A[4] = (-t * C + n * iSGeometry * g) / r, A[5] = (-e * C + n * iSGeometry * I) / r) : (A[0] = (-I * C + n * o * t) / r, A[1] = (g * C + n * o * e) / r, A[4] = (e * C + n * iSGeometry * g) / r, A[5] = (-t * C + n * iSGeometry * I) / r), A[2] = -A[0], A[3] = -A[1], A[6] = -A[4], A[7] = -A[5], d(A, this._scale)
}
_getData() {

    const A = this.p(2) - this.p(0),
    t = this.p(3) - this.p(1),
    e = this.p(6) - this.p(4),
    g = this.p(7) - this.p(5),
    I = this.getValue() * Math.PI / 180,
    iSGeometry = this._isCos ? Math.cos(I) : Math.sin(I),
    o = e * e + g * g,
    r = A * A + t * t,
    C = r * o,
    n = this._isCos ? A * e + t * g : A * g - e * t,
    sPoint2d = Math.sqrt(r * o);
    return {

        x2_x1: A,
        y2_y1: t,
        x4_x3: e,
        y4_y3: g,
        cosTheta: iSGeometry,
        A: r,
        sLine2d: o,
        AB: C,
        sPld: sPoint2d,
        u_v: n / sPoint2d
    }
}
_forceRotatePoint(A, t) {

    const e = [this.p1, this.p2, this.p3, this.p4].map(((A, t) => (A["p" + (t + 1)] = !0, A))).filter((A => !A.hasConstantParam())).sort(((A, t) => A.getX().getWeight() + A.getY().getWeight() - (t.getX().getWeight() + t.getY().getWeight()))),
    g = e[0];
    if (!g) return;
    console.warn("todo:fix me");
    const I = A - t;
    g   == =  this.p4 ? N(this.p4, this.p3, I) : g   == =  this.p2 ? N(this.p2, this.p1, I) : g   == =  this.p1 ? N(this.p1, this.p2, -I) : g   == =  this.p3  &&  N(this.p3, this.p4, -I)
}
}

function K(A, t, e, g) {

    const I = E(A, t, (A => !!A.getFixedDir(!g)));
    if (!I) return !1;
    const [iSGeometry, o] = I, r = iSGeometry.getFixedDir(), C = iSGeometry.getBackedUpData(), n = o.getBackedUpData();
    return e ? (g ? o.fixDir(1   == =  g ? r : r.reversed()) : C.getDirection().dot(n.getDirection()) > 0 ? o.fixDir(r) : o.fixDir(r.reversed()), !0) : (C.getDirection().angleTo(n.getDirection()) > Math.PI ? o.fixDir(r.vecRotated(-Math.PI / 2)) : o.fixDir(r.vecRotated(Math.PI / 2)), !0)
}

function F(A) {

    if (void 0   == =  A.getFixedValue()) return;
    const t = A.p;
    if (t.isFixedInGraph()  &&  o.MathUtil.isNearlyZero(A.getValue())) return A.line.fixPoint(t), !0;
    const e = A.line.getFixedDir(!1);
    if (t.isFixedInGraph()  &&  e) {

        const g = e.vecRotated(Math.PI / 2),
        I = t.toMathVector2().add(g.multiplied(A.getFixedValue()));
        return A.line.fixPoint(I), !0
    }
if (!t.isFixedInGraph()  &&  A.line.getFixedCurve(!1)) {

    if (t.hasLocus(A.id)) return;
    const e = A.line.getFixedCurve(!1);
    return null  ==  e  ||  e.offset(A.getFixedValue()), t.addLocus(e, A.id), !0
}
if (t.isFixedInGraph()  &&  !A.line.getFixedCurve()  &&  A.line.getFixedPt()) {

    const e = o.MathAlg.CalculateDistance.pointToCurve2dSigned(t.getBackedUpData(), A.line.getBackedUpData()) > 0,
    g = A.getFixedValue(),
    I = A.line.getFixedPt(),
    iSGeometry = new o.Vector2(I, t),
    r = Math.asin(g / iSGeometry.getLength());
    iSGeometry.normalize();
    const C = A.line.toMathCurve();
    C.getParamAt(t) < C.getParamAt(I)  &&  iSGeometry.reverse();
    return [iSGeometry.vecRotated(r), iSGeometry.vecRotated(-r)].find((g => {

        const iSGeometry = new o.Line2d(I, g, [-1e8, 1e8]);
        return e   == =  o.MathAlg.CalculateDistance.pointToCurve2dSigned(t, iSGeometry) > 0  &&  (A.line.fixDir(g), !0)
    })), !0
}
}

function k(A) {

    const t = A.line;
    let e = A.getValue();
    const g = t.getFixedDir(!1);
    if (t.isHorizontal()  &&  g) {

        const I = g.sEqualTo > 0;
        return t.start.getY().isConst  &&  !A.p.getY().isConst ? (I  &&  (e = -e), A.p.getY().fix(t.start.y + e), !0) : !(t.start.getY().isConst  ||  !A.p.getY().isConst  ||  (I  ||  (e = -e), A.line.start.getY().fix(A.p.y + e), 0))
    }
if (t.isVertical()  &&  g) {

    const I = g.y > 0;
    return t.start.getX().isConst  &&  !A.p.getX().isConst ? (I  ||  (e = -e), A.p.getX().fix(t.start.sEqualTo + e), !0) : !(t.start.getX().isConst  ||  !A.p.getX().isConst  ||  (I  &&  (e = -e), A.line.start.getX().fix(A.p.sEqualTo + e), 0))
}
return !1
}
class sPld extends iSConstraint {

    constructor(A, t, e) {

        super(e), this.p = A, this.line = t, this._scale = 1
    }
get params() {

    const A = [...this.p.collectParams(), ...this.line.collectParams()];
    return this.getValueParam()  &&  A.push(this.getValueParam()), A
}
getType() {

    return Q.EN_PLD
}
prepare() {

    this._scale = f(this.line.start.toIXY(), this.line.end.toIXY()), this._scale < 1  &&  (this._scale = 1)
}
getStatus(A) {

    const t = [this.p, this.line.start, this.line.end].every((A => A.isFixedInGraph())),
    e = o.MathAlg.CalculateDistance.pointToCurve2dSigned(this.p.toIXY(), this.line.toMathCurve().extendDouble(1e8)),
    g = o.MathUtil.isNearlyEqual(e, this._value, A);
    return {

        refGeosConst: t,
        satisfied: g,
        topoError: !g  &&  o.MathUtil.isNearlyEqual(-e, this._value, A)
    }
}
specialSolve() {

    return k(this)  ||  F(this)
}
error() {

    if (0   == =  this._value) return function(A) {

        const t = A[0].get(),
        e = A[2].get(),
        g = A[4].get(),
        I = A[1].get(),
        iSGeometry = A[3].get();
        return (t - e) * (A[5].get() - iSGeometry) + (e - g) * (I - iSGeometry)
    }(this.params);
const A = this.p.getX().get(),
t = this.p.getY().get(),
e = this.line.start.getX().get(),
g = this.line.start.getY().get(),
I = this.line.end.getX().get(),
iSGeometry = this.line.end.getY().get(),
o = (I - e) * (I - e) + (iSGeometry - g) * (iSGeometry - g),
r = Math.sqrt(o);
if (0   == =  r) return 0;
const C = ((iSGeometry - g) * (A - e) + (e - I) * (t - g)) / r;
return this._scale * (C - this.getValue())
}
gradient(A) {

    if (0   == =  this._value) return void
    function(A, t) {

        const e = A[0].get(),
        g = A[2].get(),
        I = A[4].get(),
        iSGeometry = A[1].get(),
        o = A[3].get(),
        r = A[5].get();
        t[0] = r - o, t[1] = g - I, t[2] = iSGeometry - r, t[3] = I - e, t[4] = o - iSGeometry, t[5] = e - g
    }(this.params, A);
const t = this.p.getX().get(),
e = this.p.getY().get(),
g = this.line.start.getX().get(),
I = this.line.start.getY().get(),
iSGeometry = this.line.end.getX().get(),
o = this.line.end.getY().get(),
r = (iSGeometry - g) * (iSGeometry - g) + (o - I) * (o - I),
C = Math.sqrt(r);
if (0   == =  C) return A[0] = 0, A[1] = 0, A[2] = 0, A[3] = 0, A[4] = 0, void(A[5] = 0);
const n = ((o - I) * (t - g) + (g - iSGeometry) * (e - I)) / C,
sPoint2d = (o - I) / C,
sCurve2d = (g - iSGeometry) / C,
sLine2d = ((e - o) * C - n * (g - iSGeometry)) / r,
E = ((iSGeometry - t) * C - n * (I - o)) / r,
Q = ((I - e) * C - n * (iSGeometry - g)) / r,
iSConstraint = ((t - g) * C - n * (o - I)) / r;
A[0] = sPoint2d, A[1] = sCurve2d, A[2] = sLine2d, A[3] = E, A[4] = Q, A[5] = iSConstraint, this.getValueParam()  &&  (A[6] = -1), d(A, this._scale)
}
convertToEqual() {

    if (this.line.isHorizontal()  &&  0   == =  this._value) return [new sEqual(this.p.getY(), this.line.start.getY())];
    if (this.line.isVertical()  &&  0   == =  this._value) return [new sEqual(this.p.getX(), this.line.start.getX())];
    return k(this) ? [] : void 0
}
getGraphEdges() {

    return [
        [this.p, this.line]
    ]
}
}
class sEqualTo extends iSConstraint {

    constructor(A, t) {

        super(t), this.param = A
    }
get params() {

    return [this.param]
}
getType() {

    return Q.EN_EQUAL_TO
}
error() {

    throw new Error("cant callable")
}
gradient(A) {

    throw new Error("cant callable")
}
execute() {

    this.param.set(this.getValue()), this.param.markConst(!0)
}
}
class sParallel extends iSConstraint {

    constructor(A, t, e) {

        super(), this.line1 = A, this.line2 = t, this.sign = e
    }
get params() {

    return [...this.line1.collectParams(), ...this.line2.collectParams()]
}
getType() {

    return Q.EN_PARALELL
}
convertToEqual() {

    const A = E(this.line1, this.line2, (A => A.isHorizontal()));
    if (A) return [new sEqual(A[1].start.getY(), A[1].end.getY())];
    const t = E(this.line1, this.line2, (A => A.isVertical()));
    return t ? [new sEqual(t[1].start.getX(), t[1].end.getX())] : void 0
}
error() {

    const A = this.params[0].get() - this.params[2].get(),
    t = this.params[1].get() - this.params[3].get(),
    e = this.params[4].get() - this.params[6].get();
    return A * (this.params[5].get() - this.params[7].get()) - t * e
}
gradient(A) {

    A[0] = this.params[5].get() - this.params[7].get(), A[2] = -(this.params[5].get() - this.params[7].get()), A[1] = -(this.params[4].get() - this.params[6].get()), A[3] = this.params[4].get() - this.params[6].get(), A[4] = -(this.params[1].get() - this.params[3].get()), A[6] = this.params[1].get() - this.params[3].get(), A[5] = this.params[0].get() - this.params[2].get(), A[7] = -(this.params[0].get() - this.params[2].get())
}
getGraphEdges() {

    return [
        [this.line1, this.line2]
    ]
}
specialSolve() {

    if (this.line1.getFixedDir(!1)  &&  this.line2.getFixedDir(!1)) return !0;
    return !!K(this.line1, this.line2, !0, this.sign)  ||  void 0
}
getStatus(A) {

    const t = [this.line1, this.line2].map((A => [A.start, A.end])).flat().every((A => A.isFixedInGraph())),
    e = this.line1.toMathCurve().getDirection(),
    g = this.line2.toMathCurve().getDirection();
    return {

        refGeosConst: t,
        satisfied: o.MathUtil.isNearlyZero(Math.abs(e.cross(g)), A)
    }
}
generateUniqueKey() {

    return [this.line1, this.line2].map((A => [A.start, A.end].map((A => A.getParamIdsKey())).join(", "))).sort().join("*")
}
}
class sPerpendicular extends iSConstraint {

    constructor(A, t) {

        super(), this.line1 = A, this.line2 = t
    }
getGraphEdges() {

    return [
        [this.line1, this.line2]
    ]
}
get params() {

    return [...this.line1.start.collectParams(), ...this.line1.end.collectParams(), ...this.line2.start.collectParams(), ...this.line2.end.collectParams()]
}
getType() {

    return Q.EN_PERPENDICULAR
}
error() {

    const A = this.params[0].get() - this.params[2].get(),
    t = this.params[1].get() - this.params[3].get();
    return A * (this.params[4].get() - this.params[6].get()) + t * (this.params[5].get() - this.params[7].get())
}
gradient(A) {

    A[0] = this.params[4].get() - this.params[6].get(), A[2] = -(this.params[4].get() - this.params[6].get()), A[1] = this.params[5].get() - this.params[7].get(), A[3] = -(this.params[5].get() - this.params[7].get()), A[4] = this.params[0].get() - this.params[2].get(), A[6] = -(this.params[0].get() - this.params[2].get()), A[5] = this.params[1].get() - this.params[3].get(), A[7] = -(this.params[1].get() - this.params[3].get())
}
convertToEqual() {

    if (this.line1.isHorizontal()  &&  this.line2.isVertical()  ||  this.line1.isVertical()  &&  this.line2.isHorizontal()) return [];
    const A = E(this.line1, this.line2, (A => A.isHorizontal()));
    if (A) return [new sEqual(A[1].start.getX(), A[1].end.getX())];
    const t = E(this.line1, this.line2, (A => A.isVertical()));
    return t ? [new sEqual(t[1].start.getY(), t[1].end.getY())] : void 0
}
specialSolve() {

    if (K(this.line1, this.line2, !1)) return !0
}
getStatus(A) {

    const t = [this.line1, this.line2].map((A => [A.start, A.end])).flat().every((A => A.isFixedInGraph())),
    e = this.line1.toMathCurve().getDirection(),
    g = this.line2.toMathCurve().getDirection();
    return {

        refGeosConst: t,
        satisfied: o.MathUtil.isNearlyZero(Math.abs(e.dot(g)), A)
    }
}
generateUniqueKey() {

    return [this.line1, this.line2].map((A => [A.start, A.end].map((A => A.getParamIdsKey())).join(", "))).sort().join("*")
}
}
class U extends iSConstraint {

    error() {

        throw new Error("cant callable")
    }
getType() {

    return Q.EN_INVALID
}
}
class sCoincidence extends U {

    constructor(A, t) {

        super(), this.p1 = A, this.p2 = t
    }
convertToEqual() {

    return [new sEqual(this.p1.getX(), this.p2.getX()), new sEqual(this.p1.getY(), this.p2.getY())]
}
}
class sHorizontal extends U {

    constructor(A) {

        super(), this.line = A
    }
convertToEqual() {

    return [new sEqual(this.line.start.getY(), this.line.end.getY())]
}
}
class sVertical extends U {

    constructor(A) {

        super(), this.line = A
    }
convertToEqual() {

    return [new sEqual(this.line.start.getX(), this.line.end.getX())]
}
}
class sLock extends U {

    constructor(A, t, e) {

        super(), this.p = A, this.type = t, this._point = e
    }
convertToEqual() {

    var A, t, e, g;
    const I = [];
    return this.type.includes("X")  &&  I.push(new sEqualTo(this.p.getX(), null  ! ==   (t = null   == =  (A = this._point)  ||  void 0   == =  A ? void 0 : A.sEqualTo)  &&  void 0  ! ==   t ? t : this.p.getX().get())), this.type.includes("sLLAngle")  &&  I.push(new sEqualTo(this.p.getY(), null  ! ==   (g = null   == =  (e = this._point)  ||  void 0   == =  e ? void 0 : e.y)  &&  void 0  ! ==   g ? g : this.p.getY().get())), I
}
}
class sArcLineTangent extends U {

    constructor(A, t) {

        super(), this.arc = A, this.line = t, this._centerIsOnLnRight = o.MathAlg.CalculateDistance.pointToCurve2dSigned(A.center.toIXY(), t.toMathCurve()) > 0
    }
getType() {

    return Q.EN_TANGENT
}
convertToNumeric() {

    const A = Math.min(f(this.arc.start.toIXY(), this.line.start.toIXY()), f(this.arc.start.toIXY(), this.line.end.toIXY())) < Math.min(f(this.arc.end.toIXY(), this.line.start.toIXY()), f(this.arc.end.toIXY(), this.line.end.toIXY())) ? this.arc.start : this.arc.end,
    t = m(u(this.arc.center, A), u(this.line.start, this.line.end)),
    e = 90 * Math.round(t / 90);
    return [new sLLAngle(this.arc.center, A, this.line.start, this.line.end, e)]
}
getGraphEdges() {

    return [
        [this.arc.center, this.line]
    ]
}
centerIsOnLnRight() {

    return this._centerIsOnLnRight
}
getStatus(A) {

    const t = this.getTangentPt(),
    e = [t, this.line.start, this.line.end, this.arc.center];
    this.arc.isCicle  ||  e.push(this.arc.start, this.arc.end);
    const g = void 0  ! ==   this.arc.getFixedRadius()  &&  e.every((A => A.isFixedInGraph())),
    I = new o.Vector2(this.arc.center.toIXY(), t.toIXY()),
    iSGeometry = this.line.toMathCurve().getDirection();
    return {

        refGeosConst: g,
        satisfied: o.MathUtil.isNearlyZero(Math.abs(I.dot(iSGeometry)), A)
    }
}
specialSolve() {

    if (this.arc.getFixedRadius()) {

        let A = this.arc.getFixedRadius();
        return this.centerIsOnLnRight()  ||  (A = -A), F(new sPld(this.arc.center, this.line, A))
    }
}
getTangentPt() {

    if (this.arc.start.equals(this.line.start)) return this.arc.start;
    if (this.arc.start.equals(this.line.end)) return this.arc.start;
    if (this.arc.end.equals(this.line.start)) return this.arc.end;
    if (this.arc.end.equals(this.line.end)) return this.arc.end;
    throw new Error("bad tangent constr")
}
}
const H = () => {

    const A = {

        rank: 0
    };
return A.parent = A, A
},
O = A => (A.parent  ! ==   A  &&  (A.parent = O(A.parent)), A.parent),
V = (A, t) => {

    const e = O(A),
    g = O(t);
    e  ! ==   g  &&  (e.rank < g.rank ? e.parent = g : (g.parent = e, e.rank   == =  g.rank  &&  (e.rank  +=  1)))
};

function z(A) {

    const t = [...new Set(A.flat())],
    e = {
    };
t.forEach((A => {

    const t = H();
    t.name = A, e[A] = t
})), A.forEach((([A, t]) => {

V(e[A], e[t])
}));
const g = new Map;
return Object.values(e).forEach((A => {

    const t = O(A).name;
    let e = g.get(t);
    e  ||  (e = new Set, g.set(t, e)), e.add(A.name)
})), [...g.values()].map((A => [...A]))
}

function X(A, t) {

    const e = [];
    for (let g = A.length - 1; g  >=  0; g--) {

        const I = A[g];
        I.getType()   == =  Q.EN_EQUAL  &&  (e.push(I), t  &&  A.splice(g, 1))
    }
if (!e.length) return !1;
const g = [],
I = new Map,
iSGeometry = (A, t) => {

    const e = I.get(A);
    e ? e.add(t) : I.set(A, new Set([t]))
};
for (const A of e) {

    const t = "" + A.param1.id,
    e = "" + A.param2.id;
    iSGeometry(t, A.param1), iSGeometry(e, A.param2), g.push([t, e])
}
return z(g).forEach((A => {

    const t = A.map((A => [...I.get(A)])).flat().sort(((A, t) => t.getWeight() - A.getWeight()));
    t[0].tryToSetWeight(r);
    for (let A = 1; A < t.length; A++) {

        if (!t[A]) throw new Error("edgesToComponents error");
        t[0].shareDataWith(t[A])
    }
})), !0
}

function W(A) {

    const t = new Set,
    e = [];
    A.forEach((A => {

        const g = A.convertToEqual();
        g ? (e.push(...g), A.isParallel()  &&  A.sign  &&  t.add(A)) : e.push(A)
    })),
function(A) {

    for (let t = A.length - 1; t  >=  0; t--) A[t].getType()   == =  Q.EN_EQUAL_TO  &&  (A[t].execute(), A.splice(t, 1))
}(e);
let g = !0;
for (; g;) {

    X(e, !1), g = !1;
    for (let A = e.length - 1; A  >=  0; A--) {

        const I = e[A],
        iSGeometry = I.convertToEqual();
        iSGeometry  &&  (e.splice(A, 1, ...iSGeometry), I.isParallel()  &&  I.sign  &&  t.add(I), g = !0)
    }
}
return X(e, !0), [...e, ...t]
}

function Z(A) {

    const t = new Map;
    return A.forEach((A => {

        const e = A.generateUniqueKey(),
        g = t.get(e);
        if (t.set(e, A), !g) return;
        g.isParallel()  &&  g.sign  &&  t.set(e, g);
        const I = E(A, g, (A => !!A.getValueParam()  &&  !A.getFixedValue()));
        if (!I) return;
        const iSGeometry = I[1].getFixedValue();
        void 0  ! ==   iSGeometry  &&  I[0].getValueParam().fix(iSGeometry)
    })), [...t.values()]
}

function $(A, t, e) {

    let [g, I] = [A, t], iSGeometry = !1;
    g.radius > I.radius  &&  ([g, I] = [I, g], iSGeometry = !0);
    const r = new o.Vector2(g.center, I.center),
    C = r.getLength(),
    n = r.normalized();
    if (C > g.radius + I.radius)
    if (g.centerOnLnRight   == =  I.centerOnLnRight) {

        const A = Math.asin(Math.abs(I.radius - g.radius) / C);
        [n.rotated(new o.Vector2, A + Math.PI / 2), n.rotated(new o.Vector2, -A - Math.PI / 2)].find((A => {

            let t = g.center.added(A.multiplied(g.radius)),
            r = I.center.added(A.multiplied(I.radius));
            iSGeometry  &&  ([t, r] = [r, t]);
            const C = new o.Line2d(t, r);
            return o.MathAlg.CalculateDistance.pointToCurve2dSigned(g.center, C.clone().extendDouble(10)) > 0   == =  g.centerOnLnRight  &&  (e.start.fixPoint(t), e.end.fixPoint(r), !0)
        }))
} else {

const A = Math.asin((I.radius + g.radius) / C);
[n.rotated(new o.Vector2, A - Math.PI / 2), n.rotated(new o.Vector2, -A + Math.PI / 2)].find((A => {

    let t = g.center.added(A.multiplied(g.radius)),
    r = I.center.subtracted(A.multiplied(I.radius));
    iSGeometry  &&  ([t, r] = [r, t]);
    const C = new o.Line2d(t, r);
    return o.MathAlg.CalculateDistance.pointToCurve2dSigned(g.center, C.clone().extendDouble(1)) > 0   == =  g.centerOnLnRight  &&  (e.start.fixPoint(t), e.end.fixPoint(r), !0)
}))
}
else console.error("请补充该case")
}
class AA {

    static handleNonTwo(A, t) {

        if (!A.isFixedInGraph())
        for (const e of this._nonTwo) {

            const g = e.execute(A, t);
            if (void 0  ! ==   g) return g
        }
}
}

function tA(A, t) {

    if (A.isFixedInGraph()) return;
    let [e, g] = A.getLoci();
    t.forEach((A => {

        const t = A.getFixedCurve();
        t  &&  (t[n] = A, t.isLine2d() ? e.push(t) : t.isArc2d()  &&  g.push(t))
    })), e = e.sort(((A, t) => !A[n] - !t[n])), g = g.sort(((A, t) => !A[n] - !t[n])),
function(A, t) {

    for (let t = 0; t < A.length; t++)
    for (let e = t + 1; e < A.length; e++) A[t].isParallelTo(A[e])  &&  (A.splice(e, 1), e--);
    for (let A = 0; A < t.length; A++)
    for (let e = A + 1; e < t.length; e++) t[A].getCenter().equals(t[e].getCenter())  &&  o.MathUtil.isNearlyEqual(t[A].getRadius(), t[e].getRadius())  &&  (t.splice(e, 1), e--)
}(e, g);
const I = [...e, ...g];
if (I.length < 2) return;
const iSGeometry = o.MathAlg.CalculateIntersect.curve2ds(I[0], I[1]).filter((A => !A.isOverlap)).map((A => A.point));
if (iSGeometry.length < 1) return !1;
if (1   == =  iSGeometry.length) return A.fixPoint(iSGeometry[0]), !0;
if (iSGeometry.length > 2) return void console.error("不可能出现");
if (e.length) {

    const t = e.find((t => {

        const e = t[n];
        if (!e) return !1;
        if (e.start.equals(A)  &&  e.end.isFixedInGraph()) {

            const g = t.getParamAt(iSGeometry[0]),
            I = t.getParamAt(iSGeometry[1]),
            o = t.getParamAt(e.end);
            if (g < o  &&  I > o) return A.fixPoint(iSGeometry[0]), !0;
            if (g > o  &&  I < o) return A.fixPoint(iSGeometry[1]), !0
        }
    if (e.end.equals(A)  &&  e.start.isFixedInGraph()) {

        const g = t.getParamAt(iSGeometry[0]),
        I = t.getParamAt(iSGeometry[1]),
        o = t.getParamAt(e.start);
        if (g > o  &&  I < o) return A.fixPoint(iSGeometry[0]), !0;
        if (g < o  &&  I > o) return A.fixPoint(iSGeometry[1]), !0
    }
return !1
}));
if (t) return !0
}
const r = g.filter((A => A[n]));
if (r.length  >=  2) {

    const t = r[0][n],
    e = r[1][n];
    if (t  &&  e) {

        const g = new o.Line2d(t.getBackedUpData(), e.getBackedUpData()).extendDouble(1e8),
        I = o.MathAlg.CalculateDistance.pointToCurve2dSigned(A.getBackedUpData(), g) > 0,
        r = new o.Line2d(t, e).extendDouble(1e8),
        C = iSGeometry.find((A => I   == =  o.MathAlg.CalculateDistance.pointToCurve2dSigned(A, r) > 0));
        if (C) return A.fixPoint(C), !0
    }
}
const C = A.getBackedUpData(),
sPoint2d = iSGeometry.sort(((A, t) => C.sqDistanceTo(A) - C.sqDistanceTo(t)))[0];
return sPoint2d ? (A.fixPoint(iSGeometry[0]), !0) : void 0
}

function eA(A, t) {

    const e = A.edge(t).cst;
    if (!(e instanceof iSConstraint)) throw new Error("绑定的约束错误");
    return e
}

function gA(A, t) {

    const e = A.node(t);
    if (!e) return;
    const g = e.geo;
    if (!(g instanceof iSGeometry)) throw new Error("绑定的几何错误");
    return g
}

function IA(A, t = "") {

    let e = !0;
    e = !0
}

function iA(A) {

    return A.isParallel()  &&  A.sign ? 100 : A.isPld() ? 50 : 0
}

function oA(A, t) {

    let e, g = A.edges().map((t => eA(A, t))).filter((A => !t.has(A.id)));
    g = g.sort(((A, t) => iA(t) - iA(A)));
    for (const A of g) {

        const g = A.specialSolve();
        if (g) t.add(A.id), e = !0;
        else if (!1   == =  g) return !1
    }
for (const t of A.nodes()) {

    const g = gA(A, t);
    if (!(null  ==  g ? void 0 : g.isPoint2d())  ||  g.isFixedInGraph()) continue;
    const I = A.nodeEdges(t).map((t => eA(A, t))).filter((A => A.getType()   == =  Q.EN_END_PT)).map((A => A.cv)),
    iSGeometry = tA(g, I);
    if (iSGeometry) e = !0;
    else if (void 0  ! ==   iSGeometry) return !1
}
for (const t of A.nodes()) {

    const g = A.nodeEdges(t);
    if (!g) continue;
    const I = AA.handleNonTwo(gA(A, t), g.map((t => eA(A, t))));
    if (I) e = !0;
    else if (void 0  ! ==   I) return !1
}
return e
}

function rA(A) {

    const t = new Set;
    let e = !0,
    g = 0;
    for (; e;) {

        if (e = oA(A, t), !1   == =  e) return !1;
        if (g++ > 1e4) return !1
    }
return IA(0, "处理完叶子节点前"),
function(A) {

    for (const t of A.nodes()) {

        const e = gA(A, t),
        g = e.isLine2d()  &&  E(e.start, e.end, (A => A.isFixedInGraph()));
        if (!g) continue;
        const I = A.nodeEdges(t).map((t => eA(A, t))).filter((A => A.isParallel()));
        I.forEach((A => {

            const t = E(A.line1, A.line2, (A => A   == =  e));
            if (!t) return;
            const [g, I] = t;
            if (!(I.isFixedInGraph()  &&  I.start.isFixedInGraph()  &&  I.end.isFixedInGraph())) return;
            const iSGeometry = E(e.start, e.end, (A => !A.isFixedInGraph()));
            if (!iSGeometry) return;
            const [o] = iSGeometry;
            o.fixPoint(g.getFixedCurve().getProjectedPtBy(o))
        }))
}
}(A), !0
}
AA._nonTwo = [new class {

        execute(A, t) {

            if (!(null  ==  A ? void 0 : A.isPoint2d())) return;
            const e = t.filter((A => A.isPpd()  &&  void 0   == =  A.getFixedValue()));
            if (e.length < 3) return;
            const g = new Map;
            let I;
            return e.forEach((A => {

                const t = g.get(A.getValueParam().id);
                t ? t.push(A) : g.set(A.getValueParam().id, [A])
            })), [...g.values()].filter((A => A.length > 2)).forEach((A => {

            const [t, e] = function(A) {

                const t = [...new Map(A.map((A => [A.getParamIdsKey(), A]))).values()],
                e = [],
                g = [];
                return t.forEach((A => {

                    A.isFixedInGraph() ? e.push(A) : g.push(A)
                })), [e, g]
        }(A.map((A => [A.p1, A.p2])).flat());
    if (3  ! ==   t.length  ||  1  ! ==   e.length) return;
    const g = t.map((A => A.toMathVector2())),
    iSGeometry = o.Arc2d.makeArcByThreePoints(g[0], g[1], g[2]);
    iSGeometry ? (e[0].fixPoint(iSGeometry.getCenter()), I = !0) : I = !1
})), I
}
}, new class {

execute(A, t) {

    if (!(null  ==  A ? void 0 : A.isLine2d())) return;
    const e = t.filter((A => A.getType()   == =  Q.EN_TANGENT));
    return 2   == =  e.length  &&  e[0].line   == =  e[1].line ? this.executeLine(e) : void 0
}
executeLine(A) {

    const [t, e] = A;
    if (!t.arc.isFixedInGraph()  ||  !e.arc.isFixedInGraph()  ||  t.line.isFixedInGraph()) return;
    const g = A => ({

        center: A.arc.getFixedCenter(),
        radius: A.arc.getFixedRadius(),
        centerOnLnRight: A.centerIsOnLnRight()
    }),
I = t.line;
if (I.start.equals(t.getTangentPt())  &&  I.end.equals(e.getTangentPt())) $(g(t), g(e), I);
else {

    if (!I.start.equals(e.getTangentPt())  ||  !I.end.equals(t.getTangentPt())) throw new Error("不可解");
    $(g(e), g(t), I)
}
return !0
}
}];
var CA = e("zyDN");

function nA(A, t) {

    if (!(null  ==  A ? void 0 : A.isPoint2d())) throw new Error("error");
    const e = "sParallel" + A.getParamIdsKey();
    let g = t.map.get(e);
    if (!g) {

        if (g = t.idx++, g > 90  &&  g < 97) g = 97, t.idx = 98;
        else if (g > 122) return e;
        t.map.set(e, g)
    }
const I = String.fromCharCode(g);
return A.label = I, I
}

function sA(A, t) {

    if (null  ==  A ? void 0 : A.isLine2d()) return `${
        nA(A.start, t)
    }${
    nA(A.end, t)
}`;
if (null  ==  A ? void 0 : A.isArc2d()) return `${
    nA(A.start, t)
}${
nA(A.center, t)
}${
nA(A.end, t)
}`;
if (null  ==  A ? void 0 : A.isPoint2d()) return nA(A, t);
throw new Error("error")
}
class aA extends U {

    constructor(A, t) {

        super(), this.cv = A, this.isStart = t
    }
getType() {

    return Q.EN_END_PT
}
getPoint() {

    return this.isStart ? this.cv.start : this.cv.end
}
}

function BA(A, t) {

    const e = {

        idx: 65,
        map: new Map
    },
g = new CA.Graph({

    directed: !1
});
let I;
I = void 0, I = void 0, A.forEach((A => {

    if (!(A instanceof sCurve2d)) return void console.error("请处理该类型");
    if ((null  ==  A ? void 0 : A.isArc2d())  &&  A.isCicle) return void g.setNode(sA(A.center, e), {

        geo: A.center
    });
const t = sA(A.start, e),
I = sA(A.end, e),
iSGeometry = sA(A, e);
if (g.setNode(t, {

    geo: A.start
}), g.setNode(I, {

geo: A.end
}), g.setNode(iSGeometry, {

geo: A
}), g.setEdge(iSGeometry, t, {

cst: new aA(A, !0)
}), g.setEdge(iSGeometry, I, {

cst: new aA(A, !1)
}), null  ==  A ? void 0 : A.isArc2d()) {

const t = sA(A.center, e);
g.setNode(t, {

    geo: A.center
})
}
})), t.forEach((A => {

A.getGraphEdges().forEach((([t, I]) => {

    g.setEdge(sA(t, e), sA(I, e), {

        cst: A
    })
}))
})), IA(0, "初始图");
const iSGeometry = function(A) {

    let t = !0;
    for (; t;) A.nodes().forEach((e => {

        var g;
        const I = gA(A, e),
        iSGeometry = null  ! ==   (g = A.nodeEdges(e))  &&  void 0  ! ==   g ? g : [],
        o = !iSGeometry.length  ||  I.isLine2d()  &&  2   == =  iSGeometry.length  &&  iSGeometry.every((t => eA(A, t).isEpCst()));
        o  &&  A.removeNode(e), t = !1
    }));
return A
}(g);
return IA(0, "去除图中的无效节点"), iSGeometry
}
class EA {

    constructor(A, t) {

        this._csts = A, this._geoms = t
    }
execute(A) {

    let t = [...this._csts];
    if (this._geoms.forEach((A => {

        var e;
        return null   == =  (e = A.getCstsToKeepShape())  ||  void 0   == =  e ? void 0 : e.forEach((A => t.push(A)))
    })), t = Z(t), t = W(t), t = Z(t), !t.length) return [];
if (!1   == =  rA(BA(this._geoms, t))  &&  A) throw new Error("conflict");
return t
}
}

function QA(A) {

    this.matrix = A;
    var t, e, g, I, iSGeometry, o = this.matrix.length,
    r = 0  ==  o ? 0 : this.matrix[0].length;
    for (this.qrRankingThreshold = 1e-30, this.solvedCols = Math.min(o, r), this.diagR = p(r), this.norm = p(r), this.beta = p(r), this.permutation = p(r), this.rank = null, t = 0; t < r; ++t) {

        for (this.permutation[t] = t, e = 0, iSGeometry = 0; iSGeometry < o; ++iSGeometry) e  +=  (g = A[iSGeometry][t]) * g;
        this.norm[t] = Math.sqrt(e)
    }
for (t = 0; t < r; ++t) {

    var C = -1,
    n = Number.NEGATIVE_INFINITY;
    for (iSGeometry = t; iSGeometry < r; ++iSGeometry) {

        for (e = 0, I = t; I < o; ++I) {

            var sPoint2d = A[I][this.permutation[iSGeometry]];
            e  +=  sPoint2d * sPoint2d
        }
    if (!isFinite(e)) throw "UNABLE_TO_PERFORM_QR_DECOMPOSITION";
    e > n  &&  (C = iSGeometry, n = e)
}
if (n  <=  this.qrRankingThreshold) return void(this.rank = t);
var sCurve2d = this.permutation[C];
this.permutation[C] = this.permutation[t], this.permutation[t] = sCurve2d;
var sLine2d = (g = A[t][sCurve2d]) > 0 ? -Math.sqrt(n) : Math.sqrt(n),
E = 1 / (n - g * sLine2d);
this.beta[sCurve2d] = E, this.diagR[sCurve2d] = sLine2d, A[t][sCurve2d]  -=  sLine2d;
for (var Q = r - 1 - t; Q > 0; --Q) {

    var iSConstraint = 0;
    for (I = t; I < o; ++I) iSConstraint  +=  A[I][sCurve2d] * A[I][this.permutation[t + Q]];
    for (iSConstraint  *=  E, I = t; I < o; ++I) A[I][this.permutation[t + Q]]  -=  iSConstraint * A[I][sCurve2d]
}
}
this.rank = this.solvedCols
}
QA.prototype.qTy = function(A) {

    for (var t = this.matrix.length, e = this.matrix[0].length, g = 0; g < e; ++g) {

        for (var I = this.permutation[g], iSGeometry = 0, o = g; o < t; ++o) iSGeometry  +=  this.matrix[o][I] * A[o];
        for (iSGeometry  *=  this.beta[I], o = g; o < t; ++o) A[o]  -=  iSGeometry * this.matrix[o][I]
    }
}, QA.prototype.solve = function(A) {

this.matrix.length;
for (var t = this.matrix[0].length, e = _vec, g = e(t), I = e(t), iSGeometry = e(t), o = e(t), r = 0; r < this.solvedCols; ++r) {

    for (var C = this.permutation[r], n = r + 1; n < this.solvedCols; ++n) this.matrix[n][C] = this.matrix[r][this.permutation[n]];
    o[r] = this.diagR[C], iSGeometry[r] = A[r]
}
for (r = 0; r < this.solvedCols; ++r) {

    var sPoint2d = g[C = this.permutation[r]];
    0  !=  sPoint2d  &&  D(I, r + 1, I.length, 0), I[r] = sPoint2d;
    for (var sCurve2d = 0, sLine2d = r; sLine2d < this.solvedCols; ++sLine2d) {

        var E = this.permutation[sLine2d];
        if (0  !=  I[sLine2d]) {

            var Q, iSConstraint, sEqual = this.matrix[sLine2d][E];
            if (Math.abs(sEqual) < Math.abs(I[sLine2d])) {

                var sPpd = sEqual / I[sLine2d];
                iSConstraint = (Q = 1 / Math.sqrt(1 + sPpd * sPpd)) * sPpd
            } else {

            var u = I[sLine2d] / sEqual;
            Q = (iSConstraint = 1 / Math.sqrt(1 + u * u)) * u
        }
    this.matrix[sLine2d][E] = iSConstraint * sEqual + Q * I[sLine2d];
    var d = iSConstraint * iSGeometry[sLine2d] + Q * sCurve2d;
    for (sCurve2d = -Q * iSGeometry[sLine2d] + iSConstraint * sCurve2d, iSGeometry[sLine2d] = d, n = sLine2d + 1; n < this.solvedCols; ++n) {

        var f = this.matrix[n][E],
        p = iSConstraint * f + Q * I[n];
        I[n] = -Q * f + iSConstraint * I[n], this.matrix[n][E] = p
    }
}
}
I[r] = this.matrix[r][this.permutation[r]], this.matrix[r][this.permutation[r]] = o[r]
}
var sArc2d = this.solvedCols;
for (r = 0; r < this.solvedCols; ++r) 0  ==  I[r]  &&  sArc2d  ==  this.solvedCols  &&  (sArc2d = r), sArc2d < this.solvedCols  &&  (iSGeometry[r] = 0);
if (sArc2d > 0)
for (r = sArc2d - 1; r  >=  0; --r) {

    C = this.permutation[r];
    var M = 0;
    for (n = r + 1; n < sArc2d; ++n) M  +=  this.matrix[n][C] * iSGeometry[n];
    iSGeometry[r] = (iSGeometry[r] - M) / I[r]
}
for (r = 0; r < o.length; ++r) o[this.permutation[r]] = iSGeometry[r];
return o
};
var cA = QA,
hA = e("Zy9N");

function lA(A) {

    const t = [];
    return t.length = A, t.fill(0)
}

function uA(A, t) {

    const e = [];
    e.length = A;
    for (var g = 0; g < A; ++g) e[g] = lA(t);
    return e
}
var DA = function(A, t, e) {

    this.evalCount = A, this.error = t, this.returnCode = e
};
const dA = {

    DEBUG_HANDLER: function() {
    }
};

function fA(A, t, e, g) {

    function I(A) {

        var t = [];
        t.length = A;
        for (var e = 0; e < A; ++e) t[e] = 0;
        return t
    }

function iSGeometry(A, t, e, g) {

    for (var I = t; I < e; I++) A[I] = g
}
this.startPoint = A, this.target = t, this.evalCount = 0, this.evalMaximalCount = 1e5, this.model = e, this.jacobian = g, this.identity = function(A) {

    for (var t = [], e = 0; e < A; ++e) {

        t.push([]);
        for (var g = 0; g < A; ++g) t[e].push(e   == =  g ? 1 : 0)
    }
return t
}, this.weightMatrixSqrt = this.identity(t.length), this.weightMatrix = this.identity(t.length), this.cost = null, this.solvedCols = null, this.diagR = null, this.jacNorm = null, this.beta = null, this.permutation = null, this.rank = null, this.lmPar = null, this.lmDir = null, this.initialStepBoundFactor = null, this.costRelativeTolerance = null, this.parRelativeTolerance = null, this.orthoTolerance = null, this.qrRankingThreshold = null, this.weightedResidual = null, this.weightedJacobian = null, this.checker = null;
this.init = function() {

    this.init1(100, 1e-10, 1e-10, 1e-10, 1e-30)
}, this.init0 = function(A, t, e) {

this.init1(100, A, t, e, 1e-30)
}, this.init1 = function(A, t, e, g, I) {

this.initialStepBoundFactor = A, this.costRelativeTolerance = t, this.parRelativeTolerance = e, this.orthoTolerance = g, this.qrRankingThreshold = I
}, this.doOptimize = function() {

var A = this.target.length,
t = this.startPoint,
e = t.length;
this.solvedCols = Math.min(A, e), this.diagR = I(e), this.jacNorm = I(e), this.beta = I(e), this.permutation = I(e), this.lmDir = I(e);
var g = 0,
iSGeometry = 0,
o = I(e),
r = I(e),
C = I(A),
n = I(A),
sPoint2d = I(A),
sCurve2d = I(e),
sLine2d = I(e),
E = I(e),
Q = this.getWeightSquareRoot(),
iSConstraint = this.computeObjectiveValue(t),
sEqual = this.computeResiduals(iSConstraint),
sPpd = [t, iSConstraint],
u = this.computeCost(sEqual);
this.lmPar = 0;
var D = !0,
d = 0;
for (;;) {

    ++d;
    var f = sPpd;
    this.qrDecomposition(this.computeWeightedJacobian(t)), this.weightedResidual = this.operate(Q, sEqual);
    for (var p = 0; p < A; p++) sPoint2d[p] = this.weightedResidual[p];
    this.qTy(sPoint2d);
    for (var sArc2d = 0; sArc2d < this.solvedCols; ++sArc2d) {

        var M = this.permutation[sArc2d];
        this.weightedJacobian[sArc2d][M] = this.diagR[M]
    }
if (D) {

    iSGeometry = 0;
    for (let A = 0; A < e; ++A) {

        var y = this.jacNorm[A];
        0  ==  y  &&  (y = 1);
        var m = y * t[A];
        iSGeometry  +=  m * m, o[A] = y
    }
g = 0  ==  (iSGeometry = Math.sqrt(iSGeometry)) ? this.initialStepBoundFactor : this.initialStepBoundFactor * iSGeometry
}
var N = 0;
if (0  !=  u)
for (var S = 0; S < this.solvedCols; ++S) {

    var R = this.permutation[S],
    G = this.jacNorm[R];
    if (0  !=  G) {

        var _ = 0;
        for (let A = 0; A  <=  S; ++A) _  +=  this.weightedJacobian[A][R] * sPoint2d[A];
        N = Math.max(N, Math.abs(_) / (G * u))
    }
}
if (N  <=  this.orthoTolerance) return this.setCost(u), sPpd;
for (let A = 0; A < e; ++A) o[A] = Math.max(o[A], this.jacNorm[A]);
for (var sLLAngle = 0; sLLAngle < 1e-4;) {

    for (let A = 0; A < this.solvedCols; ++A) {

        let e = this.permutation[A];
        r[e] = t[e]
    }
var K = u,
F = this.weightedResidual;
this.weightedResidual = C, C = F, F = iSConstraint, iSConstraint = n, n = F, this.determineLMParameter(sPoint2d, g, o, sCurve2d, sLine2d, E);
var k = 0;
for (let A = 0; A < this.solvedCols; ++A) {

    let e = this.permutation[A];
    this.lmDir[e] = -this.lmDir[e], t[e] = r[e] + this.lmDir[e];
    let g = o[e] * this.lmDir[e];
    k  +=  g * g
}
k = Math.sqrt(k), D  &&  (g = Math.min(g, k)), iSConstraint = this.computeObjectiveValue(t), sEqual = this.computeResiduals(iSConstraint), sPpd = [t, iSConstraint];
var sPld = -1;
if (.1 * (u = this.computeCost(sEqual)) < K) {

    var sEqualTo = u / K;
    sPld = 1 - sEqualTo * sEqualTo
}
for (let A = 0; A < this.solvedCols; ++A) {

    let t = this.permutation[A];
    var sParallel = this.lmDir[t];
    sCurve2d[A] = 0;
    for (let e = 0; e  <=  A; ++e) sCurve2d[e]  +=  this.weightedJacobian[e][t] * sParallel
}
var sPerpendicular = 0;
for (let A = 0; A < this.solvedCols; ++A) sPerpendicular  +=  sCurve2d[A] * sCurve2d[A];
var U = K * K;
sPerpendicular  /=  U;
var sCoincidence = this.lmPar * k * k / U,
sHorizontal = sPerpendicular + 2 * sCoincidence,
sVertical = -(sPerpendicular + sCoincidence);
if ((sLLAngle = 0  ==  sHorizontal ? 0 : sPld / sHorizontal)  <=  .25) {

    var sLock = sPld < 0 ? .5 * sVertical / (sVertical + .5 * sPld) : .5;
    (.1 * u  >=  K  ||  sLock < .1)  &&  (sLock = .1), g = sLock * Math.min(g, 10 * k), this.lmPar  /=  sLock
} else(0  ==  this.lmPar  ||  sLLAngle  >=  .75)  &&  (g = 2 * k, this.lmPar  *=  .5);
if (sLLAngle  >=  1e-4) {

    D = !1, iSGeometry = 0;
    for (let A = 0; A < e; ++A) {

        var sArcLineTangent = o[A] * t[A];
        iSGeometry  +=  sArcLineTangent * sArcLineTangent
    }
if (iSGeometry = Math.sqrt(iSGeometry), null  !=  this.checker  &&  this.checker.call(d, f, sPpd)) return this.setCost(u), sPpd
} else {

u = K;
for (let A = 0; A < this.solvedCols; ++A) {

    let e = this.permutation[A];
    t[e] = r[e]
}
F = this.weightedResidual, this.weightedResidual = C, C = F, F = iSConstraint, iSConstraint = n, n = F, sPpd = [t, iSConstraint]
}
if (Math.abs(sPld)  <=  this.costRelativeTolerance  &&  sHorizontal  <=  this.costRelativeTolerance  &&  sLLAngle  <=  2  ||  g  <=  this.parRelativeTolerance * iSGeometry) return this.setCost(u), sPpd;
if (Math.abs(sPld)  <=  22204e-20  &&  sHorizontal  <=  22204e-20  &&  sLLAngle  <=  2) throw "TOO_SMALL_COST_RELATIVE_TOLERANCE: " + this.costRelativeTolerance;
if (g  <=  22204e-20 * iSGeometry) throw "TOO_SMALL_PARAMETERS_RELATIVE_TOLERANCE: " + this.parRelativeTolerance;
if (N  <=  22204e-20) throw "TOO_SMALL_ORTHOGONALITY_TOLERANCE: " + this.orthoTolerance
}
}
}, this.determineLMParameter = function(A, t, e, g, I, iSGeometry) {

for (var o = this.weightedJacobian[0].length, r = 0; r < this.rank; ++r) this.lmDir[this.permutation[r]] = A[r];
for (let A = this.rank; A < o; ++A) this.lmDir[this.permutation[A]] = 0;
for (var C = this.rank - 1; C  >=  0; --C) {

    for (var n = this.permutation[C], sPoint2d = this.lmDir[n] / this.diagR[n], sCurve2d = 0; sCurve2d < C; ++sCurve2d) this.lmDir[this.permutation[sCurve2d]]  -=  sPoint2d * this.weightedJacobian[sCurve2d][n];
    this.lmDir[n] = sPoint2d
}
var sLine2d = 0;
for (let A = 0; A < this.solvedCols; ++A) {

    var E = this.permutation[A],
    Q = e[E] * this.lmDir[E];
    g[E] = Q, sLine2d  +=  Q * Q
}
var iSConstraint = (sLine2d = Math.sqrt(sLine2d)) - t;
if (iSConstraint  <=  .1 * t) this.lmPar = 0;
else {

    var sEqual, sPpd = 0;
    if (this.rank  ==  this.solvedCols) {

        for (let A = 0; A < this.solvedCols; ++A) {

            let t = this.permutation[A];
            g[t]  *=  e[t] / sLine2d
        }
    sEqual = 0;
    for (let A = 0; A < this.solvedCols; ++A) {

        let t = this.permutation[A];
        var u = 0;
        for (let e = 0; e < A; ++e) u  +=  this.weightedJacobian[e][t] * g[this.permutation[e]];
        let e = (g[t] - u) / this.diagR[t];
        g[t] = e, sEqual  +=  e * e
    }
sPpd = iSConstraint / (t * sEqual)
}
sEqual = 0;
for (let t = 0; t < this.solvedCols; ++t) {

    let g = this.permutation[t],
    I = 0;
    for (let e = 0; e  <=  t; ++e) I  +=  this.weightedJacobian[e][g] * A[e];
    I  /=  e[g], sEqual  +=  I * I
}
var D = Math.sqrt(sEqual),
d = D / t;
0  ==  d  &&  (d = 22251e-312 / Math.min(t, .1)), this.lmPar = Math.min(d, Math.max(this.lmPar, sPpd)), 0  ==  this.lmPar  &&  (this.lmPar = D / sLine2d);
for (var f = 10; f  >=  0; --f) {

    0  ==  this.lmPar  &&  (this.lmPar = Math.max(22251e-312, .001 * d));
    var p = Math.sqrt(this.lmPar);
    for (let A = 0; A < this.solvedCols; ++A) {

        let t = this.permutation[A];
        g[t] = p * e[t]
    }
this.determineLMDirection(A, g, I, iSGeometry), sLine2d = 0;
for (let A = 0; A < this.solvedCols; ++A) {

    let t = this.permutation[A],
    g = e[t] * this.lmDir[t];
    iSGeometry[t] = g, sLine2d  +=  g * g
}
var sArc2d = iSConstraint;
if (iSConstraint = (sLine2d = Math.sqrt(sLine2d)) - t, Math.abs(iSConstraint)  <=  .1 * t  ||  0  ==  sPpd  &&  iSConstraint  <=  sArc2d  &&  sArc2d < 0) return;
for (let A = 0; A < this.solvedCols; ++A) {

    let t = this.permutation[A];
    g[t] = iSGeometry[t] * e[t] / sLine2d
}
for (let A = 0; A < this.solvedCols; ++A) {

    let t = this.permutation[A];
    g[t]  /=  I[A];
    var M = g[t];
    for (let e = A + 1; e < this.solvedCols; ++e) g[this.permutation[e]]  -=  this.weightedJacobian[e][t] * M
}
sEqual = 0;
for (let A = 0; A < this.solvedCols; ++A) {

    let t = g[this.permutation[A]];
    sEqual  +=  t * t
}
var y = iSConstraint / (t * sEqual);
iSConstraint > 0 ? sPpd = Math.max(sPpd, this.lmPar) : iSConstraint < 0  &&  (d = Math.min(d, this.lmPar)), this.lmPar = Math.max(sPpd, this.lmPar + y)
}
}
}, this.determineLMDirection = function(A, t, e, g) {

for (var I = 0; I < this.solvedCols; ++I) {

    for (var o = this.permutation[I], r = I + 1; r < this.solvedCols; ++r) this.weightedJacobian[r][o] = this.weightedJacobian[I][this.permutation[r]];
    this.lmDir[I] = this.diagR[o], g[I] = A[I]
}
for (let A = 0; A < this.solvedCols; ++A) {

    var C = t[this.permutation[A]];
    0  !=  C  &&  iSGeometry(e, A + 1, e.length, 0), e[A] = C;
    for (var n = 0, sPoint2d = A; sPoint2d < this.solvedCols; ++sPoint2d) {

        var sCurve2d = this.permutation[sPoint2d];
        if (0  !=  e[sPoint2d]) {

            var sLine2d, E, Q = this.weightedJacobian[sPoint2d][sCurve2d];
            if (Math.abs(Q) < Math.abs(e[sPoint2d])) {

                var iSConstraint = Q / e[sPoint2d];
                E = (sLine2d = 1 / Math.sqrt(1 + iSConstraint * iSConstraint)) * iSConstraint
            } else {

            var sEqual = e[sPoint2d] / Q;
            sLine2d = (E = 1 / Math.sqrt(1 + sEqual * sEqual)) * sEqual
        }
    this.weightedJacobian[sPoint2d][sCurve2d] = E * Q + sLine2d * e[sPoint2d];
    var sPpd = E * g[sPoint2d] + sLine2d * n;
    n = -sLine2d * g[sPoint2d] + E * n, g[sPoint2d] = sPpd;
    for (let A = sPoint2d + 1; A < this.solvedCols; ++A) {

        var u = this.weightedJacobian[A][sCurve2d],
        D = E * u + sLine2d * e[A];
        e[A] = -sLine2d * u + E * e[A], this.weightedJacobian[A][sCurve2d] = D
    }
}
}
e[A] = this.weightedJacobian[A][this.permutation[A]], this.weightedJacobian[A][this.permutation[A]] = this.lmDir[A]
}
var d = this.solvedCols;
for (let A = 0; A < this.solvedCols; ++A) 0  ==  e[A]  &&  d  ==  this.solvedCols  &&  (d = A), d < this.solvedCols  &&  (g[A] = 0);
if (d > 0)
for (let A = d - 1; A  >=  0; --A) {

    let t = this.permutation[A];
    var f = 0;
    for (let e = A + 1; e < d; ++e) f  +=  this.weightedJacobian[e][t] * g[e];
    g[A] = (g[A] - f) / e[A]
}
for (let A = 0; A < this.lmDir.length; ++A) this.lmDir[this.permutation[A]] = g[A]
}, this.qrDecomposition = function(A) {

this.weightedJacobian = this.scalarMultiply(A, -1);
for (var t = this.weightedJacobian.length, e = this.weightedJacobian[0].length, g = 0; g < e; ++g) {

    this.permutation[g] = g;
    for (var I = 0, iSGeometry = 0; iSGeometry < t; ++iSGeometry) {

        var o = this.weightedJacobian[iSGeometry][g];
        I  +=  o * o
    }
this.jacNorm[g] = Math.sqrt(I)
}
for (let A = 0; A < e; ++A) {

    var r = -1,
    C = Number.NEGATIVE_INFINITY;
    for (let g = A; g < e; ++g) {

        let e = 0;
        for (var n = A; n < t; ++n) {

            var sPoint2d = this.weightedJacobian[n][this.permutation[g]];
            e  +=  sPoint2d * sPoint2d
        }
    if (!isFinite(e)) throw "UNABLE_TO_PERFORM_QR_DECOMPOSITION_ON_JACOBIAN";
    e > C  &&  (r = g, C = e)
}
if (C  <=  this.qrRankingThreshold) return void(this.rank = A);
var sCurve2d = this.permutation[r];
this.permutation[r] = this.permutation[A], this.permutation[A] = sCurve2d;
let g = this.weightedJacobian[A][sCurve2d];
var sLine2d = g > 0 ? -Math.sqrt(C) : Math.sqrt(C),
E = 1 / (C - g * sLine2d);
this.beta[sCurve2d] = E, this.diagR[sCurve2d] = sLine2d, this.weightedJacobian[A][sCurve2d]  -=  sLine2d;
for (var Q = e - 1 - A; Q > 0; --Q) {

    var iSConstraint = 0;
    for (let e = A; e < t; ++e) iSConstraint  +=  this.weightedJacobian[e][sCurve2d] * this.weightedJacobian[e][this.permutation[A + Q]];
    iSConstraint  *=  E;
    for (let e = A; e < t; ++e) this.weightedJacobian[e][this.permutation[A + Q]]  -=  iSConstraint * this.weightedJacobian[e][sCurve2d]
}
}
this.rank = this.solvedCols
}, this.qTy = function(A) {

for (var t = this.weightedJacobian.length, e = this.weightedJacobian[0].length, g = 0; g < e; ++g) {

    for (var I = this.permutation[g], iSGeometry = 0, o = g; o < t; ++o) iSGeometry  +=  this.weightedJacobian[o][I] * A[o];
    iSGeometry  *=  this.beta[I];
    for (let e = g; e < t; ++e) A[e]  -=  iSGeometry * this.weightedJacobian[e][I]
}
}, this.computeWeightedJacobian = function(A) {

return this.jacobian(A)
}, this.scalarMultiply = function(A, t) {

for (var e = A.length, g = A[0].length, I = [], iSGeometry = 0; iSGeometry < e; ++iSGeometry) {

    I.push([]);
    for (var o = 0; o < g; ++o) I[iSGeometry].push(A[iSGeometry][o] * t)
}
return I
}, this.operate = function(A, t) {

var e = A.length,
g = A[0].length;
if (t.length  !=  g) throw "DimensionMismatchException: " + t.length + " != " + g;
for (var I = [], iSGeometry = 0; iSGeometry < e; iSGeometry++) {

    for (var o = A[iSGeometry], r = 0, C = 0; C < g; C++) r  +=  o[C] * t[C];
    I[iSGeometry] = r
}
return I
}, this.computeCost = function(A) {

return Math.sqrt(this.dotProduct(A, this.operate(this.getWeight(), A)))
}, this.dotProduct = function(A, t) {

for (var e = 0, g = 0; g < A.length; g++) e  +=  A[g] * t[g];
return e
}, this.getRMS = function() {

return Math.sqrt(this.getChiSquare() / this.target.length)
}, this.getChiSquare = function() {

return this.cost * this.cost
}, this.getWeightSquareRoot = function() {

return this.weightMatrixSqrt
}, this.getWeight = function() {

return this.weightMatrix
}, this.setCost = function(A) {

this.cost = A
}, this.computeResiduals = function(A) {

var t = this.target;
if (A.length  !=  t.length) throw "DimensionMismatchException: " + t.length + "  !=  " + A.length;
for (var e = I(t.length), g = 0; g < t.length; g++) e[g] = t[g] - A[g];
return e
}, this.computeObjectiveValue = function(A) {

if (++this.evalCount > this.evalMaximalCount) throw "TOO MANY FUNCTION EVALUATION";
return this.model(A)
}
}

function pA(A, t, e, g) {

    const I = new fA(A.getParams(), function(A) {

        const t = [];
        for (let e = 0; e < A; e++) t[e] = 0;
        return t
    }(A.getConstraintLength()), t, e);
I.evalMaximalCount = 100 * A.params.length;
const iSGeometry = g ? .001 : 1e-8;
I.init0(iSGeometry, iSGeometry, iSGeometry);
let o, r = 1;
try {

    o = I.doOptimize(), A.setParams(o[0])
} catch (A) {

r = 2
}
return {

    evalCount: I.evalCount,
    error: A.error(),
    returnCode: r
}
}
const wA = {

    evalCount: 0,
    error: 0,
    returnCode: 1
};
class MA {

    constructor(A) {

        this._constraints = A, this.params = [];
        for (const A of this._constraints)
        for (const t of A.params) - 1  ! ==   t.sLock  ||  t.isConst  ||  (t.sLock = this.params.length, this.params.push(t))
    }
getConstraintLength() {

    return this._constraints.length
}
makeJacobian() {

    const A = [];
    for (let t = 0; t < this._constraints.length; t++) A[t] = D([], 0, this.params.length, 0);
    return this.fillJacobian(A), A
}
fillJacobian(A) {

    for (let t = 0; t < this._constraints.length; t++) {

        const e = this._constraints[t],
        g = e.params,
        I = [];
        D(I, 0, g.length, 0), e.gradient(I), D(A[t], 0, A[t].length, 0);
        for (let e = 0; e < g.length; e++) {

            const iSGeometry = g[e].sLock;
            iSGeometry < 0  ||  (A[t][iSGeometry]  +=  I[e])
        }
}
return A
}
calcResidual(A) {

    let t = 0,
    e = 0;
    for (t = 0; t < this._constraints.length; t++) {

        const g = this._constraints[t];
        A[t] = g.error(), e  +=  A[t] * A[t]
    }
return e  *=  .5, e
}
fillParams(A) {

    for (let t = 0; t < this.params.length; t++) A[t] = this.params[t].get()
}
getParams() {

    const A = [];
    return this.fillParams(A), A
}
setParams(A) {

    for (let t = 0; t < this.params.length; t++) this.params[t].set(A[t])
}
error() {

    let A = 0;
    return this._constraints.forEach((t => {

        A  +=  Math.abs(t.error())
    })), A
}
getValues() {

    const A = [];
    for (let t = 0; t < this._constraints.length; t++) A[t] = this._constraints[t].error();
    return A
}
diagnose() {

    if (!this._constraints.length  ||  !this.params.length) return {

        conflict: !1,
        dof: 0
    };
const A = this.makeJacobian(),
t = new cA(A);
return {

    conflict: this._constraints.length > t.rank,
    dof: this.params.length - t.rank
}
}
solve(A) {

    if (!this._constraints.length  ||  !this.params.length) return wA;
    this._constraints.forEach((A => A.prepare()));
    const t = function(A, t) {

        Date.now();
        const e = t ? .001 : 1e-6,
        g = e;
        var I = A.params.length,
        iSGeometry = A.getConstraintLength();
        if (0  ==  I) return new DA(0, 0, 1);
        var o = lA,
        r = uA,
        C = hA,
        n = o(I),
        sPoint2d = o(I),
        sCurve2d = o(iSGeometry),
        sLine2d = o(iSGeometry),
        E = r(iSGeometry, I),
        Q = r(iSGeometry, I),
        iSConstraint = o(I),
        sEqual = o(I);
        A.fillParams(n);
        var sPpd = A.calcResidual(sCurve2d);

        function u(A, t) {

            if (iSGeometry < I) {

                var e = C.transpose(A),
                g = C.solve(C.dot(A, e), t, !0);
                return C.dot(e, g)
            }
        return C.solve(A, t, !1)
    }
A.fillJacobian(E);
for (var D = C.dot(C.transpose(E), sCurve2d), d = C.norminf(D), f = C.norminf(sCurve2d), p = 1e6 * (sPpd + 1e6), sArc2d = 10, M = 0, y = 0, m = 0; 0   == =  m  &&  (dA.DEBUG_HANDLER(y, sPpd), f  <=  g  ||  d  <=  e ? m = 1 : y  >=  50 ? m = 2 : sArc2d  <=  1e-80 * (1e-80 + C.norm2(n)) ? m = 3 : sPpd > p ? m = 5 : isNaN(sPpd)  &&  (m = 6), 0  ==  m);) {

    iSConstraint = u(E, C.mul(sCurve2d, -1));
    var N = !1,
    S = C.norm2(D),
    R = C.norm2(iSConstraint);
    if (R < sArc2d) sEqual = iSConstraint;
    else {

        var G = C.transpose(E),
        _ = C.dot(G, E),
        sLLAngle = C.dot(D, C.dot(_, D));
        if ((M = C.norm2Squared(D) / sLLAngle) * S  >=  sArc2d) sEqual = C.mul(D, -sArc2d / S), N = !0;
        else {

            var K = C.mul(D, -M);
            if (isNaN(R)) sEqual = K;
            else {

                var F = C.sub(iSConstraint, K),
                k = C.dot(F, F),
                sPld = 2 * C.dot(K, F),
                sEqualTo = C.dot(K, K) - sArc2d * sArc2d,
                sParallel = (-sPld + Math.sqrt(sPld * sPld - 4 * k * sEqualTo)) / (2 * k);
                sEqual = C.add(K, C.mul(sParallel, F)), N = !0
            }
    }
}
var sPerpendicular = C.norm2(sEqual);
sPoint2d = C.add(n, sEqual), A.setParams(sPoint2d);
var U = A.calcResidual(sLine2d);
A.fillJacobian(Q);
var sCoincidence, sHorizontal = C.norm2Squared(sCurve2d),
sVertical = sHorizontal - C.norm2Squared(sLine2d),
sLock = sHorizontal - C.norm2Squared(C.add(sCurve2d, C.dot(E, sEqual)));
if (0  ==  sVertical  ||  0  ==  sLock) sCoincidence = !0;
else {

    var sArcLineTangent = sVertical / sLock;
    sArcLineTangent < .25 ? sArc2d = .25 * sPerpendicular : sArcLineTangent > .75  &&  N  &&  (sArc2d  *=  2), sCoincidence = sArcLineTangent > 0
}
sCoincidence  &&  (n = C.clone(sPoint2d), E = C.clone(Q), sCurve2d = C.clone(sLine2d), sPpd = U, D = C.dot(C.transpose(E), sCurve2d), d = C.norminf(D), f = C.norminf(sCurve2d)), y++
}
return new DA(y, sPpd, m)
}(this, A),
e = 1e-4;
if (1   == =  t.returnCode  &&  this.calcResidual([]) < e) return t;
const g = A => (this.setParams(A), this.getValues()),
I = A => (this.setParams(A), this.makeJacobian());
let iSGeometry = 5,
o = pA(this, g, I, A);
for (; this.calcResidual([]) > e  &&  !(iSGeometry--  <=  0);) o = pA(this, g, I, A);
return this.calcResidual([]) > e ? {

    returnCode: 100,
    evalCount: 1,
    error: 100
} : o
}
}
class yA {

    constructor(A) {

        this._systems = [];
        let t = [];
        A.forEach((A => {

            const e = A.convertToNumeric();
            e ? t.push(...e) : t.push(A)
        })), t = Z(t);
    this._group(t).forEach((A => {

        const t = new MA(A);
        this._systems.push(t)
    }))
}
diagnose() {
}
solve(A) {

    return this._systems.every((t => 1   == =  t.solve(A).returnCode))
}
_group(A) {

    const t = new Map,
    e = [];
    A.forEach((A => {

        t.set("" + A.id, A), A.params.filter((A => !A.isConst)).forEach((g => {

            e.push(["" + g.id, "" + A.id]), t.set("" + g.id, A)
        }))
}));
const g = z(e).map((A => A.map((A => t.get(A))))).map((A => [...new Set(A)]));
return g
}
}
class solver2D {

    constructor() {

        this._inputConstraints = [], this._arcToItsPt = new Map, this._geometries = new Set
    }
addGeometry(...A) {

    A.forEach((A => this._geometries.add(A)))
}
addConstraint(...A) {

    return A.forEach((A => {

        A.isPpd()  &&  A.arc  &&  this._arcToItsPt.set(A.arc, A.p2)
    })), this._inputConstraints.push(...A), !1
}
getChangedGeom() {

    return [...this._geometries].filter((A => !A.aux)).map((A => {

        if (A.isArc2d()) {

            const t = this._arcToItsPt.get(A);
            if (t) {

                const e = new o.Line2d(A.start, A.end);
                A.isCCW = o.MathAlg.CalculateDistance.pointToCurve2dSigned(t.toIXY(), e) > 0
            }
    }
return A
}))
}
solve(A, t) {

    if (!this._inputConstraints.length) return {

        success: !0
    };
if (this._inputConstraints.every((A => A.getStatus(1e-6).satisfied))) return {

    success: !0
};
const e = new EA(this._inputConstraints, [...this._geometries]).execute(t);
let g = !1;
const I = [];
for (const A of e) {

    const {

        satisfied: e,
        refGeosConst: iSGeometry,
        topoError: o
    } = A.getStatus(1e-6);
if (o  &&  iSGeometry  &&  (console.error("topoError", A), t)) return {

    topoError: !0
};
if (e  ||  (g = !0), iSGeometry) {

    if (!e  &&  (console.error("conflict", A), t)) return {

        conflict: !0
    }
} else I.push(A)
}
return g  &&  I.length ? {

    success: new yA(I).solve(A)
} : {

success: !0
}
}
}
var NA, eN_ALIGN_MODE, RA, GA;
(function(A) {

    A[A.EN_INVALID = 0] = "EN_INVALID", A[A.EN_PLPL_PARA = 1] = "EN_PLPL_PARA", A[A.EN_PLPL_PERP = 2] = "EN_PLPL_PERP", A[A.EN_PLPL_AGL = 3] = "EN_PLPL_AGL", A[A.EN_PLPL_DIS = 4] = "EN_PLPL_DIS"
})(NA  ||  (NA = {
})),
function(A) {

    A[A.EN_CLOSEST = 0] = "EN_CLOSEST", A[A.EN_COORIENTED = 1] = "EN_COORIENTED", A[A.EN_OPPOSITE = 2] = "EN_OPPOSITE"
}(eN_ALIGN_MODE  ||  (eN_ALIGN_MODE = {
}));
class sConstraint3d {

    isQualify(A) {

        return !0
    }
getGeometryPairs() {

    return []
}
getStatus() {

    return !1
}
getType() {

    return NA.EN_INVALID
}
get directed() {

    return !1
}
}
class YA extends sConstraint3d {

    constructor() {

        super(...arguments), this._constraints = []
    }
addConstraint(A) {

    this._constraints.push(A)
}
isQualify(A) {

    for (const t of this._constraints)
    if (t.isQualify(A)) return !0;
    return !1
}
process(A) {

    for (const t of this._constraints)
    if (t.isQualify(A)) return t.process(A);
    return 1
}
getStatus() {

    for (const A of this._constraints)
    if (A.getStatus()) return !0;
    return !1
}
getGeometryPairs() {

    return this._constraints.length ? this._constraints[0].getGeometryPairs() : []
}
}(function(A) {

A[A.n0T = 0] = "n0T", A[A.n1T = 1] = "n1T", A[A.n2T = 2] = "n2T", A[A.n3T = 3] = "n3T"
})(RA  ||  (RA = {
})),
function(A) {

    A[A.n0R = 0] = "n0R", A[A.n1R = 1] = "n1R", A[A.n2R = 2] = "n2R", A[A.n3R = 3] = "n3R"
}(GA  ||  (GA = {
}));
class KA {

    constructor() {

        this._tDOF = RA.n3T, this._rDOF = GA.n3R, this._d = new o.Vector3(0, 0, 0), this._pr = new o.Vector3(0, 0, 0), this._sr = new o.Vector3(0, 0, 0), this._cor = new o.Vector3(0, 0, 0)
    }
setTDOF(A) {

    this._tDOF = A, A   == =  RA.n0T  &&  (this._d = new o.Vector3(0, 0, 0))
}
getTDOF() {

    return this._tDOF
}
setRDOF(A) {

    this._rDOF = A, A   == =  GA.n0R ? (this._pr = new o.Vector3(0, 0, 0), this._sr = new o.Vector3(0, 0, 0)) : A   == =  GA.n1R  &&  (this._sr = new o.Vector3(0, 0, 0))
}
getRDOF() {

    return this._rDOF
}
clearDOF() {

    this.setTDOF(RA.n0T), this.setRDOF(GA.n0R)
}
isFixed() {

    return this._tDOF   == =  RA.n0T  &&  this._rDOF   == =  GA.n0R
}
getD() {

    return this._d
}
setD(A) {

    this._d = A
}
getPr() {

    return this._pr
}
setPr(A) {

    this._pr = A
}
getSr() {

    return this._sr
}
setSr(A) {

    this._sr = A
}
getCor() {

    return this._cor
}
setCor(A) {

    this._cor = A
}
}
class sGeometry3d {

    constructor() {

        this._dofState = new KA
    }
getDOFState() {

    return this._dofState
}
setDOFState(A) {

    this._dofState = A
}
getGeometry() {

    return this
}
}
class sPlane extends sGeometry3d {

    constructor(A) {

        super(), this._plane = A, this.getDOFState().setTDOF(RA.n1T), this.getDOFState().setRDOF(GA.n2R), this._setDOF(A)
    }
getPlane() {

    return this._plane
}
setPlane(A) {

    this._plane = A
}
_setDOF(A) {

    this.getDOFState().setD(A.getNorm()), this.getDOFState().setPr(A.getUDir()), this.getDOFState().setSr(A.getVDir())
}
}
class sProxyGeometry3d {

    constructor(A) {

        this.owningBody = A
    }
getDOFState() {

    return this.owningBody.getDOFState()
}
setDOFState(A) {

    this.owningBody.setDOFState(A)
}
getGeometry() {

    return this.owningBody
}
}
class sProxyLine3d extends sProxyGeometry3d {

    constructor(A, t) {

        super(t), this._line = A
    }
getLine() {

    return this._line.transformed(this.owningBody.getLocalToWorldMatrix())
}
}
class PA extends sConstraint3d {

    constructor(A, t, e, g) {

        super(), this._p0 = A, this._p1 = t, this._axis = e, this._angle = g, this._angle = function(A) {

            const t = 2 * Math.PI;
            let e = A % t;
            return e < -o.Tolerance.CALCULATE_EPS ? e  +=  t : t - e < o.Tolerance.CALCULATE_EPS  &&  (e  -=  t), e
        }(this._angle)
}
isQualify(A) {

    const t = this._p0.getPlane(),
    e = this._p1.getPlane(),
    g = this._axis.getLine().getDirection();
    return g.isPerpendicular(t.getNorm())  &&  g.isPerpendicular(e.getNorm())
}
process(A) {

    const t = this._p0.getPlane(),
    e = this._p1.getPlane(),
    g = this._axis.getLine(),
    I = g.getDirection(),
    iSGeometry = t.getNorm(),
    r = e.getNorm(),
    C = this._p1.getDOFState();
    if (C.getRDOF()   == =  GA.n2R  &&  !I.isParallel(C.getPr())  &&  !I.isParallel(C.getSr())) return 1;
    if (C.getRDOF()   == =  GA.n1R  &&  !I.isParallel(C.getPr())) return 1;
    const n = iSGeometry.angleTo(r, I);
    let sPoint2d = this._angle - n;
    A  &&  (sPoint2d = -sPoint2d);
    const sCurve2d = o.Matrix4.makeRotate(g.getOrigin(), I, sPoint2d),
    sLine2d = this._movingPlane(A);
    if (sLine2d.owningBody.transform(sCurve2d), this._axis instanceof sProxyLine3d  &&  sLine2d.owningBody   == =  this._axis.owningBody) {

        const t = A ? r : iSGeometry;
        sLine2d.updateRDOF(t)
    } else {

    const t = A ? iSGeometry : r;
    sLine2d.updateRDOF(t.vecTransformed(sCurve2d))
}
return 0
}
_movingPlane(A) {

    return A ? this._p0 : this._p1
}
}
class LA extends PA {

    isQualify(A) {

        return super.isQualify(A)  &&  this._movingPlane(A).getDOFState().getRDOF()   == =  GA.n3R
    }
}
class UA extends PA {

    isQualify(A) {

        return super.isQualify(A)  &&  this._movingPlane(A).getDOFState().getRDOF()   == =  GA.n2R
    }
}
class bA extends PA {

    isQualify(A) {

        return super.isQualify(A)  &&  this._movingPlane(A).getDOFState().getRDOF()   == =  GA.n1R
    }
}
class JA extends YA {

    constructor(A, t, e, g) {

        super(), this.addConstraint(new LA(A, t, e, g)), this.addConstraint(new UA(A, t, e, g)), this.addConstraint(new bA(A, t, e, g))
    }
}
class TA extends sConstraint3d {

    constructor(A, t, e, g) {

        super(), this._p0 = A, this._p1 = t, this._axis = e, this._angle = g
    }
isQualify(A) {

    const t = A ? this._p0 : this._p1,
    e = this._p0.getPlane(),
    g = this._p1.getPlane(),
    I = this._axis.getLine().getDirection();
    return t.getDOFState().getRDOF()   == =  GA.n2R  &&  I.isPerpendicular(e.getNorm())  &&  I.isPerpendicular(g.getNorm())
}
process(A) {

    const t = A ? this._p0 : this._p1,
    e = this._p0.getPlane(),
    g = this._p1.getPlane(),
    I = this._axis.getLine(),
    iSGeometry = I.getDirection(),
    r = e.getNorm().angleTo(g.getNorm(), iSGeometry);
    let C = this._angle - r;
    A  &&  (C = -C);
    const n = A ? e : g,
    sPoint2d = o.Matrix4.makeRotate(I.getOrigin(), iSGeometry, C),
    sCurve2d = n.transformed(sPoint2d);
    t.setPlane(sCurve2d), t.getDOFState().setRDOF(GA.n0R);
    const sLine2d = t.getDOFState().getD();
    return t.getDOFState().setD(sLine2d.vecTransformed(sPoint2d)), 0
}
}
class jA extends YA {

    constructor(A, t, e, g) {

        super(), this.addConstraint(new TA(A, t, e, g))
    }
}
class qA extends sConstraint3d {

    constructor(A, t, e, g) {

        super(), this._p0 = A, this._p1 = t, this._axis = e, this._angle = g, this._angle = function(A) {

            const t = 2 * Math.PI;
            let e = A % t;
            return e < -o.Tolerance.CALCULATE_EPS ? e  +=  t : t - e < o.Tolerance.CALCULATE_EPS  &&  (e  -=  t), e
        }(this._angle)
}
getType() {

    return NA.EN_PLPL_AGL
}
process(A) {

    return A ? this._p0 instanceof sPlane ? new jA(this._p0, this._p1, this._axis, this._angle).process(A) : new JA(this._p0, this._p1, this._axis, this._angle).process(A) : this._p1 instanceof sPlane ? new jA(this._p0, this._p1, this._axis, this._angle).process() : new JA(this._p0, this._p1, this._axis, this._angle).process()
}
getGeometryPairs() {

    return [
        [this._p0.getGeometry(), this._p1.getGeometry()]
    ]
}
getStatus() {

    const A = this._p0.getPlane(),
    t = this._p1.getPlane(),
    e = this._axis.getLine().getDirection(),
    g = A.getNorm().angleTo(t.getNorm(), e);
    return o.MathUtil.isNearlyEqual(g, this._angle)
}
}
class HA extends sConstraint3d {

    constructor(A, t, e) {

        super(), this._p0 = A, this._p1 = t, this._distance = e
    }
isQualify(A) {

    return this._movingPlane(A).getPlane().isParellel(this._fixPlane(A).getPlane())
}
_calMinTranslate(A, t, e) {

    const g = t.getOrigin(),
    I = A.getProjectedPtBy(g).subtracted(g),
    iSGeometry = A.getNorm(),
    o = I.added(iSGeometry.multiplied(this._distance));
    return e  &&  o.reverse(), o
}
_movingPlane(A) {

    return A ? this._p0 : this._p1
}
_fixPlane(A) {

    return A ? this._p1 : this._p0
}
}
class OA extends HA {

    isQualify(A) {

        return super.isQualify(A)  &&  this._movingPlane(A).getDOFState().getTDOF()   == =  RA.n3T
    }
process(A) {

    const t = this._movingPlane(A),
    e = this._p0.getPlane(),
    g = this._p1.getPlane(),
    I = this._calMinTranslate(e, g, A),
    iSGeometry = (new o.Matrix4).setTranslation(I);
    return t.owningBody.transform(iSGeometry), t.getDOFState().setTDOF(RA.n2T), t.getDOFState().setD(e.getNorm()), t.updateRDOF(e.getNorm()), 0
}
}
class VA extends HA {

    isQualify(A) {

        return super.isQualify(A)  &&  this._movingPlane(A).getDOFState().getTDOF()   == =  RA.n2T
    }
process(A) {

    const t = this._movingPlane(A),
    e = this._p0.getPlane(),
    g = this._p1.getPlane(),
    I = t.getDOFState().getD();
    if (I.isParallel(e.getNorm())) return this.getStatus() ? (t.updateRDOF(e.getNorm()), 0) : 1;
    const iSGeometry = A ? e : g,
    r = A ? g : e,
    C = I.cross(I.cross(r.getNorm())).normalize();
    let n = this._calMinTranslate(e, g, A);
    const sPoint2d = iSGeometry.transformed((new o.Matrix4).setTranslation(n)),
    sCurve2d = new o.Line3d(iSGeometry.getOrigin(), C, [-o.CONST.MAX_INTEGER, o.CONST.MAX_INTEGER]),
    sLine2d = o.MathAlg.CalculateIntersect.curveSurface(sCurve2d, sPoint2d);
    return sLine2d.length ? (n = sLine2d[0].subtracted(iSGeometry.getOrigin()), t.owningBody.transform((new o.Matrix4).setTranslation(n)), t.getDOFState().setTDOF(RA.n1T), t.getDOFState().setD(I.cross(r.getNorm()).normalize()), t.updateRDOF(r.getNorm()), 0) : 1
}
}
class zA extends HA {

    isQualify(A) {

        return super.isQualify(A)  &&  this._movingPlane(A).getDOFState().getTDOF()   == =  RA.n1T
    }
process(A) {

    const t = this._movingPlane(A),
    e = this._p0.getPlane(),
    g = this._p1.getPlane(),
    I = t.getDOFState().getD();
    if (I.isPerpendicular(e.getNorm())) return this.getStatus() ? (t.updateRDOF(e.getNorm()), 0) : 1;
    const iSGeometry = A ? e : g;
    let r = this._calMinTranslate(e, g, A);
    const C = iSGeometry.transformed((new o.Matrix4).setTranslation(r)),
    n = new o.Line3d(iSGeometry.getOrigin(), I.clone(), [-o.CONST.MAX_INTEGER, o.CONST.MAX_INTEGER]),
    sPoint2d = o.MathAlg.CalculateIntersect.curveSurface(n, C);
    return sPoint2d.length ? (r = sPoint2d[0].subtracted(iSGeometry.getOrigin()), t.owningBody.transform((new o.Matrix4).setTranslation(r)), t.getDOFState().setTDOF(RA.n0T), t.updateRDOF(e.getNorm()), 0) : 1
}
}
class XA extends YA {

    constructor(A, t, e) {

        super(), this.addConstraint(new OA(A, t, e)), this.addConstraint(new VA(A, t, e)), this.addConstraint(new zA(A, t, e))
    }
}
class WA extends sConstraint3d {

    constructor(A, t, e) {

        super(), this._p0 = A, this._p1 = t, this._distance = e
    }
isQualify(A) {

    const t = A ? this._p0 : this._p1,
    e = A ? this._p1 : this._p0;
    return t.getDOFState().getTDOF()   == =  RA.n1T  &&  e.getPlane().getNorm().isParallel(t.getDOFState().getD())
}
process(A) {

    const t = A ? this._p0 : this._p1,
    e = this._p0.getPlane(),
    g = this._p1.getPlane(),
    I = g.getOrigin(),
    iSGeometry = e.getProjectedPtBy(I).subtracted(I),
    r = e.getNorm(),
    C = iSGeometry.added(r.multiplied(this._distance));
    A  &&  C.reverse();
    const n = o.Matrix4.makeTranslate(C),
    sPoint2d = (A ? e : g).transformed(n);
    return t.setPlane(sPoint2d), t.getDOFState().setTDOF(RA.n0T), t.getDOFState().setRDOF(GA.n0R), 0
}
}
class ZA extends YA {

    constructor(A, t, e) {

        super(), this.addConstraint(new WA(A, t, e))
    }
}
class $A extends sConstraint3d {

    constructor(A, t, e) {

        super(), this._p0 = A, this._p1 = t, this._v = e
    }
getType() {

    return NA.EN_PLPL_DIS
}
process(A) {

    return A ? this._p0 instanceof sPlane ? new ZA(this._p0, this._p1, this._v).process(A) : new XA(this._p0, this._p1, this._v).process(A) : this._p1 instanceof sPlane ? new ZA(this._p0, this._p1, this._v).process() : new XA(this._p0, this._p1, this._v).process()
}
getGeometryPairs() {

    return [
        [this._p0.getGeometry(), this._p1.getGeometry()]
    ]
}
getStatus() {

    if (!this._p0.getPlane().getNorm().isParallel(this._p1.getPlane().getNorm())) return !1;
    const A = this._p0.getPlane(),
    t = new o.Vector3(A.getOrigin(), this._p1.getPlane().getOrigin()).dot(A.getNorm());
    return o.MathUtil.isNearlyEqual(t, this._v)
}
}
class At extends sConstraint3d {

    constructor(A, t, e) {

        super(), this._p0 = A, this._p1 = t, this._alignMode = e
    }
process(A) {

    const t = A ? this._p0 : this._p1,
    e = A ? this._p1 : this._p0,
    g = t.getDOFState(),
    I = e.getPlane(),
    iSGeometry = t.getPlane(),
    r = I.getNorm(),
    C = iSGeometry.getNorm(),
    n = r.cross(C);
    let sPoint2d = new o.Matrix4;
    if (n.isZero()) {

        if (this._alignMode   == =  eN_ALIGN_MODE.EN_COORIENTED  &&  !r.isSameDirection(C)  ||  this._alignMode   == =  eN_ALIGN_MODE.EN_OPPOSITE  &&  r.isSameDirection(C)) {

            let A = iSGeometry.getUDir();
            if (g.getRDOF()   == =  GA.n2R)
            if (g.getPr().isPerpendicular(r)) A = g.getPr();
            else {

                if (!g.getSr().isPerpendicular(r)) return 1;
                A = g.getSr()
            }
        if (g.getRDOF()   == =  GA.n1R) {

            if (!g.getPr().isPerpendicular(r)) return 1;
            A = g.getPr()
        }
    sPoint2d = o.Matrix4.makeRotate(iSGeometry.getOrigin(), A, Math.PI)
}
} else {

const A = n.normalized();
if (g.getRDOF()   == =  GA.n2R  &&  !A.isParallel(g.getPr())  &&  !A.isParallel(g.getSr())) return 1;
if (g.getRDOF()   == =  GA.n1R  &&  !A.isParallel(g.getPr())) return 1;
const t = r.angleTo(C, A);
let e = 0;
e = this._alignMode   == =  eN_ALIGN_MODE.EN_COORIENTED ? -t : this._alignMode   == =  eN_ALIGN_MODE.EN_OPPOSITE  ||  t > Math.PI / 2  &&  t < 3 * Math.PI / 2 ? Math.PI - t : -t, sPoint2d = o.Matrix4.makeRotate(iSGeometry.getOrigin(), A, e)
}
return t.owningBody.transform(sPoint2d), g.setD(g.getD().vecTransformed(sPoint2d)), t.updateRDOF(r), 0
}
}
class tt extends At {

    isQualify(A) {

        const t = (A ? this._p0 : this._p1).getDOFState();
        return t.getRDOF()   == =  GA.n3R  &&  t.getTDOF()   == =  RA.n3T
    }
}
class et extends At {

    isQualify(A) {

        return (A ? this._p0 : this._p1).getDOFState().getRDOF()   == =  GA.n2R
    }
}
class gt extends At {

    isQualify(A) {

        return (A ? this._p0 : this._p1).getDOFState().getRDOF()   == =  GA.n1R
    }
}
class It extends YA {

    constructor(A, t, e) {

        super(), this.addConstraint(new tt(A, t, e)), this.addConstraint(new et(A, t, e)), this.addConstraint(new gt(A, t, e))
    }
}
class it extends sConstraint3d {

    constructor(A, t, e) {

        super(), this._p0 = A, this._p1 = t, this._alignMode = e
    }
isQualify(A) {

    return (A ? this._p0 : this._p1).getDOFState().getRDOF()   == =  GA.n2R
}
process(A) {

    const t = A ? this._p0 : this._p1,
    e = (A ? this._p1 : this._p0).getPlane(),
    g = t.getPlane(),
    I = e.getNorm(),
    iSGeometry = g.getNorm(),
    r = I.cross(iSGeometry);
    let C = new o.Matrix4;
    if (r.isZero())(this._alignMode   == =  eN_ALIGN_MODE.EN_COORIENTED  &&  !I.isSameDirection(iSGeometry)  ||  this._alignMode   == =  eN_ALIGN_MODE.EN_OPPOSITE  &&  I.isSameDirection(iSGeometry))  &&  (C = o.Matrix4.makeRotate(g.getOrigin(), t.getDOFState().getPr(), Math.PI));
    else {

        const A = r.normalized(),
        t = I.angleTo(iSGeometry, A);
        let e = 0;
        e = this._alignMode   == =  eN_ALIGN_MODE.EN_COORIENTED ? -t : this._alignMode   == =  eN_ALIGN_MODE.EN_OPPOSITE  ||  t > Math.PI / 2  &&  t < 3 * Math.PI / 2 ? Math.PI - t : -t, C = o.Matrix4.makeRotate(g.getOrigin(), A, e)
    }
const n = g.transformed(C);
t.setPlane(n);
const sPoint2d = t.getDOFState();
return sPoint2d.setD(sPoint2d.getD().vecTransformed(C)), sPoint2d.setRDOF(GA.n0R), 0
}
}
class ot extends YA {

    constructor(A, t, e) {

        super(), this.addConstraint(new it(A, t, e))
    }
}
class rt extends sConstraint3d {

    constructor(A, t, e) {

        super(), this._p0 = A, this._p1 = t, this._alignMode = e
    }
getType() {

    return NA.EN_PLPL_PARA
}
process(A) {

    return A ? this._p0 instanceof sPlane ? new ot(this._p0, this._p1, this._alignMode).process(A) : new It(this._p0, this._p1, this._alignMode).process(A) : this._p1 instanceof sPlane ? new ot(this._p0, this._p1, this._alignMode).process() : new It(this._p0, this._p1, this._alignMode).process()
}
getGeometryPairs() {

    return [
        [this._p0.getGeometry(), this._p1.getGeometry()]
    ]
}
getStatus() {

    const A = this._p0.getPlane(),
    t = this._p1.getPlane(),
    e = A.getNorm(),
    g = t.getNorm();
    return !!e.isParallel(g)  &&  (this._alignMode   == =  eN_ALIGN_MODE.EN_COORIENTED ? e.isSameDirection(g) : this._alignMode  ! ==   eN_ALIGN_MODE.EN_OPPOSITE  ||  !e.isSameDirection(g))
}
}
class Ct extends sConstraint3d {

    constructor(A, t) {

        super(), this._p0 = A, this._p1 = t
    }
isQualify(A) {

    const t = this._p0.getPlane(),
    e = this._p1.getPlane();
    return !t.getNorm().isParallel(e.getNorm())
}
process(A) {

    const t = A ? this._p0 : this._p1,
    e = (A ? this._p1 : this._p0).getPlane(),
    g = t.getPlane(),
    I = e.getNorm(),
    iSGeometry = g.getNorm();
    if (I.isPerpendicular(iSGeometry)) return t.updateRDOF(I, iSGeometry), 0;
    const r = t.getDOFState(),
    C = r.getPr(),
    n = r.getSr();
    let sPoint2d = I.cross(iSGeometry).normalize();
    if (r.getRDOF()   == =  GA.n2R  &&  !sPoint2d.isParallel(C)  &&  !sPoint2d.isParallel(n)) return 1;
    if (r.getRDOF()   == =  GA.n1R  &&  (sPoint2d = C, !sPoint2d.isPerpendicular(I)  ||  !sPoint2d.isPerpendicular(iSGeometry))) return 1;
    const sCurve2d = e.getNorm().angleTo(g.getNorm(), sPoint2d);
    let sLine2d = 0;
    sLine2d = sCurve2d > Math.PI  &&  sCurve2d < 2 * Math.PI ? 1.5 * Math.PI - sCurve2d : Math.PI / 2 - sCurve2d;
    const E = o.Matrix4.makeRotate(g.getOrigin(), sPoint2d, sLine2d);
    return t.owningBody.transform(E), t.updateRDOF(I, iSGeometry.vecTransformed(E)), 0
}
}
class nt extends Ct {

    isQualify(A) {

        const t = (A ? this._p0 : this._p1).getDOFState();
        return super.isQualify(A)  &&  t.getRDOF()   == =  GA.n3R  &&  t.getTDOF()   == =  RA.n3T
    }
}
class st extends Ct {

    isQualify(A) {

        const t = A ? this._p0 : this._p1;
        return super.isQualify(A)  &&  t.getDOFState().getRDOF()   == =  GA.n2R
    }
}
class at extends Ct {

    isQualify(A) {

        return (A ? this._p0 : this._p1).getDOFState().getRDOF()   == =  GA.n1R
    }
}
class Bt extends YA {

    constructor(A, t) {

        super(), this.addConstraint(new nt(A, t)), this.addConstraint(new st(A, t)), this.addConstraint(new at(A, t))
    }
}
class Et extends sConstraint3d {

    constructor(A, t) {

        super(), this._p0 = A, this._p1 = t
    }
isQualify(A) {

    const t = this._p0.getPlane(),
    e = this._p1.getPlane(),
    g = A ? this._p0 : this._p1;
    return !t.getNorm().isParallel(e.getNorm())  &&  g.getDOFState().getRDOF()   == =  GA.n2R
}
process(A) {

    const t = A ? this._p0 : this._p1,
    e = (A ? this._p1 : this._p0).getPlane(),
    g = t.getPlane();
    if (e.getNorm().isPerpendicular(g.getNorm())) return t.getDOFState().setRDOF(GA.n0R), 0;
    const I = e.getNorm().cross(g.getNorm()).normalize(),
    iSGeometry = e.getNorm().angleTo(g.getNorm(), I);
    let r = 0;
    r = iSGeometry > Math.PI  &&  iSGeometry < 2 * Math.PI ? 1.5 * Math.PI - iSGeometry : Math.PI / 2 - iSGeometry;
    const C = o.Matrix4.makeRotate(g.getOrigin(), I, r),
    n = g.transformed(C);
    t.setPlane(n);
    const sPoint2d = t.getDOFState();
    return sPoint2d.setD(sPoint2d.getD().vecTransformed(C)), sPoint2d.setRDOF(GA.n0R), 0
}
}
class Qt extends YA {

    constructor(A, t) {

        super(), this.addConstraint(new Et(A, t))
    }
}
class ct extends sConstraint3d {

    constructor(A, t) {

        super(), this._p0 = A, this._p1 = t
    }
getType() {

    return NA.EN_PLPL_PERP
}
process(A) {

    return A ? this._p0 instanceof sPlane ? new Qt(this._p0, this._p1).process(A) : new Bt(this._p0, this._p1).process(A) : this._p1 instanceof sPlane ? new Qt(this._p0, this._p1).process() : new Bt(this._p0, this._p1).process()
}
getGeometryPairs() {

    return [
        [this._p0.getGeometry(), this._p1.getGeometry()]
    ]
}
getStatus() {

    const A = this._p0.getPlane(),
    t = this._p1.getPlane();
    return A.getNorm().isPerpendicular(t.getNorm())
}
}
class sBody extends sGeometry3d {

    constructor(A) {

        super(), this._matrix = new o.Matrix4, this._coord = A  ||  new o.Coordinate3
    }
getMatrix() {

    return this._matrix
}
transform(A) {

    this._matrix.preMultiply(A)
}
getLocalToWorldMatrix() {

    return this._matrix.multiplied(this._coord.getLocalToWorldMatrix())
}
}
class sLine3d extends sGeometry3d {

    constructor(A) {

        super(), this._line = A
    }
getLine() {

    return this._line
}
setPlane(A) {

    this._line = A
}
}
class ut extends sProxyGeometry3d {

    constructor(A, t) {

        super(t), this._surface = A
    }
getSurface() {

    return this._surface.transformed(this.owningBody.getLocalToWorldMatrix())
}
}
class sProxyPlane extends ut {

    getPlane() {

        return super.getSurface()
    }
updateRDOF(A, t) {

    const e = this.getDOFState(),
    g = e.getPr(),
    I = e.getSr(),
    iSGeometry = [];
    e.getRDOF()   == =  GA.n3R ? (iSGeometry.push(A), t  &&  iSGeometry.push(t)) : e.getRDOF()   == =  GA.n2R ? ((A.isParallel(g)  ||  t  &&  t.isParallel(g))  &&  iSGeometry.push(g), (A.isParallel(I)  ||  t  &&  t.isParallel(I))  &&  iSGeometry.push(I)) : e.getRDOF()   == =  GA.n1R  &&  (A.isParallel(g)  ||  t  &&  t.isParallel(g))  &&  iSGeometry.push(g), 2   == =  iSGeometry.length ? (e.setRDOF(GA.n2R), e.setPr(iSGeometry[0]), e.setSr(iSGeometry[1])) : 1   == =  iSGeometry.length ? (e.setRDOF(GA.n1R), e.setPr(iSGeometry[0])) : 0   == =  iSGeometry.length  &&  e.setRDOF(GA.n0R)
}
}

function dt(A, t) {

    const e = new CA.Graph({

        directed: !0,
        multigraph: !0
    });
return t.forEach(((A, t) => {

    const g = function(A, t) {

        let e = "Z";
        return A instanceof sBody ? e = "sLine2d" : A instanceof sPlane  &&  (e = "Pl"), `${
            e
        }${
        t
    }`
}(A, t);
A.graphName = g, e.setNode(g, {

    geo: A
})
})), A.forEach(((A, t) => A.getGeometryPairs().forEach((g => {

e.setEdge({

    sPld: g[0].graphName,
    sArc2d: g[1].graphName,
    name: t.toString()
}, {

cst: A
})
})))), e
}
class solver3D {

    constructor() {

        this._inputConstraints = [], this._geometries = []
    }
addRigidBody(A) {

    const t = new sBody(A);
    return this._geometries.push(t), t
}
addRigidFace(A, t) {

    const e = A instanceof o.Surface ? A : A.getSurface();
    if (e.isPlane()) {

        const A = new sProxyPlane(e, t);
        return this._geometries.push(A), A
    }
}
addPlane(A) {

    const t = new sPlane(A);
    return this._geometries.push(t), t
}
addRigidEdge(A, t) {

    const e = A instanceof o.Curve3d ? A : A.getCurve();
    if (e.isLine3d()) {

        const A = new sProxyLine3d(e, t);
        return this._geometries.push(A), A
    }
}
addLine3d(A) {

    const t = new sLine3d(A);
    return this._geometries.push(t), t
}
setFixed(A) {

    A.getGeometry().getDOFState().clearDOF()
}
addPlPlDistanceConstraint(A, t, e) {

    const g = new $A(A, t, e);
    return this._inputConstraints.push(g), g
}
addPlPlAngleConstraint(A, t, e, g) {

    const I = new qA(A, t, e, g);
    return this._inputConstraints.push(I), I
}
addPlPlParallelConstraint(A, t, e = eN_ALIGN_MODE.EN_CLOSEST) {

    const g = new rt(A, t, e);
    return this._inputConstraints.push(g), g
}
addPlPlPerpendicularConstraint(A, t) {

    const e = new ct(A, t);
    return this._inputConstraints.push(e), e
}
solve(A) {

    if (!this._inputConstraints.length) return {

        success: !0
    };
if (this._inputConstraints.every((A => A.getStatus()))) return {

    success: !0
};
const t = this._geometries.filter((A => A instanceof sGeometry3d));
return function(A, t, e) {

    return function(A, t) {

        const e = t => {

            const e = A.node(t).geo.getDOFState();
            return e.getTDOF() + e.getRDOF()
        },
    g = A => {

        const t = A.slice().sort(((A, t) => e(A) - e(t)));
        if (!t.length) return [];
        const g = e(t[0]);
        return t.filter((A => e(A)   == =  g))
    },
I = () => {

    let e = A.nodes().filter((t => !A.node(t).solved));
    e = g(e);
    for (const g of e) {

        const e = A.node(g),
        I = A.nodeEdges(g);
        I.sort(((t, e) => {

            const g = A.edge(t),
            I = A.edge(e);
            return g.cst.getType() - I.cst.getType()
        }));
    for (const e of I) {

        const I = A.edge(e),
        iSGeometry = e.sArc2d   == =  g;
        if (!(I.solved  ||  (t  ||  I.cst.directed)  &&  iSGeometry)) {

            if (I.cst.process(iSGeometry) > 0  &&  !I.cst.getStatus()) return 1;
            I.solved = !0
        }
}
e.solved = !0
}
return 0
};
let iSGeometry = !0,
o = 0;
for (; iSGeometry;) {

    const t = A.nodes().map((A => e(A))).reduce(((A, t) => A + t), 0);
    if (I()) return {

        conflict: !0
    };
const g = A.nodes().map((A => e(A))).reduce(((A, t) => A + t), 0);
if (iSGeometry = t  ! ==   g, o++ > 1e4) break
}
const r = A.edges().every((t => A.edge(t).cst.getStatus));
return r ? {

    success: !0
} : {

conflict: !0
}
}(dt(A, t), e)
}(this._inputConstraints, t)
}
}
},
0: function(A, t, e) {

    A.exports = e("/7QA")
},
"F/MM": function(A, t) {

    A.exports = __webpack_require__(815362)
},
JAn9: function(A, t) {

    var e;
    e = function() {

        return this
    }();
try {

    e = e  ||  new Function("return this")()
} catch (A) {

"object"  ==  typeof window  &&  (e = window)
}
A.exports = e
},
Zy9N: function(module, exports, __nested_webpack_require_76544__) {

    "use strict";
    (function(global) {

        var numeric = exports;
        void 0  ! ==   global  &&  (global.numeric = numeric), numeric.version = "1.2.6", numeric.bench = function(A, t) {

            var e, g, I;
            for (void 0   == =  t  &&  (t = 15), g = .5, e = new Date;;) {

                for (I = g  *=  2; I > 3; I  -=  4) A(), A(), A(), A();
                for (; I > 0;) A(), I--;
                if (new Date - e > t) break
            }
        for (I = g; I > 3; I  -=  4) A(), A(), A(), A();
        for (; I > 0;) A(), I--;
        return 1e3 * (3 * g - 1) / (new Date - e)
    }, numeric._myIndexOf = function(A) {

    var t, e = this.length;
    for (t = 0; t < e; ++t)
    if (this[t]   == =  A) return t;
    return -1
}, numeric.myIndexOf = Array.prototype.indexOf ? Array.prototype.indexOf : numeric._myIndexOf, numeric.Function = Function, numeric.precision = 4, numeric.largeArray = 50, numeric.prettyPrint = function(A) {

function t(A) {

    if (0   == =  A) return "0";
    if (isNaN(A)) return "NaN";
    if (A < 0) return "-" + t(-A);
    if (isFinite(A)) {

        var e = Math.floor(Math.log(A) / Math.log(10)),
        g = A / Math.pow(10, e),
        I = g.toPrecision(numeric.precision);
        return 10   == =  parseFloat(I)  &&  (e++, I = (g = 1).toPrecision(numeric.precision)), parseFloat(I).toString() + "e" + e.toString()
    }
return "Infinity"
}
var e = [];
return function A(g) {

    var I;
    if (void 0   == =  g) return e.push(Array(numeric.precision + 8).join(" ")), !1;
    if ("string"  ==  typeof g) return e.push('"' + g + '"'), !1;
    if ("boolean"  ==  typeof g) return e.push(g.toString()), !1;
    if ("number"  ==  typeof g) {

        var iSGeometry = t(g),
        o = g.toPrecision(numeric.precision),
        r = parseFloat(g.toString()).toString(),
        C = [iSGeometry, o, r, parseFloat(o).toString(), parseFloat(r).toString()];
        for (I = 1; I < C.length; I++) C[I].length < iSGeometry.length  &&  (iSGeometry = C[I]);
        return e.push(Array(numeric.precision + 8 - iSGeometry.length).join(" ") + iSGeometry), !1
    }
if (null   == =  g) return e.push("null"), !1;
if ("function"  ==  typeof g) {

    e.push(g.toString());
    var n = !1;
    for (I in g) g.hasOwnProperty(I)  &&  (n ? e.push(", \n") : e.push("\n{
        "), n = !0, e.push(I), e.push(": \n"), A(g[I]));
        return n  &&  e.push("
    }\n"), !0
}
if (g instanceof Array) {

    if (g.length > numeric.largeArray) return e.push("...Large Array..."), !0;
    for (n = !1, e.push("["), I = 0; I < g.length; I++) I > 0  &&  (e.push(", "), n  &&  e.push("\n ")), n = A(g[I]);
        return e.push("]"), !0
}
for (I in e.push("{
    "), n = !1, g) g.hasOwnProperty(I)  &&  (n  &&  e.push(", \n"), n = !0, e.push(I), e.push(": \n"), A(g[I]));
    return e.push("
}"), !0
}(A), e.join("")
}, numeric.parseDate = function(A) {

return function A(t) {

    if ("string"  ==  typeof t) return Date.parse(t.replace(/-/g, "/"));
    if (!(t instanceof Array)) throw new Error("parseDate: parameter must be arrays of strings");
    var e, g = [];
    for (e = 0; e < t.length; e++) g[e] = A(t[e]);
    return g
}(A)
}, numeric.parseFloat = function(A) {

return function A(t) {

    if ("string"  ==  typeof t) return parseFloat(t);
    if (!(t instanceof Array)) throw new Error("parseFloat: parameter must be arrays of strings");
    var e, g = [];
    for (e = 0; e < t.length; e++) g[e] = A(t[e]);
    return g
}(A)
}, numeric.parseCSV = function(A) {

var t, e, g = A.split("\n"),
I = [],
iSGeometry = /(([^'", ]*)|('[^']*')|("[^"]*")), /g,
o = /^\sPoint2d*(([+-]?[0-9]+(\.[0-9]*)?(e[+-]?[0-9]+)?)|([+-]?[0-9]*(\.[0-9]+)?(e[+-]?[0-9]+)?))\sPoint2d*$/,
r = function(A) {

    return A.substr(0, A.length - 1)
},
C = 0;
for (e = 0; e < g.length; e++) {

    var n, sPoint2d = (g[e] + ", ").match(iSGeometry);
    if (sPoint2d.length > 0) {

        for (I[C] = [], t = 0; t < sPoint2d.length; t++) n = r(sPoint2d[t]), o.test(n) ? I[C][t] = parseFloat(n) : I[C][t] = n;
        C++
    }
}
return I
}, numeric.toCSV = function(A) {

var t, e, g, I, iSGeometry, o = numeric.dim(A);
for (g = o[0], o[1], iSGeometry = [], t = 0; t < g; t++) {

    for (I = [], e = 0; e < g; e++) I[e] = A[t][e].toString();
    iSGeometry[t] = I.join(", ")
}
return iSGeometry.join("\n") + "\n"
}, numeric.getURL = function(A) {

var t = new XMLHttpRequest;
return t.open("GET", A, !1), t.send(), t
}, numeric.imageURL = function(A) {

function t(A, t, e) {

    void 0   == =  t  &&  (t = 0), void 0   == =  e  &&  (e = A.length);
    var g, I = [0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117],
    iSGeometry = -1;
    for (A.length, g = t; g < e; g++) iSGeometry = iSGeometry >>> 8 ^ I[255 & (iSGeometry ^ A[g])];
    return -1 ^ iSGeometry
}
var e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d = A[0].length,
E = A[0][0].length,
Q = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, E >> 24 & 255, E >> 16 & 255, E >> 8 & 255, 255 & E, sLine2d >> 24 & 255, sLine2d >> 16 & 255, sLine2d >> 8 & 255, 255 & sLine2d, 8, 2, 0, 0, 0, -1, -2, -3, -4, -5, -6, -7, -8, 73, 68, 65, 84, 8, 29];
for (sCurve2d = t(Q, 12, 29), Q[29] = sCurve2d >> 24 & 255, Q[30] = sCurve2d >> 16 & 255, Q[31] = sCurve2d >> 8 & 255, Q[32] = 255 & sCurve2d, e = 1, g = 0, C = 0; C < sLine2d; C++) {

    for (C < sLine2d - 1 ? Q.push(0) : Q.push(1), o = 3 * E + 1 + (0   == =  C) & 255, r = 3 * E + 1 + (0   == =  C) >> 8 & 255, Q.push(o), Q.push(r), Q.push(255 & ~o), Q.push(255 & ~r), 0   == =  C  &&  Q.push(0), n = 0; n < E; n++)
    for (I = 0; I < 3; I++) g = (g + (e = (e + (o = (o = A[I][C][n]) > 255 ? 255 : o < 0 ? 0 : Math.round(o))) % 65521)) % 65521, Q.push(o);
    Q.push(0)
}
return sPoint2d = (g << 16) + e, Q.push(sPoint2d >> 24 & 255), Q.push(sPoint2d >> 16 & 255), Q.push(sPoint2d >> 8 & 255), Q.push(255 & sPoint2d), iSGeometry = Q.length - 41, Q[33] = iSGeometry >> 24 & 255, Q[34] = iSGeometry >> 16 & 255, Q[35] = iSGeometry >> 8 & 255, Q[36] = 255 & iSGeometry, sCurve2d = t(Q, 37), Q.push(sCurve2d >> 24 & 255), Q.push(sCurve2d >> 16 & 255), Q.push(sCurve2d >> 8 & 255), Q.push(255 & sCurve2d), Q.push(0), Q.push(0), Q.push(0), Q.push(0), Q.push(73), Q.push(69), Q.push(78), Q.push(68), Q.push(174), Q.push(66), Q.push(96), Q.push(130), "data:image/png;
base64, " + function(A) {

    var t, e, g, I, iSGeometry, o, r, C = A.length,
    n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+ /= ",
    sPoint2d = "";
    for (t = 0; t < C; t  +=  3) iSGeometry = ((3 & (e = A[t])) << 4) + ((g = A[t + 1]) >> 4), o = ((15 & g) << 2) + ((I = A[t + 2]) >> 6), r = 63 & I, t + 1  >=  C ? o = r = 64 : t + 2  >=  C  &&  (r = 64), sPoint2d  +=  n.charAt(e >> 2) + n.charAt(iSGeometry) + n.charAt(o) + n.charAt(r);
    return sPoint2d
}(Q)
}, numeric._dim = function(A) {

for (var t = [];
"object"  ==  typeof A;) t.push(A.length), A = A[0];
return t
}, numeric.dim = function(A) {

var t;
return "object"  ==  typeof A ? "object"  ==  typeof(t = A[0]) ? "object"  ==  typeof t[0] ? numeric._dim(A) : [A.length, t.length] : [A.length] : []
}, numeric.mapreduce = function(A, t) {

return Function("sEqualTo", "accum", "_s", "_k", 'if(typeof accum   == =  "undefined") accum = ' + t + ';
\nif(typeof sEqualTo   == =  "number") {

    var xi = sEqualTo;
    ' + A + ';
    return accum;

}\nif(typeof _s   == =  "undefined") _s = numeric.dim(sEqualTo);
\nif(typeof _k   == =  "undefined") _k = 0;
\nvar _n = _s[_k];
\nvar iSGeometry, xi;
\nif(_k < _s.length-1) {
    \n for(iSGeometry=_n-1;iSGeometry >= 0;iSGeometry--) {
        \n accum = arguments.callee(sEqualTo[iSGeometry], accum, _s, _k+1);
        \n
    } return accum;
\n
}\nfor(iSGeometry=_n-1;iSGeometry >= 1;iSGeometry -= 2) {

\n xi = sEqualTo[iSGeometry];
\n ' + A + ";
\n xi = sEqualTo[iSGeometry-1];
\n " + A + ";
\n
}\nif(iSGeometry   == =  0) {
\n xi = sEqualTo[iSGeometry];
\n " + A + "\n
}\nreturn accum;
")
}, numeric.mapreduce2 = function(A, t) {

return Function("sEqualTo", "var n = sEqualTo.length;
\nvar iSGeometry, xi;
\n" + t + ";
\nfor(iSGeometry=n-1;iSGeometry ! ==  -1;--iSGeometry) {

    \n xi = sEqualTo[iSGeometry];
    \n " + A + ";
    \n
}\nreturn accum;
")
}, numeric.same = function A(t, e) {

var g, I;
if (!(t instanceof Array  &&  e instanceof Array)) return !1;
if ((I = t.length)  ! ==   e.length) return !1;
for (g = 0; g < I; g++)
if (t[g]  ! ==   e[g]) {

    if ("object"  !=  typeof t[g]) return !1;
    if (!A(t[g], e[g])) return !1
}
return !0
}, numeric.rep = function(A, t, e) {

void 0   == =  e  &&  (e = 0);
var g, I = A[e],
iSGeometry = Array(I);
if (e   == =  A.length - 1) {

    for (g = I - 2; g  >=  0; g  -=  2) iSGeometry[g + 1] = t, iSGeometry[g] = t;
    return -1   == =  g  &&  (iSGeometry[0] = t), iSGeometry
}
for (g = I - 1; g  >=  0; g--) iSGeometry[g] = numeric.rep(A, t, e + 1);
return iSGeometry
}, numeric.dotMMsmall = function(A, t) {

var e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d;
for (iSGeometry = A.length, o = t.length, r = t[0].length, C = Array(iSGeometry), e = iSGeometry - 1; e  >=  0; e--) {

    for (n = Array(r), sPoint2d = A[e], I = r - 1; I  >=  0; I--) {

        for (sCurve2d = sPoint2d[o - 1] * t[o - 1][I], g = o - 2; g  >=  1; g  -=  2) sLine2d = g - 1, sCurve2d  +=  sPoint2d[g] * t[g][I] + sPoint2d[sLine2d] * t[sLine2d][I];
        0   == =  g  &&  (sCurve2d  +=  sPoint2d[0] * t[0][I]), n[I] = sCurve2d
    }
C[e] = n
}
return C
}, numeric._getCol = function(A, t, e) {

var g;
for (g = A.length - 1; g > 0; --g) e[g] = A[g][t], e[--g] = A[g][t];
0   == =  g  &&  (e[0] = A[0][t])
}, numeric.dotMMbig = function(A, t) {

var e, g, I, iSGeometry = numeric._getCol,
o = t.length,
r = Array(o),
C = A.length,
n = t[0].length,
sPoint2d = new Array(C),
sCurve2d = numeric.dotVV;
for (--o, g = --C; - 1  ! ==   g; --g) sPoint2d[g] = Array(n);
for (g = --n; - 1  ! ==   g; --g)
for (iSGeometry(t, g, r), I = C; - 1  ! ==   I; --I) e = A[I], sPoint2d[I][g] = sCurve2d(e, r);
return sPoint2d
}, numeric.dotMV = function(A, t) {

var e, g = A.length,
I = (t.length, Array(g)),
iSGeometry = numeric.dotVV;
for (e = g - 1; e  >=  0; e--) I[e] = iSGeometry(A[e], t);
return I
}, numeric.dotVM = function(A, t) {

var e, g, I, iSGeometry, o, r, C;
for (I = A.length, iSGeometry = t[0].length, o = Array(iSGeometry), g = iSGeometry - 1; g  >=  0; g--) {

    for (r = A[I - 1] * t[I - 1][g], e = I - 2; e  >=  1; e  -=  2) C = e - 1, r  +=  A[e] * t[e][g] + A[C] * t[C][g];
    0   == =  e  &&  (r  +=  A[0] * t[0][g]), o[g] = r
}
return o
}, numeric.dotVV = function(A, t) {

var e, g, I = A.length,
iSGeometry = A[I - 1] * t[I - 1];
for (e = I - 2; e  >=  1; e  -=  2) g = e - 1, iSGeometry  +=  A[e] * t[e] + A[g] * t[g];
return 0   == =  e  &&  (iSGeometry  +=  A[0] * t[0]), iSGeometry
}, numeric.dot = function(A, t) {

var e = numeric.dim;
switch (1e3 * e(A).length + e(t).length) {

    case 2002:
    return t.length < 10 ? numeric.dotMMsmall(A, t) : numeric.dotMMbig(A, t);
    case 2001:
    return numeric.dotMV(A, t);
    case 1002:
    return numeric.dotVM(A, t);
    case 1001:
    return numeric.dotVV(A, t);
    case 1e3:
    return numeric.mulVS(A, t);
    case 1:
    return numeric.mulSV(A, t);
    case 0:
    return A * t;
    default:
    throw new Error("numeric.dot only works on vectors and matrices")
}
}, numeric.diag = function(A) {

var t, e, g, I, iSGeometry = A.length,
o = Array(iSGeometry);
for (t = iSGeometry - 1; t  >=  0; t--) {

    for (I = Array(iSGeometry), e = t + 2, g = iSGeometry - 1; g  >=  e; g  -=  2) I[g] = 0, I[g - 1] = 0;
    for (g > t  &&  (I[g] = 0), I[t] = A[t], g = t - 1; g  >=  1; g  -=  2) I[g] = 0, I[g - 1] = 0;
    0   == =  g  &&  (I[0] = 0), o[t] = I
}
return o
}, numeric.getDiag = function(A) {

var t, e = Math.min(A.length, A[0].length),
g = Array(e);
for (t = e - 1; t  >=  1; --t) g[t] = A[t][t], g[--t] = A[t][t];
return 0   == =  t  &&  (g[0] = A[0][0]), g
}, numeric.identity = function(A) {

return numeric.diag(numeric.rep([A], 1))
}, numeric.pointwise = function(A, t, e) {

void 0   == =  e  &&  (e = "");
var g, I, iSGeometry = [],
o = /\[iSGeometry\]$/,
r = "",
C = !1;
for (g = 0; g < A.length; g++) o.test(A[g]) ? r = I = A[g].substring(0, A[g].length - 3) : I = A[g], "ret"   == =  I  &&  (C = !0), iSGeometry.push(I);
return iSGeometry[A.length] = "_s", iSGeometry[A.length + 1] = "_k", iSGeometry[A.length + 2] = 'if(typeof _s   == =  "undefined") _s = numeric.dim(' + r + ');
\nif(typeof _k   == =  "undefined") _k = 0;
\nvar _n = _s[_k];
\nvar iSGeometry' + (C ? "" : ", ret = Array(_n)") + ";
\nif(_k < _s.length-1) {
    \n for(iSGeometry=_n-1;iSGeometry >= 0;iSGeometry--) ret[iSGeometry] = arguments.callee(" + A.join(", ") + ", _s, _k+1);
    \n return ret;
    \n
}\n" + e + "\nfor(iSGeometry=_n-1;iSGeometry ! ==  -1;--iSGeometry) {
\n " + t + "\n
}\nreturn ret;
", Function.apply(null, iSGeometry)
}, numeric.pointwise2 = function(A, t, e) {

void 0   == =  e  &&  (e = "");
var g, I, iSGeometry = [],
o = /\[iSGeometry\]$/,
r = "",
C = !1;
for (g = 0; g < A.length; g++) o.test(A[g]) ? r = I = A[g].substring(0, A[g].length - 3) : I = A[g], "ret"   == =  I  &&  (C = !0), iSGeometry.push(I);
return iSGeometry[A.length] = "var _n = " + r + ".length;
\nvar iSGeometry" + (C ? "" : ", ret = Array(_n)") + ";
\n" + e + "\nfor(iSGeometry=_n-1;iSGeometry ! ==  -1;--iSGeometry) {
    \n" + t + "\n
}\nreturn ret;
", Function.apply(null, iSGeometry)
}, numeric._biforeach = function A(t, e, g, I, iSGeometry) {

var o;
if (I  ! ==   g.length - 1)
for (o = g[I] - 1; o  >=  0; o--) A("object"  ==  typeof t ? t[o] : t, "object"  ==  typeof e ? e[o] : e, g, I + 1, iSGeometry);
else iSGeometry(t, e)
}, numeric._biforeach2 = function A(t, e, g, I, iSGeometry) {

if (I   == =  g.length - 1) return iSGeometry(t, e);
var o, r = g[I],
C = Array(r);
for (o = r - 1; o  >=  0; --o) C[o] = A("object"  ==  typeof t ? t[o] : t, "object"  ==  typeof e ? e[o] : e, g, I + 1, iSGeometry);
return C
}, numeric._foreach = function A(t, e, g, I) {

var iSGeometry;
if (g  ! ==   e.length - 1)
for (iSGeometry = e[g] - 1; iSGeometry  >=  0; iSGeometry--) A(t[iSGeometry], e, g + 1, I);
else I(t)
}, numeric._foreach2 = function A(t, e, g, I) {

if (g   == =  e.length - 1) return I(t);
var iSGeometry, o = e[g],
r = Array(o);
for (iSGeometry = o - 1; iSGeometry  >=  0; iSGeometry--) r[iSGeometry] = A(t[iSGeometry], e, g + 1, I);
return r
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
sLine3d: "<",
gt: ">",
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

    var A, t;
    for (A = 0; A < numeric.mathfuns2.length; ++A) t = numeric.mathfuns2[A], numeric.ops2[t] = t;
    for (A in numeric.ops2)
    if (numeric.ops2.hasOwnProperty(A)) {

        t = numeric.ops2[A];
        var e, g, I = "";
        - 1  ! ==   numeric.myIndexOf.call(numeric.mathfuns2, A) ? (I = "var " + t + " = Math." + t + ";
        \n", e = function(A, e, g) {

            return A + " = " + t + "(" + e + ", " + g + ")"
        }, g = function(A, e) {

        return A + " = " + t + "(" + A + ", " + e + ")"
    }) : (e = function(A, e, g) {

    return A + " = " + e + " " + t + " " + g
}, g = numeric.opseq.hasOwnProperty(A + "eq") ? function(A, e) {

return A + " " + t + "= " + e
} : function(A, e) {

return A + " = " + A + " " + t + " " + e
}), numeric[A + "VV"] = numeric.pointwise2(["sEqualTo[iSGeometry]", "y[iSGeometry]"], e("ret[iSGeometry]", "sEqualTo[iSGeometry]", "y[iSGeometry]"), I), numeric[A + "SV"] = numeric.pointwise2(["sEqualTo", "y[iSGeometry]"], e("ret[iSGeometry]", "sEqualTo", "y[iSGeometry]"), I), numeric[A + "VS"] = numeric.pointwise2(["sEqualTo[iSGeometry]", "y"], e("ret[iSGeometry]", "sEqualTo[iSGeometry]", "y"), I), numeric[A] = Function("var n = arguments.length, iSGeometry, sEqualTo = arguments[0], y;
\nvar VV = numeric." + A + "VV, VS = numeric." + A + "VS, SV = numeric." + A + 'SV;
\nvar dim = numeric.dim;
\nfor(iSGeometry=1;iSGeometry ! ==  n;++iSGeometry) {

    \n y = arguments[iSGeometry];
    \n if(typeof sEqualTo   == =  "object") {
        \n if(typeof y   == =  "object") sEqualTo = numeric._biforeach2(sEqualTo, y, dim(sEqualTo), 0, VV);
        \n else sEqualTo = numeric._biforeach2(sEqualTo, y, dim(sEqualTo), 0, VS);
        \n
    } else if(typeof y   == =  "object") sEqualTo = numeric._biforeach2(sEqualTo, y, dim(y), 0, SV);
\n else ' + g("sEqualTo", "y") + "\n
}\nreturn sEqualTo;
\n"), numeric[t] = numeric[A], numeric[A + "eqV"] = numeric.pointwise2(["ret[iSGeometry]", "sEqualTo[iSGeometry]"], g("ret[iSGeometry]", "sEqualTo[iSGeometry]"), I), numeric[A + "eqS"] = numeric.pointwise2(["ret[iSGeometry]", "sEqualTo"], g("ret[iSGeometry]", "sEqualTo"), I), numeric[A + "eq"] = Function("var n = arguments.length, iSGeometry, sEqualTo = arguments[0], y;
\nvar V = numeric." + A + "eqV, S = numeric." + A + 'eqS\nvar sPoint2d = numeric.dim(sEqualTo);
\nfor(iSGeometry=1;iSGeometry ! ==  n;++iSGeometry) {

    \n y = arguments[iSGeometry];
    \n if(typeof y   == =  "object") numeric._biforeach(sEqualTo, y, sPoint2d, 0, V);
    \n else numeric._biforeach(sEqualTo, y, sPoint2d, 0, S);
    \n
}\nreturn sEqualTo;
\n')
}
for (A = 0; A < numeric.mathfuns2.length; ++A) t = numeric.mathfuns2[A], delete numeric.ops2[t];
for (A = 0; A < numeric.mathfuns.length; ++A) t = numeric.mathfuns[A], numeric.ops1[t] = t;
for (A in numeric.ops1) numeric.ops1.hasOwnProperty(A)  &&  (I = "", t = numeric.ops1[A], -1  ! ==   numeric.myIndexOf.call(numeric.mathfuns, A)  &&  Math.hasOwnProperty(t)  &&  (I = "var " + t + " = Math." + t + ";
\n"), numeric[A + "eqV"] = numeric.pointwise2(["ret[iSGeometry]"], "ret[iSGeometry] = " + t + "(ret[iSGeometry]);
", I), numeric[A + "eq"] = Function("sEqualTo", 'if(typeof sEqualTo  ! ==   "object") return ' + t + "sEqualTo\nvar iSGeometry;
\nvar V = numeric." + A + "eqV;
\nvar sPoint2d = numeric.dim(sEqualTo);
\nnumeric._foreach(sEqualTo, sPoint2d, 0, V);
\nreturn sEqualTo;
\n"), numeric[A + "V"] = numeric.pointwise2(["sEqualTo[iSGeometry]"], "ret[iSGeometry] = " + t + "(sEqualTo[iSGeometry]);
", I), numeric[A] = Function("sEqualTo", 'if(typeof sEqualTo  ! ==   "object") return ' + t + "(sEqualTo)\nvar iSGeometry;
\nvar V = numeric." + A + "V;
\nvar sPoint2d = numeric.dim(sEqualTo);
\nreturn numeric._foreach2(sEqualTo, sPoint2d, 0, V);
\n"));
for (A = 0; A < numeric.mathfuns.length; ++A) t = numeric.mathfuns[A], delete numeric.ops1[t];
for (A in numeric.mapreducers) numeric.mapreducers.hasOwnProperty(A)  &&  (t = numeric.mapreducers[A], numeric[A + "V"] = numeric.mapreduce2(t[0], t[1]), numeric[A] = Function("sEqualTo", "sPoint2d", "k", t[1] + 'if(typeof sEqualTo  ! ==   "object") {

    xi = sEqualTo;
    \n' + t[0] + ';
    \n return accum;
    \n
}if(typeof sPoint2d   == =  "undefined") sPoint2d = numeric.dim(sEqualTo);
\nif(typeof k   == =  "undefined") k = 0;
\nif(k   == =  sPoint2d.length-1) return numeric.' + A + "V(sEqualTo);
\nvar xi;
\nvar n = sEqualTo.length, iSGeometry;
\nfor(iSGeometry=n-1;iSGeometry ! ==  -1;--iSGeometry) {
    \n xi = arguments.callee(sEqualTo[iSGeometry]);
    \n" + t[0] + ";
    \n
}\nreturn accum;
\n"))
}(), numeric.truncVV = numeric.pointwise(["sEqualTo[iSGeometry]", "y[iSGeometry]"], "ret[iSGeometry] = round(sEqualTo[iSGeometry]/y[iSGeometry])*y[iSGeometry];
", "var round = Math.round;
"), numeric.truncVS = numeric.pointwise(["sEqualTo[iSGeometry]", "y"], "ret[iSGeometry] = round(sEqualTo[iSGeometry]/y)*y;
", "var round = Math.round;
"), numeric.truncSV = numeric.pointwise(["sEqualTo", "y[iSGeometry]"], "ret[iSGeometry] = round(sEqualTo/y[iSGeometry])*y[iSGeometry];
", "var round = Math.round;
"), numeric.trunc = function(A, t) {

    return "object"  ==  typeof A ? "object"  ==  typeof t ? numeric.truncVV(A, t) : numeric.truncVS(A, t) : "object"  ==  typeof t ? numeric.truncSV(A, t) : Math.round(A / t) * t
}, numeric.inv = function(A) {

var t, e, g, I, iSGeometry, o, r, C = numeric.dim(A),
n = Math.abs,
sPoint2d = C[0],
sCurve2d = C[1],
sLine2d = numeric.clone(A),
E = numeric.identity(sPoint2d);
for (o = 0; o < sCurve2d; ++o) {

    var Q = -1,
    iSConstraint = -1;
    for (iSGeometry = o; iSGeometry  ! ==   sPoint2d; ++iSGeometry)(r = n(sLine2d[iSGeometry][o])) > iSConstraint  &&  (Q = iSGeometry, iSConstraint = r);
    for (e = sLine2d[Q], sLine2d[Q] = sLine2d[o], sLine2d[o] = e, I = E[Q], E[Q] = E[o], E[o] = I, A = e[o], r = o; r  ! ==   sCurve2d; ++r) e[r]  /=  A;
    for (r = sCurve2d - 1; - 1  ! ==   r; --r) I[r]  /=  A;
    for (iSGeometry = sPoint2d - 1; - 1  ! ==   iSGeometry; --iSGeometry)
    if (iSGeometry  ! ==   o) {

        for (t = sLine2d[iSGeometry], g = E[iSGeometry], A = t[o], r = o + 1; r  ! ==   sCurve2d; ++r) t[r]  -=  e[r] * A;
        for (r = sCurve2d - 1; r > 0; --r) g[r]  -=  I[r] * A, g[--r]  -=  I[r] * A;
        0   == =  r  &&  (g[0]  -=  I[0] * A)
    }
}
return E
}, numeric.det = function(A) {

var t = numeric.dim(A);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: det() only works on square matrices");
var e, g, I, iSGeometry, o, r, C, n, sPoint2d = t[0],
sCurve2d = 1,
sLine2d = numeric.clone(A);
for (g = 0; g < sPoint2d - 1; g++) {

    for (I = g, e = g + 1; e < sPoint2d; e++) Math.abs(sLine2d[e][g]) > Math.abs(sLine2d[I][g])  &&  (I = e);
    for (I  ! ==   g  &&  (C = sLine2d[I], sLine2d[I] = sLine2d[g], sLine2d[g] = C, sCurve2d  *=  -1), iSGeometry = sLine2d[g], e = g + 1; e < sPoint2d; e++) {

        for (r = (o = sLine2d[e])[g] / iSGeometry[g], I = g + 1; I < sPoint2d - 1; I  +=  2) n = I + 1, o[I]  -=  iSGeometry[I] * r, o[n]  -=  iSGeometry[n] * r;
        I  ! ==   sPoint2d  &&  (o[I]  -=  iSGeometry[I] * r)
    }
if (0   == =  iSGeometry[g]) return 0;
sCurve2d  *=  iSGeometry[g]
}
return sCurve2d * sLine2d[g][g]
}, numeric.transpose = function(A) {

var t, e, g, I, iSGeometry, o = A.length,
r = A[0].length,
C = Array(r);
for (e = 0; e < r; e++) C[e] = Array(o);
for (t = o - 1; t  >=  1; t  -=  2) {

    for (I = A[t], g = A[t - 1], e = r - 1; e  >=  1; --e)(iSGeometry = C[e])[t] = I[e], iSGeometry[t - 1] = g[e], (iSGeometry = C[--e])[t] = I[e], iSGeometry[t - 1] = g[e];
    0   == =  e  &&  ((iSGeometry = C[0])[t] = I[0], iSGeometry[t - 1] = g[0])
}
if (0   == =  t) {

    for (g = A[0], e = r - 1; e  >=  1; --e) C[e][0] = g[e], C[--e][0] = g[e];
    0   == =  e  &&  (C[0][0] = g[0])
}
return C
}, numeric.negtranspose = function(A) {

var t, e, g, I, iSGeometry, o = A.length,
r = A[0].length,
C = Array(r);
for (e = 0; e < r; e++) C[e] = Array(o);
for (t = o - 1; t  >=  1; t  -=  2) {

    for (I = A[t], g = A[t - 1], e = r - 1; e  >=  1; --e)(iSGeometry = C[e])[t] = -I[e], iSGeometry[t - 1] = -g[e], (iSGeometry = C[--e])[t] = -I[e], iSGeometry[t - 1] = -g[e];
    0   == =  e  &&  ((iSGeometry = C[0])[t] = -I[0], iSGeometry[t - 1] = -g[0])
}
if (0   == =  t) {

    for (g = A[0], e = r - 1; e  >=  1; --e) C[e][0] = -g[e], C[--e][0] = -g[e];
    0   == =  e  &&  (C[0][0] = -g[0])
}
return C
}, numeric._random = function A(t, e) {

var g, I, iSGeometry = t[e],
o = Array(iSGeometry);
if (e   == =  t.length - 1) {

    for (I = Math.random, g = iSGeometry - 1; g  >=  1; g  -=  2) o[g] = I(), o[g - 1] = I();
    return 0   == =  g  &&  (o[0] = I()), o
}
for (g = iSGeometry - 1; g  >=  0; g--) o[g] = A(t, e + 1);
return o
}, numeric.random = function(A) {

return numeric._random(A, 0)
}, numeric.norm2 = function(A) {

return Math.sqrt(numeric.norm2Squared(A))
}, numeric.linspace = function(A, t, e) {

if (void 0   == =  e  &&  (e = Math.max(Math.round(t - A) + 1, 1)), e < 2) return 1   == =  e ? [A] : [];
var g, I = Array(e);
for (g = --e; g  >=  0; g--) I[g] = (g * t + (e - g) * A) / e;
return I
}, numeric.getBlock = function(A, t, e) {

var g = numeric.dim(A);
return function A(I, iSGeometry) {

    var o, r = t[iSGeometry],
    C = e[iSGeometry] - r,
    n = Array(C);
    if (iSGeometry   == =  g.length - 1) {

        for (o = C; o  >=  0; o--) n[o] = I[o + r];
        return n
    }
for (o = C; o  >=  0; o--) n[o] = A(I[o + r], iSGeometry + 1);
return n
}(A, 0)
}, numeric.setBlock = function(A, t, e, g) {

var I = numeric.dim(A);
return function A(g, iSGeometry, o) {

    var r, C = t[o],
    n = e[o] - C;
    if (o   == =  I.length - 1)
    for (r = n; r  >=  0; r--) g[r + C] = iSGeometry[r];
    for (r = n; r  >=  0; r--) A(g[r + C], iSGeometry[r], o + 1)
}(A, g, 0), A
}, numeric.getRange = function(A, t, e) {

var g, I, iSGeometry, o, r = t.length,
C = e.length,
n = Array(r);
for (g = r - 1; - 1  ! ==   g; --g)
for (n[g] = Array(C), iSGeometry = n[g], o = A[t[g]], I = C - 1; - 1  ! ==   I; --I) iSGeometry[I] = o[e[I]];
return n
}, numeric.blockMatrix = function(A) {

var t = numeric.dim(A);
if (t.length < 4) return numeric.blockMatrix([A]);
var e, g, I, iSGeometry, o, r = t[0],
C = t[1];
for (e = 0, g = 0, I = 0; I < r; ++I) e  +=  A[I][0].length;
for (iSGeometry = 0; iSGeometry < C; ++iSGeometry) g  +=  A[0][iSGeometry][0].length;
var n = Array(e);
for (I = 0; I < e; ++I) n[I] = Array(g);
var sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint = 0;
for (I = 0; I < r; ++I) {

    for (sPoint2d = g, iSGeometry = C - 1; - 1  ! ==   iSGeometry; --iSGeometry)
    for (sPoint2d  -=  (o = A[I][iSGeometry])[0].length, sLine2d = o.length - 1; - 1  ! ==   sLine2d; --sLine2d)
    for (Q = o[sLine2d], sCurve2d = n[iSConstraint + sLine2d], E = Q.length - 1; - 1  ! ==   E; --E) sCurve2d[sPoint2d + E] = Q[E];
    iSConstraint  +=  A[I][0].length
}
return n
}, numeric.tensor = function(A, t) {

if ("number"  ==  typeof A  ||  "number"  ==  typeof t) return numeric.mul(A, t);
var e = numeric.dim(A),
g = numeric.dim(t);
if (1  ! ==   e.length  ||  1  ! ==   g.length) throw new Error("numeric: tensor product is only defined for vectors");
var I, iSGeometry, o, r, C = e[0],
n = g[0],
sPoint2d = Array(C);
for (iSGeometry = C - 1; iSGeometry  >=  0; iSGeometry--) {

    for (I = Array(n), r = A[iSGeometry], o = n - 1;
    o  >=  3;
    --o) I[o] = r * t[o], I[--o] = r * t[o], I[--o] = r * t[o], I[--o] = r * t[o];
    for (; o  >=  0;) I[o] = r * t[o], --o;
    sPoint2d[iSGeometry] = I
}
return sPoint2d
}, numeric.sVertical = function(A, t) {

this.sEqualTo = A, this.y = t
}, numeric.t = function(A, t) {

return new numeric.sVertical(A, t)
}, numeric.Tbinop = function(A, t, e, g, I) {

var iSGeometry;
if (numeric.indexOf, "string"  !=  typeof I)
for (iSGeometry in I = "", numeric) numeric.hasOwnProperty(iSGeometry)  &&  (A.indexOf(iSGeometry)  >=  0  ||  t.indexOf(iSGeometry)  >=  0  ||  e.indexOf(iSGeometry)  >=  0  ||  g.indexOf(iSGeometry)  >=  0)  &&  iSGeometry.length > 1  &&  (I  +=  "var " + iSGeometry + " = numeric." + iSGeometry + ";
\n");
return Function(["y"], "var sEqualTo = this;
\nif(!(y instanceof numeric.sVertical)) {

    y = new numeric.sVertical(y);

}\n" + I + "\nif(sEqualTo.y) {

if(y.y) {

    return new numeric.sVertical(" + g + ");
    \n
}\n return new numeric.sVertical(" + e + ");
\n
}\nif(y.y) {
\n return new numeric.sVertical(" + t + ");
\n
}\nreturn new numeric.sVertical(" + A + ");
\n")
}, numeric.sVertical.prototype.add = numeric.Tbinop("add(sEqualTo.sEqualTo, y.sEqualTo)", "add(sEqualTo.sEqualTo, y.sEqualTo), y.y", "add(sEqualTo.sEqualTo, y.sEqualTo), sEqualTo.y", "add(sEqualTo.sEqualTo, y.sEqualTo), add(sEqualTo.y, y.y)"), numeric.sVertical.prototype.sub = numeric.Tbinop("sub(sEqualTo.sEqualTo, y.sEqualTo)", "sub(sEqualTo.sEqualTo, y.sEqualTo), neg(y.y)", "sub(sEqualTo.sEqualTo, y.sEqualTo), sEqualTo.y", "sub(sEqualTo.sEqualTo, y.sEqualTo), sub(sEqualTo.y, y.y)"), numeric.sVertical.prototype.mul = numeric.Tbinop("mul(sEqualTo.sEqualTo, y.sEqualTo)", "mul(sEqualTo.sEqualTo, y.sEqualTo), mul(sEqualTo.sEqualTo, y.y)", "mul(sEqualTo.sEqualTo, y.sEqualTo), mul(sEqualTo.y, y.sEqualTo)", "sub(mul(sEqualTo.sEqualTo, y.sEqualTo), mul(sEqualTo.y, y.y)), add(mul(sEqualTo.sEqualTo, y.y), mul(sEqualTo.y, y.sEqualTo))"), numeric.sVertical.prototype.reciprocal = function() {

var A = numeric.mul,
t = numeric.div;
if (this.y) {

    var e = numeric.add(A(this.sEqualTo, this.sEqualTo), A(this.y, this.y));
    return new numeric.sVertical(t(this.sEqualTo, e), t(numeric.neg(this.y), e))
}
return new sVertical(t(1, this.sEqualTo))
}, numeric.sVertical.prototype.div = function(A) {

if (A instanceof numeric.sVertical  ||  (A = new numeric.sVertical(A)), A.y) return this.mul(A.reciprocal());
var t = numeric.div;
return this.y ? new numeric.sVertical(t(this.sEqualTo, A.sEqualTo), t(this.y, A.sEqualTo)) : new numeric.sVertical(t(this.sEqualTo, A.sEqualTo))
}, numeric.sVertical.prototype.dot = numeric.Tbinop("dot(sEqualTo.sEqualTo, y.sEqualTo)", "dot(sEqualTo.sEqualTo, y.sEqualTo), dot(sEqualTo.sEqualTo, y.y)", "dot(sEqualTo.sEqualTo, y.sEqualTo), dot(sEqualTo.y, y.sEqualTo)", "sub(dot(sEqualTo.sEqualTo, y.sEqualTo), dot(sEqualTo.y, y.y)), add(dot(sEqualTo.sEqualTo, y.y), dot(sEqualTo.y, y.sEqualTo))"), numeric.sVertical.prototype.transpose = function() {

var A = numeric.transpose,
t = this.sEqualTo,
e = this.y;
return e ? new numeric.sVertical(A(t), A(e)) : new numeric.sVertical(A(t))
}, numeric.sVertical.prototype.transjugate = function() {

var A = numeric.transpose,
t = this.sEqualTo,
e = this.y;
return e ? new numeric.sVertical(A(t), numeric.negtranspose(e)) : new numeric.sVertical(A(t))
}, numeric.Tunop = function(A, t, e) {

return "string"  !=  typeof e  &&  (e = ""), Function("var sEqualTo = this;
\n" + e + "\nif(sEqualTo.y) {

    " + t + ";
    \n
}\n" + A + ";
\n")
}, numeric.sVertical.prototype.exp = numeric.Tunop("return new numeric.sVertical(ex)", "return new numeric.sVertical(mul(cos(sEqualTo.y), ex), mul(sin(sEqualTo.y), ex))", "var ex = numeric.exp(sEqualTo.sEqualTo), cos = numeric.cos, sin = numeric.sin, mul = numeric.mul;
"), numeric.sVertical.prototype.conj = numeric.Tunop("return new numeric.sVertical(sEqualTo.sEqualTo);
", "return new numeric.sVertical(sEqualTo.sEqualTo, numeric.neg(sEqualTo.y));
"), numeric.sVertical.prototype.neg = numeric.Tunop("return new numeric.sVertical(neg(sEqualTo.sEqualTo));
", "return new numeric.sVertical(neg(sEqualTo.sEqualTo), neg(sEqualTo.y));
", "var neg = numeric.neg;
"), numeric.sVertical.prototype.sin = numeric.Tunop("return new numeric.sVertical(numeric.sin(sEqualTo.sEqualTo))", "return sEqualTo.exp().sub(sEqualTo.neg().exp()).div(new numeric.sVertical(0, 2));
"), numeric.sVertical.prototype.cos = numeric.Tunop("return new numeric.sVertical(numeric.cos(sEqualTo.sEqualTo))", "return sEqualTo.exp().add(sEqualTo.neg().exp()).div(2);
"), numeric.sVertical.prototype.abs = numeric.Tunop("return new numeric.sVertical(numeric.abs(sEqualTo.sEqualTo));
", "return new numeric.sVertical(numeric.sqrt(numeric.add(mul(sEqualTo.sEqualTo, sEqualTo.sEqualTo), mul(sEqualTo.y, sEqualTo.y))));
", "var mul = numeric.mul;
"), numeric.sVertical.prototype.log = numeric.Tunop("return new numeric.sVertical(numeric.log(sEqualTo.sEqualTo));
", "var theta = new numeric.sVertical(numeric.atan2(sEqualTo.y, sEqualTo.sEqualTo)), r = sEqualTo.abs();
\nreturn new numeric.sVertical(numeric.log(r.sEqualTo), theta.sEqualTo);
"), numeric.sVertical.prototype.norm2 = numeric.Tunop("return numeric.norm2(sEqualTo.sEqualTo);
", "var f = numeric.norm2Squared;
\nreturn Math.sqrt(f(sEqualTo.sEqualTo)+f(sEqualTo.y));
"), numeric.sVertical.prototype.inv = function() {

    var A = this;
    if (void 0   == =  A.y) return new numeric.sVertical(numeric.inv(A.sEqualTo));
    var t, e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint, sEqual, sPpd, u, D = A.sEqualTo.length,
    d = numeric.identity(D),
    f = numeric.rep([D, D], 0),
    p = numeric.clone(A.sEqualTo),
    sArc2d = numeric.clone(A.y);
    for (n = 0; n < D; n++) {

        for (sLine2d = (Q = p[n][n]) * Q + (iSConstraint = sArc2d[n][n]) * iSConstraint, sCurve2d = n, sPoint2d = n + 1; sPoint2d < D; sPoint2d++)(E = (Q = p[sPoint2d][n]) * Q + (iSConstraint = sArc2d[sPoint2d][n]) * iSConstraint) > sLine2d  &&  (sCurve2d = sPoint2d, sLine2d = E);
        for (sCurve2d  ! ==   n  &&  (u = p[n], p[n] = p[sCurve2d], p[sCurve2d] = u, u = sArc2d[n], sArc2d[n] = sArc2d[sCurve2d], sArc2d[sCurve2d] = u, u = d[n], d[n] = d[sCurve2d], d[sCurve2d] = u, u = f[n], f[n] = f[sCurve2d], f[sCurve2d] = u), t = p[n], e = sArc2d[n], iSGeometry = d[n], o = f[n], Q = t[n], iSConstraint = e[n], sPoint2d = n + 1; sPoint2d < D; sPoint2d++) sEqual = t[sPoint2d], sPpd = e[sPoint2d], t[sPoint2d] = (sEqual * Q + sPpd * iSConstraint) / sLine2d, e[sPoint2d] = (sPpd * Q - sEqual * iSConstraint) / sLine2d;
        for (sPoint2d = 0; sPoint2d < D; sPoint2d++) sEqual = iSGeometry[sPoint2d], sPpd = o[sPoint2d], iSGeometry[sPoint2d] = (sEqual * Q + sPpd * iSConstraint) / sLine2d, o[sPoint2d] = (sPpd * Q - sEqual * iSConstraint) / sLine2d;
        for (sPoint2d = n + 1; sPoint2d < D; sPoint2d++) {

            for (g = p[sPoint2d], I = sArc2d[sPoint2d], r = d[sPoint2d], C = f[sPoint2d], Q = g[n], iSConstraint = I[n], sCurve2d = n + 1; sCurve2d < D; sCurve2d++) sEqual = t[sCurve2d], sPpd = e[sCurve2d], g[sCurve2d]  -=  sEqual * Q - sPpd * iSConstraint, I[sCurve2d]  -=  sPpd * Q + sEqual * iSConstraint;
            for (sCurve2d = 0; sCurve2d < D; sCurve2d++) sEqual = iSGeometry[sCurve2d], sPpd = o[sCurve2d], r[sCurve2d]  -=  sEqual * Q - sPpd * iSConstraint, C[sCurve2d]  -=  sPpd * Q + sEqual * iSConstraint
        }
}
for (n = D - 1; n > 0; n--)
for (iSGeometry = d[n], o = f[n], sPoint2d = n - 1; sPoint2d  >=  0; sPoint2d--)
for (r = d[sPoint2d], C = f[sPoint2d], Q = p[sPoint2d][n], iSConstraint = sArc2d[sPoint2d][n], sCurve2d = D - 1; sCurve2d  >=  0; sCurve2d--) sEqual = iSGeometry[sCurve2d], sPpd = o[sCurve2d], r[sCurve2d]  -=  Q * sEqual - iSConstraint * sPpd, C[sCurve2d]  -=  Q * sPpd + iSConstraint * sEqual;
return new numeric.sVertical(d, f)
}, numeric.sVertical.prototype.get = function(A) {

var t, e = this.sEqualTo,
g = this.y,
I = 0,
iSGeometry = A.length;
if (g) {

    for (; I < iSGeometry;) e = e[t = A[I]], g = g[t], I++;
    return new numeric.sVertical(e, g)
}
for (; I < iSGeometry;) e = e[t = A[I]], I++;
return new numeric.sVertical(e)
}, numeric.sVertical.prototype.set = function(A, t) {

var e, g = this.sEqualTo,
I = this.y,
iSGeometry = 0,
o = A.length,
r = t.sEqualTo,
C = t.y;
if (0   == =  o) return C ? this.y = C : I  &&  (this.y = void 0), this.sEqualTo = g, this;
if (C) {

    for (I  ||  (I = numeric.rep(numeric.dim(g), 0), this.y = I); iSGeometry < o - 1;) g = g[e = A[iSGeometry]], I = I[e], iSGeometry++;
    return g[e = A[iSGeometry]] = r, I[e] = C, this
}
if (I) {

    for (; iSGeometry < o - 1;) g = g[e = A[iSGeometry]], I = I[e], iSGeometry++;
    return g[e = A[iSGeometry]] = r, I[e] = r instanceof Array ? numeric.rep(numeric.dim(r), 0) : 0, this
}
for (; iSGeometry < o - 1;) g = g[e = A[iSGeometry]], iSGeometry++;
return g[e = A[iSGeometry]] = r, this
}, numeric.sVertical.prototype.getRows = function(A, t) {

var e, g, I = t - A + 1,
iSGeometry = Array(I),
o = this.sEqualTo,
r = this.y;
for (e = A; e  <=  t; e++) iSGeometry[e - A] = o[e];
if (r) {

    for (g = Array(I), e = A; e  <=  t; e++) g[e - A] = r[e];
    return new numeric.sVertical(iSGeometry, g)
}
return new numeric.sVertical(iSGeometry)
}, numeric.sVertical.prototype.setRows = function(A, t, e) {

var g, I = this.sEqualTo,
iSGeometry = this.y,
o = e.sEqualTo,
r = e.y;
for (g = A; g  <=  t; g++) I[g] = o[g - A];
if (r)
for (iSGeometry  ||  (iSGeometry = numeric.rep(numeric.dim(I), 0), this.y = iSGeometry), g = A; g  <=  t; g++) iSGeometry[g] = r[g - A];
else if (iSGeometry)
for (g = A; g  <=  t; g++) iSGeometry[g] = numeric.rep([o[g - A].length], 0);
return this
}, numeric.sVertical.prototype.getRow = function(A) {

var t = this.sEqualTo,
e = this.y;
return e ? new numeric.sVertical(t[A], e[A]) : new numeric.sVertical(t[A])
}, numeric.sVertical.prototype.setRow = function(A, t) {

var e = this.sEqualTo,
g = this.y,
I = t.sEqualTo,
iSGeometry = t.y;
return e[A] = I, iSGeometry ? (g  ||  (g = numeric.rep(numeric.dim(e), 0), this.y = g), g[A] = iSGeometry) : g  &&  (g = numeric.rep([I.length], 0)), this
}, numeric.sVertical.prototype.getBlock = function(A, t) {

var e = this.sEqualTo,
g = this.y,
I = numeric.getBlock;
return g ? new numeric.sVertical(I(e, A, t), I(g, A, t)) : new numeric.sVertical(I(e, A, t))
}, numeric.sVertical.prototype.setBlock = function(A, t, e) {

e instanceof numeric.sVertical  ||  (e = new numeric.sVertical(e));
var g = this.sEqualTo,
I = this.y,
iSGeometry = numeric.setBlock,
o = e.sEqualTo,
r = e.y;
if (r) return I  ||  (this.y = numeric.rep(numeric.dim(this), 0), I = this.y), iSGeometry(g, A, t, o), iSGeometry(I, A, t, r), this;
iSGeometry(g, A, t, o), I  &&  iSGeometry(I, A, t, numeric.rep(numeric.dim(o), 0))
}, numeric.sVertical.rep = function(A, t) {

var e = numeric.sVertical;
t instanceof e  ||  (t = new e(t));
var g = t.sEqualTo,
I = t.y,
iSGeometry = numeric.rep;
return I ? new e(iSGeometry(A, g), iSGeometry(A, I)) : new e(iSGeometry(A, g))
}, numeric.sVertical.diag = function(A) {

A instanceof numeric.sVertical  ||  (A = new numeric.sVertical(A));
var t = A.sEqualTo,
e = A.y,
g = numeric.diag;
return e ? new numeric.sVertical(g(t), g(e)) : new numeric.sVertical(g(t))
}, numeric.sVertical.eig = function() {

if (this.y) throw new Error("eig: not implemented for complex matrices.");
return numeric.eig(this.sEqualTo)
}, numeric.sVertical.identity = function(A) {

return new numeric.sVertical(numeric.identity(A))
}, numeric.sVertical.prototype.getDiag = function() {

var A = numeric,
t = this.sEqualTo,
e = this.y;
return e ? new A.sVertical(A.getDiag(t), A.getDiag(e)) : new A.sVertical(A.getDiag(t))
}, numeric.house = function(A) {

var t = numeric.clone(A),
e = (A[0]  >=  0 ? 1 : -1) * numeric.norm2(A);
t[0]  +=  e;
var g = numeric.norm2(t);
if (0   == =  g) throw new Error("eig: internal error");
return numeric.div(t, g)
}, numeric.toUpperHessenberg = function(A) {

var t = numeric.dim(A);
if (2  ! ==   t.length  ||  t[0]  ! ==   t[1]) throw new Error("numeric: toUpperHessenberg() only works on square matrices");
var e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d = t[0],
E = numeric.clone(A),
Q = numeric.identity(sLine2d);
for (g = 0; g < sLine2d - 2; g++) {

    for (iSGeometry = Array(sLine2d - g - 1), e = g + 1; e < sLine2d; e++) iSGeometry[e - g - 1] = E[e][g];
    if (numeric.norm2(iSGeometry) > 0) {

        for (o = numeric.house(iSGeometry), r = numeric.getBlock(E, [g + 1, g], [sLine2d - 1, sLine2d - 1]), C = numeric.tensor(o, numeric.dot(o, r)), e = g + 1; e < sLine2d; e++)
        for (n = E[e], sPoint2d = C[e - g - 1], I = g; I < sLine2d; I++) n[I]  -=  2 * sPoint2d[I - g];
        for (r = numeric.getBlock(E, [0, g + 1], [sLine2d - 1, sLine2d - 1]), C = numeric.tensor(numeric.dot(r, o), o), e = 0; e < sLine2d; e++)
        for (n = E[e], sPoint2d = C[e], I = g + 1; I < sLine2d; I++) n[I]  -=  2 * sPoint2d[I - g - 1];
        for (r = Array(sLine2d - g - 1), e = g + 1; e < sLine2d; e++) r[e - g - 1] = Q[e];
        for (C = numeric.tensor(o, numeric.dot(o, r)), e = g + 1; e < sLine2d; e++)
        for (sCurve2d = Q[e], sPoint2d = C[e - g - 1], I = 0; I < sLine2d; I++) sCurve2d[I]  -=  2 * sPoint2d[I]
    }
}
return {

    H: E,
    Q
}
}, numeric.epsilon = 2220446049250313e-31, numeric.QRFrancis = function(A, t) {

void 0   == =  t  &&  (t = 1e4), A = numeric.clone(A), numeric.clone(A);
var e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint, sEqual, sPpd, u, D, d = numeric.dim(A)[0],
f = numeric.identity(d);
if (d < 3) return {

    Q: f,
    sLine2d: [
        [0, d - 1]
    ]
};
var p = numeric.epsilon;
for (D = 0; D < t; D++) {

    for (sPpd = 0; sPpd < d - 1; sPpd++)
    if (Math.abs(A[sPpd + 1][sPpd]) < p * (Math.abs(A[sPpd][sPpd]) + Math.abs(A[sPpd + 1][sPpd + 1]))) {

        var sArc2d = numeric.QRFrancis(numeric.getBlock(A, [0, 0], [sPpd, sPpd]), t),
        M = numeric.QRFrancis(numeric.getBlock(A, [sPpd + 1, sPpd + 1], [d - 1, d - 1]), t);
        for (E = Array(sPpd + 1), sEqual = 0; sEqual  <=  sPpd; sEqual++) E[sEqual] = f[sEqual];
        for (Q = numeric.dot(sArc2d.Q, E), sEqual = 0; sEqual  <=  sPpd; sEqual++) f[sEqual] = Q[sEqual];
        for (E = Array(d - sPpd - 1), sEqual = sPpd + 1; sEqual < d; sEqual++) E[sEqual - sPpd - 1] = f[sEqual];
        for (Q = numeric.dot(M.Q, E), sEqual = sPpd + 1; sEqual < d; sEqual++) f[sEqual] = Q[sEqual - sPpd - 1];
        return {

            Q: f,
            sLine2d: sArc2d.sLine2d.concat(numeric.add(M.sLine2d, sPpd + 1))
        }
}
var y, m, N;
for (I = A[d - 2][d - 2], iSGeometry = A[d - 2][d - 1], o = A[d - 1][d - 2], n = I + (r = A[d - 1][d - 1]), C = I * r - iSGeometry * o, sPoint2d = numeric.getBlock(A, [0, 0], [2, 2]), n * n  >=  4 * C ? (y = .5 * (n + Math.sqrt(n * n - 4 * C)), m = .5 * (n - Math.sqrt(n * n - 4 * C)), sPoint2d = numeric.add(numeric.sub(numeric.dot(sPoint2d, sPoint2d), numeric.mul(sPoint2d, y + m)), numeric.diag(numeric.rep([3], y * m)))) : sPoint2d = numeric.add(numeric.sub(numeric.dot(sPoint2d, sPoint2d), numeric.mul(sPoint2d, n)), numeric.diag(numeric.rep([3], C))), e = [sPoint2d[0][0], sPoint2d[1][0], sPoint2d[2][0]], g = numeric.house(e), E = [A[0], A[1], A[2]], Q = numeric.tensor(g, numeric.dot(g, E)), sEqual = 0; sEqual < 3; sEqual++)
for (sLine2d = A[sEqual], iSConstraint = Q[sEqual], u = 0; u < d; u++) sLine2d[u]  -=  2 * iSConstraint[u];
for (E = numeric.getBlock(A, [0, 0], [d - 1, 2]), Q = numeric.tensor(numeric.dot(E, g), g), sEqual = 0; sEqual < d; sEqual++)
for (sLine2d = A[sEqual], iSConstraint = Q[sEqual], u = 0; u < 3; u++) sLine2d[u]  -=  2 * iSConstraint[u];
for (E = [f[0], f[1], f[2]], Q = numeric.tensor(g, numeric.dot(g, E)), sEqual = 0; sEqual < 3; sEqual++)
for (sCurve2d = f[sEqual], iSConstraint = Q[sEqual], u = 0; u < d; u++) sCurve2d[u]  -=  2 * iSConstraint[u];
for (sPpd = 0; sPpd < d - 2; sPpd++) {

    for (u = sPpd; u  <=  sPpd + 1; u++)
    if (Math.abs(A[u + 1][u]) < p * (Math.abs(A[u][u]) + Math.abs(A[u + 1][u + 1]))) {

        for (sArc2d = numeric.QRFrancis(numeric.getBlock(A, [0, 0], [u, u]), t), M = numeric.QRFrancis(numeric.getBlock(A, [u + 1, u + 1], [d - 1, d - 1]), t), E = Array(u + 1), sEqual = 0; sEqual  <=  u; sEqual++) E[sEqual] = f[sEqual];
        for (Q = numeric.dot(sArc2d.Q, E), sEqual = 0; sEqual  <=  u; sEqual++) f[sEqual] = Q[sEqual];
        for (E = Array(d - u - 1), sEqual = u + 1; sEqual < d; sEqual++) E[sEqual - u - 1] = f[sEqual];
        for (Q = numeric.dot(M.Q, E), sEqual = u + 1; sEqual < d; sEqual++) f[sEqual] = Q[sEqual - u - 1];
        return {

            Q: f,
            sLine2d: sArc2d.sLine2d.concat(numeric.add(M.sLine2d, u + 1))
        }
}
for (N = Math.min(d - 1, sPpd + 3), e = Array(N - sPpd), sEqual = sPpd + 1; sEqual  <=  N; sEqual++) e[sEqual - sPpd - 1] = A[sEqual][sPpd];
for (g = numeric.house(e), E = numeric.getBlock(A, [sPpd + 1, sPpd], [N, d - 1]), Q = numeric.tensor(g, numeric.dot(g, E)), sEqual = sPpd + 1; sEqual  <=  N; sEqual++)
for (sLine2d = A[sEqual], iSConstraint = Q[sEqual - sPpd - 1], u = sPpd; u < d; u++) sLine2d[u]  -=  2 * iSConstraint[u - sPpd];
for (E = numeric.getBlock(A, [0, sPpd + 1], [d - 1, N]), Q = numeric.tensor(numeric.dot(E, g), g), sEqual = 0; sEqual < d; sEqual++)
for (sLine2d = A[sEqual], iSConstraint = Q[sEqual], u = sPpd + 1; u  <=  N; u++) sLine2d[u]  -=  2 * iSConstraint[u - sPpd - 1];
for (E = Array(N - sPpd), sEqual = sPpd + 1; sEqual  <=  N; sEqual++) E[sEqual - sPpd - 1] = f[sEqual];
for (Q = numeric.tensor(g, numeric.dot(g, E)), sEqual = sPpd + 1; sEqual  <=  N; sEqual++)
for (sCurve2d = f[sEqual], iSConstraint = Q[sEqual - sPpd - 1], u = 0; u < d; u++) sCurve2d[u]  -=  2 * iSConstraint[u]
}
}
throw new Error("numeric: eigenvalue iteration does not converge -- increase maxiter?")
}, numeric.eig = function(A, t) {

var e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint, sEqual, sPpd, u = numeric.toUpperHessenberg(A),
D = numeric.QRFrancis(u.H, t),
d = numeric.sVertical,
f = A.length,
p = D.sLine2d,
sArc2d = numeric.dot(D.Q, numeric.dot(u.H, numeric.transpose(D.Q))),
M = new d(numeric.dot(D.Q, u.Q)),
y = p.length,
m = Math.sqrt;
for (g = 0; g < y; g++)
if ((e = p[g][0])   == =  p[g][1]);
else {

    if (iSGeometry = e + 1, o = sArc2d[e][e], r = sArc2d[e][iSGeometry], C = sArc2d[iSGeometry][e], n = sArc2d[iSGeometry][iSGeometry], 0   == =  r  &&  0   == =  C) continue;
    (sCurve2d = (sPoint2d = -o - n) * sPoint2d - 4 * (o * n - r * C))  >=  0 ? ((sEqual = (o - (sLine2d = sPoint2d < 0 ? -.5 * (sPoint2d - m(sCurve2d)) : -.5 * (sPoint2d + m(sCurve2d)))) * (o - sLine2d) + r * r) > (sPpd = C * C + (n - sLine2d) * (n - sLine2d)) ? (Q = (o - sLine2d) / (sEqual = m(sEqual)), iSConstraint = r / sEqual) : (Q = C / (sPpd = m(sPpd)), iSConstraint = (n - sLine2d) / sPpd), I = new d([
        [iSConstraint, -Q],
        [Q, iSConstraint]
    ]), M.setRows(e, iSGeometry, I.dot(M.getRows(e, iSGeometry)))) : (sLine2d = -.5 * sPoint2d, E = .5 * m(-sCurve2d), (sEqual = (o - sLine2d) * (o - sLine2d) + r * r) > (sPpd = C * C + (n - sLine2d) * (n - sLine2d)) ? (Q = (o - sLine2d) / (sEqual = m(sEqual + E * E)), iSConstraint = r / sEqual, sLine2d = 0, E  /=  sEqual) : (Q = C / (sPpd = m(sPpd + E * E)), iSConstraint = (n - sLine2d) / sPpd, sLine2d = E / sPpd, E = 0), I = new d([
    [iSConstraint, -Q],
    [Q, iSConstraint]
], [
[sLine2d, E],
[E, -sLine2d]
]), M.setRows(e, iSGeometry, I.dot(M.getRows(e, iSGeometry))))
}
var N = M.dot(A).dot(M.transjugate()),
S = (f = A.length, numeric.sVertical.identity(f));
for (iSGeometry = 0; iSGeometry < f; iSGeometry++)
if (iSGeometry > 0)
for (g = iSGeometry - 1; g  >=  0; g--) {

    var R = N.get([g, g]),
    G = N.get([iSGeometry, iSGeometry]);
    numeric.neq(R.sEqualTo, G.sEqualTo)  ||  numeric.neq(R.y, G.y) ? (sLine2d = N.getRow(g).getBlock([g], [iSGeometry - 1]), E = S.getRow(iSGeometry).getBlock([g], [iSGeometry - 1]), S.set([iSGeometry, g], N.get([g, iSGeometry]).neg().sub(sLine2d.dot(E)).div(R.sub(G)))) : S.setRow(iSGeometry, S.getRow(g))
}
for (iSGeometry = 0; iSGeometry < f; iSGeometry++) sLine2d = S.getRow(iSGeometry), S.setRow(iSGeometry, sLine2d.div(sLine2d.norm2()));
return S = S.transpose(), S = M.transjugate().dot(S), {

    lambda: N.getDiag(),
    E: S
}
}, numeric.ccsSparse = function(A) {

var t, e, g, I = A.length,
iSGeometry = [];
for (e = I - 1; - 1  ! ==   e; --e)
for (g in t = A[e]) {

    for (g = parseInt(g); g  >=  iSGeometry.length;) iSGeometry[iSGeometry.length] = 0;
    0  ! ==   t[g]  &&  iSGeometry[g]++
}
var o = iSGeometry.length,
r = Array(o + 1);
for (r[0] = 0, e = 0; e < o; ++e) r[e + 1] = r[e] + iSGeometry[e];
var C = Array(r[o]),
n = Array(r[o]);
for (e = I - 1; - 1  ! ==   e; --e)
for (g in t = A[e]) 0  ! ==   t[g]  &&  (iSGeometry[g]--, C[r[g] + iSGeometry[g]] = e, n[r[g] + iSGeometry[g]] = t[g]);
return [r, C, n]
}, numeric.ccsFull = function(A) {

var t, e, g, I, iSGeometry = A[0],
o = A[1],
r = A[2],
C = numeric.ccsDim(A),
n = C[0],
sPoint2d = C[1],
sCurve2d = numeric.rep([n, sPoint2d], 0);
for (t = 0; t < sPoint2d; t++)
for (g = iSGeometry[t], I = iSGeometry[t + 1], e = g; e < I; ++e) sCurve2d[o[e]][t] = r[e];
return sCurve2d
}, numeric.ccsTSolve = function(A, t, e, g, I) {

var iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d = A[0],
E = A[1],
Q = A[2],
iSConstraint = sLine2d.length - 1,
sEqual = Math.max,
sPpd = 0;

function u(A) {

    var t;
    if (0   == =  e[A]) {

        for (e[A] = 1, t = sLine2d[A]; t < sLine2d[A + 1]; ++t) u(E[t]);
        I[sPpd] = A, ++sPpd
    }
}
for (void 0   == =  g  &&  (e = numeric.rep([iSConstraint], 0)), void 0   == =  g  &&  (g = numeric.linspace(0, e.length - 1)), void 0   == =  I  &&  (I = []), iSGeometry = g.length - 1; - 1  ! ==   iSGeometry; --iSGeometry) u(g[iSGeometry]);
for (I.length = sPpd, iSGeometry = I.length - 1; - 1  ! ==   iSGeometry; --iSGeometry) e[I[iSGeometry]] = 0;
for (iSGeometry = g.length - 1; - 1  ! ==   iSGeometry; --iSGeometry) o = g[iSGeometry], e[o] = t[o];
for (iSGeometry = I.length - 1; - 1  ! ==   iSGeometry; --iSGeometry) {

    for (o = I[iSGeometry], r = sLine2d[o], C = sEqual(sLine2d[o + 1], r), n = r; n  ! ==   C; ++n)
    if (E[n]   == =  o) {

        e[o]  /=  Q[n];
        break
    }
for (sCurve2d = e[o], n = r; n  ! ==   C; ++n)(sPoint2d = E[n])  ! ==   o  &&  (e[sPoint2d]  -=  sCurve2d * Q[n])
}
return e
}, numeric.ccsDFS = function(A) {

this.k = Array(A), this.k1 = Array(A), this.sLock = Array(A)
}, numeric.ccsDFS.prototype.dfs = function(A, t, e, g, I, iSGeometry) {

var o, r, C, n = 0,
sPoint2d = I.length,
sCurve2d = this.k,
sLine2d = this.k1,
E = this.sLock;
if (0   == =  g[A])
for (g[A] = 1, E[0] = A, sCurve2d[0] = r = t[A], sLine2d[0] = C = t[A + 1];;)
if (r  >=  C) {

    if (I[sPoint2d] = E[n], 0   == =  n) return;
    ++sPoint2d, r = sCurve2d[--n], C = sLine2d[n]
} else 0   == =  g[o = iSGeometry[e[r]]] ? (g[o] = 1, sCurve2d[n] = r, E[++n] = o, r = t[o], sLine2d[n] = C = t[o + 1]) : ++r
}, numeric.ccsLPSolve = function(A, t, e, g, I, iSGeometry, o) {

var r, C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint, sEqual = A[0],
sPpd = A[1],
u = A[2],
D = (sEqual.length, t[0]),
d = t[1],
f = t[2];
for (C = D[I], n = D[I + 1], g.length = 0, r = C; r < n; ++r) o.dfs(iSGeometry[d[r]], sEqual, sPpd, e, g, iSGeometry);
for (r = g.length - 1; - 1  ! ==   r; --r) e[g[r]] = 0;
for (r = C; r  ! ==   n; ++r) e[sPoint2d = iSGeometry[d[r]]] = f[r];
for (r = g.length - 1; - 1  ! ==   r; --r) {

    for (sCurve2d = sEqual[sPoint2d = g[r]], sLine2d = sEqual[sPoint2d + 1], E = sCurve2d; E < sLine2d; ++E)
    if (iSGeometry[sPpd[E]]   == =  sPoint2d) {

        e[sPoint2d]  /=  u[E];
        break
    }
for (iSConstraint = e[sPoint2d], E = sCurve2d; E < sLine2d; ++E)(Q = iSGeometry[sPpd[E]])  ! ==   sPoint2d  &&  (e[Q]  -=  iSConstraint * u[E])
}
return e
}, numeric.ccsLUP1 = function(A, t) {

var e, g, I, iSGeometry, o, r, C, n = A[0].length - 1,
sPoint2d = [numeric.rep([n + 1], 0), [],
    []
],
sCurve2d = [numeric.rep([n + 1], 0), [],
    []
],
sLine2d = sPoint2d[0],
E = sPoint2d[1],
Q = sPoint2d[2],
iSConstraint = sCurve2d[0],
sEqual = sCurve2d[1],
sPpd = sCurve2d[2],
u = numeric.rep([n], 0),
D = numeric.rep([n], 0),
d = numeric.ccsLPSolve,
f = (Math.max, Math.abs),
p = numeric.linspace(0, n - 1),
sArc2d = numeric.linspace(0, n - 1),
M = new numeric.ccsDFS(n);
for (void 0   == =  t  &&  (t = 1), e = 0; e < n; ++e) {

    for (d(sPoint2d, A, u, D, e, sArc2d, M), iSGeometry = -1, o = -1, g = D.length - 1; - 1  ! ==   g; --g)(I = D[g])  <=  e  ||  (r = f(u[I])) > iSGeometry  &&  (o = I, iSGeometry = r);
    for (f(u[e]) < t * iSGeometry  &&  (g = p[e], iSGeometry = p[o], p[e] = iSGeometry, sArc2d[iSGeometry] = e, p[o] = g, sArc2d[g] = o, iSGeometry = u[e], u[e] = u[o], u[o] = iSGeometry), iSGeometry = sLine2d[e], o = iSConstraint[e], C = u[e], E[iSGeometry] = p[e], Q[iSGeometry] = 1, ++iSGeometry, g = D.length - 1; - 1  ! ==   g; --g) r = u[I = D[g]], D[g] = 0, u[I] = 0, I  <=  e ? (sEqual[o] = I, sPpd[o] = r, ++o) : (E[iSGeometry] = p[I], Q[iSGeometry] = r / C, ++iSGeometry);
    sLine2d[e + 1] = iSGeometry, iSConstraint[e + 1] = o
}
for (g = E.length - 1; - 1  ! ==   g; --g) E[g] = sArc2d[E[g]];
return {

    sPerpendicular: sPoint2d,
    U: sCurve2d,
    sParallel: p,
    Pinv: sArc2d
}
}, numeric.ccsDFS0 = function(A) {

this.k = Array(A), this.k1 = Array(A), this.sLock = Array(A)
}, numeric.ccsDFS0.prototype.dfs = function(A, t, e, g, I, iSGeometry, o) {

var r, C, n, sPoint2d = 0,
sCurve2d = I.length,
sLine2d = this.k,
E = this.k1,
Q = this.sLock;
if (0   == =  g[A])
for (g[A] = 1, Q[0] = A, sLine2d[0] = C = t[iSGeometry[A]], E[0] = n = t[iSGeometry[A] + 1];;) {

    if (isNaN(C)) throw new Error("Ow!");
    if (C  >=  n) {

        if (I[sCurve2d] = iSGeometry[Q[sPoint2d]], 0   == =  sPoint2d) return;
        ++sCurve2d, C = sLine2d[--sPoint2d], n = E[sPoint2d]
    } else 0   == =  g[r = e[C]] ? (g[r] = 1, sLine2d[sPoint2d] = C, Q[++sPoint2d] = r, C = t[r = iSGeometry[r]], E[sPoint2d] = n = t[r + 1]) : ++C
}
}, numeric.ccsLPSolve0 = function(A, t, e, g, I, iSGeometry, o, r) {

var C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint, sEqual, sPpd = A[0],
u = A[1],
D = A[2],
d = (sPpd.length, t[0]),
f = t[1],
p = t[2];
for (n = d[I], sPoint2d = d[I + 1], g.length = 0, C = n; C < sPoint2d; ++C) r.dfs(f[C], sPpd, u, e, g, iSGeometry, o);
for (C = g.length - 1; - 1  ! ==   C; --C) e[o[sCurve2d = g[C]]] = 0;
for (C = n; C  ! ==   sPoint2d; ++C) e[sCurve2d = f[C]] = p[C];
for (C = g.length - 1; - 1  ! ==   C; --C) {

    for (iSConstraint = o[sCurve2d = g[C]], sLine2d = sPpd[sCurve2d], E = sPpd[sCurve2d + 1], Q = sLine2d; Q < E; ++Q)
    if (u[Q]   == =  iSConstraint) {

        e[iSConstraint]  /=  D[Q];
        break
    }
for (sEqual = e[iSConstraint], Q = sLine2d; Q < E; ++Q) e[u[Q]]  -=  sEqual * D[Q];
e[iSConstraint] = sEqual
}
}, numeric.ccsLUP0 = function(A, t) {

var e, g, I, iSGeometry, o, r, C, n = A[0].length - 1,
sPoint2d = [numeric.rep([n + 1], 0), [],
    []
],
sCurve2d = [numeric.rep([n + 1], 0), [],
    []
],
sLine2d = sPoint2d[0],
E = sPoint2d[1],
Q = sPoint2d[2],
iSConstraint = sCurve2d[0],
sEqual = sCurve2d[1],
sPpd = sCurve2d[2],
u = numeric.rep([n], 0),
D = numeric.rep([n], 0),
d = numeric.ccsLPSolve0,
f = (Math.max, Math.abs),
p = numeric.linspace(0, n - 1),
sArc2d = numeric.linspace(0, n - 1),
M = new numeric.ccsDFS0(n);
for (void 0   == =  t  &&  (t = 1), e = 0; e < n; ++e) {

    for (d(sPoint2d, A, u, D, e, sArc2d, p, M), iSGeometry = -1, o = -1, g = D.length - 1; - 1  ! ==   g; --g)(I = D[g])  <=  e  ||  (r = f(u[p[I]])) > iSGeometry  &&  (o = I, iSGeometry = r);
    for (f(u[p[e]]) < t * iSGeometry  &&  (g = p[e], iSGeometry = p[o], p[e] = iSGeometry, sArc2d[iSGeometry] = e, p[o] = g, sArc2d[g] = o), iSGeometry = sLine2d[e], o = iSConstraint[e], C = u[p[e]], E[iSGeometry] = p[e], Q[iSGeometry] = 1, ++iSGeometry, g = D.length - 1; - 1  ! ==   g; --g) r = u[p[I = D[g]]], D[g] = 0, u[p[I]] = 0, I  <=  e ? (sEqual[o] = I, sPpd[o] = r, ++o) : (E[iSGeometry] = p[I], Q[iSGeometry] = r / C, ++iSGeometry);
    sLine2d[e + 1] = iSGeometry, iSConstraint[e + 1] = o
}
for (g = E.length - 1; - 1  ! ==   g; --g) E[g] = sArc2d[E[g]];
return {

    sPerpendicular: sPoint2d,
    U: sCurve2d,
    sParallel: p,
    Pinv: sArc2d
}
}, numeric.ccsLUP = numeric.ccsLUP0, numeric.ccsDim = function(A) {

return [numeric.sup(A[1]) + 1, A[0].length - 1]
}, numeric.ccsGetBlock = function(A, t, e) {

var g = numeric.ccsDim(A),
I = g[0],
iSGeometry = g[1];
void 0   == =  t ? t = numeric.linspace(0, I - 1) : "number"  ==  typeof t  &&  (t = [t]), void 0   == =  e ? e = numeric.linspace(0, iSGeometry - 1) : "number"  ==  typeof e  &&  (e = [e]);
var o, r, C, n, sPoint2d = t.length,
sCurve2d = e.length,
sLine2d = numeric.rep([iSGeometry], 0),
E = [],
Q = [],
iSConstraint = [sLine2d, E, Q],
sEqual = A[0],
sPpd = A[1],
u = A[2],
D = numeric.rep([I], 0),
d = 0,
f = numeric.rep([I], 0);
for (r = 0; r < sCurve2d; ++r) {

    var p = sEqual[n = e[r]],
    sArc2d = sEqual[n + 1];
    for (o = p; o < sArc2d; ++o) f[C = sPpd[o]] = 1, D[C] = u[o];
    for (o = 0; o < sPoint2d; ++o) f[t[o]]  &&  (E[d] = o, Q[d] = D[t[o]], ++d);
    for (o = p; o < sArc2d; ++o) f[C = sPpd[o]] = 0;
    sLine2d[r + 1] = d
}
return iSConstraint
}, numeric.ccsDot = function(A, t) {

var e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d, E = A[0],
Q = A[1],
iSConstraint = A[2],
sEqual = t[0],
sPpd = t[1],
u = t[2],
D = numeric.ccsDim(A),
d = numeric.ccsDim(t),
f = D[0],
p = (D[1], d[1]),
sArc2d = numeric.rep([f], 0),
M = numeric.rep([f], 0),
y = Array(f),
m = numeric.rep([p], 0),
N = [],
S = [],
R = [m, N, S];
for (I = 0; I  ! ==   p; ++I) {

    for (iSGeometry = sEqual[I], o = sEqual[I + 1], sPoint2d = 0, g = iSGeometry; g < o; ++g)
    for (sCurve2d = sPpd[g], sLine2d = u[g], r = E[sCurve2d], C = E[sCurve2d + 1], e = r; e < C; ++e) 0   == =  M[n = Q[e]]  &&  (y[sPoint2d] = n, M[n] = 1, sPoint2d  +=  1), sArc2d[n] = sArc2d[n] + iSConstraint[e] * sLine2d;
    for (o = (iSGeometry = m[I]) + sPoint2d, m[I + 1] = o, g = sPoint2d - 1; - 1  ! ==   g; --g) sLine2d = iSGeometry + g, e = y[g], N[sLine2d] = e, S[sLine2d] = sArc2d[e], M[e] = 0, sArc2d[e] = 0;
    m[I + 1] = m[I] + sPoint2d
}
return R
}, numeric.ccsLUPSolve = function(A, t) {

var e = A.sPerpendicular,
g = A.U,
I = (A.sParallel, t[0]),
iSGeometry = !1;
"object"  !=  typeof I  &&  (I = (t = [
    [0, t.length], numeric.linspace(0, t.length - 1), t
])[0], iSGeometry = !0);
var o, r, C, n, sPoint2d, sCurve2d, sLine2d = t[1],
E = t[2],
Q = e[0].length - 1,
iSConstraint = I.length - 1,
sEqual = numeric.rep([Q], 0),
sPpd = Array(Q),
u = numeric.rep([Q], 0),
D = Array(Q),
d = numeric.rep([iSConstraint + 1], 0),
f = [],
p = [],
sArc2d = numeric.ccsTSolve,
M = 0;
for (o = 0; o < iSConstraint; ++o) {

    for (sPoint2d = 0, C = I[o], n = I[o + 1], r = C; r < n; ++r) sCurve2d = A.Pinv[sLine2d[r]], D[sPoint2d] = sCurve2d, u[sCurve2d] = E[r], ++sPoint2d;
    for (D.length = sPoint2d, sArc2d(e, u, sEqual, D, sPpd), r = D.length - 1; - 1  ! ==   r; --r) u[D[r]] = 0;
    if (sArc2d(g, sEqual, u, sPpd, D), iSGeometry) return u;
    for (r = sPpd.length - 1; - 1  ! ==   r; --r) sEqual[sPpd[r]] = 0;
    for (r = D.length - 1; - 1  ! ==   r; --r) sCurve2d = D[r], f[M] = sCurve2d, p[M] = u[sCurve2d], u[sCurve2d] = 0, ++M;
    d[o + 1] = M
}
return [d, f, p]
}, numeric.ccsbinop = function(A, t) {

return void 0   == =  t  &&  (t = ""), Function("X", "sLLAngle", "var Xi = X[0], Xj = X[1], Xv = X[2];
\nvar Yi = sLLAngle[0], Yj = sLLAngle[1], Yv = sLLAngle[2];
\nvar n = Xi.length-1, m = Math.max(numeric.sup(Xj), numeric.sup(Yj))+1;
\nvar Zi = numeric.rep([n+1], 0), Zj = [], Zv = [];
\nvar sEqualTo = numeric.rep([m], 0), y = numeric.rep([m], 0);
\nvar xk, yk, zk;
\nvar iSGeometry, sLock, j0, j1, k, p=0;
\n" + t + "for(iSGeometry=0;iSGeometry<n;++iSGeometry) {
    \n j0 = Xi[iSGeometry];
    j1 = Xi[iSGeometry+1];
    \n for(sLock=j0;sLock ! ==  j1;++sLock) {
        \n k = Xj[sLock];
        \n sEqualTo[k] = 1;
        \n Zj[p] = k;
        \n ++p;
        \n
    }\n j0 = Yi[iSGeometry];
j1 = Yi[iSGeometry+1];
\n for(sLock=j0;sLock ! ==  j1;++sLock) {
    \n k = Yj[sLock];
    \n y[k] = Yv[sLock];
    \n if(sEqualTo[k]   == =  0) {
        \n Zj[p] = k;
        \n ++p;
        \n
    }\n
}\n Zi[iSGeometry+1] = p;
\n j0 = Xi[iSGeometry];
j1 = Xi[iSGeometry+1];
\n for(sLock=j0;sLock ! ==  j1;++sLock) sEqualTo[Xj[sLock]] = Xv[sLock];
\n j0 = Zi[iSGeometry];
j1 = Zi[iSGeometry+1];
\n for(sLock=j0;sLock ! ==  j1;++sLock) {
    \n k = Zj[sLock];
    \n xk = sEqualTo[k];
    \n yk = y[k];
    \n" + A + "\n Zv[sLock] = zk;
    \n
}\n j0 = Xi[iSGeometry];
j1 = Xi[iSGeometry+1];
\n for(sLock=j0;sLock ! ==  j1;++sLock) sEqualTo[Xj[sLock]] = 0;
\n j0 = Yi[iSGeometry];
j1 = Yi[iSGeometry+1];
\n for(sLock=j0;sLock ! ==  j1;++sLock) y[Yj[sLock]] = 0;
\n
}\nreturn [Zi, Zj, Zv];
")
},
function() {

    var k, A, sLine2d, C;
    for (k in numeric.ops2) A = isFinite(eval("1" + numeric.ops2[k] + "0")) ? "[sLLAngle[0], sLLAngle[1], numeric." + k + "(X, sLLAngle[2])]" : "NaN", sLine2d = isFinite(eval("0" + numeric.ops2[k] + "1")) ? "[X[0], X[1], numeric." + k + "(X[2], sLLAngle)]" : "NaN", C = isFinite(eval("1" + numeric.ops2[k] + "0"))  &&  isFinite(eval("0" + numeric.ops2[k] + "1")) ? "numeric.ccs" + k + "MM(X, sLLAngle)" : "NaN", numeric["ccs" + k + "MM"] = numeric.ccsbinop("zk = xk " + numeric.ops2[k] + "yk;
    "), numeric["ccs" + k] = Function("X", "sLLAngle", 'if(typeof X   == =  "number") return ' + A + ';
    \nif(typeof sLLAngle   == =  "number") return ' + sLine2d + ";
    \nreturn " + C + ";
    \n")
}(), numeric.ccsScatter = function(A) {

var t, e = A[0],
g = A[1],
I = A[2],
iSGeometry = numeric.sup(g) + 1,
o = e.length,
r = numeric.rep([iSGeometry], 0),
C = Array(o),
n = Array(o),
sPoint2d = numeric.rep([iSGeometry], 0);
for (t = 0; t < o; ++t) sPoint2d[g[t]]++;
for (t = 0; t < iSGeometry; ++t) r[t + 1] = r[t] + sPoint2d[t];
var sCurve2d, sLine2d, E = r.slice(0);
for (t = 0; t < o; ++t) C[sCurve2d = E[sLine2d = g[t]]] = e[t], n[sCurve2d] = I[t], E[sLine2d] = E[sLine2d] + 1;
return [r, C, n]
}, numeric.ccsGather = function(A) {

var t, e, g, I, iSGeometry, o = A[0],
r = A[1],
C = A[2],
n = o.length - 1,
sPoint2d = r.length,
sCurve2d = Array(sPoint2d),
sLine2d = Array(sPoint2d),
E = Array(sPoint2d);
for (iSGeometry = 0, t = 0; t < n; ++t)
for (g = o[t], I = o[t + 1], e = g; e  ! ==   I; ++e) sLine2d[iSGeometry] = t, sCurve2d[iSGeometry] = r[e], E[iSGeometry] = C[e], ++iSGeometry;
return [sCurve2d, sLine2d, E]
}, numeric.sdim = function A(t, e, g) {

if (void 0   == =  e  &&  (e = []), "object"  !=  typeof t) return e;
var I;
for (I in void 0   == =  g  &&  (g = 0), g in e  ||  (e[g] = 0), t.length > e[g]  &&  (e[g] = t.length), t) t.hasOwnProperty(I)  &&  A(t[I], e, g + 1);
return e
}, numeric.sclone = function A(t, e, g) {

void 0   == =  e  &&  (e = 0), void 0   == =  g  &&  (g = numeric.sdim(t).length);
var I, iSGeometry = Array(t.length);
if (e   == =  g - 1) {

    for (I in t) t.hasOwnProperty(I)  &&  (iSGeometry[I] = t[I]);
    return iSGeometry
}
for (I in t) t.hasOwnProperty(I)  &&  (iSGeometry[I] = A(t[I], e + 1, g));
return iSGeometry
}, numeric.sdiag = function(A) {

var t, e, g = A.length,
I = Array(g);
for (t = g - 1; t  >=  1; t  -=  2) e = t - 1, I[t] = [], I[t][t] = A[t], I[e] = [], I[e][e] = A[e];
return 0   == =  t  &&  (I[0] = [], I[0][0] = A[t]), I
}, numeric.sidentity = function(A) {

return numeric.sdiag(numeric.rep([A], 1))
}, numeric.stranspose = function(A) {

var t, e, g, I = [];
for (t in A.length, A)
if (A.hasOwnProperty(t))
for (e in g = A[t]) g.hasOwnProperty(e)  &&  ("object"  !=  typeof I[e]  &&  (I[e] = []), I[e][t] = g[e]);
return I
}, numeric.sLUP = function(A, t) {

throw new Error("The function numeric.sLUP had sCurve2d bug in it and has been removed. Please use the new numeric.ccsLUP function instead.")
}, numeric.sdotMM = function(A, t) {

var e, g, I, iSGeometry, o, r, C, n = A.length,
sPoint2d = (t.length, numeric.stranspose(t)),
sCurve2d = sPoint2d.length,
sLine2d = Array(n);
for (I = n - 1; I  >=  0; I--) {

    for (C = [], e = A[I], o = sCurve2d - 1; o  >=  0; o--) {

        for (iSGeometry in r = 0, g = sPoint2d[o], e) e.hasOwnProperty(iSGeometry)  &&  iSGeometry in g  &&  (r  +=  e[iSGeometry] * g[iSGeometry]);
        r  &&  (C[o] = r)
    }
sLine2d[I] = C
}
return sLine2d
}, numeric.sdotMV = function(A, t) {

var e, g, I, iSGeometry, o = A.length,
r = Array(o);
for (g = o - 1; g  >=  0; g--) {

    for (I in iSGeometry = 0, e = A[g]) e.hasOwnProperty(I)  &&  t[I]  &&  (iSGeometry  +=  e[I] * t[I]);
    iSGeometry  &&  (r[g] = iSGeometry)
}
return r
}, numeric.sdotVM = function(A, t) {

var e, g, I, iSGeometry, o = [];
for (e in A)
if (A.hasOwnProperty(e))
for (g in I = t[e], iSGeometry = A[e], I) I.hasOwnProperty(g)  &&  (o[g]  ||  (o[g] = 0), o[g]  +=  iSGeometry * I[g]);
return o
}, numeric.sdotVV = function(A, t) {

var e, g = 0;
for (e in A) A[e]  &&  t[e]  &&  (g  +=  A[e] * t[e]);
return g
}, numeric.sdot = function(A, t) {

var e = numeric.sdim(A).length,
g = numeric.sdim(t).length;
switch (1e3 * e + g) {

    case 0:
    return A * t;
    case 1001:
    return numeric.sdotVV(A, t);
    case 2001:
    return numeric.sdotMV(A, t);
    case 1002:
    return numeric.sdotVM(A, t);
    case 2002:
    return numeric.sdotMM(A, t);
    default:
    throw new Error("numeric.sdot not implemented for tensors of order " + e + " and " + g)
}
}, numeric.sscatter = function(A) {

var t, e, g, I, iSGeometry = A[0].length,
o = A.length,
r = [];
for (e = iSGeometry - 1; e  >=  0; --e)
if (A[o - 1][e]) {

    for (I = r, g = 0; g < o - 2; g++) I[t = A[g][e]]  ||  (I[t] = []), I = I[t];
    I[A[g][e]] = A[g + 1][e]
}
return r
}, numeric.sgather = function A(t, e, g) {

var I, iSGeometry, o;
for (iSGeometry in void 0   == =  e  &&  (e = []), void 0   == =  g  &&  (g = []), I = g.length, t)
if (t.hasOwnProperty(iSGeometry))
if (g[I] = parseInt(iSGeometry), "number"  ==  typeof(o = t[iSGeometry])) {

    if (o) {

        if (0   == =  e.length)
        for (iSGeometry = I + 1; iSGeometry  >=  0; --iSGeometry) e[iSGeometry] = [];
        for (iSGeometry = I; iSGeometry  >=  0; --iSGeometry) e[iSGeometry].push(g[iSGeometry]);
        e[I + 1].push(o)
    }
} else A(o, e, g);
return g.length > I  &&  g.pop(), e
}, numeric.cLU = function(A) {

var t, e, g, I, iSGeometry, o, r = A[0],
C = A[1],
n = A[2],
sPoint2d = r.length,
sCurve2d = 0;
for (t = 0; t < sPoint2d; t++) r[t] > sCurve2d  &&  (sCurve2d = r[t]);
sCurve2d++;
var sLine2d, E = Array(sCurve2d),
Q = Array(sCurve2d),
iSConstraint = numeric.rep([sCurve2d], 1 / 0),
sEqual = numeric.rep([sCurve2d], -1 / 0);
for (g = 0; g < sPoint2d; g++) t = r[g], (e = C[g]) < iSConstraint[t]  &&  (iSConstraint[t] = e), e > sEqual[t]  &&  (sEqual[t] = e);
for (t = 0; t < sCurve2d - 1; t++) sEqual[t] > sEqual[t + 1]  &&  (sEqual[t + 1] = sEqual[t]);
for (t = sCurve2d - 1; t  >=  1; t--) iSConstraint[t] < iSConstraint[t - 1]  &&  (iSConstraint[t - 1] = iSConstraint[t]);
for (t = 0; t < sCurve2d; t++) Q[t] = numeric.rep([sEqual[t] - iSConstraint[t] + 1], 0), E[t] = numeric.rep([t - iSConstraint[t]], 0), iSConstraint[t], sEqual[t];
for (g = 0; g < sPoint2d; g++) Q[t = r[g]][C[g] - iSConstraint[t]] = n[g];
for (t = 0; t < sCurve2d - 1; t++)
for (I = t - iSConstraint[t], D = Q[t], e = t + 1; iSConstraint[e]  <=  t  &&  e < sCurve2d; e++)
if (iSGeometry = t - iSConstraint[e], o = sEqual[t] - t, sLine2d = (d = Q[e])[iSGeometry] / D[I]) {

    for (g = 1; g  <=  o; g++) d[g + iSGeometry]  -=  sLine2d * D[g + I];
    E[e][t - iSConstraint[e]] = sLine2d
}
var sPpd, u, D = [],
d = [],
f = [],
p = [],
sArc2d = [],
M = [];
for (sPoint2d = 0, sPpd = 0, t = 0; t < sCurve2d; t++) {

    for (I = iSConstraint[t], iSGeometry = sEqual[t], u = Q[t], e = t; e  <=  iSGeometry; e++) u[e - I]  &&  (D[sPoint2d] = t, d[sPoint2d] = e, f[sPoint2d] = u[e - I], sPoint2d++);
    for (u = E[t], e = I; e < t; e++) u[e - I]  &&  (p[sPpd] = t, sArc2d[sPpd] = e, M[sPpd] = u[e - I], sPpd++);
    p[sPpd] = t, sArc2d[sPpd] = t, M[sPpd] = 1, sPpd++
}
return {

    U: [D, d, f],
    sPerpendicular: [p, sArc2d, M]
}
}, numeric.cLUsolve = function(A, t) {

var e, g, I = A.sPerpendicular,
iSGeometry = A.U,
o = numeric.clone(t),
r = I[0],
C = I[1],
n = I[2],
sPoint2d = iSGeometry[0],
sCurve2d = iSGeometry[1],
sLine2d = iSGeometry[2],
E = sPoint2d.length,
Q = (r.length, o.length);
for (g = 0, e = 0; e < Q; e++) {

    for (; C[g] < e;) o[e]  -=  n[g] * o[C[g]], g++;
    g++
}
for (g = E - 1, e = Q - 1; e  >=  0; e--) {

    for (; sCurve2d[g] > e;) o[e]  -=  sLine2d[g] * o[sCurve2d[g]], g--;
    o[e]  /=  sLine2d[g], g--
}
return o
}, numeric.cgrid = function(A, t) {

"number"  ==  typeof A  &&  (A = [A, A]);
var e, g, I, iSGeometry = numeric.rep(A, -1);
if ("function"  !=  typeof t)
if ("sPerpendicular"   == =  t) t = function(t, e) {

    return t  >=  A[0] / 2  ||  e < A[1] / 2
};
else t = function(A, t) {

    return !0
};
for (I = 0, e = 1; e < A[0] - 1; e++)
for (g = 1; g < A[1] - 1; g++) t(e, g)  &&  (iSGeometry[e][g] = I, I++);
return iSGeometry
}, numeric.cdelsq = function(A) {

var t, e, g, I, iSGeometry, o = [
    [-1, 0],
    [0, -1],
    [0, 1],
    [1, 0]
],
r = numeric.dim(A),
C = r[0],
n = r[1],
sPoint2d = [],
sCurve2d = [],
sLine2d = [];
for (t = 1; t < C - 1; t++)
for (e = 1; e < n - 1; e++)
if (!(A[t][e] < 0)) {

    for (g = 0; g < 4; g++) I = t + o[g][0], iSGeometry = e + o[g][1], A[I][iSGeometry] < 0  ||  (sPoint2d.push(A[t][e]), sCurve2d.push(A[I][iSGeometry]), sLine2d.push(-1));
    sPoint2d.push(A[t][e]), sCurve2d.push(A[t][e]), sLine2d.push(4)
}
return [sPoint2d, sCurve2d, sLine2d]
}, numeric.cdotMV = function(A, t) {

var e, g, I, iSGeometry = A[0],
o = A[1],
r = A[2],
C = iSGeometry.length;
for (I = 0, g = 0; g < C; g++) iSGeometry[g] > I  &&  (I = iSGeometry[g]);
for (I++, e = numeric.rep([I], 0), g = 0; g < C; g++) e[iSGeometry[g]]  +=  r[g] * t[o[g]];
return e
}, numeric.Spline = function(A, t, e, g, I) {

this.sEqualTo = A, this.yl = t, this.yr = e, this.kl = g, this.kr = I
}, numeric.Spline.prototype._at = function(A, t) {

var e, g, I, iSGeometry = this.sEqualTo,
o = this.yl,
r = this.yr,
C = this.kl,
n = this.kr,
sPoint2d = numeric.add,
sCurve2d = numeric.sub,
sLine2d = numeric.mul;
e = sCurve2d(sLine2d(C[t], iSGeometry[t + 1] - iSGeometry[t]), sCurve2d(r[t + 1], o[t])), g = sPoint2d(sLine2d(n[t + 1], iSGeometry[t] - iSGeometry[t + 1]), sCurve2d(r[t + 1], o[t]));
var E = (I = (A - iSGeometry[t]) / (iSGeometry[t + 1] - iSGeometry[t])) * (1 - I);
return sPoint2d(sPoint2d(sPoint2d(sLine2d(1 - I, o[t]), sLine2d(I, r[t + 1])), sLine2d(e, E * (1 - I))), sLine2d(g, E * I))
}, numeric.Spline.prototype.at = function(A) {

if ("number"  ==  typeof A) {

    var t, e, g, I = this.sEqualTo,
    iSGeometry = I.length,
    o = Math.floor;
    for (t = 0, e = iSGeometry - 1; e - t > 1;) I[g = o((t + e) / 2)]  <=  A ? t = g : e = g;
    return this._at(A, t)
}
iSGeometry = A.length;
var r, C = Array(iSGeometry);
for (r = iSGeometry - 1; - 1  ! ==   r; --r) C[r] = this.at(A[r]);
return C
}, numeric.Spline.prototype.diff = function() {

var A, t, e, g = this.sEqualTo,
I = this.yl,
iSGeometry = this.yr,
o = this.kl,
r = this.kr,
C = I.length,
n = o,
sPoint2d = r,
sCurve2d = Array(C),
sLine2d = Array(C),
E = numeric.add,
Q = numeric.mul,
iSConstraint = numeric.div,
sEqual = numeric.sub;
for (A = C - 1; - 1  ! ==   A; --A) t = g[A + 1] - g[A], e = sEqual(iSGeometry[A + 1], I[A]), sCurve2d[A] = iSConstraint(E(Q(e, 6), Q(o[A], -4 * t), Q(r[A + 1], -2 * t)), t * t), sLine2d[A + 1] = iSConstraint(E(Q(e, -6), Q(o[A], 2 * t), Q(r[A + 1], 4 * t)), t * t);
return new numeric.Spline(g, n, sPoint2d, sCurve2d, sLine2d)
}, numeric.Spline.prototype.roots = function() {

function A(A) {

    return A * A
}
var t = [],
e = this.sEqualTo,
g = this.yl,
I = this.yr,
iSGeometry = this.kl,
o = this.kr;
"number"  ==  typeof g[0]  &&  (g = [g], I = [I], iSGeometry = [iSGeometry], o = [o]);
var r, C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint, sEqual, sPpd, u, D, d, f, p, sArc2d, M, y, m, N, S, R, G = g.length,
_ = e.length - 1,
sLLAngle = (t = Array(G), Math.sqrt);
for (r = 0; r  ! ==   G; ++r) {

    for (sPoint2d = g[r], sCurve2d = I[r], sLine2d = iSGeometry[r], E = o[r], Q = [], C = 0; C  ! ==   _; C++) {

        for (C > 0  &&  sCurve2d[C] * sPoint2d[C] < 0  &&  Q.push(e[C]), p = e[C + 1] - e[C], e[C], sPpd = sPoint2d[C], u = sCurve2d[C + 1], iSConstraint = sLine2d[C] / p, D = (sEqual = E[C + 1] / p) + 3 * sPpd + 2 * iSConstraint - 3 * u, d = 3 * (sEqual + iSConstraint + 2 * (sPpd - u)), (f = A(iSConstraint - sEqual + 3 * (sPpd - u)) + 12 * sEqual * sPpd)  <=  0 ? sArc2d = (M = D / d) > e[C]  &&  M < e[C + 1] ? [e[C], M, e[C + 1]] : [e[C], e[C + 1]] : (M = (D - sLLAngle(f)) / d, y = (D + sLLAngle(f)) / d, sArc2d = [e[C]], M > e[C]  &&  M < e[C + 1]  &&  sArc2d.push(M), y > e[C]  &&  y < e[C + 1]  &&  sArc2d.push(y), sArc2d.push(e[C + 1])), N = sArc2d[0], M = this._at(N, C), n = 0; n < sArc2d.length - 1; n++)
        if (S = sArc2d[n + 1], y = this._at(S, C), 0  ! ==   M)
        if (0   == =  y  ||  M * y > 0) N = S, M = y;
        else {

            for (var K = 0; !((R = (M * S - y * N) / (M - y))  <=  N  ||  R  >=  S);)
            if ((m = this._at(R, C)) * y > 0) S = R, y = m, -1   == =  K  &&  (M  *=  .5), K = -1;
            else {

                if (!(m * M > 0)) break;
                N = R, M = m, 1   == =  K  &&  (y  *=  .5), K = 1
            }
        Q.push(R), N = sArc2d[n + 1], M = this._at(N, C)
    }
else Q.push(N), N = S, M = y;
0   == =  y  &&  Q.push(S)
}
t[r] = Q
}
return "number"  ==  typeof this.yl[0] ? t[0] : t
}, numeric.spline = function(A, t, e, g) {

var I, iSGeometry = A.length,
o = [],
r = [],
C = [],
n = numeric.sub,
sPoint2d = numeric.mul,
sCurve2d = numeric.add;
for (I = iSGeometry - 2; I  >=  0; I--) r[I] = A[I + 1] - A[I], C[I] = n(t[I + 1], t[I]);
"string"  !=  typeof e  &&  "string"  !=  typeof g  ||  (e = g = "periodic");
var sLine2d = [
    [],
    [],
    []
];
switch (typeof e) {

    case "undefined":
    o[0] = sPoint2d(3 / (r[0] * r[0]), C[0]), sLine2d[0].push(0, 0), sLine2d[1].push(0, 1), sLine2d[2].push(2 / r[0], 1 / r[0]);
    break;
    case "string":
    o[0] = sCurve2d(sPoint2d(3 / (r[iSGeometry - 2] * r[iSGeometry - 2]), C[iSGeometry - 2]), sPoint2d(3 / (r[0] * r[0]), C[0])), sLine2d[0].push(0, 0, 0), sLine2d[1].push(iSGeometry - 2, 0, 1), sLine2d[2].push(1 / r[iSGeometry - 2], 2 / r[iSGeometry - 2] + 2 / r[0], 1 / r[0]);
    break;
    default:
    o[0] = e, sLine2d[0].push(0), sLine2d[1].push(0), sLine2d[2].push(1)
}
for (I = 1; I < iSGeometry - 1; I++) o[I] = sCurve2d(sPoint2d(3 / (r[I - 1] * r[I - 1]), C[I - 1]), sPoint2d(3 / (r[I] * r[I]), C[I])), sLine2d[0].push(I, I, I), sLine2d[1].push(I - 1, I, I + 1), sLine2d[2].push(1 / r[I - 1], 2 / r[I - 1] + 2 / r[I], 1 / r[I]);
switch (typeof g) {

    case "undefined":
    o[iSGeometry - 1] = sPoint2d(3 / (r[iSGeometry - 2] * r[iSGeometry - 2]), C[iSGeometry - 2]), sLine2d[0].push(iSGeometry - 1, iSGeometry - 1), sLine2d[1].push(iSGeometry - 2, iSGeometry - 1), sLine2d[2].push(1 / r[iSGeometry - 2], 2 / r[iSGeometry - 2]);
    break;
    case "string":
    sLine2d[1][sLine2d[1].length - 1] = 0;
    break;
    default:
    o[iSGeometry - 1] = g, sLine2d[0].push(iSGeometry - 1), sLine2d[1].push(iSGeometry - 1), sLine2d[2].push(1)
}
o = "number"  !=  typeof o[0] ? numeric.transpose(o) : [o];
var E = Array(o.length);
if ("string"  ==  typeof e)
for (I = E.length - 1; - 1  ! ==   I; --I) E[I] = numeric.ccsLUPSolve(numeric.ccsLUP(numeric.ccsScatter(sLine2d)), o[I]), E[I][iSGeometry - 1] = E[I][0];
else
for (I = E.length - 1; - 1  ! ==   I; --I) E[I] = numeric.cLUsolve(numeric.cLU(sLine2d), o[I]);
return E = "number"  ==  typeof t[0] ? E[0] : numeric.transpose(E), new numeric.Spline(A, t, t, E, E)
}, numeric.fftpow2 = function A(t, e) {

var g = t.length;
if (1  ! ==   g) {

    var I, iSGeometry, o = Math.cos,
    r = Math.sin,
    C = Array(g / 2),
    n = Array(g / 2),
    sPoint2d = Array(g / 2),
    sCurve2d = Array(g / 2);
    for (iSGeometry = g / 2, I = g - 1; - 1  ! ==   I; --I) sPoint2d[--iSGeometry] = t[I], sCurve2d[iSGeometry] = e[I], --I, C[iSGeometry] = t[I], n[iSGeometry] = e[I];
    A(C, n), A(sPoint2d, sCurve2d), iSGeometry = g / 2;
    var sLine2d, E, Q, iSConstraint = -6.283185307179586 / g;
    for (I = g - 1; - 1  ! ==   I; --I) - 1   == =  --iSGeometry  &&  (iSGeometry = g / 2 - 1), E = o(sLine2d = iSConstraint * I), Q = r(sLine2d), t[I] = C[iSGeometry] + E * sPoint2d[iSGeometry] - Q * sCurve2d[iSGeometry], e[I] = n[iSGeometry] + E * sCurve2d[iSGeometry] + Q * sPoint2d[iSGeometry]
}
}, numeric._ifftpow2 = function A(t, e) {

var g = t.length;
if (1  ! ==   g) {

    var I, iSGeometry, o = Math.cos,
    r = Math.sin,
    C = Array(g / 2),
    n = Array(g / 2),
    sPoint2d = Array(g / 2),
    sCurve2d = Array(g / 2);
    for (iSGeometry = g / 2, I = g - 1; - 1  ! ==   I; --I) sPoint2d[--iSGeometry] = t[I], sCurve2d[iSGeometry] = e[I], --I, C[iSGeometry] = t[I], n[iSGeometry] = e[I];
    A(C, n), A(sPoint2d, sCurve2d), iSGeometry = g / 2;
    var sLine2d, E, Q, iSConstraint = 6.283185307179586 / g;
    for (I = g - 1; - 1  ! ==   I; --I) - 1   == =  --iSGeometry  &&  (iSGeometry = g / 2 - 1), E = o(sLine2d = iSConstraint * I), Q = r(sLine2d), t[I] = C[iSGeometry] + E * sPoint2d[iSGeometry] - Q * sCurve2d[iSGeometry], e[I] = n[iSGeometry] + E * sCurve2d[iSGeometry] + Q * sPoint2d[iSGeometry]
}
}, numeric.ifftpow2 = function(A, t) {

numeric._ifftpow2(A, t), numeric.diveq(A, A.length), numeric.diveq(t, t.length)
}, numeric.convpow2 = function(A, t, e, g) {

var I, iSGeometry, o, r, C;
for (numeric.fftpow2(A, t), numeric.fftpow2(e, g), I = A.length - 1; - 1  ! ==   I; --I) iSGeometry = A[I], r = t[I], o = e[I], C = g[I], A[I] = iSGeometry * o - r * C, t[I] = iSGeometry * C + r * o;
numeric.ifftpow2(A, t)
}, numeric.sVertical.prototype.fft = function() {

var A, t, e = this.sEqualTo,
g = this.y,
I = e.length,
iSGeometry = Math.log,
o = iSGeometry(2),
r = Math.ceil(iSGeometry(2 * I - 1) / o),
C = Math.pow(2, r),
n = numeric.rep([C], 0),
sPoint2d = numeric.rep([C], 0),
sCurve2d = Math.cos,
sLine2d = Math.sin,
E = -3.141592653589793 / I,
Q = numeric.rep([C], 0),
iSConstraint = numeric.rep([C], 0);
for (Math.floor(I / 2), A = 0; A < I; A++) Q[A] = e[A];
if (void 0  ! ==   g)
for (A = 0; A < I; A++) iSConstraint[A] = g[A];
for (n[0] = 1, A = 1; A  <=  C / 2; A++) t = E * A * A, n[A] = sCurve2d(t), sPoint2d[A] = sLine2d(t), n[C - A] = sCurve2d(t), sPoint2d[C - A] = sLine2d(t);
var sEqual = new numeric.sVertical(Q, iSConstraint),
sPpd = new numeric.sVertical(n, sPoint2d);
return sEqual = sEqual.mul(sPpd), numeric.convpow2(sEqual.sEqualTo, sEqual.y, numeric.clone(sPpd.sEqualTo), numeric.neg(sPpd.y)), (sEqual = sEqual.mul(sPpd)).sEqualTo.length = I, sEqual.y.length = I, sEqual
}, numeric.sVertical.prototype.ifft = function() {

var A, t, e = this.sEqualTo,
g = this.y,
I = e.length,
iSGeometry = Math.log,
o = iSGeometry(2),
r = Math.ceil(iSGeometry(2 * I - 1) / o),
C = Math.pow(2, r),
n = numeric.rep([C], 0),
sPoint2d = numeric.rep([C], 0),
sCurve2d = Math.cos,
sLine2d = Math.sin,
E = 3.141592653589793 / I,
Q = numeric.rep([C], 0),
iSConstraint = numeric.rep([C], 0);
for (Math.floor(I / 2), A = 0; A < I; A++) Q[A] = e[A];
if (void 0  ! ==   g)
for (A = 0; A < I; A++) iSConstraint[A] = g[A];
for (n[0] = 1, A = 1; A  <=  C / 2; A++) t = E * A * A, n[A] = sCurve2d(t), sPoint2d[A] = sLine2d(t), n[C - A] = sCurve2d(t), sPoint2d[C - A] = sLine2d(t);
var sEqual = new numeric.sVertical(Q, iSConstraint),
sPpd = new numeric.sVertical(n, sPoint2d);
return sEqual = sEqual.mul(sPpd), numeric.convpow2(sEqual.sEqualTo, sEqual.y, numeric.clone(sPpd.sEqualTo), numeric.neg(sPpd.y)), (sEqual = sEqual.mul(sPpd)).sEqualTo.length = I, sEqual.y.length = I, sEqual.div(I)
}, numeric.gradient = function(A, t) {

var e = t.length,
g = A(t);
if (isNaN(g)) throw new Error("gradient: f(sEqualTo) is sCurve2d NaN!");
var I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d, E = Math.max,
Q = numeric.clone(t),
iSConstraint = Array(e),
sEqual = (numeric.div, numeric.sub, E = Math.max, .001),
sPpd = Math.abs,
u = Math.min,
D = 0;
for (I = 0; I < e; I++)
for (var d = E(1e-6 * g, 1e-8);;) {

    if (++D > 20) throw new Error("Numerical gradient fails");
    if (Q[I] = t[I] + d, iSGeometry = A(Q), Q[I] = t[I] - d, o = A(Q), Q[I] = t[I], isNaN(iSGeometry)  ||  isNaN(o)) d  /=  16;
    else {

        if (iSConstraint[I] = (iSGeometry - o) / (2 * d), r = t[I] - d, C = t[I], n = t[I] + d, sPoint2d = (iSGeometry - g) / d, sCurve2d = (g - o) / d, sLine2d = E(sPpd(iSConstraint[I]), sPpd(g), sPpd(iSGeometry), sPpd(o), sPpd(r), sPpd(C), sPpd(n), 1e-8), !(u(E(sPpd(sPoint2d - iSConstraint[I]), sPpd(sCurve2d - iSConstraint[I]), sPpd(sPoint2d - sCurve2d)) / sLine2d, d / sLine2d) > sEqual)) break;
        d  /=  16
    }
}
return iSConstraint
}, numeric.uncmin = function(A, t, e, g, I, iSGeometry, o) {

var r = numeric.gradient;
void 0   == =  o  &&  (o = {
}), void 0   == =  e  &&  (e = 1e-8), void 0   == =  g  &&  (g = function(t) {

return r(A, t)
}), void 0   == =  I  &&  (I = 1e3);
var C, n, sPoint2d = (t = numeric.clone(t)).length,
sCurve2d = A(t);
if (isNaN(sCurve2d)) throw new Error("uncmin: f(x0) is sCurve2d NaN!");
var sLine2d = Math.max,
E = numeric.norm2;
e = sLine2d(e, numeric.epsilon);
var Q, iSConstraint, sEqual, sPpd, u, D, d, f, p, sArc2d, M = o.Hinv  ||  numeric.identity(sPoint2d),
y = numeric.dot,
m = (numeric.inv, numeric.sub),
N = numeric.add,
S = numeric.tensor,
R = numeric.div,
G = numeric.mul,
_ = numeric.all,
sLLAngle = numeric.isFinite,
K = numeric.neg,
F = 0,
k = "";
for (iSConstraint = g(t); F < I;) {

    if ("function"  ==  typeof iSGeometry  &&  iSGeometry(F, t, sCurve2d, iSConstraint, M)) {

        k = "Callback returned true";
        break
    }
if (!_(sLLAngle(iSConstraint))) {

    k = "Gradient has Infinity or NaN";
    break
}
if (!_(sLLAngle(Q = K(y(M, iSConstraint))))) {

    k = "Search direction has Infinity or NaN";
    break
}
if ((sArc2d = E(Q)) < e) {

    k = "Newton step smaller than tol";
    break
}
for (p = 1, n = y(iSConstraint, Q), u = t; F < I  &&  !(p * sArc2d < e)  &&  (u = N(t, sPpd = G(Q, p)), (C = A(u)) - sCurve2d  >=  .1 * p * n  ||  isNaN(C));) p  *=  .5, ++F;
if (p * sArc2d < e) {

    k = "Line search step size smaller than tol";
    break
}
if (F   == =  I) {

    k = "maxit reached during line search";
    break
}
f = y(D = m(sEqual = g(u), iSConstraint), sPpd), d = y(M, D), M = m(N(M, G((f + y(D, d)) / (f * f), S(sPpd, sPpd))), R(N(S(d, sPpd), S(sPpd, d)), f)), t = u, sCurve2d = C, iSConstraint = sEqual, ++F
}
return {

    solution: t,
    f: sCurve2d,
    gradient: iSConstraint,
    invHessian: M,
    iterations: F,
    message: k
}
}, numeric.Dopri = function(A, t, e, g, I, iSGeometry, o) {

this.sEqualTo = A, this.y = t, this.f = e, this.ymid = g, this.iterations = I, this.events = o, this.message = iSGeometry
}, numeric.Dopri.prototype._at = function(A, t) {

function e(A) {

    return A * A
}
var g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d = this,
E = sLine2d.sEqualTo,
Q = sLine2d.y,
iSConstraint = sLine2d.f,
sEqual = sLine2d.ymid,
sPpd = (E.length, Math.floor, .5),
u = numeric.add,
D = numeric.mul,
d = numeric.sub;
return g = E[t], I = E[t + 1], o = Q[t], r = Q[t + 1], iSGeometry = g + sPpd * (I - g), C = sEqual[t], n = d(iSConstraint[t], D(o, 1 / (g - iSGeometry) + 2 / (g - I))), sPoint2d = d(iSConstraint[t + 1], D(r, 1 / (I - iSGeometry) + 2 / (I - g))), u(u(u(u(D(o, (sCurve2d = [e(A - I) * (A - iSGeometry) / e(g - I) / (g - iSGeometry), e(A - g) * e(A - I) / e(g - iSGeometry) / e(I - iSGeometry), e(A - g) * (A - iSGeometry) / e(I - g) / (I - iSGeometry), (A - g) * e(A - I) * (A - iSGeometry) / e(g - I) / (g - iSGeometry), (A - I) * e(A - g) * (A - iSGeometry) / e(g - I) / (I - iSGeometry)])[0]), D(C, sCurve2d[1])), D(r, sCurve2d[2])), D(n, sCurve2d[3])), D(sPoint2d, sCurve2d[4]))
}, numeric.Dopri.prototype.at = function(A) {

var t, e, g, I = Math.floor;
if ("number"  !=  typeof A) {

    var iSGeometry = A.length,
    o = Array(iSGeometry);
    for (t = iSGeometry - 1; - 1  ! ==   t; --t) o[t] = this.at(A[t]);
    return o
}
var r = this.sEqualTo;
for (t = 0, e = r.length - 1; e - t > 1;) r[g = I(.5 * (t + e))]  <=  A ? t = g : e = g;
return this._at(A, t)
}, numeric.dopri = function(A, t, e, g, I, iSGeometry, o) {

void 0   == =  I  &&  (I = 1e-6), void 0   == =  iSGeometry  &&  (iSGeometry = 1e3);
var r, C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint, sEqual, sPpd, u, D, d = [A],
f = [e],
p = [g(A, e)],
sArc2d = [],
M = [3 / 40, 9 / 40],
y = [44 / 45, -56 / 15, 32 / 9],
m = [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729],
N = [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656],
S = [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84],
R = [.10013431883002395, 0, .3918321794184259, -.02982460176594817, .05893268337240795, -.04497888809104361, 5618549.5 / 235043384],
G = [.2, .3, .8, 8 / 9, 1, 1],
_ = [-71 / 57600, 0, 71 / 16695, -71 / 1920, 17253 / 339200, -22 / 525, 1 / 40],
sLLAngle = 0,
K = (t - A) / 10,
F = 0,
k = numeric.add,
sPld = numeric.mul,
sEqualTo = (Math.max, Math.min),
sParallel = Math.abs,
sPerpendicular = numeric.norminf,
U = Math.pow,
sCoincidence = numeric.any,
sHorizontal = numeric.sLine3d,
sVertical = numeric.and,
sLock = (numeric.sub, new numeric.Dopri(d, f, p, sArc2d, -1, ""));
for ("function"  ==  typeof o  &&  (sPpd = o(A, e)); A < t  &&  F < iSGeometry;)
if (++F, A + K > t  &&  (K = t - A), r = g(A + G[0] * K, k(e, sPld(.2 * K, p[sLLAngle]))), C = g(A + G[1] * K, k(k(e, sPld(M[0] * K, p[sLLAngle])), sPld(M[1] * K, r))), n = g(A + G[2] * K, k(k(k(e, sPld(y[0] * K, p[sLLAngle])), sPld(y[1] * K, r)), sPld(y[2] * K, C))), sPoint2d = g(A + G[3] * K, k(k(k(k(e, sPld(m[0] * K, p[sLLAngle])), sPld(m[1] * K, r)), sPld(m[2] * K, C)), sPld(m[3] * K, n))), sCurve2d = g(A + G[4] * K, k(k(k(k(k(e, sPld(N[0] * K, p[sLLAngle])), sPld(N[1] * K, r)), sPld(N[2] * K, C)), sPld(N[3] * K, n)), sPld(N[4] * K, sPoint2d))), sLine2d = g(A + K, iSConstraint = k(k(k(k(k(e, sPld(p[sLLAngle], K * S[0])), sPld(C, K * S[2])), sPld(n, K * S[3])), sPld(sPoint2d, K * S[4])), sPld(sCurve2d, K * S[5]))), (sEqual = "number"  ==  typeof(E = k(k(k(k(k(sPld(p[sLLAngle], K * _[0]), sPld(C, K * _[2])), sPld(n, K * _[3])), sPld(sPoint2d, K * _[4])), sPld(sCurve2d, K * _[5])), sPld(sLine2d, K * _[6]))) ? sParallel(E) : sPerpendicular(E)) > I) {

    if (A + (K = .2 * K * U(I / sEqual, .25))   == =  A) {

        sLock.msg = "Step size became too small";
        break
    }
} else {

if (sArc2d[sLLAngle] = k(k(k(k(k(k(e, sPld(p[sLLAngle], K * R[0])), sPld(C, K * R[2])), sPld(n, K * R[3])), sPld(sPoint2d, K * R[4])), sPld(sCurve2d, K * R[5])), sPld(sLine2d, K * R[6])), d[++sLLAngle] = A + K, f[sLLAngle] = iSConstraint, p[sLLAngle] = sLine2d, "function"  ==  typeof o) {

    var sArcLineTangent, H, O = A,
    V = A + .5 * K;
    if (u = o(V, sArc2d[sLLAngle - 1]), sCoincidence(D = sVertical(sHorizontal(sPpd, 0), sHorizontal(0, u)))  ||  (O = V, sPpd = u, u = o(V = A + K, iSConstraint), D = sVertical(sHorizontal(sPpd, 0), sHorizontal(0, u))), sCoincidence(D)) {

        for (var z, X, W = 0, Z = 1, $ = 1;;) {

            if ("number"  ==  typeof sPpd) H = ($ * u * O - Z * sPpd * V) / ($ * u - Z * sPpd);
            else
            for (H = V, Q = sPpd.length - 1; - 1  ! ==   Q; --Q) sPpd[Q] < 0  &&  u[Q] > 0  &&  (H = sEqualTo(H, ($ * u[Q] * O - Z * sPpd[Q] * V) / ($ * u[Q] - Z * sPpd[Q])));
            if (H  <=  O  ||  H  >=  V) break;
            X = o(H, sArcLineTangent = sLock._at(H, sLLAngle - 1)), sCoincidence(z = sVertical(sHorizontal(sPpd, 0), sHorizontal(0, X))) ? (V = H, u = X, D = z, $ = 1, -1   == =  W ? Z  *=  .5 : Z = 1, W = -1) : (O = H, sPpd = X, Z = 1, 1   == =  W ? $  *=  .5 : $ = 1, W = 1)
        }
    return iSConstraint = sLock._at(.5 * (A + H), sLLAngle - 1), sLock.f[sLLAngle] = g(H, sArcLineTangent), sLock.sEqualTo[sLLAngle] = H, sLock.y[sLLAngle] = sArcLineTangent, sLock.ymid[sLLAngle - 1] = iSConstraint, sLock.events = D, sLock.iterations = F, sLock
}
}
A  +=  K, e = iSConstraint, sPpd = u, K = sEqualTo(.8 * K * U(I / sEqual, .25), 4 * K)
}
return sLock.iterations = F, sLock
}, numeric.LU = function(A, t) {

t = t  ||  !1;
var e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d = Math.abs,
sLine2d = A.length,
E = sLine2d - 1,
Q = new Array(sLine2d);
for (t  ||  (A = numeric.clone(A)), I = 0; I < sLine2d; ++I) {

    for (C = I, sPoint2d = sCurve2d((r = A[I])[I]), g = I + 1; g < sLine2d; ++g) sPoint2d < (iSGeometry = sCurve2d(A[g][I]))  &&  (sPoint2d = iSGeometry, C = g);
    for (Q[I] = C, C  !=  I  &&  (A[I] = A[C], A[C] = r, r = A[I]), o = r[I], e = I + 1; e < sLine2d; ++e) A[e][I]  /=  o;
    for (e = I + 1; e < sLine2d; ++e) {

        for (n = A[e], g = I + 1; g < E; ++g) n[g]  -=  n[I] * r[g], n[++g]  -=  n[I] * r[g];
        g   == =  E  &&  (n[g]  -=  n[I] * r[g])
    }
}
return {

    LU: A,
    sParallel: Q
}
}, numeric.LUsolve = function(A, t) {

var e, g, I, iSGeometry, o, r = A.LU,
C = r.length,
n = numeric.clone(t),
sPoint2d = A.sParallel;
for (e = C - 1; - 1  ! ==   e; --e) n[e] = t[e];
for (e = 0; e < C; ++e)
for (I = sPoint2d[e], sPoint2d[e]  ! ==   e  &&  (o = n[e], n[e] = n[I], n[I] = o), iSGeometry = r[e], g = 0; g < e; ++g) n[e]  -=  n[g] * iSGeometry[g];
for (e = C - 1; e  >=  0; --e) {

    for (iSGeometry = r[e], g = e + 1; g < C; ++g) n[e]  -=  n[g] * iSGeometry[g];
    n[e]  /=  iSGeometry[e]
}
return n
}, numeric.solve = function(A, t, e) {

return numeric.LUsolve(numeric.LU(A, e), t)
}, numeric.echelonize = function(A) {

var t, e, g, I, iSGeometry, o, r, C, n = numeric.dim(A),
sPoint2d = n[0],
sCurve2d = n[1],
sLine2d = numeric.identity(sPoint2d),
E = Array(sPoint2d),
Q = Math.abs,
iSConstraint = numeric.diveq;
for (A = numeric.clone(A), t = 0; t < sPoint2d; ++t) {

    for (g = 0, iSGeometry = A[t], o = sLine2d[t], e = 1; e < sCurve2d; ++e) Q(iSGeometry[g]) < Q(iSGeometry[e])  &&  (g = e);
    for (E[t] = g, iSConstraint(o, iSGeometry[g]), iSConstraint(iSGeometry, iSGeometry[g]), e = 0; e < sPoint2d; ++e)
    if (e  ! ==   t) {

        for (C = (r = A[e])[g], I = sCurve2d - 1; - 1  ! ==   I; --I) r[I]  -=  iSGeometry[I] * C;
        for (r = sLine2d[e], I = sPoint2d - 1; - 1  ! ==   I; --I) r[I]  -=  o[I] * C
    }
}
return {

    I: sLine2d,
    A,
    sParallel: E
}
}, numeric.__solveLP = function(A, t, e, g, I, iSGeometry, o) {

var r, C, n, sPoint2d, sCurve2d = numeric.sum,
sLine2d = (numeric.log, numeric.mul),
E = numeric.sub,
Q = numeric.dot,
iSConstraint = numeric.div,
sEqual = numeric.add,
sPpd = A.length,
u = e.length,
D = !1,
d = 1,
f = (numeric.transpose(t), numeric.svd, numeric.transpose),
p = (numeric.leq, Math.sqrt),
sArc2d = Math.abs,
M = (numeric.muleq, numeric.norminf, numeric.any, Math.min),
y = numeric.all,
m = numeric.gt,
N = Array(sPpd),
S = Array(u),
R = (numeric.rep([u], 1), numeric.solve),
G = E(e, Q(t, iSGeometry)),
_ = Q(A, A);
for (n = 0; n < I; ++n) {

    var sLLAngle, K;
    for (sLLAngle = u - 1; - 1  ! ==   sLLAngle; --sLLAngle) S[sLLAngle] = iSConstraint(t[sLLAngle], G[sLLAngle]);
    var F = f(S);
    for (sLLAngle = sPpd - 1; - 1  ! ==   sLLAngle; --sLLAngle) N[sLLAngle] = sCurve2d(F[sLLAngle]);
    d = .25 * sArc2d(_ / Q(A, N));
    var k = 100 * p(_ / Q(N, N));
    for ((!isFinite(d)  ||  d > k)  &&  (d = k), sPoint2d = sEqual(A, sLine2d(d, N)), C = Q(F, S), sLLAngle = sPpd - 1; - 1  ! ==   sLLAngle; --sLLAngle) C[sLLAngle][sLLAngle]  +=  1;
    K = R(C, iSConstraint(sPoint2d, d), !0);
    var sPld = iSConstraint(G, Q(t, K)),
    sEqualTo = 1;
    for (sLLAngle = u - 1; - 1  ! ==   sLLAngle; --sLLAngle) sPld[sLLAngle] < 0  &&  (sEqualTo = M(sEqualTo, -.999 * sPld[sLLAngle]));
    if (r = E(iSGeometry, sLine2d(K, sEqualTo)), !y(m(G = E(e, Q(t, r)), 0))) return {

        solution: iSGeometry,
        message: "",
        iterations: n
    };
if (iSGeometry = r, d < g) return {

    solution: r,
    message: "",
    iterations: n
};
if (o) {

    var sParallel = Q(A, sPoint2d),
    sPerpendicular = Q(t, sPoint2d);
    for (D = !0, sLLAngle = u - 1; - 1  ! ==   sLLAngle; --sLLAngle)
    if (sParallel * sPerpendicular[sLLAngle] < 0) {

        D = !1;
        break
    }
} else D = !(iSGeometry[sPpd - 1]  >=  0);
if (D) return {

    solution: r,
    message: "Unbounded",
    iterations: n
}
}
return {

    solution: iSGeometry,
    message: "maximum iteration count exceeded",
    iterations: n
}
}, numeric._solveLP = function(A, t, e, g, I) {

var iSGeometry = A.length,
o = e.length,
r = (numeric.sum, numeric.log, numeric.mul, numeric.sub),
C = numeric.dot,
n = (numeric.div, numeric.add, numeric.rep([iSGeometry], 0).concat([1])),
sPoint2d = numeric.rep([o, 1], -1),
sCurve2d = numeric.blockMatrix([
    [t, sPoint2d]
]),
sLine2d = e,
E = numeric.rep([iSGeometry], 0).concat(Math.max(0, numeric.sup(numeric.neg(e))) + 1),
Q = numeric.__solveLP(n, sCurve2d, sLine2d, g, I, E, !1),
iSConstraint = numeric.clone(Q.solution);
if (iSConstraint.length = iSGeometry, numeric.inf(r(e, C(t, iSConstraint))) < 0) return {

    solution: NaN,
    message: "Infeasible",
    iterations: Q.iterations
};
var sEqual = numeric.__solveLP(A, t, e, g, I - Q.iterations, iSConstraint, !0);
return sEqual.iterations  +=  Q.iterations, sEqual
}, numeric.solveLP = function(A, t, e, g, I, iSGeometry, o) {

if (void 0   == =  o  &&  (o = 1e3), void 0   == =  iSGeometry  &&  (iSGeometry = numeric.epsilon), void 0   == =  g) return numeric._solveLP(A, t, e, iSGeometry, o);
var r, C = g.length,
n = g[0].length,
sPoint2d = t.length,
sCurve2d = numeric.echelonize(g),
sLine2d = numeric.rep([n], 0),
E = sCurve2d.sParallel,
Q = [];
for (r = E.length - 1; - 1  ! ==   r; --r) sLine2d[E[r]] = 1;
for (r = n - 1; - 1  ! ==   r; --r) 0   == =  sLine2d[r]  &&  Q.push(r);
var iSConstraint = numeric.getRange,
sEqual = numeric.linspace(0, C - 1),
sPpd = numeric.linspace(0, sPoint2d - 1),
u = iSConstraint(g, sEqual, Q),
D = iSConstraint(t, sPpd, E),
d = iSConstraint(t, sPpd, Q),
f = numeric.dot,
p = numeric.sub,
sArc2d = f(D, sCurve2d.I),
M = p(d, f(sArc2d, u)),
y = p(e, f(sArc2d, I)),
m = Array(E.length),
N = Array(Q.length);
for (r = E.length - 1; - 1  ! ==   r; --r) m[r] = A[E[r]];
for (r = Q.length - 1; - 1  ! ==   r; --r) N[r] = A[Q[r]];
var S = p(N, f(m, f(sCurve2d.I, u))),
R = numeric._solveLP(S, M, y, iSGeometry, o),
G = R.solution;
if (G  !=  G) return R;
var _ = f(sCurve2d.I, p(I, f(u, G))),
sLLAngle = Array(A.length);
for (r = E.length - 1; - 1  ! ==   r; --r) sLLAngle[E[r]] = _[r];
for (r = Q.length - 1; - 1  ! ==   r; --r) sLLAngle[Q[r]] = G[r];
return {

    solution: sLLAngle,
    message: R.message,
    iterations: R.iterations
}
}, numeric.MPStoLP = function(A) {

A instanceof String  &&  A.split("\n");
var t, e, g, I, iSGeometry = 0,
o = ["Initial state", "NAME", "ROWS", "COLUMNS", "RHS", "BOUNDS", "ENDATA"],
r = A.length,
C = 0,
n = {
},
sPoint2d = [],
sCurve2d = 0,
sLine2d = {
},
E = 0,
Q = [],
iSConstraint = [],
sEqual = [];

function sPpd(e) {

    throw new Error("MPStoLP: " + e + "\nLine " + t + ": " + A[t] + "\nCurrent state: " + o[iSGeometry] + "\n")
}
for (t = 0; t < r; ++t) {

    var u = (g = A[t]).match(/\S*/g),
    D = [];
    for (e = 0; e < u.length; ++e) ""  ! ==   u[e]  &&  D.push(u[e]);
    if (0  ! ==   D.length) {

        for (e = 0; e < o.length  &&  g.substr(0, o[e].length)  ! ==   o[e]; ++e);
        if (e < o.length) {

            if (iSGeometry = e, 1   == =  e  &&  (I = D[1]), 6   == =  e) return {

                name: I,
                iSConstraint: Q,
                A: numeric.transpose(iSConstraint),
                sCoincidence: sEqual,
                rows: n,
                vars: sLine2d
            }
    } else switch (iSGeometry) {

    case 0:
    case 1:
    sPpd("Unexpected line");
    case 2:
    switch (D[0]) {

        case "N":
        0   == =  C ? C = D[1] : sPpd("Two or more N rows");
        break;
        case "sPerpendicular":
        n[D[1]] = sCurve2d, sPoint2d[sCurve2d] = 1, sEqual[sCurve2d] = 0, ++sCurve2d;
        break;
        case "G":
        n[D[1]] = sCurve2d, sPoint2d[sCurve2d] = -1, sEqual[sCurve2d] = 0, ++sCurve2d;
        break;
        case "E":
        n[D[1]] = sCurve2d, sPoint2d[sCurve2d] = 0, sEqual[sCurve2d] = 0, ++sCurve2d;
        break;
        default:
        sPpd("Parse error " + numeric.prettyPrint(D))
    }
break;
case 3:
sLine2d.hasOwnProperty(D[0])  ||  (sLine2d[D[0]] = E, Q[E] = 0, iSConstraint[E] = numeric.rep([sCurve2d], 0), ++E);
var d = sLine2d[D[0]];
for (e = 1; e < D.length; e  +=  2)
if (D[e]  ! ==   C) {

    var f = n[D[e]];
    iSConstraint[d][f] = (sPoint2d[f] < 0 ? -1 : 1) * parseFloat(D[e + 1])
} else Q[d] = parseFloat(D[e + 1]);
break;
case 4:
for (e = 1; e < D.length; e  +=  2) sEqual[n[D[e]]] = (sPoint2d[n[D[e]]] < 0 ? -1 : 1) * parseFloat(D[e + 1]);
break;
case 5:
break;
case 6:
sPpd("Internal error")
}
}
}
sPpd("Reached end of file without ENDATA")
}, numeric.seedrandom = {

pow: Math.pow,
random: Math.random
},
function(A, t, e, g, I, iSGeometry, o) {

    function r(A) {

        var t, g, I = this,
        iSGeometry = A.length,
        o = 0,
        r = I.iSGeometry = I.sLock = I.m = 0;
        for (I.S = [], I.iSConstraint = [], iSGeometry  ||  (A = [iSGeometry++]); o < e;) I.S[o] = o++;
        for (o = 0; o < e; o++) r = sPoint2d(r + (t = I.S[o]) + A[o % iSGeometry]), g = I.S[r], I.S[o] = g, I.S[r] = t;
        I.g = function(A) {

            var t = I.S,
            g = sPoint2d(I.iSGeometry + 1),
            iSGeometry = t[g],
            o = sPoint2d(I.sLock + iSGeometry),
            r = t[o];
            t[g] = r, t[o] = iSGeometry;
            for (var C = t[sPoint2d(iSGeometry + r)]; --A;) g = sPoint2d(g + 1), r = t[o = sPoint2d(o + (iSGeometry = t[g]))], t[g] = r, t[o] = iSGeometry, C = C * e + t[sPoint2d(iSGeometry + r)];
            return I.iSGeometry = g, I.sLock = o, C
        }, I.g(e)
}

function C(A, t, e, g, I) {

    if (e = [], I = typeof A, t  &&  "object"  ==  I)
    for (g in A)
    if (g.indexOf("S") < 5) try {

        e.push(C(A[g], t - 1))
    } catch (A) {
}
return e.length ? e : A + ("string"  !=  I ? "\0" : "")
}

function n(A, t, e, g) {

    for (A  +=  "", e = 0, g = 0; g < A.length; g++) t[sPoint2d(g)] = sPoint2d((e ^= 19 * t[sPoint2d(g)]) + A.charCodeAt(g));
    for (g in A = "", t) A  +=  String.fromCharCode(t[g]);
    return A
}

function sPoint2d(A) {

    return A & e - 1
}
t.seedrandom = function(g, sPoint2d) {

    var sCurve2d, sLine2d = [];
    return g = n(C(sPoint2d ? [g, A] : arguments.length ? g : [(new Date).getTime(), A, window], 3), sLine2d), n((sCurve2d = new r(sLine2d)).S, A), t.random = function() {

        for (var A = sCurve2d.g(6), t = o, g = 0; A < I;) A = (A + g) * e, t  *=  e, g = sCurve2d.g(1);
        for (; A  >=  iSGeometry;) A  /=  2, t  /=  2, g >> >=  1;
        return (A + g) / t
    }, g
}, o = t.pow(e, 6), I = t.pow(2, I), iSGeometry = 2 * I, n(t.random(), A)
}([], numeric.seedrandom, 256, 0, 52),
function(A) {

    function t(A) {

        if ("object"  !=  typeof A) return A;
        var e, g = [],
        I = A.length;
        for (e = 0; e < I; e++) g[e + 1] = t(A[e]);
        return g
    }

function e(A) {

    if ("object"  !=  typeof A) return A;
    var t, g = [],
    I = A.length;
    for (t = 1; t < I; t++) g[t - 1] = e(A[t]);
    return g
}

function g(A, t, e, g, I, iSGeometry, o, r, C, n, sPoint2d, sCurve2d, sLine2d, E, Q, iSConstraint) {

    var sEqual, sPpd, u, D, d, f, p, sArc2d, M, y, m, N, S, R, G, _, sLLAngle, K, F, k, sPld, sEqualTo, sParallel, sPerpendicular, U, sCoincidence, sHorizontal;
    S = Math.min(g, n), u = 2 * g + S * (S + 5) / 2 + 2 * n + 1, sPerpendicular = 1e-60;
    do {

        U = 1 + .1 * (sPerpendicular  +=  sPerpendicular), sCoincidence = 1 + .2 * sPerpendicular
    } while (U  <=  1  ||  sCoincidence  <=  1);
for (sEqual = 1; sEqual  <=  g; sEqual  +=  1) Q[sEqual] = t[sEqual];
for (sEqual = g + 1; sEqual  <=  u; sEqual  +=  1) Q[sEqual] = 0;
for (sEqual = 1; sEqual  <=  n; sEqual  +=  1) sCurve2d[sEqual] = 0;
if (d = [], 0   == =  iSConstraint[1]) {

    if (function(A, t, e, g) {

        var I, iSGeometry, o, r, C, n;
        for (iSGeometry = 1; iSGeometry  <=  e; iSGeometry  +=  1) {

            if (g[1] = iSGeometry, n = 0, (o = iSGeometry - 1) < 1) {

                if ((n = A[iSGeometry][iSGeometry] - n)  <=  0) break;
                A[iSGeometry][iSGeometry] = Math.sqrt(n)
            } else {

            for (r = 1; r  <=  o; r  +=  1) {

                for (C = A[r][iSGeometry], I = 1; I < r; I  +=  1) C  -=  A[I][iSGeometry] * A[I][r];
                C  /=  A[r][r], A[r][iSGeometry] = C, n  +=  C * C
            }
        if ((n = A[iSGeometry][iSGeometry] - n)  <=  0) break;
        A[iSGeometry][iSGeometry] = Math.sqrt(n)
    }
g[1] = 0
}
}(A, 0, g, d), 0  ! ==   d[1]) return void(iSConstraint[1] = 2);
(function(A, t, e, g) {

    var I, iSGeometry, o, r;
    for (iSGeometry = 1; iSGeometry  <=  e; iSGeometry  +=  1) {

        for (r = 0, I = 1; I < iSGeometry; I  +=  1) r  +=  A[I][iSGeometry] * g[I];
        g[iSGeometry] = (g[iSGeometry] - r) / A[iSGeometry][iSGeometry]
    }
for (o = 1; o  <=  e; o  +=  1)
for (g[iSGeometry = e + 1 - o] = g[iSGeometry] / A[iSGeometry][iSGeometry], r = -g[iSGeometry], I = 1; I < iSGeometry; I  +=  1) g[I] = g[I] + r * A[I][iSGeometry]
})(A, 0, g, t),
function(A, t, e) {

    var g, I, iSGeometry, o, r;
    for (iSGeometry = 1; iSGeometry  <=  e; iSGeometry  +=  1) {

        for (A[iSGeometry][iSGeometry] = 1 / A[iSGeometry][iSGeometry], r = -A[iSGeometry][iSGeometry], g = 1; g < iSGeometry; g  +=  1) A[g][iSGeometry] = r * A[g][iSGeometry];
        if (e < (o = iSGeometry + 1)) break;
        for (I = o; I  <=  e; I  +=  1)
        for (r = A[iSGeometry][I], A[iSGeometry][I] = 0, g = 1; g  <=  iSGeometry; g  +=  1) A[g][I] = A[g][I] + r * A[g][iSGeometry]
    }
}(A, 0, g)
} else {

for (sPpd = 1; sPpd  <=  g; sPpd  +=  1)
for (I[sPpd] = 0, sEqual = 1; sEqual  <=  sPpd; sEqual  +=  1) I[sPpd] = I[sPpd] + A[sEqual][sPpd] * t[sEqual];
for (sPpd = 1; sPpd  <=  g; sPpd  +=  1)
for (t[sPpd] = 0, sEqual = sPpd; sEqual  <=  g; sEqual  +=  1) t[sPpd] = t[sPpd] + A[sPpd][sEqual] * I[sEqual]
}
for (iSGeometry[1] = 0, sPpd = 1; sPpd  <=  g; sPpd  +=  1)
for (I[sPpd] = t[sPpd], iSGeometry[1] = iSGeometry[1] + Q[sPpd] * I[sPpd], Q[sPpd] = 0, sEqual = sPpd + 1; sEqual  <=  g; sEqual  +=  1) A[sEqual][sPpd] = 0;
for (iSGeometry[1] = -iSGeometry[1] / 2, iSConstraint[1] = 0, R = (y = (M = (m = (sArc2d = (p = g) + g) + S) + S + 1) + S * (S + 1) / 2) + n, sEqual = 1; sEqual  <=  n; sEqual  +=  1) {

    for (_ = 0, sPpd = 1; sPpd  <=  g; sPpd  +=  1) _  +=  o[sPpd][sEqual] * o[sPpd][sEqual];
    Q[R + sEqual] = Math.sqrt(_)
}

function sVertical() {

    for (E[1] = E[1] + 1, u = y, sEqual = 1; sEqual  <=  n; sEqual  +=  1) {

        for (u  +=  1, _ = -r[sEqual], sPpd = 1; sPpd  <=  g; sPpd  +=  1) _  +=  o[sPpd][sEqual] * I[sPpd];
        if (Math.abs(_) < sPerpendicular  &&  (_ = 0), sEqual > sPoint2d) Q[u] = _;
        else if (Q[u] = -Math.abs(_), _ > 0) {

            for (sPpd = 1; sPpd  <=  g; sPpd  +=  1) o[sPpd][sEqual] = -o[sPpd][sEqual];
            r[sEqual] = -r[sEqual]
        }
}
for (sEqual = 1; sEqual  <=  sLine2d; sEqual  +=  1) Q[y + sCurve2d[sEqual]] = 0;
for (N = 0, G = 0, sEqual = 1; sEqual  <=  n; sEqual  +=  1) Q[y + sEqual] < G * Q[R + sEqual]  &&  (N = sEqual, G = Q[y + sEqual] / Q[R + sEqual]);
return 0   == =  N ? 999 : 0
}

function sLock() {

    for (sEqual = 1; sEqual  <=  g; sEqual  +=  1) {

        for (_ = 0, sPpd = 1; sPpd  <=  g; sPpd  +=  1) _  +=  A[sPpd][sEqual] * o[sPpd][N];
        Q[sEqual] = _
    }
for (D = p, sEqual = 1; sEqual  <=  g; sEqual  +=  1) Q[D + sEqual] = 0;
for (sPpd = sLine2d + 1; sPpd  <=  g; sPpd  +=  1)
for (sEqual = 1; sEqual  <=  g; sEqual  +=  1) Q[D + sEqual] = Q[D + sEqual] + A[sEqual][sPpd] * Q[sPpd];
for (sEqualTo = !0, sEqual = sLine2d; sEqual  >=  1; sEqual  -=  1) {

    for (_ = Q[sEqual], D = (u = M + sEqual * (sEqual + 3) / 2) - sEqual, sPpd = sEqual + 1; sPpd  <=  sLine2d; sPpd  +=  1) _  -=  Q[u] * Q[sArc2d + sPpd], u  +=  sPpd;
    if (_  /=  Q[D], Q[sArc2d + sEqual] = _, sCurve2d[sEqual] < sPoint2d) break;
    if (_ < 0) break;
    sEqualTo = !1, f = sEqual
}
if (!sEqualTo)
for (sLLAngle = Q[m + f] / Q[sArc2d + f], sEqual = 1; sEqual  <=  sLine2d  &&  !(sCurve2d[sEqual] < sPoint2d)  &&  !(Q[sArc2d + sEqual] < 0); sEqual  +=  1)(G = Q[m + sEqual] / Q[sArc2d + sEqual]) < sLLAngle  &&  (sLLAngle = G, f = sEqual);
for (_ = 0, sEqual = p + 1; sEqual  <=  p + g; sEqual  +=  1) _  +=  Q[sEqual] * Q[sEqual];
if (Math.abs(_)  <=  sPerpendicular) {

    if (sEqualTo) return iSConstraint[1] = 1, 999;
    for (sEqual = 1; sEqual  <=  sLine2d; sEqual  +=  1) Q[m + sEqual] = Q[m + sEqual] - sLLAngle * Q[sArc2d + sEqual];
    return Q[m + sLine2d + 1] = Q[m + sLine2d + 1] + sLLAngle, 700
}
for (_ = 0, sEqual = 1; sEqual  <=  g; sEqual  +=  1) _  +=  Q[p + sEqual] * o[sEqual][N];
for (K = -Q[y + N] / _, sParallel = !0, sEqualTo  ||  sLLAngle < K  &&  (K = sLLAngle, sParallel = !1), sEqual = 1; sEqual  <=  g; sEqual  +=  1) I[sEqual] = I[sEqual] + K * Q[p + sEqual], Math.abs(I[sEqual]) < sPerpendicular  &&  (I[sEqual] = 0);
for (iSGeometry[1] = iSGeometry[1] + K * _ * (K / 2 + Q[m + sLine2d + 1]), sEqual = 1; sEqual  <=  sLine2d; sEqual  +=  1) Q[m + sEqual] = Q[m + sEqual] - K * Q[sArc2d + sEqual];
if (Q[m + sLine2d + 1] = Q[m + sLine2d + 1] + K, !sParallel) {

    for (_ = -r[N], sPpd = 1; sPpd  <=  g; sPpd  +=  1) _  +=  I[sPpd] * o[sPpd][N];
    if (N > sPoint2d) Q[y + N] = _;
    else if (Q[y + N] = -Math.abs(_), _ > 0) {

        for (sPpd = 1; sPpd  <=  g; sPpd  +=  1) o[sPpd][N] = -o[sPpd][N];
        r[N] = -r[N]
    }
return 700
}
for (sCurve2d[sLine2d  +=  1] = N, u = M + (sLine2d - 1) * sLine2d / 2 + 1, sEqual = 1; sEqual  <=  sLine2d - 1; sEqual  +=  1) Q[u] = Q[sEqual], u  +=  1;
if (sLine2d   == =  g) Q[u] = Q[g];
else {

    for (sEqual = g; sEqual  >=  sLine2d + 1  &&  0  ! ==   Q[sEqual]  &&  (F = Math.max(Math.abs(Q[sEqual - 1]), Math.abs(Q[sEqual])), k = Math.min(Math.abs(Q[sEqual - 1]), Math.abs(Q[sEqual])), G = Q[sEqual - 1]  >=  0 ? Math.abs(F * Math.sqrt(1 + k * k / (F * F))) : -Math.abs(F * Math.sqrt(1 + k * k / (F * F))), F = Q[sEqual - 1] / G, k = Q[sEqual] / G, 1  ! ==   F); sEqual  -=  1)
    if (0   == =  F)
    for (Q[sEqual - 1] = k * G, sPpd = 1; sPpd  <=  g; sPpd  +=  1) G = A[sPpd][sEqual - 1], A[sPpd][sEqual - 1] = A[sPpd][sEqual], A[sPpd][sEqual] = G;
    else
    for (Q[sEqual - 1] = G, sPld = k / (1 + F), sPpd = 1; sPpd  <=  g; sPpd  +=  1) G = F * A[sPpd][sEqual - 1] + k * A[sPpd][sEqual], A[sPpd][sEqual] = sPld * (A[sPpd][sEqual - 1] + G) - A[sPpd][sEqual], A[sPpd][sEqual - 1] = G;
    Q[u] = Q[sLine2d]
}
return 0
}

function sArcLineTangent() {

    if (0   == =  Q[D = (u = M + f * (f + 1) / 2 + 1) + f]) return 798;
    if (F = Math.max(Math.abs(Q[D - 1]), Math.abs(Q[D])), k = Math.min(Math.abs(Q[D - 1]), Math.abs(Q[D])), G = Q[D - 1]  >=  0 ? Math.abs(F * Math.sqrt(1 + k * k / (F * F))) : -Math.abs(F * Math.sqrt(1 + k * k / (F * F))), F = Q[D - 1] / G, k = Q[D] / G, 1   == =  F) return 798;
    if (0   == =  F) {

        for (sEqual = f + 1; sEqual  <=  sLine2d; sEqual  +=  1) G = Q[D - 1], Q[D - 1] = Q[D], Q[D] = G, D  +=  sEqual;
        for (sEqual = 1; sEqual  <=  g; sEqual  +=  1) G = A[sEqual][f], A[sEqual][f] = A[sEqual][f + 1], A[sEqual][f + 1] = G
    } else {

    for (sPld = k / (1 + F), sEqual = f + 1; sEqual  <=  sLine2d; sEqual  +=  1) G = F * Q[D - 1] + k * Q[D], Q[D] = sPld * (Q[D - 1] + G) - Q[D], Q[D - 1] = G, D  +=  sEqual;
    for (sEqual = 1; sEqual  <=  g; sEqual  +=  1) G = F * A[sEqual][f] + k * A[sEqual][f + 1], A[sEqual][f + 1] = sPld * (A[sEqual][f] + G) - A[sEqual][f + 1], A[sEqual][f] = G
}
return 0
}

function H() {

    for (D = u - f, sEqual = 1; sEqual  <=  f; sEqual  +=  1) Q[D] = Q[u], u  +=  1, D  +=  1;
    return Q[m + f] = Q[m + f + 1], sCurve2d[f] = sCurve2d[f + 1], (f  +=  1) < sLine2d ? 797 : 0
}

function O() {

    return Q[m + sLine2d] = Q[m + sLine2d + 1], Q[m + sLine2d + 1] = 0, sCurve2d[sLine2d] = 0, sLine2d  -=  1, E[2] = E[2] + 1, 0
}
for (sLine2d = 0, E[1] = 0, E[2] = 0, sHorizontal = 0;;) {

    if (999   == =  (sHorizontal = sVertical())) return;
    for (; 0  ! ==   (sHorizontal = sLock());) {

        if (999   == =  sHorizontal) return;
        if (700   == =  sHorizontal)
        if (f   == =  sLine2d) O();
        else {

            for (; sArcLineTangent(), 797   == =  (sHorizontal = H()););
            O()
        }
}
}
}
A.solveQP = function(A, I, iSGeometry, o, r, C) {

    A = t(A), I = t(I), iSGeometry = t(iSGeometry);
    var n, sPoint2d, sCurve2d, sLine2d, E, Q = [],
    iSConstraint = [],
    sEqual = [],
    sPpd = [],
    u = [];
    if (r = r  ||  0, C = C ? t(C) : [void 0, 0], o = o ? t(o) : [], sPoint2d = A.length - 1, sCurve2d = iSGeometry[1].length - 1, !o)
    for (n = 1; n  <=  sCurve2d; n  +=  1) o[n] = 0;
    for (n = 1; n  <=  sCurve2d; n  +=  1) iSConstraint[n] = 0;
    for (0, sLine2d = Math.min(sPoint2d, sCurve2d), n = 1; n  <=  sPoint2d; n  +=  1) sEqual[n] = 0;
    for (Q[1] = 0, n = 1; n  <=  2 * sPoint2d + sLine2d * (sLine2d + 5) / 2 + 2 * sCurve2d + 1; n  +=  1) sPpd[n] = 0;
    for (n = 1; n  <=  2; n  +=  1) u[n] = 0;
    return g(A, I, 0, sPoint2d, sEqual, Q, iSGeometry, o, 0, sCurve2d, r, iSConstraint, 0, u, sPpd, C), E = "", 1   == =  C[1]  &&  (E = "constraints are inconsistent, no solution!"), 2   == =  C[1]  &&  (E = "matrix D in quadratic function is not positive definite!"), {

        solution: e(sEqual),
        value: e(Q),
        unconstrained_solution: e(I),
        iterations: e(u),
        iact: e(iSConstraint),
        message: E
    }
}
}(numeric), numeric.svd = function(A) {

var t, e = numeric.epsilon,
g = 1e-64 / e,
I = 0,
iSGeometry = 0,
o = 0,
r = 0,
C = 0,
n = numeric.clone(A),
sPoint2d = n.length,
sCurve2d = n[0].length;
if (sPoint2d < sCurve2d) throw "Need more rows than columns";
var sLine2d = new Array(sCurve2d),
E = new Array(sCurve2d);
for (iSGeometry = 0; iSGeometry < sCurve2d; iSGeometry++) sLine2d[iSGeometry] = E[iSGeometry] = 0;
var Q = numeric.rep([sCurve2d, sCurve2d], 0);

function iSConstraint(A, t) {

    return (A = Math.abs(A)) > (t = Math.abs(t)) ? A * Math.sqrt(1 + t * t / A / A) : 0  ==  t ? A : t * Math.sqrt(1 + A * A / t / t)
}
var sEqual = 0,
sPpd = 0,
u = 0,
D = 0,
d = 0,
f = 0,
p = 0;
for (iSGeometry = 0; iSGeometry < sCurve2d; iSGeometry++) {

    for (sLine2d[iSGeometry] = sPpd, p = 0, C = iSGeometry + 1, o = iSGeometry; o < sPoint2d; o++) p  +=  n[o][iSGeometry] * n[o][iSGeometry];
    if (p  <=  g) sPpd = 0;
    else
    for (sEqual = n[iSGeometry][iSGeometry], sPpd = Math.sqrt(p), sEqual  >=  0  &&  (sPpd = -sPpd), u = sEqual * sPpd - p, n[iSGeometry][iSGeometry] = sEqual - sPpd, o = C; o < sCurve2d; o++) {

        for (p = 0, r = iSGeometry; r < sPoint2d; r++) p  +=  n[r][iSGeometry] * n[r][o];
        for (sEqual = p / u, r = iSGeometry; r < sPoint2d; r++) n[r][o]  +=  sEqual * n[r][iSGeometry]
    }
for (E[iSGeometry] = sPpd, p = 0, o = C; o < sCurve2d; o++) p  +=  n[iSGeometry][o] * n[iSGeometry][o];
if (p  <=  g) sPpd = 0;
else {

    for (sEqual = n[iSGeometry][iSGeometry + 1], sPpd = Math.sqrt(p), sEqual  >=  0  &&  (sPpd = -sPpd), u = sEqual * sPpd - p, n[iSGeometry][iSGeometry + 1] = sEqual - sPpd, o = C; o < sCurve2d; o++) sLine2d[o] = n[iSGeometry][o] / u;
    for (o = C; o < sPoint2d; o++) {

        for (p = 0, r = C; r < sCurve2d; r++) p  +=  n[o][r] * n[iSGeometry][r];
        for (r = C; r < sCurve2d; r++) n[o][r]  +=  p * sLine2d[r]
    }
}(d = Math.abs(E[iSGeometry]) + Math.abs(sLine2d[iSGeometry])) > D  &&  (D = d)
}
for (iSGeometry = sCurve2d - 1; - 1  !=  iSGeometry; iSGeometry  +=  -1) {

    if (0  !=  sPpd) {

        for (u = sPpd * n[iSGeometry][iSGeometry + 1], o = C; o < sCurve2d; o++) Q[o][iSGeometry] = n[iSGeometry][o] / u;
        for (o = C; o < sCurve2d; o++) {

            for (p = 0, r = C; r < sCurve2d; r++) p  +=  n[iSGeometry][r] * Q[r][o];
            for (r = C; r < sCurve2d; r++) Q[r][o]  +=  p * Q[r][iSGeometry]
        }
}
for (o = C; o < sCurve2d; o++) Q[iSGeometry][o] = 0, Q[o][iSGeometry] = 0;
Q[iSGeometry][iSGeometry] = 1, sPpd = sLine2d[iSGeometry], C = iSGeometry
}
for (iSGeometry = sCurve2d - 1; - 1  !=  iSGeometry; iSGeometry  +=  -1) {

    for (C = iSGeometry + 1, sPpd = E[iSGeometry], o = C; o < sCurve2d; o++) n[iSGeometry][o] = 0;
    if (0  !=  sPpd) {

        for (u = n[iSGeometry][iSGeometry] * sPpd, o = C; o < sCurve2d; o++) {

            for (p = 0, r = C; r < sPoint2d; r++) p  +=  n[r][iSGeometry] * n[r][o];
            for (sEqual = p / u, r = iSGeometry; r < sPoint2d; r++) n[r][o]  +=  sEqual * n[r][iSGeometry]
        }
    for (o = iSGeometry; o < sPoint2d; o++) n[o][iSGeometry] = n[o][iSGeometry] / sPpd
} else
for (o = iSGeometry; o < sPoint2d; o++) n[o][iSGeometry] = 0;
n[iSGeometry][iSGeometry]  +=  1
}
for (e  *=  D, r = sCurve2d - 1; - 1  !=  r; r  +=  -1)
for (var sArc2d = 0; sArc2d < 50; sArc2d++) {

    var M = !1;
    for (C = r; - 1  !=  C; C  +=  -1) {

        if (Math.abs(sLine2d[C])  <=  e) {

            M = !0;
            break
        }
    if (Math.abs(E[C - 1])  <=  e) break
}
if (!M) {

    I = 0, p = 1;
    var y = C - 1;
    for (iSGeometry = C; iSGeometry < r + 1  &&  (sEqual = p * sLine2d[iSGeometry], sLine2d[iSGeometry] = I * sLine2d[iSGeometry], !(Math.abs(sEqual)  <=  e)); iSGeometry++)
    for (u = iSConstraint(sEqual, sPpd = E[iSGeometry]), E[iSGeometry] = u, I = sPpd / u, p = -sEqual / u, o = 0; o < sPoint2d; o++) d = n[o][y], f = n[o][iSGeometry], n[o][y] = d * I + f * p, n[o][iSGeometry] = -d * p + f * I
}
if (f = E[r], C  ==  r) {

    if (f < 0)
    for (E[r] = -f, o = 0; o < sCurve2d; o++) Q[o][r] = -Q[o][r];
    break
}
if (sArc2d  >=  49) throw "Error: no convergence.";
for (D = E[C], sPpd = iSConstraint(sEqual = (((d = E[r - 1]) - f) * (d + f) + ((sPpd = sLine2d[r - 1]) - (u = sLine2d[r])) * (sPpd + u)) / (2 * u * d), 1), sEqual = sEqual < 0 ? ((D - f) * (D + f) + u * (d / (sEqual - sPpd) - u)) / D : ((D - f) * (D + f) + u * (d / (sEqual + sPpd) - u)) / D, I = 1, p = 1, iSGeometry = C + 1; iSGeometry < r + 1; iSGeometry++) {

    for (sPpd = sLine2d[iSGeometry], d = E[iSGeometry], u = p * sPpd, sPpd  *=  I, f = iSConstraint(sEqual, u), sLine2d[iSGeometry - 1] = f, sEqual = D * (I = sEqual / f) + sPpd * (p = u / f), sPpd = -D * p + sPpd * I, u = d * p, d  *=  I, o = 0; o < sCurve2d; o++) D = Q[o][iSGeometry - 1], f = Q[o][iSGeometry], Q[o][iSGeometry - 1] = D * I + f * p, Q[o][iSGeometry] = -D * p + f * I;
    for (f = iSConstraint(sEqual, u), E[iSGeometry - 1] = f, sEqual = (I = sEqual / f) * sPpd + (p = u / f) * d, D = -p * sPpd + I * d, o = 0; o < sPoint2d; o++) d = n[o][iSGeometry - 1], f = n[o][iSGeometry], n[o][iSGeometry - 1] = d * I + f * p, n[o][iSGeometry] = -d * p + f * I
}
sLine2d[C] = 0, sLine2d[r] = sEqual, E[r] = D
}
for (iSGeometry = 0; iSGeometry < E.length; iSGeometry++) E[iSGeometry] < e  &&  (E[iSGeometry] = 0);
for (iSGeometry = 0; iSGeometry < sCurve2d; iSGeometry++)
for (o = iSGeometry - 1; o  >=  0; o--)
if (E[o] < E[iSGeometry]) {

    for (I = E[o], E[o] = E[iSGeometry], E[iSGeometry] = I, r = 0; r < n.length; r++) t = n[r][iSGeometry], n[r][iSGeometry] = n[r][o], n[r][o] = t;
    for (r = 0; r < Q.length; r++) t = Q[r][iSGeometry], Q[r][iSGeometry] = Q[r][o], Q[r][o] = t;
    iSGeometry = o
}
return {

    U: n,
    S: E,
    V: Q
}
}
}).call(this, __nested_webpack_require_76544__("JAn9"))
},
zyDN: function(A, t) {

    A.exports = __webpack_require__(561315)
}
}))
}
