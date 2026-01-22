/**
 * Module: module_344776
 * Original ID: 344776
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addProduct = I,
t.createArrayByRandomSelection = E,
t.generateRandomIndex = T,
t.generateRandomNumbers = x,
t.placeAccessoriesInKitchen = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    if (v = t) {

        var a = HSApp.App.getApp(),
        o = a.selectionManager.selected();
        a.selectionManager.unselect(o);
        var i = a.cmdManager,
        r = i.createCommand("hsw.plugin.customizedcabinet.CmdEmptyAccessories", [e]);
        i.execute(r),
        []
    }
var l = void 0;
try {

    l = function(e) {

        var t = [];
        HSApp.App.getApp().floorplan.forEachPAssembly((function(n) {

            e  &&  !HSCore.Util.Room.isEntityInRoom(n, e)  ||  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BaseCabinet)  &&  t.push(n)
        }));
    for (var n = void 0, a = void 0, o = t.length, i = 0, r = function(e) {

        t[e].contents  &&  Object.values(t[e].contents).forEach((function(o) {

            o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Sink) ? n = t[e] : o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.RangeCooktop)  &&  (a = t[e], i = Math.max(a.XLength, o.XLength))
        }))
}, l = 0; l < o; l++) r(l);
var s = {

    prepareArea: [],
    cutArea: [],
    finishArea: []
},
g = function(e, t, n) {

    var a = (0, c.getAllCounterTops)(n),
    o = [],
    i = void 0,
    r = void 0;
    e  &&  (i = new THREE.Vector3(e.x, e.y, e.z));
    t  &&  (r = new THREE.Vector3(t.x, t.y, t.z));
    var l,
    s = f(a);
    try {

        for (s.s(); !(l = s.n()).done;) {

            var d = l.value,
            u = d.getPath(),
            p = d.getChild("backsplash").getPaths(),
            g = HSCore.Util.Math.getBounds(u),
            h = {

                countertop: d,
                countertopPath: u,
                backSplashPath: p,
                area: g[2] * g[3]
            };
        i  &&  HSCore.Util.Math.isPointInPolygon(i, u)  &&  (h.sinkCabinet = e),
        r  &&  HSCore.Util.Math.isPointInPolygon(r, u)  &&  (h.cookCabinet = t),
        o.push(h)
    }
} catch (e) {

s.e(e)
} finally {

s.f()
}
return o.sort((function(e, t) {

    return e.area - t.area
})),
o
}(n, a, e);
if (0   == =  g.length) return [];
var h = g[0],
m = (h.countertopPath, h.backSplashPath),
y = h.countertop,
_ = z(m),
v = void 0,
C = void 0,
b = void 0,
S = void 0,
w = void 0,
I = void 0,
T = void 0;
n  &&  (I = new THREE.Vector3(n.x, n.y, n.z));
a  &&  (T = new THREE.Vector3(a.x, a.y, a.z));
n  &&  a  &&  ((w = new THREE.Vector3).lerpVectors(n, a, .5), (v = new THREE.Vector3).subVectors(T, I).normalize());
if (h.sinkCabinet  &&  h.cookCabinet) {

    var x = function(e, t, n) {

        var a = e.map((function(e) {

            return new THREE.Vector3(e.x, e.y, e.z  ||  0)
        })),
    o = new p.default(t, n),
    i = o.getSnapEgdes(),
    r = new p.default(n, t),
    l = r.getSnapEgdes(),
    s = function(e, t) {

        for (var n = 0; n < e.length - 1; n++)
        if (void 0  ! ==   HSCore.Util.Math.segmentSegmentIntersection(t.start, t.end, e[n], e[n + 1])) return n;
        return -1
    },
c = s(a, i[0]),
u = s(a, l[0]);
if (-1  ! ==   c  &&  -1  ! ==   u) {

    var g = new THREE.Vector3,
    f = new THREE.Vector3,
    h = new THREE.Vector3(t.x, t.y, t.z),
    m = new THREE.Vector3(n.x, n.y, n.z);
    c   == =  u ? (g.subVectors(m, h).normalize(), f.copy(g)) : (g.subVectors(a[c + 1], a[c]).normalize(), f.subVectors(a[u + 1], a[u]).normalize(), c > u  &&  (g.negate(), f.negate())),
    h.addScaledVector(g, .1),
    m.addScaledVector(f, .1),
    i.sort((function(e, t) {

        return (0, d.getDistToLine)(h, t) - (0, d.getDistToLine)(h, e)
    })),
l.sort((function(e, t) {

    return (0, d.getDistToLine)(m, t) - (0, d.getDistToLine)(m, e)
}))
}
return i.concat(l)
}(_, n, a),
E = A(_, C = x[0], w),
k = E[1],
P = E[0];
HSCore.Util.Math.Vec2.distance(I, P[0]) > HSCore.Util.Math.Vec2.distance(I, P[P.length - 1])  &&  P.reverse(),
E = A(P, b = x[1], HSCore.Util.Math.Vec2.lerp(w, T, .01));
var H = (E = A(P = E[0], x[2]))[0],
B = (E = A(P = E[1], S = x[3]))[1];
if (i > a.XLength) {

    var L = (i - a.XLength) / 2,
    U = H.length;
    if (U  >=  2) {

        var O = HSCore.Util.Math.Vec2.distance(H[U - 1], H[U - 2]);
        O  <=  L ? H.pop() : H[U - 1] = HSCore.Util.Math.Vec2.lerp(H[U - 2], H[U - 1], (O - L) / O)
    }
if (B.length  >=  2) {

    var F = HSCore.Util.Math.Vec2.distance(B[0], B[1]);
    F  <=  L ? B.shift() : B[0] = HSCore.Util.Math.Vec2.lerp(B[0], B[1], L / F)
}
}
s.prepareArea.push(k),
s.cutArea.push(H),
s.finishArea.push(B)
} else if (n  ||  a) {

var N = n  ||  a,
W = {

    x: N.x,
    y: N.y,
    z: N.z
},
V = new p.default(N, N).getSnapEgdes(),
j = {

    x: -.2,
    y: 0,
    z: 0
},
q = (0, u.convert2Model)(j, N);
V.sort((function(e, t) {

    return (0, d.getDistToLine)(q, e) - (0, d.getDistToLine)(q, t)
}));
var G = A(_, V[0], W),
Q = G[1],
Y = G[0];
HSCore.Util.Math.Vec2.distance(W, Y[0]) > HSCore.Util.Math.Vec2.distance(W, Y[Y.length - 1])  &&  Y.reverse();
var Z = A(Y, V[1], W)[1];
HSCore.Util.Math.Vec2.distance(W, Z[0]) > HSCore.Util.Math.Vec2.distance(W, Z[Z.length - 1])  &&  Z.reverse(),
n ? (s.prepareArea.push(Q), s.cutArea.push(Z)) : (s.cutArea.push(Q), s.finishArea.push(Z))
} else s.prepareArea.push(_);
var X,
K = y.getChild("noDripEdge").YSize,
J = HSCore.Util.Room.getRoomContentIn(y),
$ = HSApp.App.getApp().geometryManager.getGeometry(J),
ee = f(g);
try {

    for (ee.s(); !(X = ee.n()).done;) {

        var te = X.value;
        if (te.countertop.ID  ! ==   y.ID) {

            var ne = te.countertopPath;
            if (0  ! ==   (ne = ne.filter((function(e, t, n) {

                return HSCore.Util.Math.closestDistanceToPolygon(e, $) < .01
            }))).length) {

            var ae = te.backSplashPath;
            if (0  ! ==   ae.length) {

                var oe = z(ae),
                ie = M(void 0, HSCore.Util.Math.Vec2.lerp(oe[0], oe[1], .5)),
                re = {

                    x: ie.x,
                    y: ie.y
                };
            if (h.sinkCabinet  &&  h.cookCabinet) HSCore.Util.Math.Vec2.distance(re, I) > HSCore.Util.Math.Vec2.distance(re, T) ? s.finishArea.push(oe) : s.prepareArea.push(oe);
            else
            for (var le = Object.keys(s), se = 0, ce = le; se < ce.length; se++) {

                var de = ce[se];
                if (0   == =  s[de].length) {

                    s[de].push(oe);
                    break
                }
        }
}
}
}
}
} catch (e) {

ee.e(e)
} finally {

ee.f()
}
var ue = [{

        type: "prepare",
        path: s.prepareArea,
        startLine: C,
        height: K,
        cabinets: [n],
        autoPlaceFunc: R
    },
{

    type: "cut",
    path: s.cutArea,
    startLine: b,
    height: K,
    cabinets: [n,
        a],
    autoPlaceFunc: R
},
{

    type: "finish",
    path: s.finishArea,
    startLine: S,
    height: K,
    cabinets: [a],
    autoPlaceFunc: R
}];
a  &&  ue.push({

    type: "cook",
    path: _,
    height: K,
    refDir: v,
    referencePos: w,
    cabinets: [a],
    autoPlaceFunc: D
});
return ue
}(e)
} catch (e) {
}
if (void 0   == =  l  ||  0   == =  l.length) return Promise.resolve();
var s,
g = [],
h = f(l);
try {

    var m = function() {

        var e = s.value,
        t = function(e, t) {

            return B.apply(this, arguments)
        }(e.type, L, 4, n).then((function(t) {

        e.contentDefs = t, e.autoPlaceFunc(e)
    }));
g.push(t)
};
for (h.s(); !(s = h.n()).done;) m()
} catch (e) {

h.e(e)
} finally {

h.f()
}
return Promise.all(g)
};
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(420799)),
l = a(n(684190)),
s = a(n(999944)),
c = n(455494),
d = n(786643),
u = n(496933),
p = a(n(520789)),
g = a(n(169096));

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var m = new Map,
y = new Map,
_ = {

    prepare: void 0,
    cut: void 0,
    finish: void 0
},
v = !1,
C = .08,
b = .03,
S = .2,
w = function() {

    return (0, s.default)((function e(t, n) {

        if ((0, l.default)(this, e), this._areaInfo = t, this._cabinets = t.cabinets, this._areaInfo.path = this._areaInfo.path.filter((function(e, t, n) {

            return e instanceof Array  &&  e.length  >=  2
        })), this._isInvalidPath = 0   == =  this._areaInfo.path.length, !this._isInvalidPath) {

        if (this._workPath = this._areaInfo.path.shift(), this._areaInfo.startLine) this._referencePos = this._areaInfo.startLine.at(.5);
        else {

            var a = this._findClosestBaseCabinet(this._workPath[0]),
            o = HSCore.Util.Math.rotatePointCW({

                x: 0,
                y: 0,
                z: 0
            }, {

            x: -.2,
            y: -.2,
            z: 0
        }, a.rotation);
    this._referencePos = new THREE.Vector3(a.x + o.x, a.y + o.y, a.z)
}
HSCore.Util.Math.Vec2.distance(this._workPath[0], this._referencePos) > HSCore.Util.Math.Vec2.distance(this._workPath[this._workPath.length - 1], this._referencePos)  &&  this._workPath.reverse();
var i = [],
r = [];
HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

    e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BaseCabinet) ? i.push(e) : (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallBasedCabinet)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.OpenCabinet)  &&  e.z > 1)  &&  r.push(e)
}));
var s = this._findClosestBaseCabinet(this._workPath[0]);
this._height = s.z + s.ZLength + t.height, this._baseCabinets = i, this._topCabinets = r, this._initByWorkSegement(), this._offsetAgainstBoundary = b, this._lastPlacedMeta = void 0
}
}), [{

    key: "_initByWorkSegement",
    value: function() {

        var e = HSCore.Util.Math.Vec2.lerp(this._workPath[0], this._workPath[1], .5),
        t = this._findClosestBaseCabinet(e);
        this._depth = t.YLength, this._moveDirection = new THREE.Vector3(this._workPath[1].x - this._workPath[0].x, this._workPath[1].y - this._workPath[0].y, 0).normalize();
        var n = new THREE.Vector3(0, 0, 1),
        a = new THREE.Vector3(0, 0, 0).cross(n, this._moveDirection),
        o = new THREE.Vector3(this._referencePos.x - e.x, this._referencePos.y - e.y, 0).normalize();
        a.dot(o) < 0  &&  a.negate(), this._frontDir = a;
        var i = HSCore.Util.Math.lineLineAngleCCW({

            x: 0,
            y: 0
        }, this._frontDir, {

        x: 0,
        y: 0
    }, {

    x: 0,
    y: -1
});
this._rotation = -i, this._height = t.z + t.ZLength + this._areaInfo.height
}
}, {

key: "_moveToNextSegment",
value: function() {

    if (this._workPath.length  <=  2) return 0   == =  this._areaInfo.path.length ? (this._workPath = [], !1) : (this._workPath = this._areaInfo.path.shift(), HSCore.Util.Math.Vec2.distance(this._workPath[0], this._referencePos) > HSCore.Util.Math.Vec2.distance(this._workPath[this._workPath.length - 1], this._referencePos)  &&  this._workPath.reverse(), this._initByWorkSegement(), !0);
    this._workPath.shift();
    var e = this._workPath[0],
    t = this._workPath[1],
    n = HSCore.Util.Math.Vec2.distance(e, t);
    if (n  >=  this._depth) {

        var a = (this._lastPlacedMeta ? this._lastPlacedMeta.YLength : .556) + C + 2 * b;
        this._workPath[0] = HSCore.Util.Math.Vec2.lerp(e, t, a / n)
    } else this._workPath = this._workPath.slice(2);
return this._workPath.length  >=  2 ? (this._initByWorkSegement(), !0) : (this._workPath = [], !1)
}
}, {

key: "_findClosestBaseCabinet",
value: function(e) {

    return M(this._baseCabinets, e)
}
}, {

key: "_choseContentToBePlaced",
value: function(e) {

    var t = HSCore.Util.Math.Vec2.distance(this._workPath[0], this._workPath[1]),
    n = e.filter((function(e, n, a) {

        return e.XLength < t
    }));
if (n.length > 0) return n[T(n.length - 1)]
}
}, {

key: "_adaptZLength",
value: function(e, t, n, a) {

    if (this._topCabinets.length > 0) {

        var o = {

            x: t.x,
            y: t.y
        },
    i = this._topCabinets.slice();
    if (i.sort((function(e, t) {

        return HSCore.Util.Math.Vec2.distance(e, o) - HSCore.Util.Math.Vec2.distance(t, o)
    })), HSCore.Util.Math.Vec2.distance({

    x: i[0].x,
    y: i[0].y
}, o)  <=  S + i[0].XLength / 2) {

var r = i[0].z - this._height;
if (e.ZLength > r) return a.find((function(e, t, a) {

    return e.ZLength < r  &&  e.XLength < n
}))
}
}
return e
}
}, {

key: "findPlaceForContent",
value: function(e) {

    if (!0  ! ==   this._isInvalidPath  &&  !(this._workPath.length < 2  ||  0   == =  e.metas.length)) {

        var t = this._choseContentToBePlaced(e.metas);
        if (void 0   == =  t) return this._moveToNextSegment() ? this.findPlaceForContent(e) : void 0;
        var n = void 0,
        a = HSCore.Util.Math.Vec2.distance(this._workPath[0], this._workPath[1]);
        if (a > t.XLength  &&  this._depth > t.YLength) {

            for (var o = a; o > t.XLength;) o  -=  S;
            o  +=  S, o = Math.min(a, o);
            var i = t.YLength + C < this._depth ? C : .02,
            r = this._frontDir.clone().multiplyScalar(i + t.YLength / 2),
            l = this._moveDirection.clone().multiplyScalar(o / 2),
            s = {

                x: this._workPath[0].x + r.x + l.x,
                y: this._workPath[0].y + r.y + l.y,
                z: this._height
            };
        return this._workPath[0].x = this._workPath[0].x + 2 * l.x, this._workPath[0].y = this._workPath[0].y + 2 * l.y, void 0  ! ==   (t = this._adaptZLength(t, s, o, e.metas))  &&  (n = {

            meta: t,
            location: s,
            rotation: this._rotation
        }, this._lastPlacedMeta = t), a - o  ==  0  &&  this._moveToNextSegment(), n
}
}
}
}])
}();

function I(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : void 0,
    o = HSApp.App.getApp().transManager,
    i = o.createRequest(HSFPConstants.RequestType.AddProduct, [e, t, n, null, a]);
    return o.commit(i),
    i.result
}

function M(e, t) {

    var n = void 0;
    void 0   == =  e ? (n = [], HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BaseCabinet)  &&  n.push(e)
    }))) : n = e.slice(),
n.sort((function(e, n) {

    return HSCore.Util.Math.Vec2.distance({

        x: e.x,
        y: e.y
    }, t) - HSCore.Util.Math.Vec2.distance({

    x: n.x,
    y: n.y
}, t)
}));
var a = n.find((function(e, t, n) {

    return !HSCore.Util.PAssemblyBody.isFiveCornerCabinet(e)  &&  !HSCore.Util.PAssemblyBody.isStrightCornerCabinet(e)
}));
return a  ||  n[0]
}

function A(e, t, n) {

    var a = t.start.clone(),
    o = t.end.clone(),
    i = (new THREE.Vector3).subVectors(o, a).normalize();
    o.addScaledVector(i, .01),
    a.addScaledVector(i.negate(), .01);
    var r = e.slice(),
    l = r.length,
    s = void 0,
    c = 0;
    for (c = 0; c < l - 1  &&  !s  &&  !(s = HSCore.Util.Math.segmentSegmentIntersection(a, o, r[c], r[c + 1])); c++);
    if (s) {

        var d = r.slice(0, c + 1);
        d.push(s);
        var u = [s].concat(r.slice(c + 1));
        if (HSCore.Util.Math.isSamePoint(u[0], u[1], .001)  &&  (u.shift(), u.length  >=  2  &&  HSCore.Util.Math.isParallel(u[0], u[1], t.start, t.end))) {

            var p = HSCore.Util.Math.Vec2.distance(t.start, t.end),
            g = HSCore.Util.Math.Vec2.distance(u[0], u[1]);
            p < g - S ? u[0] = HSCore.Util.Math.Vec2.lerp(u[0], u[1], p / g) : u.shift()
        }
    r = [d,
        u]
}
return n  &&  r[0].length > 0  &&  r[1].length > 0  &&  r.sort((function(e, t) {

    return HSCore.Util.Math.closestDistanceToPolygon(n, e) - HSCore.Util.Math.closestDistanceToPolygon(n, t)
})),
r
}

function T(e) {

    return Math.round(Math.random() * e)
}

function x(e, t) {

    if (1   == =  t) return [Math.round(Math.random() * e)];
    var n = [];
    if (t > e + 1)
    for (var a = 0; a  <=  e; a++) n.push(a);
    else
    for (; n.length < t;) {

        var o = Math.round(Math.random() * e);
        - 1   == =  n.indexOf(o)  &&  n.push(o)
    }
return n
}

function E(e, t) {

    var n = e.slice();
    return 0   == =  e.length  ||  1   == =  e.length  ||  e.length  <=  t ? n : x(n.length - 1, t).map((function(e, t, a) {

        return n[e]
    }))
}

function k(e, t) {

    for (var n = e.slice(), a = [], o = {

        x: t.x,
        y: t.y
    }, i = 0; i < n.length - 1; i++) {

    var r = HSCore.Util.Math.getPerpendicularIntersect(o, n[i], n[i + 1]),
    l = [];
    if (r) {

        var s = new HSCore.Util.Math.Vec2(n[i + 1].x - n[i].x, n[i + 1].y - n[i].y).normalize(),
        c = s.clone().scale(-1).scale(t.XLength / 2).add(r);
        HSCore.Util.Math.isPointInLineSegment(c, n[i], n[i + 1], .001)  &&  l.push([e[i], c]);
        var d = s.scale(t.XLength / 2).add(r);
        HSCore.Util.Math.isPointInLineSegment(d, n[i], n[i + 1], .001)  &&  l.push([d, n[i + 1]]),
        0   == =  l.length  &&  l.push([n[i], n[i + 1]])
    }
a.push.apply(a, l)
}
return a
}

function P(e, t) {

    var n,
    a = [e.slice()],
    o = f(t);
    try {

        for (o.s(); !(n = o.n()).done;) {

            var i,
            l = n.value,
            s = [],
            c = f(a);
            try {

                for (c.s(); !(i = c.n()).done;) {

                    var d = k(i.value, l);
                    s.push.apply(s, (0, r.default)(d))
                }
        } catch (e) {

        c.e(e)
    } finally {

    c.f()
}
a = s
}
} catch (e) {

o.e(e)
} finally {

o.f()
}
return a
}

function H(e, t) {

    var n = e.path,
    a = e.cabinets[0];
    if (a) {

        var o = e.refDir,
        i = e.height,
        l = e.referencePos;
        if (i  +=  a.z + a.ZLength, !l  ||  !o) {

            l = (0, u.convert2Model)({

                x: -.2,
                y: 0,
                z: 0
            }, a);
        o = (0, u.convert2Model)({

            x: .2,
            y: 0,
            z: 0
        }, a)
}
var s = new p.default(a, a).getSnapEgdes();
s.sort((function(e, t) {

    return (0, d.getDistToLine)(l, e) - (0, d.getDistToLine)(l, t)
}));
var c = new THREE.Vector3(a.x, a.y, a.z),
g = HSCore.Util.Room.getRoomContentIn(a),
h = [];
g.forEachWall((function(e) {

    HSCore.Util.Math.lineSegmentIntersection(s[0].start, s[0].end, e.from, e.to)  &&  h.push(e)
})),
h.sort((function(e, t) {

    return HSCore.Util.Math.closestDistanceToSegment(c, e.from, e.to) - HSCore.Util.Math.closestDistanceToSegment(c, t.from, t.to)
}));
var m = h[0],
y = [];
m.forEachContent((function(e) {

    e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Window)  &&  y.push(e)
}));
for (var _ = -1, v = void 0, C = 0; C < n.length - 1; C++) {

    var w = HSCore.Util.Math.closestDistanceToSegment(c, n[C], n[C + 1]);
    (void 0   == =  v  ||  w < v)  &&  (v = w, _ = C)
}
var M = [n[_],
    n[_ + 1]],
A = new THREE.Vector3;
A.subVectors(n[_ + 1], n[_]).normalize(),
A.dot(o) < 0  &&  M.reverse();
var T = k(M, a);
if (T = T.filter((function(e, t, n) {

    return HSCore.Util.Math.Vec2.distance(e[0], e[1]) > S
})), y.length > 0) {

var x,
E = [],
H = f(T);
try {

    for (H.s(); !(x = H.n()).done;) {

        var D = P(x.value, y);
        E.push.apply(E, (0, r.default)(D))
    }
} catch (e) {

H.e(e)
} finally {

H.f()
}
T = E.filter((function(e, t, n) {

    return HSCore.Util.Math.Vec2.distance(e[0], e[1]) > S
}))
}
if (0  ! ==   T.length) {

    T.forEach((function(e, t, n) {

        e.sort((function(e, t) {

            return HSCore.Util.Math.Vec2.distance(e, c) - HSCore.Util.Math.Vec2.distance(t, c)
        }))
})),
Math.random() > .5  &&  T.reverse();
var R,
z = f(T);
try {

    var B = function() {

        var e = R.value,
        n = HSCore.Util.Math.Vec2.distance(e[0], e[1]) - .1,
        o = t.filter((function(e, t, a) {

            return e.XLength < n
        }));
    if (o.length > 0) {

        var r = o[Math.round(Math.random(o.length - 1))],
        s = r.XLength,
        c = new THREE.Vector3(e[1].x - e[0].x, e[1].y - e[0].y, 0);
        c.normalize();
        var d = new THREE.Vector3(e[0].x, e[0].y, 0);
        d.addScaledVector(c, s / 2 + b),
        d.z = i + .08;
        var u = new THREE.Vector3,
        p = HSCore.Util.Math.getPerpendicularIntersect(l, e[0], e[1]),
        g = {

            x: p.x,
            y: p.y,
            z: l.z
        };
    u.subVectors(l, g).normalize();
    var f = I(r, d.addScaledVector(u, r.YLength / 2), a.rotation);
    return void 0  ! ==   f  &&  f.push(f),
    1
}
};
for (z.s(); !(R = z.n()).done  &&  !B(););
} catch (e) {

z.e(e)
} finally {

z.f()
}
}
}
}

function D(e) {

    ! function(e, t) {

        var n = e.cabinets[0],
        a = n.z + n.ZLength + e.height,
        o = void 0;
        if (n.contents  &&  Object.values(n.contents).forEach((function(e) {

            e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.RangeCooktop)  &&  (o = e)
        })), o) {

        var i,
        r = [],
        l = f(x(t.length - 1, 2));
        try {

            for (l.s(); !(i = l.n()).done;) {

                var s = i.value;
                r.push(t[s])
            }
    } catch (e) {

    l.e(e)
} finally {

l.f()
}
for (var c = o.XLength, d = (o.YLength, [{

        x: -c / 4,
        y: 0,
        z: 0
    }, {

    x: c / 4,
    y: 0,
    z: 0
}]), p = Math.min(d.length, r.length), g = 0; g < p; g++) {

var h = (0, u.convert2Model)(d[g], n);
h.z = a + .05;
var m = I(r[g], h, n.rotation);
void 0  ! ==   m ? m.push(m) : r[g]
}
}
}(e, e.contentDefs[0].metas),
H(e, e.contentDefs[1].metas)
}

function R(e) {

    var t = e.contentDefs.length,
    n = _[e.type];
    (v  ||  void 0   == =  n)  &&  (n = new w(e, t), _[e.type] = n);
    for (var a = e.contentDefs.length, o = 0; o < a; o++)
    for (var i = e.contentDefs[o], r = 0, l = [i.metas]; r < l.length; r++) {

        var s = l[r];
        i.metas = s;
        var c = n.findPlaceForContent(i);
        if (c) {

            var d = I(c.meta, c.location, c.rotation);
            void 0  ! ==   d ? d.push(d) : (metaToBePlaced, e.type)
        }
}
}

function z(e, t) {

    var n = e instanceof Array ? e[0] : e;
    if (n.length > 2) {

        var a = void 0;
        void 0  ! ==   t ? a = t.slice() : (a = [], HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

            e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BaseCabinet)  &&  a.push(e)
        })));
    var o = function(e, t) {

        var n = HSCore.Util.Math.Vec2.lerp(e, t, .5),
        o = HSCore.Util.Math.Vec2.distance(e, t);
        if (a.sort((function(e, t) {

            return HSCore.Util.Math.Vec2.distance({

                x: e.x,
                y: e.y
            }, n) - HSCore.Util.Math.Vec2.distance({

            x: t.x,
            y: t.y
        }, n)
})), o < a[0].YLength + .05) {

var i = HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, {

x: 0,
y: -1
}, a[0].rotation);
return HSCore.Util.Math.isParallel({

    x: 0,
    y: 0
}, i, e, t)
}
return !1
};
o(n[0], n[1])  &&  n.shift(),
o(n[n.length - 1], n[n.length - 2])  &&  n.pop()
}
return n
}

function B() {

    return B = (0, i.default)(o.default.mark((function e(t, n) {

        var a, i, l, s, c, d, u, p, h, _, v, C, b, S, w, I, M, A, T, x, k, P, H = arguments;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                a = H.length > 2  &&  void 0  ! ==   H[2] ? H[2] : 4, i = !(H.length > 3  &&  void 0  ! ==   H[3])  ||  H[3], l = [], s = [], c = n[t], d = f(c), e.prev = 1, d.s();
                case 2:
                if ((u = d.n()).done) {

                    e.next = 8;
                    break
                }
            if (p = u.value, h = p.label, _ = p.tag, v = p.allowMutiple, C = void 0, void 0  ! ==   _  &&  !i) {

                e.next = 3;
                break
            }
        C = p.defaultItems, e.next = 6;
        break;
        case 3:
        if (!y.has(_)) {

            e.next = 4;
            break
        }
    C = y.get(_), e.next = 6;
    break;
    case 4:
    return e.next = 5, g.default.getProductsByTag(_);
    case 5:
    (b = e.sent)  &&  b.items  &&  b.items.length ? (S = b.items.map((function(e, t, n) {

        return e.id
    })), y.set(_, S), C = S) : C = p.defaultItems;
case 6:
w = E(C, a), l.push.apply(l, (0, r.default)(w)), s.push({

    label: h,
    tag: _,
    allowMutiple: v,
    items: w,
    metas: []
});
case 7:
e.next = 2;
break;
case 8:
e.next = 10;
break;
case 9:
e.prev = 9, P = e.catch(1), d.e(P);
case 10:
return e.prev = 10, d.f(), e.finish(10);
case 11:
if (!((I = l.filter((function(e, t, n) {

    return !m.has(e)
}))).length > 0)) {

e.next = 13;
break
}
return M = HSApp.App.getApp().catalogManager, e.next = 12, M.getProductsBySeekIds(I);
case 12:
A = e.sent, Object.keys(A).forEach((function(e) {

    m.set(e, A[e])
}));
case 13:
for (T = 0, x = s; T < x.length; T++)(k = x[T]).metas = k.items.map((function(e, t, n) {

    return m.get(e)
}));
return e.abrupt("return", s);
case 14:
case "end":
return e.stop()
}
}), e, null, [
[1, 9, 10, 11]
])
}))),
B.apply(this, arguments)
}
var L = {

    prepare: [{

            label: "碗碟",
            tag: "961250f9-3a5c-4f85-8f5a-d7a73f08be5e",
            allowMutiple: !0,
            items: [],
            defaultItems: ["3112d1e9-885b-41c2-a0a0-c251c2b9d4c6",
                "459b5a4c-c5bf-4a1e-92b8-8bb2fd48cead",
                "b6eddb2c-87c3-4feb-8d15-f190309b2a8f",
                "ed2f5495-dced-4206-8909-cf6b907f6f0f"]
        },
    {

        label: "蔬果",
        tag: "d0cec53d-b575-4b34-8ddd-01687ad98af6",
        allowMutiple: !1,
        items: [],
        defaultItems: ["34d707ef-cf9a-4c65-b0db-eb1cb7d12b45",
            "6b6ead72-dc08-4bc2-90d2-bfa1f8a45436"]
    },
{

    label: "绿植",
    tag: "a8804001-be90-4170-84bd-314501f2e55e",
    allowMutiple: !1,
    items: [],
    defaultItems: ["7160b80a-6b55-4f23-9867-a4c6905b1dd5",
        "08ceaff3-211d-4fa6-adf5-e53a26fb8854",
        "57107f15-4222-4d9d-bc56-618177be077c",
        "a66918a8-8a64-48c0-8c7b-5d806a8795a0",
        "6727d8c3-05bc-4c7a-a876-a38cfbc6e0f2",
        "e1e4030c-ab87-4b6c-be78-cc03f5098d06"]
}],
cut: [{

        label: "瓶罐",
        tag: "0d0e47af-2ff4-439c-b4b3-1ac9de8a805f",
        allowMutiple: !0,
        items: [],
        defaultItems: ["6ba60989-455b-4886-a569-e4f99ecd24ca",
            "44d9adc2-ed75-469d-b740-1937b2ccd14f",
            "4452adb0-0592-4a0d-8925-14e1add19300"]
    },
{

    label: "砧板",
    tag: "6f103047-9333-4b01-8822-cd42b4de22ec",
    allowMutiple: !1,
    items: [],
    defaultItems: ["ab423569-c21c-4bc1-aa55-fb633a582f15",
        "54fd1c83-5d11-4f2d-ae89-a0d7f4aaba53",
        "4b07ae6b-d85a-4342-ab59-418f3aebe771"]
},
{

    label: "调味品",
    tag: "63fcdd2a-a222-4f6c-954d-a1424ebf1b95",
    allowMutiple: !0,
    items: [],
    defaultItems: ["22e2cf64-73a6-496d-8427-3d03de9b9395",
        "a31115ec-a5ce-4ab7-9e0a-a87b2d29c8c0",
        "154a9046-fc1a-4d97-8ffa-0d9a6f5b629e"]
},
{

    label: "刀具",
    tag: "e2078427-5f14-4eb7-8a73-03a0269bd369",
    allowMutiple: !1,
    items: [],
    defaultItems: ["336f49ce-332d-47b2-9c78-923bc628f9db",
        "7256ae8b-24c7-4f82-9fc3-1c592ad2f200",
        "2d992902-6fb3-4a65-971c-1152cb22f600",
        "8887d755-05e8-49ed-89c2-e900b475ac38"]
}],
finish: [{

        label: "瓶罐",
        tag: "de82aba6-7382-4c66-8936-b351582c75ae",
        allowMutiple: !1,
        items: [],
        defaultItems: ["23570442-4ea8-44c3-996c-42a1fa5c898a",
            "19eb63a3-2174-475f-b85f-c670fe2adc72",
            "f055b81f-febd-452b-b73c-fd45b5df5522",
            "515d0e5e-3c19-493c-8c12-15dd5720eece",
            "3fe9b3c3-01b7-4f82-9991-765c219e3710",
            "ed2f5495-dced-4206-8909-cf6b907f6f0f",
            "fdc2133c-edbe-4b0d-846f-77019989b2f4"]
    },
{

    label: "碗碟",
    tag: "7d9706dd-906a-4f35-b5d4-d9e184a6d95b",
    allowMutiple: !0,
    items: [],
    defaultItems: ["b1579f99-0d2a-4fc9-99b0-c1520699ac59",
        "97bcac64-cfb4-48b5-86a2-d2a99bde7221",
        "992fd7ab-834e-4ea6-84e6-94434dd90aec"]
},
{

    label: "食物",
    tag: "3e050617-f873-4156-8217-0cdb558c5363",
    allowMutiple: !0,
    items: [],
    defaultItems: ["b8fc96f4-2783-4c1e-a634-95d2ff4be8ac",
        "cee8115e-7ed0-428b-b0b2-4b23e93a9f64",
        "67c4fbb3-5c92-4972-81a2-5e11da8bdb66",
        "da1f633e-d563-40ae-9d1a-dcd40f41d88e"]
},
{

    label: "小家电",
    tag: "0f52e997-212c-443e-8d01-292985393276",
    allowMutiple: !0,
    items: [],
    defaultItems: ["92f441ec-71a0-4fb2-8276-0af898330848",
        "ca3a97e9-b77a-4063-bf7a-74e71274b84a",
        "4410381e-9216-4736-bf19-67c876f8c8cc",
        "cf41b2bf-6733-477f-b56b-bac772642d66",
        "4c07876c-ab09-4169-bf7d-c206180bb350",
        "5a04fb11-4584-424b-948b-b8c8484f3943"]
}],
cook: [{

        label: "灶具",
        tag: "127eef42-0220-4f51-8049-da3650344633",
        allowMutiple: !0,
        items: [],
        defaultItems: ["33314349-ef47-4ecb-9baf-3d2f94ac0c36",
            "33e7674a-ea87-4239-aa80-f886a2b93b1f"]
    },
{

    label: "挂件",
    tag: "8df787b3-7447-4097-b9ab-219639c432f5",
    allowMutiple: !1,
    items: [],
    defaultItems: ["b5d2be09-8668-4ccf-b40a-962e2c1b681b",
        "51d16367-5ff5-4f05-aa7e-8a9311072c70",
        "71368fe4-3019-42fe-8a4a-39e4e043c616",
        "2364dc9d-d995-4b11-bd83-0c560d0c6182"]
}]
}
}
