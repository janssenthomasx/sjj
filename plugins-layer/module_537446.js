/**
 * Module: module_537446
 * Original ID: 537446
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.exportFloorplanModificationTarget = function(e, t) {

    var n,
    i = t  ||  {
    },
l = i.doorCategories,
u = void 0   == =  l ? [] : l,
c = i.windowCategories,
d = void 0   == =  c ? [] : c,
p = i.wallOpeningCategory,
f = void 0   == =  p ? {
} : p,
h = i.riserCategory,
g = void 0   == =  h ? {
} : h,
y = i.outletCategory,
v = void 0   == =  y ? {
} : y,
m = i.squareColumnCategory,
S = void 0   == =  m ? {
} : m,
C = i.roundColumnCategory,
_ = void 0   == =  C ? {
} : C,
M = i.EXT_DOOR_SEEKIDS,
P = void 0   == =  M ? [] : M,
k = i.EXT_WINDOW_SEEKIDS,
b = void 0   == =  k ? [] : k,
H = e  ||  (null   == =  (n = HSApp)  ||  void 0   == =  n  ||  null   == =  (n = n.App)  ||  void 0   == =  n  ||  null   == =  (n = n.getApp())  ||  void 0   == =  n  ||  null   == =  (n = n.floorplan)  ||  void 0   == =  n  ||  null   == =  (n = n.scene)  ||  void 0   == =  n ? void 0 : n.activeLayer);
if (!H) throw new Error("无法获取目标层");
var w = [],
E = function() {

    return Object.values(H.walls  ||  {
    })
};
E().forEach((function(e) {

    new o.default.Loop(e.crossPath).toPath(o.default.DiscreteParameter.HIGH).forEach((function(e) {

        return w.push(e)
    }))
})),
Object.values(H.structures  ||  {
}).filter((function(e) {

return e instanceof r.HSCore.Model.NCustomizedStructure  &&  e.isWallPart()
})).forEach((function(e) {

new o.default.Loop(e.profile).toPath(o.default.DiscreteParameter.HIGH).forEach((function(e) {

    return w.push(e)
}))
}));
var x = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0;
    return [e.x,
        e.y,
        t]
},
L = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    n = e.getAllCurves();
    if (0   == =  n.length) return [];
    var i = [];
    if (n.forEach((function(e) {

        if (0   == =  i.length  &&  i.push(e.getStartPt()), e.isLine2d()) i.push(e.getEndPt());
        else {

            var t = [];
            if (w.forEach((function(n) {

                e.containsPoint(n)  &&  t.every((function(e) {

                    return !e.equals(n)
                }))  &&  t.push(n)
        })), t.length > 0) {

        var n = e.getStartPt(),
        a = e.getEndPt();
        t.every((function(e) {

            return !e.equals(n)
        }))  &&  t.push(n), t.every((function(e) {

        return !e.equals(a)
    }))  &&  t.push(a);
var r = new Map;
t.forEach((function(t) {

    return r.set(t, e.getParamAt(t))
})), t.sort((function(e, t) {

return r.get(e) - r.get(t)
}));
for (var o = 1; o < t.length; o++) i.push(t[o])
} else {

var s = e.discrete();
if (s.length > 1)
for (var l = 1; l < s.length; l++) i.push(s[l]);
else 1  ! ==   s.length  ||  s[0].equals(e.getStartPt())  ||  i.push(s[0])
}
}
})), i.length > 1) {

var a = i[0],
r = i[i.length - 1];
a.equals(r)  &&  i.pop()
}
return i.map((function(e) {

    return x(e, t)
}))
},
T = function(e) {

    var t,
    n;
    return (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (t = r.HSCore.Util)  ||  void 0   == =  t  ||  null   == =  (t = t.Content)  ||  void 0   == =  t ? void 0 : t.isDoorOpening(e))  ||  (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (n = r.HSCore.Model)  ||  void 0   == =  n ? void 0 : n.ParametricDoor)  &&  e instanceof r.HSCore.Model.ParametricDoor  ||  P.includes(e.metadata.id)
},
A = function(e) {

    var t,
    n;
    return (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (t = r.HSCore.Util)  ||  void 0   == =  t  ||  null   == =  (t = t.Content)  ||  void 0   == =  t ? void 0 : t.isWindow(e))  ||  (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (n = r.HSCore.Util)  ||  void 0   == =  n  ||  null   == =  (n = n.Content)  ||  void 0   == =  n ? void 0 : n.isParametricWindow(e))  ||  b.includes(e.metadata.id)
},
D = function(e) {

    var t,
    n,
    i;
    return (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (t = r.HSCore.Model)  ||  void 0   == =  t ? void 0 : t.NCustomizedFlue)  &&  e instanceof r.HSCore.Model.NCustomizedFlue  ||  (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (n = r.HSCore.Model)  ||  void 0   == =  n ? void 0 : n.NCustomizedRiser)  &&  e instanceof r.HSCore.Model.NCustomizedRiser  ||  (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (i = r.HSCore.Model)  ||  void 0   == =  i ? void 0 : i.NCustomizedOutlet)  &&  e instanceof r.HSCore.Model.NCustomizedOutlet
},
I = function(e) {

    var t,
    n;
    return (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (t = r.HSCore.Model)  ||  void 0   == =  t ? void 0 : t.NCustomizedSquareColumn)  &&  e instanceof r.HSCore.Model.NCustomizedSquareColumn  ||  (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (n = r.HSCore.Model)  ||  void 0   == =  n ? void 0 : n.NCustomizedCircleColumn)  &&  e instanceof r.HSCore.Model.NCustomizedCircleColumn
},
R = (G = Object.values(H.openings  ||  {
}), W = Object.values(H.parametricOpenings  ||  {
}), G.concat(W).filter((function(e) {

return T(e)
}))).map((function(e) {

return function(e) {

    var t, n, i, s, l, c, d = [];
    null  ! ==   r.HSCore  &&  void 0  ! ==   r.HSCore  &&  null  ! ==   (t = r.HSCore.Model)  &&  void 0  ! ==   t  &&  t.Opening  &&  e instanceof r.HSCore.Model.Opening  &&  (d = e.bottomProfile), null  ! ==   r.HSCore  &&  void 0  ! ==   r.HSCore  &&  null  ! ==   (n = r.HSCore.Model)  &&  void 0  ! ==   n  &&  n.ParametricOpening  &&  e instanceof r.HSCore.Model.ParametricOpening  &&  (d = e.bottomProfile[0]), d.length  ||  (e.refreshBoundInternal(), d = e.outline.map((function(e) {

        return new o.default.Vector2(e)
    })));
var p = new o.default.Loop(d),
h = (null   == =  (i = [].concat((0, a.default)(u), [f]).find((function(t) {

    var n;
    return t.categoryId   == =  (null   == =  (n = e.metadata)  ||  void 0   == =  n  ||  null   == =  (n = n.categories)  ||  void 0   == =  n ? void 0 : n[0])
})))  ||  void 0   == =  i ? void 0 : i.name)  ||  "",
g = (null   == =  (s = e.metadata.attributes.find((function(e) {

    return "attr-door-sub-type"   == =  e.id
})))  ||  void 0   == =  s  ||  null   == =  (s = s.values[0])  ||  void 0   == =  s ? void 0 : s.id)  ||  null;
return {

    id: e.id,
    type: h,
    subType: g,
    width: e.XSize,
    thickness: e.YSize,
    height: e.ZSize,
    is_entrance: (null   == =  (l = e.linkFaces)  ||  void 0   == =  l ? void 0 : l.some((function(e) {

        var t;
        return 0   == =  (null   == =  (t = e.spaceInfos)  ||  void 0   == =  t ? void 0 : t.length)
    })))  ||  !1,
swing: e.swing,
host: null   == =  (c = e.getHost())  ||  void 0   == =  c ? void 0 : c.id,
x: e.x,
y: e.y,
z: e.z,
XRotation: e.XRotation,
YRotation: e.YRotation,
ZRotation: e.ZRotation,
XLength: e.XLength,
YLength: e.YLength,
ZLength: e.ZLength,
XScale: e.XScale,
YScale: e.YScale,
ZScale: e.ZScale,
coords: L(p, e.z)
}
}(e)
})),
O = function() {

    var e = Object.values(H.openings  ||  {
    }),
t = Object.values(H.parametricOpenings  ||  {
});
return e.concat(t).filter((function(e) {

    return A(e)
}))
}().map((function(e) {

return function(e) {

    var t, n, i, a, s, l, u = [];
    null  ! ==   r.HSCore  &&  void 0  ! ==   r.HSCore  &&  null  ! ==   (t = r.HSCore.Model)  &&  void 0  ! ==   t  &&  t.Opening  &&  e instanceof r.HSCore.Model.Opening  &&  (u = e.bottomProfile), null  ! ==   r.HSCore  &&  void 0  ! ==   r.HSCore  &&  null  ! ==   (n = r.HSCore.Model)  &&  void 0  ! ==   n  &&  n.ParametricOpening  &&  e instanceof r.HSCore.Model.ParametricOpening  &&  (u = e.bottomProfile[0]), u.length  ||  (e.refreshBoundInternal(), u = e.outline.map((function(e) {

        return new o.default.Vector2(e)
    })));
var c = new o.default.Loop(u);
return {

    id: e.id,
    type: (null   == =  (i = d.find((function(t) {

        var n;
        return t.categoryId   == =  (null   == =  (n = e.metadata)  ||  void 0   == =  n  ||  null   == =  (n = n.categories)  ||  void 0   == =  n ? void 0 : n[0])
    })))  ||  void 0   == =  i ? void 0 : i.name)  ||  "",
host: null   == =  (a = e.getHost())  ||  void 0   == =  a ? void 0 : a.id,
thickness: null  ! ==   (s = e.thickness)  &&  void 0  ! ==   s ? s : null   == =  (l = e.getHost())  ||  void 0   == =  l ? void 0 : l.width,
width: e.XSize,
height: e.ZSize,
x: e.x,
y: e.y,
z: e.z,
XRotation: e.XRotation,
YRotation: e.YRotation,
ZRotation: e.ZRotation,
XLength: e.XLength,
YLength: e.YLength,
ZLength: e.ZLength,
XScale: e.XScale,
YScale: e.YScale,
ZScale: e.ZScale,
coords: L(c, e.z)
}
}(e)
})),
F = E().map((function(e) {

    return {

        id: (t = e).id,
        thickness: t.width,
        width: t.width,
        height: t.height3d,
        type: t.wallType,
        from: t.from.toArray3(),
        to: t.to.toArray3(),
        curve: (n = t.curve, n.isLine2d() ? {

            type: n.getType(),
            start: x(n.getStartPt()),
            end: x(n.getEndPt())
        } : n.isArc2d() ? {

        type: n.getType(),
        start: x(n.getStartPt()),
        end: x(n.getEndPt()),
        center: x(n.getCenter()),
        radius: n.getRadius(),
        isCCW: n.isCCW()
    } : {

    type: n.getType(),
    start: x(n.getStartPt()),
    end: x(n.getEndPt())
}),
coords: L(new o.default.Loop(t.crossPath)),
is_bearing: t.isLoadBearing
};
var t, n
})),
U = Object.values(H.structures  ||  {
}).filter((function(e) {

return D(e)
})).map((function(e) {

return function(e) {

    var t, n, i;
    if (null  ! ==   o.default  &&  void 0  ! ==   o.default  &&  o.default.Arc2d  &&  (null   == =  (t = e.profile)  ||  void 0   == =  t ? void 0 : t[0]) instanceof o.default.Arc2d) {

        var a = new o.default.Box2,
        r = e.bound.center();
        a.setFromCenterAndSize(r, {

            x: e.bound.width,
            y: e.bound.height
        }), i = new o.default.Loop(a.getCornerPts())
} else i = new o.default.Loop(e.profile);
return {

    id: e.id,
    type: (null   == =  (n = [g, v].find((function(t) {

        var n;
        return t.categoryId   == =  (null   == =  (n = e.metadata)  ||  void 0   == =  n  ||  null   == =  (n = n.categories)  ||  void 0   == =  n ? void 0 : n[0])
    })))  ||  void 0   == =  n ? void 0 : n.name)  ||  "",
x: e.x,
y: e.y,
z: e.z,
XRotation: e.XRotation,
YRotation: e.YRotation,
ZRotation: e.ZRotation,
XLength: e.XLength,
YLength: e.YLength,
ZLength: e.ZLength,
XScale: e.XScale,
YScale: e.YScale,
ZScale: e.ZScale,
coords: L(i)
}
}(e)
})),
B = Object.values(H.structures  ||  {
}).filter((function(e) {

return I(e)
})).map((function(e) {

return {

    id: (t = e).id,
    type: (null   == =  (n = [S, _].find((function(e) {

        var n;
        return e.contentType   == =  (null   == =  (n = t.contentType)  ||  void 0   == =  n ? void 0 : n.getTypeString())
    })))  ||  void 0   == =  n ? void 0 : n.name)  ||  "",
x: t.x,
y: t.y,
z: t.z,
XRotation: t.XRotation,
YRotation: t.YRotation,
ZRotation: t.ZRotation,
XLength: t.XLength,
YLength: t.YLength,
ZLength: t.ZLength,
XScale: t.XScale,
YScale: t.YScale,
ZScale: t.ZScale,
coords: L(new o.default.Loop(t.profile))
};
var t, n
})),
V = function() {

    var e = [];
    return H.forEachRoom  &&  H.forEachRoom((function(t) {

        return e.push(t)
    })),
e
}(),
z = V.map((function(e) {

    return function(e) {

        var t, n, i = (null   == =  (t = e.roomInfos)  ||  void 0   == =  t ? void 0 : t.reduce((function(e, t) {

            var n, i;
            return e.push.apply(e, (0, a.default)(((null   == =  (n = t.structureFaceInfos)  ||  void 0   == =  n ? void 0 : n.outer)  ||  []).concat(((null   == =  (i = t.structureFaceInfos)  ||  void 0   == =  i ? void 0 : i.holes)  ||  []).flat()))), e
        }), []))  ||  [],
    s = Array.from(i.reduce((function(e, t) {

        var n, i;
        return ((null   == =  (n = t.face)  ||  void 0   == =  n ? void 0 : n.openings)  ||  []).concat((null   == =  (i = t.face)  ||  void 0   == =  i ? void 0 : i.parametricOpenings)  ||  []).filter((function(e) {

            return T(e)
        })).forEach((function(t) {

        return e.add(t.id)
    })), e
}), new Set)),
l = Array.from(i.reduce((function(e, t) {

    var n, i;
    return ((null   == =  (n = t.face)  ||  void 0   == =  n ? void 0 : n.openings)  ||  []).concat((null   == =  (i = t.face)  ||  void 0   == =  i ? void 0 : i.parametricOpenings)  ||  []).filter((function(e) {

        return A(e)
    })).forEach((function(t) {

    return e.add(t.id)
})), e
}), new Set)),
u = Array.from((e.roomInfos  ||  []).reduce((function(e, t) {

    return (t.structures  ||  []).filter((function(e) {

        return I(e)
    })).forEach((function(t) {

    return e.add(t.id)
})), e
}), new Set)),
c = Array.from((e.roomInfos  ||  []).reduce((function(e, t) {

    return (t.structures  ||  []).filter((function(e) {

        return D(e)
    })).forEach((function(t) {

    return e.add(t.id)
})), e
}), new Set));
return Object.values(H.structures  ||  {
}).forEach((function(t) {

var n;
null  ! ==   r.HSCore  &&  void 0  ! ==   r.HSCore  &&  null  ! ==   (n = r.HSCore.Model)  &&  void 0  ! ==   n  &&  n.NCustomizedOutlet  &&  t instanceof r.HSCore.Model.NCustomizedOutlet  &&  t.isContentInRoom  &&  t.isContentInRoom(e)  &&  c.push(t.id)
})), {

id: e.id,
type: e.roomType  ||  "",
area: e.getArea ? e.getArea() : 0,
coords: L(new o.default.Loop((null   == =  (n = e.worldRawPath2d)  ||  void 0   == =  n ? void 0 : n.outer)  ||  [])),
wall_list: Array.from((e.roomInfos  ||  []).reduce((function(e, t) {

    var n, i;
    return ((null   == =  (n = t.structureFaceInfos)  ||  void 0   == =  n ? void 0 : n.outer)  ||  []).concat(((null   == =  (i = t.structureFaceInfos)  ||  void 0   == =  i ? void 0 : i.holes)  ||  []).flat()).map((function(e) {

        return (e.linkStructures  ||  []).filter((function(e) {

            var t;
            return (null   == =  r.HSCore  ||  void 0   == =  r.HSCore  ||  null   == =  (t = r.HSCore.Model)  ||  void 0   == =  t ? void 0 : t.Wall)  &&  e instanceof r.HSCore.Model.Wall
        })).map((function(e) {

        return e.id
    }))
})).flat().forEach((function(t) {

return e.add(t)
})), e
}), new Set)),
door_list: s,
win_list: l,
pillar_list: u,
tube_list: c
}
}(e)
})),
N = function() {

    var e = [];
    return H.forEachContent((function(t) {

        return e.push(t)
    })),
e
}().map((function(e) {

return t = e, i = V.find((function(e) {

    return t.isContentInRoom(e)
})), a = t.seekId, r = t.contentType, o = t.metadata, s = t.XLength, l = t.YLength, u = t.ZLength, c = t.XScale, d = t.YScale, p = t.ZScale, f = t.x, h = t.y, g = t.z, y = t.XRotation, v = t.YRotation, m = t.ZRotation, S = t.id, C = t.flip, {

seekId: a,
contentType: r.getTypeString(),
categories: null  ! ==   (n = o.categories)  &&  void 0  ! ==   n ? n : [],
XLength: s,
YLength: l,
ZLength: u,
XScale: c,
YScale: d,
ZScale: p,
x: f,
y: h,
z: g,
XRotation: y,
YRotation: v,
ZRotation: m,
id: S,
flip: C,
roomId: null  ==  i ? void 0 : i.id
};
var t, n, i, a, r, o, s, l, u, c, d, p, f, h, g, y, v, m, S, C
})),
j = [];
var G,
W;
try {

    var q,
    K;
    if (null  ! ==   o.default  &&  void 0  ! ==   o.default  &&  null  ! ==   (q = o.default.MathAlg)  &&  void 0  ! ==   q  &&  q.BoolOperate2d  &&  null  ! ==   (K = H.slabBuilder)  &&  void 0  ! ==   K  &&  K.outWallRegions) {

        var J = [];
        H.forEachWall((function(e) {

            e instanceof r.HSCore.Model.Wall  &&  e.wallType   == =  r.HSCore.Model.WallTypeEnum.generic  &&  J.push(e)
        }));
    var Y = [],
    X = [];
    J.forEach((function(e) {

        e.crossPath.forEach((function(t) {

            return X.push({

                curve: t,
                lregion: e.id,
                id: "".concat(e.id, "_").concat(t.userData.tag, "_").concat(t.userData.index)
            })
    }))
})),
Object.values(e.structures).filter((function(e) {

    return e.isWallPart()
})).forEach((function(e) {

e.path.forEach((function(t) {

    X.push({

        curve: t,
        lregion: e.id,
        id: "".concat(e.id, "_").concat(t.userData.tag, "_").concat(t.userData.index)
    })
})), Y.push(new o.default.Loop(e.path))
}));
var Z,
$ = r.HSCore.Util.TgWall.PTInstance().exbool(X, 1e-6, {

    clean: 1,
    scaleFix: 0
}).list,
Q = r.HSCore.Util.TgWall.getGlobal2DOutputRegion($),
ee = $,
te = ee.filter((function(e) {

    return e.link.includes(Q)
})),
ne = function(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return s(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    l = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw r
}
}
}
}(ee);
try {

    for (ne.s(); !(Z = ne.n()).done;) {

        var ie = Z.value;
        te.includes(ie)  ||  ie.oldId  &&  ie.oldId.length > 1  &&  ie.link.some((function(e) {

            var t;
            return te.includes(e)  &&  1   == =  (null   == =  (t = e.oldId)  ||  void 0   == =  t ? void 0 : t.length)
        }))  &&  te.push(ie)
}
} catch (e) {

ne.e(e)
} finally {

ne.f()
}
for (var ae = te.map((function(e) {

    return new o.default.Loop(e.outer.map((function(e) {

        return e.isRev ? e.edge.curve.clone().reverse() : e.edge.curve
    })))
})), re = o.default.MathAlg.BoolOperate2d.polygonExUnion([].concat((0, a.default)(ae), Y)).reduce((function(e, t) {

return [].concat((0, a.default)(e), (0, a.default)(t.getLoops()))
}), []), oe = [], se = 0; se < re.length; se++) {

var le = re[se];
le.isAnticlockwise()  ||  le.reversed().calcArea() > .5  &&  oe.push(le.reversed())
}
j = oe.map((function(e) {

    return L(e)
}))
}
} catch (e) {

console.warn("计算户型外部墙体的内轮廓时出错:", e),
j = []
}
return {

    doors: R,
    windows: O,
    walls: F,
    pillars: B,
    tubes: U,
    rooms: z,
    contents: N,
    inner_space_coords: j
}
},
t.getElementAbsolutePosition = function(e) {

    var t = function(e) {

        var t = e.offsetLeft,
        n = e.offsetParent;
        for (; null  ! ==   n;) t  +=  n.offsetLeft,
        n = n.offsetParent;
        return t
    }(e),
n = function(e) {

    var t = e.offsetTop,
    n = e.offsetParent;
    for (; null  ! ==   n;) t  +=  n.offsetTop,
    n = n.offsetParent;
    return t
}(e);
return {

    left: t,
    top: n
}
};
var a = i(n(420799)),
r = n(635589),
o = i(n(815362));

function s(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
}
