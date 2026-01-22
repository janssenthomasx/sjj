/**
 * Module: module_902522
 * Original ID: 902522
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.fixForOpening = void 0;
var a = i(n(796219)),
o = i(n(420799)),
r = i(n(751224)),
l = i(n(815362)),
s = n(811291);

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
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
var o,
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
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.fixForOpening = function() {

    var e = (0, r.default)(a.default.mark((function e(t) {

        var n, i, u, d, p, g, h, f, m, v, y, A, C, S, w, _, M, b, P, x, E, k, H, T, I, R, F;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return n = HSApp.App.getApp().floorplan.scene.activeLayer, i = new Set, u = {

                    9: "入户门数量大于1",
                    10: "存在房间没有门或门洞",
                    11: "多个房门模型重叠",
                    12: "卫生间门数量大于1"
                }, d = [HSCore.Model.RoomTypeEnum.Bedroom, HSCore.Model.RoomTypeEnum.MasterBedroom, HSCore.Model.RoomTypeEnum.SecondBedroom], p = [HSCore.Model.RoomTypeEnum.Bathroom, HSCore.Model.RoomTypeEnum.BathroomDryArea, HSCore.Model.RoomTypeEnum.MasterBathroom, HSCore.Model.RoomTypeEnum.SecondBathroom], g = [HSCore.Model.RoomTypeEnum.Kitchen], h = [HSCore.Model.RoomTypeEnum.Balcony], f = [HSCore.Model.RoomTypeEnum.OtherRoom], m = new Set, v = new Set, y = function(e) {

                e.getUniqueParent().removeChild(e), e  &&  v.add(e)
            }, A = function() {

            var e = (0, r.default)(a.default.mark((function e(n, i, o) {

                var r;
                return a.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        return y(n), e.next = 1, t.addOpening(i, o);
                        case 1:
                        (r = e.sent)  &&  m.add(r);
                        case 2:
                        case "end":
                        return e.stop()
                    }
            }), e)
    })));
return function(t, n, i) {

    return e.apply(this, arguments)
}
}(), C = function(e) {

return e.linkFaces.map((function(e) {

    return e.roomInfos.map((function(e) {

        return e.floors.map((function(e) {

            return e.roomType
        }))
}))
})).flat(2)
}, S = function() {

return Object.values(HSApp.App.getApp().floorplan.scene.activeLayer.openings).concat(Object.values(HSApp.App.getApp().floorplan.scene.activeLayer.parametricOpenings)).filter((function(e) {

    return e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.ParametricDoor
}))
}, w = function() {

return S().filter((function(e) {

    return e.linkFaces.some((function(e) {

        return 0   == =  e.spaceInfos.length
    }))
}))
}, _ = function() {

return S().filter((function(e) {

    return e.contentType.isTypeOf("entry")
}))
}, M = function(e) {

return e.roomInfo.structureFaceInfos.outer.concat(e.roomInfo.structureFaceInfos.holes.flat()).reduce((function(e, t) {

    return [].concat((0, o.default)(e), (0, o.default)(t.face.openings.filter((function(e) {

        return HSCore.Util.Content.isDoorOpening(e)
    }))))
}), [])
}, b = function(e) {

return e.roomInfo.structureFaceInfos.outer.concat(e.roomInfo.structureFaceInfos.holes.flat()).reduce((function(e, t) {

    return [].concat((0, o.default)(e), (0, o.default)(t.face.openings.filter((function(e) {

        return HSCore.Util.Content.isWindow(e)
    }))))
}), [])
}, P = function(e) {

return e.linkFaces.reduce((function(e, t) {

    return [].concat((0, o.default)(e), (0, o.default)(t.spaceInfos.reduce((function(e, t) {

        return [].concat((0, o.default)(e), (0, o.default)(t.floors))
    }), [])))
}), [])
}, x = function(e) {

var t = M(e).reduce((function(e, t) {

    var n = P(t);
    return [].concat((0, o.default)(e), (0, o.default)(n))
}), []);
return Array.from(new Set(t)).filter((function(t) {

    return t  ! ==   e
}))
}, E = function(e) {

var t = b(e).reduce((function(e, t) {

    var n = P(t);
    return [].concat((0, o.default)(e), (0, o.default)(n))
}), []);
return Array.from(new Set(t)).filter((function(t) {

    return t  ! ==   e
}))
}, k = function(e) {

var t = null  ==  e ? void 0 : e.getUniqueParent();
return !!t  &&  !t.layerInfo.slabInfos.some((function(t) {

    return t.structures.filter((function(e) {

        return e instanceof HSCore.Model.Wall
    })).some((function(t) {

    return t   == =  e
}))
}))
}, H = function() {

var e = [];
return HSApp.App.getApp().floorplan.scene.activeLayer.forEachOpening((function(t) {

    return HSCore.Util.Content.isWallOpening(t)  &&  e.push(t)
})), HSApp.App.getApp().floorplan.scene.activeLayer.forEachParametricOpening((function(t) {

return HSCore.Util.Content.isWallOpening(t)  &&  e.push(t)
})), e
}, T = function(e) {

var t, n, i, a, r, s, u, d = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : .1,
p = new Set(e.linkFaces.reduce((function(e, t) {

    return [].concat((0, o.default)(e), (0, o.default)(t.openings), (0, o.default)(t.parametricOpenings))
}), [])),
g = new Set,
h = c(p);
try {

    for (h.s(); !(t = h.n()).done;) {

        var f = t.value;
        f  ! ==   e  &&  (n = e, i = f, a = void 0, r = void 0, s = void 0, u = void 0, a = new l.default.Box2(n.bottomProfile.map((function(e) {

            return e.getStartPt()
        }))), r = a.clone().setFromCenterAndSize(a.getCenter(), {

        x: a.getSize().x + d,
        y: a.getSize().y + d
    }), s = new l.default.Box2(i.bottomProfile.map((function(e) {

    return e.getStartPt()
}))), u = s.clone().setFromCenterAndSize(s.getCenter(), {

x: s.getSize().x + d,
y: s.getSize().y + d
}), r.containsBox(s)  &&  u.containsBox(a)  &&  g.add(f))
}
} catch (e) {

h.e(e)
} finally {

h.f()
}
return Array.from(g)
}, I = function() {

var e = (0, r.default)(a.default.mark((function e() {

    var n, o, r, l, u, g, m, v, y, x, H, T, I, R, F, L, D, B, W, U, O, N, z, V, G, j, q, Q, K, Y, J, X, Z, $, ee, te, ne;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = [HSCore.Model.RoomTypeEnum.LivingRoom, HSCore.Model.RoomTypeEnum.LivingDiningRoom], o = [HSCore.Model.RoomTypeEnum.DiningRoom], r = function(e, n) {

                if ("door"   == =  n  ||  "window"   == =  n) {

                    var i, a = e.XSize,
                    o = {

                        position: {

                            x: e.x,
                            y: e.y,
                            z: e.z
                        },
                    size: {

                        a: e.XSize,
                        b: e.YSize,
                        c: e.ZSize
                    },
                rotation: e.rotation,
                host: e.host,
                swing: e.swing
            };
        return "window"   == =  n ? i = a  <=  .9 ? s.OpeningTypeEnum.OtherNormalWindow1 : a  <=  1.3 ? s.OpeningTypeEnum.OtherNormalWindow2 : a  <=  1.7 ? s.OpeningTypeEnum.OtherNormalWindow3 : s.OpeningTypeEnum.OtherNormalWindow4 : "door"   == =  n  &&  (i = s.OpeningTypeEnum.NormalSingleDoor1), t.advanceHandler.isWindow(i) ? t.advanceHandler.isFloorBaseWindow(i) ? (o.position.z = .2, o.size.c = 2.2) : (o.position.z = .9, o.size.c = 1.5) : t.advanceHandler.isDoor(i)  &&  (o.position.z = 0, o.size.c = 2.1, o.size.a = .8), {

            geoInfo: o,
            type: i
        }
}
}, !((l = w()).length > 1)) {

e.next = 8;
break
}
u = function(e) {

    var t = C(e);
    return t.some((function(e) {

        return n.includes(e)
    })) ? 100 : t.some((function(e) {

    return o.includes(e)
})) ? 101 : t.some((function(e) {

return f.includes(e)
})) ? 200 : t.some((function(e) {

return d.includes(e)
})) ? 300 : 900
}, g = l.sort((function(e, t) {

return u(e) - u(t)
})).slice(1), m = c(g), e.prev = 1, m.s();
case 2:
if ((v = m.n()).done) {

    e.next = 5;
    break
}
return y = v.value, x = r(y, "window"), H = x.geoInfo, T = x.type, e.next = 3, A(y, T, H);
case 3:
i.add(9);
case 4:
e.next = 2;
break;
case 5:
e.next = 7;
break;
case 6:
e.prev = 6, $ = e.catch(1), m.e($);
case 7:
return e.prev = 7, m.f(), e.finish(7);
case 8:
if (!((l = _()).length > 1)) {

    e.next = 15;
    break
}
I = l.filter((function(e) {

    return k(e.host)
})), R = c(I), e.prev = 9, R.s();
case 10:
if ((F = R.n()).done) {

    e.next = 12;
    break
}
return L = F.value, D = r(L, "door"), B = D.geoInfo, W = D.type, e.next = 11, A(L, W, B);
case 11:
e.next = 10;
break;
case 12:
e.next = 14;
break;
case 13:
e.prev = 13, ee = e.catch(9), R.e(ee);
case 14:
return e.prev = 14, R.f(), e.finish(14);
case 15:
U = new Set, HSApp.App.getApp().floorplan.scene.activeLayer.forEachRoom((function(e) {

    var t = M(e),
    n = b(e).filter((function(e) {

        return k(e.host)
    })),
i = E(e).some((function(e) {

    return h.includes(e.roomType)
}));
t.length < 1  &&  1   == =  n.length  &&  !i  &&  n.forEach((function(e) {

    return U.add(e)
}))
})), O = c(U), e.prev = 16, O.s();
case 17:
if ((N = O.n()).done) {

    e.next = 20;
    break
}
return z = N.value, V = r(z, "door"), G = V.geoInfo, j = V.type, e.next = 18, A(z, j, G);
case 18:
i.add(10);
case 19:
e.next = 17;
break;
case 20:
e.next = 22;
break;
case 21:
e.prev = 21, te = e.catch(16), O.e(te);
case 22:
return e.prev = 22, O.f(), e.finish(22);
case 23:
q = S().filter((function(e) {

    var t = P(e);
    return t.some((function(e) {

        return h.includes(e.roomType)
    }))  &&  t.some((function(e) {

    return p.includes(e.roomType)
}))
})), Q = c(q), e.prev = 24, Q.s();
case 25:
if ((K = Q.n()).done) {

    e.next = 28;
    break
}
return Y = K.value, J = r(Y, "window"), X = J.geoInfo, Z = J.type, e.next = 26, A(Y, Z, X);
case 26:
i.add(12);
case 27:
e.next = 25;
break;
case 28:
e.next = 30;
break;
case 29:
e.prev = 29, ne = e.catch(24), Q.e(ne);
case 30:
return e.prev = 30, Q.f(), e.finish(30);
case 31:
case "end":
return e.stop()
}
}), e, null, [
[1, 6, 7, 8],
[9, 13, 14, 15],
[16, 21, 22, 23],
[24, 29, 30, 31]
])
})));
return function() {

    return e.apply(this, arguments)
}
}(), R = function() {

var e, t, n = .1,
i = [l.default.MathAlg.CurveCuvePositonType.OVERLAP, l.default.MathAlg.CurveCuvePositonType.TOTALLY_OVERLAP],
a = function(e) {

    return e.contentType.getTypeString().includes("single swing")
},
r = (e = h, t = [], HSApp.App.getApp().floorplan.scene.activeLayer.forEachRoom((function(n) {

    e.includes(n.roomType)  &&  t.push(n)
})), t),
s = new Set;
r.forEach((function(e) {

    x(e).forEach((function(t) {

        var n, i = function(e, t) {

            var n, i = new Set,
            a = c(e.roomInfos);
            try {

                for (a.s(); !(n = a.n()).done;) {

                    var r, l = n.value,
                    s = c(l.structureFaceInfos.outer.concat(l.structureFaceInfos.holes.flat()));
                    try {

                        for (s.s(); !(r = s.n()).done;) {

                            var u, d = r.value,
                            p = c([].concat((0, o.default)(d.face.openings), (0, o.default)(d.face.parametricOpenings)));
                            try {

                                for (p.s(); !(u = p.n()).done;) {

                                    var g = u.value;
                                    g.linkFaces.some((function(e) {

                                        return e.roomInfos.some((function(e) {

                                            return e.floors.includes(t)
                                        }))
                                }))  &&  i.add(g)
                        }
                } catch (e) {

                p.e(e)
            } finally {

            p.f()
        }
}
} catch (e) {

s.e(e)
} finally {

s.f()
}
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
return Array.from(i)
}(e, t),
a = 0,
r = 0,
l = c(i);
try {

    for (l.s(); !(n = l.n()).done;) {

        var u = n.value;
        HSCore.Util.Content.isDoorOpening(u) ? a++ : HSCore.Util.Content.isWindow(u)  &&  r++
    }
} catch (e) {

l.e(e)
} finally {

l.f()
}
if (a + r > 1  &&  a > 0) {

    var d = i.find((function(e) {

        return HSCore.Util.Content.isDoorOpening(e)
    }));
i.filter((function(e) {

    return e  ! ==   d
})).forEach((function(e) {

return s.add(e)
}))
}
}))
})), s.forEach((function(e) {

return y(e)
}));
var u, d = c(Object.values(HSApp.App.getApp().floorplan.scene.activeLayer.openings).concat(Object.values(HSApp.App.getApp().floorplan.scene.activeLayer.parametricOpenings)).filter((function(e) {

    return HSCore.Util.Content.isDoorOpening(e)
})));
try {

    var f = function() {

        var e = u.value,
        t = e.XSize,
        r = t,
        s = {

            x: e.x,
            y: e.y
        },
    c = e.linkFaces.reduce((function(e, t) {

        return [].concat((0, o.default)(e), (0, o.default)(t.roomInfos.map((function(e) {

            return e.floors
        })).flat()))
}), []),
d = c.map((function(t) {

    return t.worldRawPath2d.outer.find((function(t) {

        return e.bottomProfile.flat().some((function(e) {

            return i.includes(l.default.MathAlg.PositionJudge.curveCurveOverlap(e, t))
        }))
}))  ||  t.worldRawPath2d.holes.flat().find((function(t) {

return e.bottomProfile.flat().some((function(e) {

    return i.includes(l.default.MathAlg.PositionJudge.curveCurveOverlap(e, t))
}))
}))
})).filter((function(e) {

return e instanceof l.default.Line2d
}));
if (function(e) {

    return e.linkFaces.some((function(e) {

        return 0   == =  e.spaceInfos.length
    }))
}(e)  &&  1   == =  c.length  &&  1   == =  d.length) {

var f, v;
r = Math.max(.9, Math.min(1.3, t));
var y = e.host.curve,
A = null   == =  (f = e.linkFaces[0])  ||  void 0   == =  f  ||  null   == =  (f = f.faceInfo)  ||  void 0   == =  f  ||  null   == =  (f = f.curve)  ||  void 0   == =  f ? void 0 : f.clone(),
C = null   == =  (v = e.linkFaces[1])  ||  void 0   == =  v  ||  null   == =  (v = v.faceInfo)  ||  void 0   == =  v  ||  null   == =  (v = v.curve)  ||  void 0   == =  v ? void 0 : v.clone();
if (y instanceof l.default.Line2d  &&  A instanceof l.default.Line2d  &&  C instanceof l.default.Line2d) {

    var S = [A.getStartPt(), A.getEndPt()].map((function(e) {

        return y.getParamAt(e)
    })).sort((function(e, t) {

    return e - t
})),
w = [C.getStartPt(), C.getEndPt()].map((function(e) {

    return y.getParamAt(e)
})).sort((function(e, t) {

return e - t
})),
_ = Math.max(S[0], w[0]),
M = Math.min(S[1], w[1]);
if (_ > M) return 0;
var b = y.clone().setRange(_, M),
P = b.getLength(),
x = b.getParamAt(e),
E = x - r / 2 - _,
k = M - (x + r / 2);
if (r < .8 * P  &&  (E < n  ||  k < n)) {

    var H = new l.default.Vector2;
    E < k ? H = b.getDirection().multiplied(n - E) : k < E  &&  (H = b.getDirection().multiplied(k - n)), s = new l.default.Vector2(e).translate(H)
} else r  >=  .8 * P  &&  r  <=  .9 * P ? s = b.getMidPt() : r > .9 * P  &&  (s = b.getMidPt(), r = P - .1)
}
} else if (function(e) {

return e.linkFaces.every((function(e) {

    return e.spaceInfos.length > 0
}))
}(e)  &&  2   == =  c.length  &&  2   == =  d.length) {

var T = e.host.curve,
I = d[0].clone(),
R = d[1].clone();
if (T instanceof l.default.Line2d  &&  I instanceof l.default.Line2d  &&  R instanceof l.default.Line2d) {

    var F = [I.getStartPt(), I.getEndPt()].map((function(e) {

        return T.getParamAt(e)
    })).sort((function(e, t) {

    return e - t
})),
L = [R.getStartPt(), R.getEndPt()].map((function(e) {

    return T.getParamAt(e)
})).sort((function(e, t) {

return e - t
})),
D = Math.max(F[0], L[0]),
B = Math.min(F[1], L[1]);
if (D > B) return 0;
var W = T.clone().setRange(D, B),
U = W.getLength();
a(e)  &&  c.some((function(e) {

    return p.includes(e.roomType)
})) ? r = Math.max(.8, Math.min(.9, t)) : a(e)  &&  c.some((function(e) {

return g.includes(e.roomType)
})) ? r = Math.max(.9, t) : !a(e)  &&  c.some((function(e) {

return h.includes(e.roomType)
})) ? (r = .8 * U, s = W.getMidPt()) : a(e)  ||  function(e) {

return e instanceof HSCore.Model.Hole  &&  HSCore.Util.Content.isWallOpening(e)
}(e) ? r = Math.max(.85, Math.min(.9, t)) : function(e) {

return e.contentType.getTypeString().includes("slid")
}(e)  &&  (r = Math.max(1.4, t));
var O = W.getParamAt(e),
N = O - r / 2 - D,
z = B - (O + r / 2);
if (r < .8 * U  &&  (N < n  ||  z < n)) {

    var V = new l.default.Vector2;
    N < z ? V = W.getDirection().multiplied(n - N) : z < N  &&  (V = W.getDirection().multiplied(z - n)), s = new l.default.Vector2(e).translate(V)
} else r  >=  .8 * U  &&  r  <=  .9 * U ? s = W.getMidPt() : r > .9 * U  &&  (s = W.getMidPt(), r = U - .1)
}
}! function(e, t, n) {

t  &&  (HSCore.Util.Math.isSamePoint(e, t)  ||  (e.x = t.x, e.y = t.y, m.add(e))), void 0  ! ==   n  &&  (HSCore.Util.Math.nearlyEquals(e.XSize, n)  ||  (e.resize(n, e.YSize, e.ZSize), m.add(e)))
}(e, s, r)
};
for (d.s(); !(u = d.n()).done;) f()
} catch (e) {

d.e(e)
} finally {

d.f()
}
}, F = function() {

var e, t = H(),
n = new Set,
a = c(t);
try {

    for (a.s(); !(e = a.n()).done;) {

        var o = e.value;
        if (!n.has(o)) T(o).forEach((function(e) {

            n.add(e), i.add(11), y(e)
        })), n.add(o)
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
}, R(), e.next = 1, I();
case 1:
return R(), m.forEach((function(e) {

    try {

        e.build()
    } catch (t) {

    y(e)
}
})), F(), v.forEach((function(e) {

try {

    e.build()
} catch (t) {

y(e)
}
})), n.roomBuilder.build(), e.abrupt("return", {

fixCodes: Array.from(i),
fixCodeDescription: u
});
case 2:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()
}
