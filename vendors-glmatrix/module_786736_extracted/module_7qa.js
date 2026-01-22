/**
 * Module: module__7QA
 * Original ID: /7QA
 */

function(A, t, e) {

    "use strict";
    e.r(t),
    e.d(t, "ISGeometry", (function() {

        return iSGeometry
    })),
e.d(t, "SPoint2d", (function() {

    return sPoint2d
})),
e.d(t, "SCurve2d", (function() {

    return sCurve2d
})),
e.d(t, "SLine2d", (function() {

    return sLine2d
})),
e.d(t, "SArc2d", (function() {

    return sArc2d
})),
e.d(t, "ISConstraint", (function() {

    return iSConstraint
})),
e.d(t, "SLLAngle", (function() {

    return sLLAngle
})),
e.d(t, "SPpd", (function() {

    return sPpd
})),
e.d(t, "SPld", (function() {

    return sPld
})),
e.d(t, "SEqual", (function() {

    return sEqual
})),
e.d(t, "SEqualTo", (function() {

    return sEqualTo
})),
e.d(t, "SParallel", (function() {

    return sParallel
})),
e.d(t, "SPerpendicular", (function() {

    return sPerpendicular
})),
e.d(t, "SCoincidence", (function() {

    return sCoincidence
})),
e.d(t, "SHorizontal", (function() {

    return sHorizontal
})),
e.d(t, "SVertical", (function() {

    return sVertical
})),
e.d(t, "SLock", (function() {

    return sLock
})),
e.d(t, "SArcLineTangent", (function() {

    return sArcLineTangent
})),
e.d(t, "Solver2D", (function() {

    return solver2D
})),
e.d(t, "Solver3D", (function() {

    return solver3D
})),
e.d(t, "SBody", (function() {

    return sBody
})),
e.d(t, "SPlane", (function() {

    return sPlane
})),
e.d(t, "SProxyPlane", (function() {

    return sProxyPlane
})),
e.d(t, "SLine3d", (function() {

    return sLine3d
})),
e.d(t, "SProxyLine3d", (function() {

    return sProxyLine3d
})),
e.d(t, "SGeometry3d", (function() {

    return sGeometry3d
})),
e.d(t, "SProxyGeometry3d", (function() {

    return sProxyGeometry3d
})),
e.d(t, "SConstraint3d", (function() {

    return sConstraint3d
})),
e.d(t, "EN_ALIGN_MODE", (function() {

    return eN_ALIGN_MODE
}));
const g = {

    curIdx: 0
};
var I;
! function(A) {

    A[A.EN_POINT_2D = 0] = "EN_POINT_2D",
    A[A.EN_ARC_2D = 1] = "EN_ARC_2D",
    A[A.EN_LINE_2D = 2] = "EN_LINE_2D"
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
        },
    this.reset(A)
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

    this.set(A),
    this.sLock = -1
}
set(A) {

    this._data.value = A
}
get() {

    return this._data.value
}
fix(A) {

    this._data.value = A,
    this._data.isConst = !0,
    this.tryToSetWeight(50)
}
equals(A) {

    return this._data.id   == =  A._data.id
}
shareDataWith(A) {

    A._data = this._data
}
markConst(A) {

    this._data.isConst = A,
    A  &&  this.tryToSetWeight(50)
}
}
const n = Symbol("symbolBindTopoInfo");
class sPoint2d extends iSGeometry {

    constructor(A, t) {

        if (super(), void 0   == =  t  &&  void 0  ! ==   A.sEqualTo  &&  void 0  ! ==   A.y) return this._x = new C(A.sEqualTo),
        void(this._y = new C(A.y));
        this._x = "number"  ==  typeof A ? new C(A) : A,
        this._y = "number"  ==  typeof t ? new C(t) : t,
        this.backUpData()
    }
get _loci() {

    const A = this.getParamIdsKey();
    let t = this._x._data[A];
    return t  ||  (t = new Map, this._x._data[A] = t),
    t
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

    return [this._x,
        this._y]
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

    return A[n] = e,
    !this._loci.has(t)  &&  (this._loci.set(t, A), !0)
}
getLoci() {

    const A = [],
    t = [];
    return [...this._loci.values()].forEach((e => {

        e.isLine2d() ? A.push(e) : t.push(e)
    })),
this.isFixedInGraph()  ||  (this._x.isConst ? A.push(new o.Line2d(this, o.Vector2.sLLAngle(), [-1e8, 1e8])) : this._y.isConst  &&  A.push(new o.Line2d(this, o.Vector2.X(), [-1e8, 1e8]))),
[A,
    t]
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

this._x.set(A),
this._x.markConst(!0),
this._y.set(t),
this._y.markConst(!0)
}
isFixedInGraph() {

    return this._x.isConst  &&  this._y.isConst
}
setXY(A) {

    this._x.set(A.sEqualTo),
    this._y.set(A.y)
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
    [this._x,
        A],
    [this._y,
        t]
].forEach((([A, t]) => {

A.isConst  ||  (A.set(t), A.tryToSetWeight(40))
}))
}
}
class sCurve2d extends iSGeometry {
}
class sLine2d extends sCurve2d {

    constructor(A, t) {

        super(),
        A instanceof sPoint2d ? (this.start = A, this.end = t) : (this.start = new sPoint2d(A.sEqualTo, A.y), this.end = new sPoint2d(t.sEqualTo, t.y))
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

    this.fixDir(A.getDirection()),
    this.fixPoint(A.getOrigin())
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
        return e.dot(g) < 0  &&  e.reverse(),
        void this.fixDir(e)
    }
this._lineFixedInfo = Object.assign(Object.assign({
}, this._lineFixedInfo), {

origin: new o.Vector2(A)
}),
this.isHorizontal() ? this.start.getY().fix(A.y) : this.isVertical()  &&  this.start.getX().fix(A.sEqualTo)
}
isFixedInGraph(A = !0) {

    return !!this.getFixedDir(A)  &&  !!this.getFixedPt()
}
getFixedPt() {

    var A,
    t,
    e;
    if (this.start.isFixedInGraph()) return this.start.toMathVector2();
    if (this.end.isFixedInGraph()) return this.end.toMathVector2();
    if (this.isVertical()  &&  this.start.getX().isConst  ||  this.isHorizontal()  &&  this.start.getY().isConst) return this.start.toMathVector2();
    if (null   == =  (A = this._lineFixedInfo)  ||  void 0   == =  A ? void 0 : A.origin) return null   == =  (e = null   == =  (t = this._lineFixedInfo)  ||  void 0   == =  t ? void 0 : t.origin)  ||  void 0   == =  e ? void 0 : e.clone();
    let g;
    const I = this.getFixedDir();
    return I  &&  [this.start,
        this.end].find((A => {

        const t = A.getLoci()[0][0];
        return !(!(null  ==  t ? void 0 : t.isLine2d())  ||  !t.getDirection().isParallel(I)  ||  (g = t.getOrigin(), 0))
    })),
g
}
getFixedDir(A = !0) {

    var t,
    e,
    g;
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

    return [...this.start.collectParams(),
        ...this.end.collectParams()]
}
toMathCurve() {

    return new o.Line2d(this.start.toIXY(), this.end.toIXY())
}
}

function E(A, t, e) {

    let g,
    I;
    if (e(A) ? g = A : I = A, e(t) ? g = t : I = t, g  &&  I) return [g,
        I]
}
var Q;
! function(A) {

    A.EN_INVALID = "invalid",
    A.EN_END_PT = "ep",
    A.EN_PPD = "ppd",
    A.EN_PLD = "pld",
    A.EN_L_L_ANGLE = "agl",
    A.EN_EQUAL = "=",
    A.EN_EQUAL_TO = "=:",
    A.EN_PARALELL = "//",
    A.EN_PERPENDICULAR = "-|",
    A.EN_TANGENT = "tan"
}(Q  ||  (Q = {
}));
class iSConstraint {

    constructor(A) {

        this.id = g.curIdx++,
        this._value = A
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
        return this.params[A].set(this.params[A].get() - 1),
        (e - t) / 1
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

        super(),
        this.param1 = A,
        this.param2 = t
    }
get params() {

    return [this.param1,
        this.param2]
}
getType() {

    return Q.EN_EQUAL
}
error() {

    return this.params[0].get() - this.params[1].get()
}
gradient(A) {

    A[0] = 1,
    A[1] = -1
}
}
class sPpd extends iSConstraint {

    constructor(A, t, e, g) {

        if (super(e), this.p1 = A, this.p2 = t, this.arc = g, A.backUpData(), t.backUpData(), g  &&  (t   == =  g.center  &&  ([this.p1, this.p2] = [this.p2, this.p1]), g.center  ! ==   this.p1)) throw new Error("param error")
    }
get params() {

    const A = [...this.p1.collectParams(),
        ...this.p2.collectParams()];
    return this.getValueParam()  &&  A.push(this.getValueParam()),
    A
}
getType() {

    return Q.EN_PPD
}
getStatus(A) {

    const t = [this.p1,
        this.p2].every((A => A.isFixedInGraph())),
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
    return A[1].addLocus(t, this.id, A[0]),
    !0
}
convertToEqual() {

    var A;
    if (!("number"  ==  typeof this._value  ||  (null   == =  (A = this._value)  ||  void 0   == =  A ? void 0 : A.isConst))) return;
    const t = this.getValue();
    if (Math.abs(t) < 1e-8) return [new sEqual(this.p1.getX(), this.p2.getX()),
        new sEqual(this.p1.getY(), this.p2.getY())];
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
let g,
I;
if (e[0].p.isConst  &&  !e[1].p.isConst) g = e[0],
I = e[1];
else {

    if (e[0].p.isConst  ||  !e[1].p.isConst) return;
    g = e[1],
    I = e[0]
}
return I.sCoincidence > g.sCoincidence ? I.p.fix(g.p.get() + t) : I.p.fix(g.p.get() - t),
[]
}
error() {

    const A = this.params[0].get() - this.params[2].get(),
    t = this.params[1].get() - this.params[3].get();
    return A * A + t * t - this.getValue() * this.getValue()
}
gradient(A) {

    const t = this.params[0].get() - this.params[2].get(),
    e = this.params[1].get() - this.params[3].get();
    A[0] = 2 * t,
    A[1] = 2 * e,
    A[2] = -2 * t,
    A[3] = -2 * e,
    this.getValueParam()  &&  (A[4] = -2 * this.getValue())
}
getGraphEdges() {

    return [
        [this.p1,
            this.p2]
    ]
}
generateUniqueKey() {

    return [this.p1,
        this.p2].map((A => A.getParamIdsKey())).sort().join("*")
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

        super(),
        A instanceof sPoint2d ? (this.center = A, this.start = t, this.end = e) : (this.start = new sPoint2d(t.sEqualTo, t.y), this.end = new sPoint2d(e.sEqualTo, e.y), this.center = new sPoint2d(A.sEqualTo, A.y)),
        this.isCCW = g;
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
return e.isCicle = !0,
e.radius.fix(t),
e
}
getType() {

    return I.EN_ARC_2D
}
collectParams() {

    return [...this.center.collectParams(),
        ...this.start.collectParams(),
        ...this.end.collectParams(),
        this.radius]
}
isFixedInGraph() {

    if (!this.radius.isConst  &&  this.center.isFixedInGraph()) {

        const A = [this.start,
            this.end].find((A => A.isFixedInGraph()));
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

    return this.isCicle ? [] : [new sPpd(this.start, this.center, this.radius),
        new sPpd(this.end, this.center, this.radius)]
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
g.set(sPoint2d.sEqualTo),
I.set(sPoint2d.y)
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
        super(),
        this._isCos = !0,
        this._scale = 1,
        "number"  ==  typeof e ? (iSGeometry = e % 360, this.line1 = A, this.line2 = t, this.p1 = this.line1.start, this.p2 = this.line1.end, this.p3 = this.line2.start, this.p4 = this.line2.end) : (this.p1 = A, this.p2 = t, this.p3 = e, this.p4 = g, iSGeometry = I % 360),
        iSGeometry < 0  &&  (iSGeometry  +=  360),
        this._value = iSGeometry
    }
get params() {

    return [...this.p1.collectParams(),
        ...this.p2.collectParams(),
        ...this.p3.collectParams(),
        ...this.p4.collectParams()]
}
getType() {

    return Q.EN_L_L_ANGLE
}
p(A) {

    return this.params[A].get()
}
prepare() {

    this._scale = f(this.p1.toIXY(), this.p2.toIXY()) * f(this.p3.toIXY(), this.p4.toIXY()),
    this._scale < 1  &&  (this._scale = 1);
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

    let e,
    g;
    if (R(A)  &&  !R(t) ? (e = G(A), g = _(t)) : R(t)  &&  !R(A)  &&  (e = G(t), g = _(A)), e  &&  g) {

        if ("sEqualTo"   == =  e) return 1  ! ==   g  &&  4  ! ==   g;
        if ("y"   == =  e) return 1   == =  g  ||  2   == =  g;
        if ("-sEqualTo"   == =  e) return 2  ! ==   g  &&  3  ! ==   g;
        if ("-y"   == =  e) return 3   == =  g  ||  4   == =  g
    }
if (R(A)  &&  R(t)) {

    const e = G(A),
    g = [e,
        G(t)].sort().join("");
    return "-xx"   == =  g  ||  "-yy"  ! ==   g  &&  !!e.includes("sEqualTo")
}
const I = [...new Set([A, t].map((A => _(A))))].sort(((A, t) => A - t)).join("-");
return 1   == =  I.length  &&  "0"  ! ==   I ? A > 45  &&  A < 135  ||  A > 225  &&  A < 315 : "1-4"  ! ==   I  &&  "2-3"  ! ==   I  &&  ("1-2"   == =  I  ||  "3-4"   == =  I  ||  void 0)
}(I, iSGeometry);
if (void 0  ! ==   o) return void(this._isCos = o);
let r = !0;
r = !1,
r = !0,
this._forceRotatePoint(I, iSGeometry)
}
error() {

    const {

        u_v: A,
        cosTheta: t
    } = this._getData();
return this._scale * (A - t)
}
getStatus(A) {

    const t = [this.p1,
        this.p2,
        this.p3,
        this.p4].every((A => A.isFixedInGraph())),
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
        [this.line1,
            this.line2]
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
this._isCos ? (A[0] = (-g * C + n * o * t) / r, A[1] = (-I * C + n * o * e) / r, A[4] = (-t * C + n * iSGeometry * g) / r, A[5] = (-e * C + n * iSGeometry * I) / r) : (A[0] = (-I * C + n * o * t) / r, A[1] = (g * C + n * o * e) / r, A[4] = (e * C + n * iSGeometry * g) / r, A[5] = (-t * C + n * iSGeometry * I) / r),
A[2] = -A[0],
A[3] = -A[1],
A[6] = -A[4],
A[7] = -A[5],
d(A, this._scale)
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

    const e = [this.p1,
        this.p2,
        this.p3,
        this.p4].map(((A, t) => (A["p" + (t + 1)] = !0, A))).filter((A => !A.hasConstantParam())).sort(((A, t) => A.getX().getWeight() + A.getY().getWeight() - (t.getX().getWeight() + t.getY().getWeight()))),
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
    const [iSGeometry,
        o] = I,
    r = iSGeometry.getFixedDir(),
    C = iSGeometry.getBackedUpData(),
    n = o.getBackedUpData();
    return e ? (g ? o.fixDir(1   == =  g ? r : r.reversed()) : C.getDirection().dot(n.getDirection()) > 0 ? o.fixDir(r) : o.fixDir(r.reversed()), !0) : (C.getDirection().angleTo(n.getDirection()) > Math.PI ? o.fixDir(r.vecRotated(-Math.PI / 2)) : o.fixDir(r.vecRotated(Math.PI / 2)), !0)
}

function F(A) {

    if (void 0   == =  A.getFixedValue()) return;
    const t = A.p;
    if (t.isFixedInGraph()  &&  o.MathUtil.isNearlyZero(A.getValue())) return A.line.fixPoint(t),
    !0;
    const e = A.line.getFixedDir(!1);
    if (t.isFixedInGraph()  &&  e) {

        const g = e.vecRotated(Math.PI / 2),
        I = t.toMathVector2().add(g.multiplied(A.getFixedValue()));
        return A.line.fixPoint(I),
        !0
    }
if (!t.isFixedInGraph()  &&  A.line.getFixedCurve(!1)) {

    if (t.hasLocus(A.id)) return;
    const e = A.line.getFixedCurve(!1);
    return null  ==  e  ||  e.offset(A.getFixedValue()),
    t.addLocus(e, A.id),
    !0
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
    return [iSGeometry.vecRotated(r),
        iSGeometry.vecRotated(-r)].find((g => {

        const iSGeometry = new o.Line2d(I, g, [-1e8, 1e8]);
        return e   == =  o.MathAlg.CalculateDistance.pointToCurve2dSigned(t, iSGeometry) > 0  &&  (A.line.fixDir(g), !0)
    })),
!0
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

        super(e),
        this.p = A,
        this.line = t,
        this._scale = 1
    }
get params() {

    const A = [...this.p.collectParams(),
        ...this.line.collectParams()];
    return this.getValueParam()  &&  A.push(this.getValueParam()),
    A
}
getType() {

    return Q.EN_PLD
}
prepare() {

    this._scale = f(this.line.start.toIXY(), this.line.end.toIXY()),
    this._scale < 1  &&  (this._scale = 1)
}
getStatus(A) {

    const t = [this.p,
        this.line.start,
        this.line.end].every((A => A.isFixedInGraph())),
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
        t[0] = r - o,
        t[1] = g - I,
        t[2] = iSGeometry - r,
        t[3] = I - e,
        t[4] = o - iSGeometry,
        t[5] = e - g
    }(this.params, A);
const t = this.p.getX().get(),
e = this.p.getY().get(),
g = this.line.start.getX().get(),
I = this.line.start.getY().get(),
iSGeometry = this.line.end.getX().get(),
o = this.line.end.getY().get(),
r = (iSGeometry - g) * (iSGeometry - g) + (o - I) * (o - I),
C = Math.sqrt(r);
if (0   == =  C) return A[0] = 0,
A[1] = 0,
A[2] = 0,
A[3] = 0,
A[4] = 0,
void(A[5] = 0);
const n = ((o - I) * (t - g) + (g - iSGeometry) * (e - I)) / C,
sPoint2d = (o - I) / C,
sCurve2d = (g - iSGeometry) / C,
sLine2d = ((e - o) * C - n * (g - iSGeometry)) / r,
E = ((iSGeometry - t) * C - n * (I - o)) / r,
Q = ((I - e) * C - n * (iSGeometry - g)) / r,
iSConstraint = ((t - g) * C - n * (o - I)) / r;
A[0] = sPoint2d,
A[1] = sCurve2d,
A[2] = sLine2d,
A[3] = E,
A[4] = Q,
A[5] = iSConstraint,
this.getValueParam()  &&  (A[6] = -1),
d(A, this._scale)
}
convertToEqual() {

    if (this.line.isHorizontal()  &&  0   == =  this._value) return [new sEqual(this.p.getY(), this.line.start.getY())];
    if (this.line.isVertical()  &&  0   == =  this._value) return [new sEqual(this.p.getX(), this.line.start.getX())];
    return k(this) ? [] : void 0
}
getGraphEdges() {

    return [
        [this.p,
            this.line]
    ]
}
}
class sEqualTo extends iSConstraint {

    constructor(A, t) {

        super(t),
        this.param = A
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

    this.param.set(this.getValue()),
    this.param.markConst(!0)
}
}
class sParallel extends iSConstraint {

    constructor(A, t, e) {

        super(),
        this.line1 = A,
        this.line2 = t,
        this.sign = e
    }
get params() {

    return [...this.line1.collectParams(),
        ...this.line2.collectParams()]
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

    A[0] = this.params[5].get() - this.params[7].get(),
    A[2] = -(this.params[5].get() - this.params[7].get()),
    A[1] = -(this.params[4].get() - this.params[6].get()),
    A[3] = this.params[4].get() - this.params[6].get(),
    A[4] = -(this.params[1].get() - this.params[3].get()),
    A[6] = this.params[1].get() - this.params[3].get(),
    A[5] = this.params[0].get() - this.params[2].get(),
    A[7] = -(this.params[0].get() - this.params[2].get())
}
getGraphEdges() {

    return [
        [this.line1,
            this.line2]
    ]
}
specialSolve() {

    if (this.line1.getFixedDir(!1)  &&  this.line2.getFixedDir(!1)) return !0;
    return !!K(this.line1, this.line2, !0, this.sign)  ||  void 0
}
getStatus(A) {

    const t = [this.line1,
        this.line2].map((A => [A.start, A.end])).flat().every((A => A.isFixedInGraph())),
    e = this.line1.toMathCurve().getDirection(),
    g = this.line2.toMathCurve().getDirection();
    return {

        refGeosConst: t,
        satisfied: o.MathUtil.isNearlyZero(Math.abs(e.cross(g)), A)
    }
}
generateUniqueKey() {

    return [this.line1,
        this.line2].map((A => [A.start, A.end].map((A => A.getParamIdsKey())).join(", "))).sort().join("*")
}
}
class sPerpendicular extends iSConstraint {

    constructor(A, t) {

        super(),
        this.line1 = A,
        this.line2 = t
    }
getGraphEdges() {

    return [
        [this.line1,
            this.line2]
    ]
}
get params() {

    return [...this.line1.start.collectParams(),
        ...this.line1.end.collectParams(),
        ...this.line2.start.collectParams(),
        ...this.line2.end.collectParams()]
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

    A[0] = this.params[4].get() - this.params[6].get(),
    A[2] = -(this.params[4].get() - this.params[6].get()),
    A[1] = this.params[5].get() - this.params[7].get(),
    A[3] = -(this.params[5].get() - this.params[7].get()),
    A[4] = this.params[0].get() - this.params[2].get(),
    A[6] = -(this.params[0].get() - this.params[2].get()),
    A[5] = this.params[1].get() - this.params[3].get(),
    A[7] = -(this.params[1].get() - this.params[3].get())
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

    const t = [this.line1,
        this.line2].map((A => [A.start, A.end])).flat().every((A => A.isFixedInGraph())),
    e = this.line1.toMathCurve().getDirection(),
    g = this.line2.toMathCurve().getDirection();
    return {

        refGeosConst: t,
        satisfied: o.MathUtil.isNearlyZero(Math.abs(e.dot(g)), A)
    }
}
generateUniqueKey() {

    return [this.line1,
        this.line2].map((A => [A.start, A.end].map((A => A.getParamIdsKey())).join(", "))).sort().join("*")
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

        super(),
        this.p1 = A,
        this.p2 = t
    }
convertToEqual() {

    return [new sEqual(this.p1.getX(), this.p2.getX()),
        new sEqual(this.p1.getY(), this.p2.getY())]
}
}
class sHorizontal extends U {

    constructor(A) {

        super(),
        this.line = A
    }
convertToEqual() {

    return [new sEqual(this.line.start.getY(), this.line.end.getY())]
}
}
class sVertical extends U {

    constructor(A) {

        super(),
        this.line = A
    }
convertToEqual() {

    return [new sEqual(this.line.start.getX(), this.line.end.getX())]
}
}
class sLock extends U {

    constructor(A, t, e) {

        super(),
        this.p = A,
        this.type = t,
        this._point = e
    }
convertToEqual() {

    var A,
    t,
    e,
    g;
    const I = [];
    return this.type.includes("X")  &&  I.push(new sEqualTo(this.p.getX(), null  ! ==   (t = null   == =  (A = this._point)  ||  void 0   == =  A ? void 0 : A.sEqualTo)  &&  void 0  ! ==   t ? t : this.p.getX().get())),
    this.type.includes("sLLAngle")  &&  I.push(new sEqualTo(this.p.getY(), null  ! ==   (g = null   == =  (e = this._point)  ||  void 0   == =  e ? void 0 : e.y)  &&  void 0  ! ==   g ? g : this.p.getY().get())),
    I
}
}
class sArcLineTangent extends U {

    constructor(A, t) {

        super(),
        this.arc = A,
        this.line = t,
        this._centerIsOnLnRight = o.MathAlg.CalculateDistance.pointToCurve2dSigned(A.center.toIXY(), t.toMathCurve()) > 0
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
        [this.arc.center,
            this.line]
    ]
}
centerIsOnLnRight() {

    return this._centerIsOnLnRight
}
getStatus(A) {

    const t = this.getTangentPt(),
    e = [t,
        this.line.start,
        this.line.end,
        this.arc.center];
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
        return this.centerIsOnLnRight()  ||  (A = -A),
        F(new sPld(this.arc.center, this.line, A))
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
return A.parent = A,
A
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
})),
A.forEach((([A, t]) => {

    V(e[A], e[t])
}));
const g = new Map;
return Object.values(e).forEach((A => {

    const t = O(A).name;
    let e = g.get(t);
    e  ||  (e = new Set, g.set(t, e)), e.add(A.name)
})),
[...g.values()].map((A => [...A]))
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
    iSGeometry(t, A.param1),
    iSGeometry(e, A.param2),
    g.push([t, e])
}
return z(g).forEach((A => {

    const t = A.map((A => [...I.get(A)])).flat().sort(((A, t) => t.getWeight() - A.getWeight()));
    t[0].tryToSetWeight(r);
    for (let A = 1; A < t.length; A++) {

        if (!t[A]) throw new Error("edgesToComponents error");
        t[0].shareDataWith(t[A])
    }
})),
!0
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

    X(e, !1),
    g = !1;
    for (let A = e.length - 1; A  >=  0; A--) {

        const I = e[A],
        iSGeometry = I.convertToEqual();
        iSGeometry  &&  (e.splice(A, 1, ...iSGeometry), I.isParallel()  &&  I.sign  &&  t.add(I), g = !0)
    }
}
return X(e, !0),
[...e,
    ...t]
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
    })),
[...t.values()]
}

function $(A, t, e) {

    let [g,
        I] = [A,
        t],
    iSGeometry = !1;
    g.radius > I.radius  &&  ([g, I] = [I, g], iSGeometry = !0);
    const r = new o.Vector2(g.center, I.center),
    C = r.getLength(),
    n = r.normalized();
    if (C > g.radius + I.radius)
    if (g.centerOnLnRight   == =  I.centerOnLnRight) {

        const A = Math.asin(Math.abs(I.radius - g.radius) / C);
        [n.rotated(new o.Vector2, A + Math.PI / 2),
            n.rotated(new o.Vector2, -A - Math.PI / 2)].find((A => {

            let t = g.center.added(A.multiplied(g.radius)),
            r = I.center.added(A.multiplied(I.radius));
            iSGeometry  &&  ([t, r] = [r, t]);
            const C = new o.Line2d(t, r);
            return o.MathAlg.CalculateDistance.pointToCurve2dSigned(g.center, C.clone().extendDouble(10)) > 0   == =  g.centerOnLnRight  &&  (e.start.fixPoint(t), e.end.fixPoint(r), !0)
        }))
} else {

const A = Math.asin((I.radius + g.radius) / C);
[n.rotated(new o.Vector2, A - Math.PI / 2),
    n.rotated(new o.Vector2, -A + Math.PI / 2)].find((A => {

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
    let [e,
        g] = A.getLoci();
    t.forEach((A => {

        const t = A.getFixedCurve();
        t  &&  (t[n] = A, t.isLine2d() ? e.push(t) : t.isArc2d()  &&  g.push(t))
    })),
e = e.sort(((A, t) => !A[n] - !t[n])),
g = g.sort(((A, t) => !A[n] - !t[n])),
function(A, t) {

    for (let t = 0; t < A.length; t++)
    for (let e = t + 1; e < A.length; e++) A[t].isParallelTo(A[e])  &&  (A.splice(e, 1), e--);
    for (let A = 0; A < t.length; A++)
    for (let e = A + 1; e < t.length; e++) t[A].getCenter().equals(t[e].getCenter())  &&  o.MathUtil.isNearlyEqual(t[A].getRadius(), t[e].getRadius())  &&  (t.splice(e, 1), e--)
}(e, g);
const I = [...e,
    ...g];
if (I.length < 2) return;
const iSGeometry = o.MathAlg.CalculateIntersect.curve2ds(I[0], I[1]).filter((A => !A.isOverlap)).map((A => A.point));
if (iSGeometry.length < 1) return !1;
if (1   == =  iSGeometry.length) return A.fixPoint(iSGeometry[0]),
!0;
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
        if (C) return A.fixPoint(C),
        !0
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

    let e,
    g = A.edges().map((t => eA(A, t))).filter((A => !t.has(A.id)));
    g = g.sort(((A, t) => iA(t) - iA(A)));
    for (const A of g) {

        const g = A.specialSolve();
        if (g) t.add(A.id),
        e = !0;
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
}(A),
!0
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
            })),
        [...g.values()].filter((A => A.length > 2)).forEach((A => {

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
})),
I
}
},
new class {

    execute(A, t) {

        if (!(null  ==  A ? void 0 : A.isLine2d())) return;
        const e = t.filter((A => A.getType()   == =  Q.EN_TANGENT));
        return 2   == =  e.length  &&  e[0].line   == =  e[1].line ? this.executeLine(e) : void 0
    }
executeLine(A) {

    const [t,
        e] = A;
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

        if (g = t.idx++, g > 90  &&  g < 97) g = 97,
        t.idx = 98;
        else if (g > 122) return e;
        t.map.set(e, g)
    }
const I = String.fromCharCode(g);
return A.label = I,
I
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

        super(),
        this.cv = A,
        this.isStart = t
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
I = void 0,
I = void 0,
A.forEach((A => {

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
})),
t.forEach((A => {

    A.getGraphEdges().forEach((([t, I]) => {

        g.setEdge(sA(t, e), sA(I, e), {

            cst: A
        })
}))
})),
IA(0, "初始图");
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
return IA(0, "去除图中的无效节点"),
iSGeometry
}
class EA {

    constructor(A, t) {

        this._csts = A,
        this._geoms = t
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
    var t,
    e,
    g,
    I,
    iSGeometry,
    o = this.matrix.length,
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
this.permutation[C] = this.permutation[t],
this.permutation[t] = sCurve2d;
var sLine2d = (g = A[t][sCurve2d]) > 0 ? -Math.sqrt(n) : Math.sqrt(n),
E = 1 / (n - g * sLine2d);
this.beta[sCurve2d] = E,
this.diagR[sCurve2d] = sLine2d,
A[t][sCurve2d]  -=  sLine2d;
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
},
QA.prototype.solve = function(A) {

    this.matrix.length;
    for (var t = this.matrix[0].length, e = _vec, g = e(t), I = e(t), iSGeometry = e(t), o = e(t), r = 0; r < this.solvedCols; ++r) {

        for (var C = this.permutation[r], n = r + 1; n < this.solvedCols; ++n) this.matrix[n][C] = this.matrix[r][this.permutation[n]];
        o[r] = this.diagR[C],
        iSGeometry[r] = A[r]
    }
for (r = 0; r < this.solvedCols; ++r) {

    var sPoint2d = g[C = this.permutation[r]];
    0  !=  sPoint2d  &&  D(I, r + 1, I.length, 0),
    I[r] = sPoint2d;
    for (var sCurve2d = 0, sLine2d = r; sLine2d < this.solvedCols; ++sLine2d) {

        var E = this.permutation[sLine2d];
        if (0  !=  I[sLine2d]) {

            var Q,
            iSConstraint,
            sEqual = this.matrix[sLine2d][E];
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
        I[n] = -Q * f + iSConstraint * I[n],
        this.matrix[n][E] = p
    }
}
}
I[r] = this.matrix[r][this.permutation[r]],
this.matrix[r][this.permutation[r]] = o[r]
}
var sArc2d = this.solvedCols;
for (r = 0; r < this.solvedCols; ++r) 0  ==  I[r]  &&  sArc2d  ==  this.solvedCols  &&  (sArc2d = r),
sArc2d < this.solvedCols  &&  (iSGeometry[r] = 0);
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
    return t.length = A,
    t.fill(0)
}

function uA(A, t) {

    const e = [];
    e.length = A;
    for (var g = 0; g < A; ++g) e[g] = lA(t);
    return e
}
var DA = function(A, t, e) {

    this.evalCount = A,
    this.error = t,
    this.returnCode = e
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
this.startPoint = A,
this.target = t,
this.evalCount = 0,
this.evalMaximalCount = 1e5,
this.model = e,
this.jacobian = g,
this.identity = function(A) {

    for (var t = [], e = 0; e < A; ++e) {

        t.push([]);
        for (var g = 0; g < A; ++g) t[e].push(e   == =  g ? 1 : 0)
    }
return t
},
this.weightMatrixSqrt = this.identity(t.length),
this.weightMatrix = this.identity(t.length),
this.cost = null,
this.solvedCols = null,
this.diagR = null,
this.jacNorm = null,
this.beta = null,
this.permutation = null,
this.rank = null,
this.lmPar = null,
this.lmDir = null,
this.initialStepBoundFactor = null,
this.costRelativeTolerance = null,
this.parRelativeTolerance = null,
this.orthoTolerance = null,
this.qrRankingThreshold = null,
this.weightedResidual = null,
this.weightedJacobian = null,
this.checker = null;
this.init = function() {

    this.init1(100, 1e-10, 1e-10, 1e-10, 1e-30)
},
this.init0 = function(A, t, e) {

    this.init1(100, A, t, e, 1e-30)
},
this.init1 = function(A, t, e, g, I) {

    this.initialStepBoundFactor = A,
    this.costRelativeTolerance = t,
    this.parRelativeTolerance = e,
    this.orthoTolerance = g,
    this.qrRankingThreshold = I
},
this.doOptimize = function() {

    var A = this.target.length,
    t = this.startPoint,
    e = t.length;
    this.solvedCols = Math.min(A, e),
    this.diagR = I(e),
    this.jacNorm = I(e),
    this.beta = I(e),
    this.permutation = I(e),
    this.lmDir = I(e);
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
    sPpd = [t,
        iSConstraint],
    u = this.computeCost(sEqual);
    this.lmPar = 0;
    var D = !0,
    d = 0;
    for (;;) {

        ++d;
        var f = sPpd;
        this.qrDecomposition(this.computeWeightedJacobian(t)),
        this.weightedResidual = this.operate(Q, sEqual);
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
            iSGeometry  +=  m * m,
            o[A] = y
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
if (N  <=  this.orthoTolerance) return this.setCost(u),
sPpd;
for (let A = 0; A < e; ++A) o[A] = Math.max(o[A], this.jacNorm[A]);
for (var sLLAngle = 0; sLLAngle < 1e-4;) {

    for (let A = 0; A < this.solvedCols; ++A) {

        let e = this.permutation[A];
        r[e] = t[e]
    }
var K = u,
F = this.weightedResidual;
this.weightedResidual = C,
C = F,
F = iSConstraint,
iSConstraint = n,
n = F,
this.determineLMParameter(sPoint2d, g, o, sCurve2d, sLine2d, E);
var k = 0;
for (let A = 0; A < this.solvedCols; ++A) {

    let e = this.permutation[A];
    this.lmDir[e] = -this.lmDir[e],
    t[e] = r[e] + this.lmDir[e];
    let g = o[e] * this.lmDir[e];
    k  +=  g * g
}
k = Math.sqrt(k),
D  &&  (g = Math.min(g, k)),
iSConstraint = this.computeObjectiveValue(t),
sEqual = this.computeResiduals(iSConstraint),
sPpd = [t,
    iSConstraint];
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
    (.1 * u  >=  K  ||  sLock < .1)  &&  (sLock = .1),
    g = sLock * Math.min(g, 10 * k),
    this.lmPar  /=  sLock
} else(0  ==  this.lmPar  ||  sLLAngle  >=  .75)  &&  (g = 2 * k, this.lmPar  *=  .5);
if (sLLAngle  >=  1e-4) {

    D = !1,
    iSGeometry = 0;
    for (let A = 0; A < e; ++A) {

        var sArcLineTangent = o[A] * t[A];
        iSGeometry  +=  sArcLineTangent * sArcLineTangent
    }
if (iSGeometry = Math.sqrt(iSGeometry), null  !=  this.checker  &&  this.checker.call(d, f, sPpd)) return this.setCost(u),
sPpd
} else {

u = K;
for (let A = 0; A < this.solvedCols; ++A) {

    let e = this.permutation[A];
    t[e] = r[e]
}
F = this.weightedResidual,
this.weightedResidual = C,
C = F,
F = iSConstraint,
iSConstraint = n,
n = F,
sPpd = [t,
    iSConstraint]
}
if (Math.abs(sPld)  <=  this.costRelativeTolerance  &&  sHorizontal  <=  this.costRelativeTolerance  &&  sLLAngle  <=  2  ||  g  <=  this.parRelativeTolerance * iSGeometry) return this.setCost(u),
sPpd;
if (Math.abs(sPld)  <=  22204e-20  &&  sHorizontal  <=  22204e-20  &&  sLLAngle  <=  2) throw "TOO_SMALL_COST_RELATIVE_TOLERANCE: " + this.costRelativeTolerance;
if (g  <=  22204e-20 * iSGeometry) throw "TOO_SMALL_PARAMETERS_RELATIVE_TOLERANCE: " + this.parRelativeTolerance;
if (N  <=  22204e-20) throw "TOO_SMALL_ORTHOGONALITY_TOLERANCE: " + this.orthoTolerance
}
}
},
this.determineLMParameter = function(A, t, e, g, I, iSGeometry) {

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
    g[E] = Q,
    sLine2d  +=  Q * Q
}
var iSConstraint = (sLine2d = Math.sqrt(sLine2d)) - t;
if (iSConstraint  <=  .1 * t) this.lmPar = 0;
else {

    var sEqual,
    sPpd = 0;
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
        g[t] = e,
        sEqual  +=  e * e
    }
sPpd = iSConstraint / (t * sEqual)
}
sEqual = 0;
for (let t = 0; t < this.solvedCols; ++t) {

    let g = this.permutation[t],
    I = 0;
    for (let e = 0; e  <=  t; ++e) I  +=  this.weightedJacobian[e][g] * A[e];
    I  /=  e[g],
    sEqual  +=  I * I
}
var D = Math.sqrt(sEqual),
d = D / t;
0  ==  d  &&  (d = 22251e-312 / Math.min(t, .1)),
this.lmPar = Math.min(d, Math.max(this.lmPar, sPpd)),
0  ==  this.lmPar  &&  (this.lmPar = D / sLine2d);
for (var f = 10; f  >=  0; --f) {

    0  ==  this.lmPar  &&  (this.lmPar = Math.max(22251e-312, .001 * d));
    var p = Math.sqrt(this.lmPar);
    for (let A = 0; A < this.solvedCols; ++A) {

        let t = this.permutation[A];
        g[t] = p * e[t]
    }
this.determineLMDirection(A, g, I, iSGeometry),
sLine2d = 0;
for (let A = 0; A < this.solvedCols; ++A) {

    let t = this.permutation[A],
    g = e[t] * this.lmDir[t];
    iSGeometry[t] = g,
    sLine2d  +=  g * g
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
iSConstraint > 0 ? sPpd = Math.max(sPpd, this.lmPar) : iSConstraint < 0  &&  (d = Math.min(d, this.lmPar)),
this.lmPar = Math.max(sPpd, this.lmPar + y)
}
}
},
this.determineLMDirection = function(A, t, e, g) {

    for (var I = 0; I < this.solvedCols; ++I) {

        for (var o = this.permutation[I], r = I + 1; r < this.solvedCols; ++r) this.weightedJacobian[r][o] = this.weightedJacobian[I][this.permutation[r]];
        this.lmDir[I] = this.diagR[o],
        g[I] = A[I]
    }
for (let A = 0; A < this.solvedCols; ++A) {

    var C = t[this.permutation[A]];
    0  !=  C  &&  iSGeometry(e, A + 1, e.length, 0),
    e[A] = C;
    for (var n = 0, sPoint2d = A; sPoint2d < this.solvedCols; ++sPoint2d) {

        var sCurve2d = this.permutation[sPoint2d];
        if (0  !=  e[sPoint2d]) {

            var sLine2d,
            E,
            Q = this.weightedJacobian[sPoint2d][sCurve2d];
            if (Math.abs(Q) < Math.abs(e[sPoint2d])) {

                var iSConstraint = Q / e[sPoint2d];
                E = (sLine2d = 1 / Math.sqrt(1 + iSConstraint * iSConstraint)) * iSConstraint
            } else {

            var sEqual = e[sPoint2d] / Q;
            sLine2d = (E = 1 / Math.sqrt(1 + sEqual * sEqual)) * sEqual
        }
    this.weightedJacobian[sPoint2d][sCurve2d] = E * Q + sLine2d * e[sPoint2d];
    var sPpd = E * g[sPoint2d] + sLine2d * n;
    n = -sLine2d * g[sPoint2d] + E * n,
    g[sPoint2d] = sPpd;
    for (let A = sPoint2d + 1; A < this.solvedCols; ++A) {

        var u = this.weightedJacobian[A][sCurve2d],
        D = E * u + sLine2d * e[A];
        e[A] = -sLine2d * u + E * e[A],
        this.weightedJacobian[A][sCurve2d] = D
    }
}
}
e[A] = this.weightedJacobian[A][this.permutation[A]],
this.weightedJacobian[A][this.permutation[A]] = this.lmDir[A]
}
var d = this.solvedCols;
for (let A = 0; A < this.solvedCols; ++A) 0  ==  e[A]  &&  d  ==  this.solvedCols  &&  (d = A),
d < this.solvedCols  &&  (g[A] = 0);
if (d > 0)
for (let A = d - 1; A  >=  0; --A) {

    let t = this.permutation[A];
    var f = 0;
    for (let e = A + 1; e < d; ++e) f  +=  this.weightedJacobian[e][t] * g[e];
    g[A] = (g[A] - f) / e[A]
}
for (let A = 0; A < this.lmDir.length; ++A) this.lmDir[this.permutation[A]] = g[A]
},
this.qrDecomposition = function(A) {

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
this.permutation[r] = this.permutation[A],
this.permutation[A] = sCurve2d;
let g = this.weightedJacobian[A][sCurve2d];
var sLine2d = g > 0 ? -Math.sqrt(C) : Math.sqrt(C),
E = 1 / (C - g * sLine2d);
this.beta[sCurve2d] = E,
this.diagR[sCurve2d] = sLine2d,
this.weightedJacobian[A][sCurve2d]  -=  sLine2d;
for (var Q = e - 1 - A; Q > 0; --Q) {

    var iSConstraint = 0;
    for (let e = A; e < t; ++e) iSConstraint  +=  this.weightedJacobian[e][sCurve2d] * this.weightedJacobian[e][this.permutation[A + Q]];
    iSConstraint  *=  E;
    for (let e = A; e < t; ++e) this.weightedJacobian[e][this.permutation[A + Q]]  -=  iSConstraint * this.weightedJacobian[e][sCurve2d]
}
}
this.rank = this.solvedCols
},
this.qTy = function(A) {

    for (var t = this.weightedJacobian.length, e = this.weightedJacobian[0].length, g = 0; g < e; ++g) {

        for (var I = this.permutation[g], iSGeometry = 0, o = g; o < t; ++o) iSGeometry  +=  this.weightedJacobian[o][I] * A[o];
        iSGeometry  *=  this.beta[I];
        for (let e = g; e < t; ++e) A[e]  -=  iSGeometry * this.weightedJacobian[e][I]
    }
},
this.computeWeightedJacobian = function(A) {

    return this.jacobian(A)
},
this.scalarMultiply = function(A, t) {

    for (var e = A.length, g = A[0].length, I = [], iSGeometry = 0; iSGeometry < e; ++iSGeometry) {

        I.push([]);
        for (var o = 0; o < g; ++o) I[iSGeometry].push(A[iSGeometry][o] * t)
    }
return I
},
this.operate = function(A, t) {

    var e = A.length,
    g = A[0].length;
    if (t.length  !=  g) throw "DimensionMismatchException: " + t.length + " != " + g;
    for (var I = [], iSGeometry = 0; iSGeometry < e; iSGeometry++) {

        for (var o = A[iSGeometry], r = 0, C = 0; C < g; C++) r  +=  o[C] * t[C];
        I[iSGeometry] = r
    }
return I
},
this.computeCost = function(A) {

    return Math.sqrt(this.dotProduct(A, this.operate(this.getWeight(), A)))
},
this.dotProduct = function(A, t) {

    for (var e = 0, g = 0; g < A.length; g++) e  +=  A[g] * t[g];
    return e
},
this.getRMS = function() {

    return Math.sqrt(this.getChiSquare() / this.target.length)
},
this.getChiSquare = function() {

    return this.cost * this.cost
},
this.getWeightSquareRoot = function() {

    return this.weightMatrixSqrt
},
this.getWeight = function() {

    return this.weightMatrix
},
this.setCost = function(A) {

    this.cost = A
},
this.computeResiduals = function(A) {

    var t = this.target;
    if (A.length  !=  t.length) throw "DimensionMismatchException: " + t.length + "  !=  " + A.length;
    for (var e = I(t.length), g = 0; g < t.length; g++) e[g] = t[g] - A[g];
    return e
},
this.computeObjectiveValue = function(A) {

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
let o,
r = 1;
try {

    o = I.doOptimize(),
    A.setParams(o[0])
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

        this._constraints = A,
        this.params = [];
        for (const A of this._constraints)
        for (const t of A.params) - 1  ! ==   t.sLock  ||  t.isConst  ||  (t.sLock = this.params.length, this.params.push(t))
    }
getConstraintLength() {

    return this._constraints.length
}
makeJacobian() {

    const A = [];
    for (let t = 0; t < this._constraints.length; t++) A[t] = D([], 0, this.params.length, 0);
    return this.fillJacobian(A),
    A
}
fillJacobian(A) {

    for (let t = 0; t < this._constraints.length; t++) {

        const e = this._constraints[t],
        g = e.params,
        I = [];
        D(I, 0, g.length, 0),
        e.gradient(I),
        D(A[t], 0, A[t].length, 0);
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
        A[t] = g.error(),
        e  +=  A[t] * A[t]
    }
return e  *=  .5,
e
}
fillParams(A) {

    for (let t = 0; t < this.params.length; t++) A[t] = this.params[t].get()
}
getParams() {

    const A = [];
    return this.fillParams(A),
    A
}
setParams(A) {

    for (let t = 0; t < this.params.length; t++) this.params[t].set(A[t])
}
error() {

    let A = 0;
    return this._constraints.forEach((t => {

        A  +=  Math.abs(t.error())
    })),
A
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
        if ((M = C.norm2Squared(D) / sLLAngle) * S  >=  sArc2d) sEqual = C.mul(D, -sArc2d / S),
        N = !0;
        else {

            var K = C.mul(D, -M);
            if (isNaN(R)) sEqual = K;
            else {

                var F = C.sub(iSConstraint, K),
                k = C.dot(F, F),
                sPld = 2 * C.dot(K, F),
                sEqualTo = C.dot(K, K) - sArc2d * sArc2d,
                sParallel = (-sPld + Math.sqrt(sPld * sPld - 4 * k * sEqualTo)) / (2 * k);
                sEqual = C.add(K, C.mul(sParallel, F)),
                N = !0
            }
    }
}
var sPerpendicular = C.norm2(sEqual);
sPoint2d = C.add(n, sEqual),
A.setParams(sPoint2d);
var U = A.calcResidual(sLine2d);
A.fillJacobian(Q);
var sCoincidence,
sHorizontal = C.norm2Squared(sCurve2d),
sVertical = sHorizontal - C.norm2Squared(sLine2d),
sLock = sHorizontal - C.norm2Squared(C.add(sCurve2d, C.dot(E, sEqual)));
if (0  ==  sVertical  ||  0  ==  sLock) sCoincidence = !0;
else {

    var sArcLineTangent = sVertical / sLock;
    sArcLineTangent < .25 ? sArc2d = .25 * sPerpendicular : sArcLineTangent > .75  &&  N  &&  (sArc2d  *=  2),
    sCoincidence = sArcLineTangent > 0
}
sCoincidence  &&  (n = C.clone(sPoint2d), E = C.clone(Q), sCurve2d = C.clone(sLine2d), sPpd = U, D = C.dot(C.transpose(E), sCurve2d), d = C.norminf(D), f = C.norminf(sCurve2d)),
y++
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
        })),
    t = Z(t);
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

        this._inputConstraints = [],
        this._arcToItsPt = new Map,
        this._geometries = new Set
    }
addGeometry(...A) {

    A.forEach((A => this._geometries.add(A)))
}
addConstraint(...A) {

    return A.forEach((A => {

        A.isPpd()  &&  A.arc  &&  this._arcToItsPt.set(A.arc, A.p2)
    })),
this._inputConstraints.push(...A),
!1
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
var NA,
eN_ALIGN_MODE,
RA,
GA;
(function(A) {

    A[A.EN_INVALID = 0] = "EN_INVALID", A[A.EN_PLPL_PARA = 1] = "EN_PLPL_PARA", A[A.EN_PLPL_PERP = 2] = "EN_PLPL_PERP", A[A.EN_PLPL_AGL = 3] = "EN_PLPL_AGL", A[A.EN_PLPL_DIS = 4] = "EN_PLPL_DIS"
})(NA  ||  (NA = {
})),
function(A) {

    A[A.EN_CLOSEST = 0] = "EN_CLOSEST",
    A[A.EN_COORIENTED = 1] = "EN_COORIENTED",
    A[A.EN_OPPOSITE = 2] = "EN_OPPOSITE"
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

        super(...arguments),
        this._constraints = []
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

    A[A.n0R = 0] = "n0R",
    A[A.n1R = 1] = "n1R",
    A[A.n2R = 2] = "n2R",
    A[A.n3R = 3] = "n3R"
}(GA  ||  (GA = {
}));
class KA {

    constructor() {

        this._tDOF = RA.n3T,
        this._rDOF = GA.n3R,
        this._d = new o.Vector3(0, 0, 0),
        this._pr = new o.Vector3(0, 0, 0),
        this._sr = new o.Vector3(0, 0, 0),
        this._cor = new o.Vector3(0, 0, 0)
    }
setTDOF(A) {

    this._tDOF = A,
    A   == =  RA.n0T  &&  (this._d = new o.Vector3(0, 0, 0))
}
getTDOF() {

    return this._tDOF
}
setRDOF(A) {

    this._rDOF = A,
    A   == =  GA.n0R ? (this._pr = new o.Vector3(0, 0, 0), this._sr = new o.Vector3(0, 0, 0)) : A   == =  GA.n1R  &&  (this._sr = new o.Vector3(0, 0, 0))
}
getRDOF() {

    return this._rDOF
}
clearDOF() {

    this.setTDOF(RA.n0T),
    this.setRDOF(GA.n0R)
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

        super(),
        this._plane = A,
        this.getDOFState().setTDOF(RA.n1T),
        this.getDOFState().setRDOF(GA.n2R),
        this._setDOF(A)
    }
getPlane() {

    return this._plane
}
setPlane(A) {

    this._plane = A
}
_setDOF(A) {

    this.getDOFState().setD(A.getNorm()),
    this.getDOFState().setPr(A.getUDir()),
    this.getDOFState().setSr(A.getVDir())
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

        super(t),
        this._line = A
    }
getLine() {

    return this._line.transformed(this.owningBody.getLocalToWorldMatrix())
}
}
class PA extends sConstraint3d {

    constructor(A, t, e, g) {

        super(),
        this._p0 = A,
        this._p1 = t,
        this._axis = e,
        this._angle = g,
        this._angle = function(A) {

            const t = 2 * Math.PI;
            let e = A % t;
            return e < -o.Tolerance.CALCULATE_EPS ? e  +=  t : t - e < o.Tolerance.CALCULATE_EPS  &&  (e  -=  t),
            e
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

        super(),
        this.addConstraint(new LA(A, t, e, g)),
        this.addConstraint(new UA(A, t, e, g)),
        this.addConstraint(new bA(A, t, e, g))
    }
}
class TA extends sConstraint3d {

    constructor(A, t, e, g) {

        super(),
        this._p0 = A,
        this._p1 = t,
        this._axis = e,
        this._angle = g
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
    t.setPlane(sCurve2d),
    t.getDOFState().setRDOF(GA.n0R);
    const sLine2d = t.getDOFState().getD();
    return t.getDOFState().setD(sLine2d.vecTransformed(sPoint2d)),
    0
}
}
class jA extends YA {

    constructor(A, t, e, g) {

        super(),
        this.addConstraint(new TA(A, t, e, g))
    }
}
class qA extends sConstraint3d {

    constructor(A, t, e, g) {

        super(),
        this._p0 = A,
        this._p1 = t,
        this._axis = e,
        this._angle = g,
        this._angle = function(A) {

            const t = 2 * Math.PI;
            let e = A % t;
            return e < -o.Tolerance.CALCULATE_EPS ? e  +=  t : t - e < o.Tolerance.CALCULATE_EPS  &&  (e  -=  t),
            e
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
        [this._p0.getGeometry(),
            this._p1.getGeometry()]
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

        super(),
        this._p0 = A,
        this._p1 = t,
        this._distance = e
    }
isQualify(A) {

    return this._movingPlane(A).getPlane().isParellel(this._fixPlane(A).getPlane())
}
_calMinTranslate(A, t, e) {

    const g = t.getOrigin(),
    I = A.getProjectedPtBy(g).subtracted(g),
    iSGeometry = A.getNorm(),
    o = I.added(iSGeometry.multiplied(this._distance));
    return e  &&  o.reverse(),
    o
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
    return t.owningBody.transform(iSGeometry),
    t.getDOFState().setTDOF(RA.n2T),
    t.getDOFState().setD(e.getNorm()),
    t.updateRDOF(e.getNorm()),
    0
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

        super(),
        this.addConstraint(new OA(A, t, e)),
        this.addConstraint(new VA(A, t, e)),
        this.addConstraint(new zA(A, t, e))
    }
}
class WA extends sConstraint3d {

    constructor(A, t, e) {

        super(),
        this._p0 = A,
        this._p1 = t,
        this._distance = e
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
    return t.setPlane(sPoint2d),
    t.getDOFState().setTDOF(RA.n0T),
    t.getDOFState().setRDOF(GA.n0R),
    0
}
}
class ZA extends YA {

    constructor(A, t, e) {

        super(),
        this.addConstraint(new WA(A, t, e))
    }
}
class $A extends sConstraint3d {

    constructor(A, t, e) {

        super(),
        this._p0 = A,
        this._p1 = t,
        this._v = e
    }
getType() {

    return NA.EN_PLPL_DIS
}
process(A) {

    return A ? this._p0 instanceof sPlane ? new ZA(this._p0, this._p1, this._v).process(A) : new XA(this._p0, this._p1, this._v).process(A) : this._p1 instanceof sPlane ? new ZA(this._p0, this._p1, this._v).process() : new XA(this._p0, this._p1, this._v).process()
}
getGeometryPairs() {

    return [
        [this._p0.getGeometry(),
            this._p1.getGeometry()]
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

        super(),
        this._p0 = A,
        this._p1 = t,
        this._alignMode = e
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
e = this._alignMode   == =  eN_ALIGN_MODE.EN_COORIENTED ? -t : this._alignMode   == =  eN_ALIGN_MODE.EN_OPPOSITE  ||  t > Math.PI / 2  &&  t < 3 * Math.PI / 2 ? Math.PI - t : -t,
sPoint2d = o.Matrix4.makeRotate(iSGeometry.getOrigin(), A, e)
}
return t.owningBody.transform(sPoint2d),
g.setD(g.getD().vecTransformed(sPoint2d)),
t.updateRDOF(r),
0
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

        super(),
        this.addConstraint(new tt(A, t, e)),
        this.addConstraint(new et(A, t, e)),
        this.addConstraint(new gt(A, t, e))
    }
}
class it extends sConstraint3d {

    constructor(A, t, e) {

        super(),
        this._p0 = A,
        this._p1 = t,
        this._alignMode = e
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
        e = this._alignMode   == =  eN_ALIGN_MODE.EN_COORIENTED ? -t : this._alignMode   == =  eN_ALIGN_MODE.EN_OPPOSITE  ||  t > Math.PI / 2  &&  t < 3 * Math.PI / 2 ? Math.PI - t : -t,
        C = o.Matrix4.makeRotate(g.getOrigin(), A, e)
    }
const n = g.transformed(C);
t.setPlane(n);
const sPoint2d = t.getDOFState();
return sPoint2d.setD(sPoint2d.getD().vecTransformed(C)),
sPoint2d.setRDOF(GA.n0R),
0
}
}
class ot extends YA {

    constructor(A, t, e) {

        super(),
        this.addConstraint(new it(A, t, e))
    }
}
class rt extends sConstraint3d {

    constructor(A, t, e) {

        super(),
        this._p0 = A,
        this._p1 = t,
        this._alignMode = e
    }
getType() {

    return NA.EN_PLPL_PARA
}
process(A) {

    return A ? this._p0 instanceof sPlane ? new ot(this._p0, this._p1, this._alignMode).process(A) : new It(this._p0, this._p1, this._alignMode).process(A) : this._p1 instanceof sPlane ? new ot(this._p0, this._p1, this._alignMode).process() : new It(this._p0, this._p1, this._alignMode).process()
}
getGeometryPairs() {

    return [
        [this._p0.getGeometry(),
            this._p1.getGeometry()]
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

        super(),
        this._p0 = A,
        this._p1 = t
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
    if (I.isPerpendicular(iSGeometry)) return t.updateRDOF(I, iSGeometry),
    0;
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
    return t.owningBody.transform(E),
    t.updateRDOF(I, iSGeometry.vecTransformed(E)),
    0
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

        super(),
        this.addConstraint(new nt(A, t)),
        this.addConstraint(new st(A, t)),
        this.addConstraint(new at(A, t))
    }
}
class Et extends sConstraint3d {

    constructor(A, t) {

        super(),
        this._p0 = A,
        this._p1 = t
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
    if (e.getNorm().isPerpendicular(g.getNorm())) return t.getDOFState().setRDOF(GA.n0R),
    0;
    const I = e.getNorm().cross(g.getNorm()).normalize(),
    iSGeometry = e.getNorm().angleTo(g.getNorm(), I);
    let r = 0;
    r = iSGeometry > Math.PI  &&  iSGeometry < 2 * Math.PI ? 1.5 * Math.PI - iSGeometry : Math.PI / 2 - iSGeometry;
    const C = o.Matrix4.makeRotate(g.getOrigin(), I, r),
    n = g.transformed(C);
    t.setPlane(n);
    const sPoint2d = t.getDOFState();
    return sPoint2d.setD(sPoint2d.getD().vecTransformed(C)),
    sPoint2d.setRDOF(GA.n0R),
    0
}
}
class Qt extends YA {

    constructor(A, t) {

        super(),
        this.addConstraint(new Et(A, t))
    }
}
class ct extends sConstraint3d {

    constructor(A, t) {

        super(),
        this._p0 = A,
        this._p1 = t
    }
getType() {

    return NA.EN_PLPL_PERP
}
process(A) {

    return A ? this._p0 instanceof sPlane ? new Qt(this._p0, this._p1).process(A) : new Bt(this._p0, this._p1).process(A) : this._p1 instanceof sPlane ? new Qt(this._p0, this._p1).process() : new Bt(this._p0, this._p1).process()
}
getGeometryPairs() {

    return [
        [this._p0.getGeometry(),
            this._p1.getGeometry()]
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

        super(),
        this._matrix = new o.Matrix4,
        this._coord = A  ||  new o.Coordinate3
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

        super(),
        this._line = A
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

        super(t),
        this._surface = A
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
    e.getRDOF()   == =  GA.n3R ? (iSGeometry.push(A), t  &&  iSGeometry.push(t)) : e.getRDOF()   == =  GA.n2R ? ((A.isParallel(g)  ||  t  &&  t.isParallel(g))  &&  iSGeometry.push(g), (A.isParallel(I)  ||  t  &&  t.isParallel(I))  &&  iSGeometry.push(I)) : e.getRDOF()   == =  GA.n1R  &&  (A.isParallel(g)  ||  t  &&  t.isParallel(g))  &&  iSGeometry.push(g),
    2   == =  iSGeometry.length ? (e.setRDOF(GA.n2R), e.setPr(iSGeometry[0]), e.setSr(iSGeometry[1])) : 1   == =  iSGeometry.length ? (e.setRDOF(GA.n1R), e.setPr(iSGeometry[0])) : 0   == =  iSGeometry.length  &&  e.setRDOF(GA.n0R)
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
})),
A.forEach(((A, t) => A.getGeometryPairs().forEach((g => {

    e.setEdge({

        sPld: g[0].graphName,
        sArc2d: g[1].graphName,
        name: t.toString()
    }, {

    cst: A
})
})))),
e
}
class solver3D {

    constructor() {

        this._inputConstraints = [],
        this._geometries = []
    }
addRigidBody(A) {

    const t = new sBody(A);
    return this._geometries.push(t),
    t
}
addRigidFace(A, t) {

    const e = A instanceof o.Surface ? A : A.getSurface();
    if (e.isPlane()) {

        const A = new sProxyPlane(e, t);
        return this._geometries.push(A),
        A
    }
}
addPlane(A) {

    const t = new sPlane(A);
    return this._geometries.push(t),
    t
}
addRigidEdge(A, t) {

    const e = A instanceof o.Curve3d ? A : A.getCurve();
    if (e.isLine3d()) {

        const A = new sProxyLine3d(e, t);
        return this._geometries.push(A),
        A
    }
}
addLine3d(A) {

    const t = new sLine3d(A);
    return this._geometries.push(t),
    t
}
setFixed(A) {

    A.getGeometry().getDOFState().clearDOF()
}
addPlPlDistanceConstraint(A, t, e) {

    const g = new $A(A, t, e);
    return this._inputConstraints.push(g),
    g
}
addPlPlAngleConstraint(A, t, e, g) {

    const I = new qA(A, t, e, g);
    return this._inputConstraints.push(I),
    I
}
addPlPlParallelConstraint(A, t, e = eN_ALIGN_MODE.EN_CLOSEST) {

    const g = new rt(A, t, e);
    return this._inputConstraints.push(g),
    g
}
addPlPlPerpendicularConstraint(A, t) {

    const e = new ct(A, t);
    return this._inputConstraints.push(e),
    e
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
}
