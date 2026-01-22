/**
 * Module: module_455494
 * Original ID: 455494
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calcCounterTopHighLowConnection = t.calcCounterTop = void 0,
t.calcCounterTopWithCustomizedPath = function(e) {

    var t = [];
    HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        if (e.contentType.isTypeOf("base cabinet")  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BarCounter)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.z + e.ZSize < 1.5  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  e.contentType.isTypeOf("open cabinet")  &&  e.z + e.ZSize < 1.5) {

            var n = S(e);
            n  &&  !t.includes(n)  &&  t.push(n)
        }
})),
t = t.filter((function(t, n, a) {

    return r.HSCore.Util.Math.isPolygonOverlapped(t.profile, e.customizedPath)
}));
var n = [],
a = [],
o = [t],
i = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
l = null  ==  i ? void 0 : i.getTargetRoom();
t = t.filter((function(e) {

    return r.HSCore.Util.Room.isEntityInRoom(e, l)
})),
t = y(t),
n.push(e.customizedPath),
a.push(f(e.customizedPath[0].z));
var s = L(n, a, t, void 0);
o = N(o);
for (var c = [], d = function(e) {

    n[e].length > 0  &&  n[e].push(n[e][0]), r.HSCore.Util.Math.isClockwise(n[e])  &&  (n[e] = n[e].slice(0).reverse()), n[e] = n[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: a[e]
        }
})), c.push({

countertop: n[e],
backsplash: [],
noDripEdge: [],
cabinets: o[e],
holePath: s[e]  ||  [],
z: a[e],
extend: {

    left: 0,
    right: 0,
    front: 0,
    back: 0
}
})
}, u = 0, p = n.length; u < p; u++) d(u);
return c
},
t.calcIncludeCabinets = t.calcCounterTopWithoutHighLowCountertop = t.calcCounterTopWithHighLowConnection = void 0,
t.fillInParameters = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    return z(e, t, n, !1, a)
},
t.fillInParametersWithoutDiffCountertop = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    return z(e, t, n, !0, a)
},
t.getAllCabinet = function(e) {

    var t = [];
    if (e)
    for (var n = 0, a = e.length; n < a; n++) {

        var o = HSApp.Util.Entity.getEntity(e[n]);
        o  &&  t.push(o)
    } else HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

    (e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BaseCabinet)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BaseArcCabinet))  &&  (T(e), t.push(e))
}));
return t
},
t.getAllCounterTops = function(e) {

    var t = HSApp.App.getApp().floorplan,
    n = [];
    return t.forEachContent((function(t) {

        e  &&  !r.HSCore.Util.Room.isEntityInRoom(t, e)  ||  J(t)  &&  n.push(t)
    })),
n
},
t.getCounterTopExtendOptions = function(e) {

    return {

        left: e.getStateById("id_extend_left").value,
        right: e.getStateById("id_extend_right").value,
        front: e.getStateById("id_extend_front").value,
        back: e.getStateById("id_extend_back").value
    }
},
t.getCounterTopMoldingOptions = function(e, t) {

    var n = e.getChild(t),
    a = {

        profileMeta: n.metadata,
        material: n.material,
        states: []
    };
t   == =  p.noDripEdge  &&  (a.states = [{

        id: u.noDripEdgeOriginHeight,
        value: n.metadata.profileSizeY
    }, {

    id: u.global_z,
    value: n.metadata.profileSizeY - e.getStateById(u.counter_top_thickness).value
}]);
return a
},
t.getHeightFromMeta = function(e) {

    var t = JSON.parse(JSON.stringify(e)),
    n = t.children.find((function(e) {

        return "countertop"   == =  e.localId
    })).parameters.height;
return t.states.find((function(e) {

    return e.localId   == =  n
})).value
},
t.getStateValueByID = function(e, t) {

    return e.getStateById(t).value
},
t.isCounterTop = J,
t.loadProduct = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : D.default;
    return HSApp.App.getApp().catalogManager.getProductBySeekId(e).then((function(e) {

        return e
    }))
},
t.setStateValueByID = function(e, t, n) {

    var a = {

        id: n,
        value: t
    };
e.updateStates(a)
};
var i = a(n(416996)),
r = n(635589),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612));

function s(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return c(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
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

function c(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
var d = n(411320),
u = d.StateIds,
p = d.CounterTopLocalIds,
g = n(496933),
f = g.fixnumber,
h = g.fixpoints,
m = g.zCounter,
y = g.mapZCounter,
_ = g.calcClipPaths,
v = g.calcWaterBar,
C = g.calcClipPolygon,
b = g.updateToleranceOfPaths,
S = g.calcBoardPath,
w = g.calcOffset,
I = g.SubObstacle,
M = g.calcAddRoomPath,
A = g.calcAddRoomPathHighLowCountertop,
T = g.refreshProfile,
x = g.isZipBoardI,
E = g.isScaleDecoPanel,
k = g.getRoomPath,
P = g.fixpoint,
H = (n(520789), n(496933).convert2Local),
D = function(e) {

    return e.default = "b4cba8ff-7e1f-4816-8f6d-417be3272c8e",
    e
}(D  ||  {
}),
R = .005;

function z(e, t, n, a, o) {

    var i = JSON.parse(JSON.stringify(e)),
    l = {
    };
if (0  ==  n ? i.children.forEach((function(e) {

    if ("backsplash"   == =  e.localId  ||  "noDripEdge"   == =  e.localId) {

        var n = t[e.localId];
        n.forEach((function(n) {

            n.forEach((function(n) {

                n.z = t.z, "noDripEdge"  ==  e.localId  &&  (e.parameters.z = "id_noDripEdge_position_z")
            }))
    })), l[e.localId] = n
} else if ("countertop"   == =  e.localId) {

var a = [t[e.localId]];
t.holePath.forEach((function(e) {

    a.push(e)
})), a.forEach((function(e) {

return e.forEach((function(e) {

    return e.z = t.z
}))
})), l[e.localId] = r.HSCore.Util.State.pathsToArrayStates(a), e.parameters.z = "id_global_position_z"
}
})) : i.children.forEach((function(e) {

if ("noDripEdge"   == =  e.localId);
else if ("countertop"   == =  e.localId) {

    var n = [t[e.localId]];
    a ? n.forEach((function(e) {

        return e.forEach((function(e) {

            return e.z = t.z
        }))
})) : n.forEach((function(e) {

return e.forEach((function(e) {

    return e.z = e.z + t.height.nodripedge - t.height.nodripedgeOffset
}))
})), l[e.localId] = r.HSCore.Util.State.pathsToArrayStates(n), e.parameters.z = "id_global_position_z"
}
})), i.constraints.push({

_des: "前档水位置",
localId: "id_constraints_noDripEdge_position_z",
type: "position",
equation: "id_noDripEdge_position_z = 0"
}), i.states.push({

_des: "前档水位置",
isEditable: !0,
localId: "id_noDripEdge_position_z",
value: 0
}), i.states.push({

_des: "前档水对接台面偏移",
isEditable: !0,
localId: "id_noDripEdge_position_z_offset",
value: t.height.nodripedgeOffset
}), 0   == =  n) i.constraints.push({

_des: "台面位置",
localId: "id_constraints_global_position_z",
type: "position",
equation: "id_global_position_z = (id_noDripEdge_origin_height > 0.018) ? (id_noDripEdge_height - id_counter_top_thickness - id_noDripEdge_position_z_offset) : 0"
});
else {

    var s = o ? t.z : 0;
    i.constraints.push({

        _des: "台面位置",
        localId: "id_constraints_global_position_z",
        type: "position",
        equation: "id_global_position_z = ".concat(s)
    })
}
return i.constraints.forEach((function(e) {

    "id_noDripEdge_height"  ==  e.output  &&  (e = {
    })
})),
i.constraints.push({

    _des: "前档水厚度",
    localId: "id_constraints_noDripEdge_height",
    type: "position",
    equation: "id_noDripEdge_height = (id_noDripEdge_origin_height  >=  0.018) ? (id_noDripEdge_origin_height) : (id_counter_top_thickness)"
}),
i.children.forEach((function(e) {

    var t = l[e.localId];
    e.parameters.paths = t
})),
o  &&  i.states.push({

    _des: "高级台面",
    isCtlParam: !1,
    localId: "id_has_customized_path_flag",
    value: o
}),
i.states.forEach((function(e) {

    "id_extend_left"   == =  e.localId  &&  (e.value = t.extend.left  ||  0), "id_extend_right"   == =  e.localId  &&  (e.value = t.extend.right  ||  0), "id_extend_front"   == =  e.localId  &&  (e.value = t.extend.front  ||  0), "id_extend_back"   == =  e.localId  &&  (e.value = t.extend.back  ||  0), "id_counter_top_thickness"   == =  e.localId  &&  t.height.countertop  &&  (e.value = t.height.countertop), "id_noDripEdge_height"   == =  e.localId  &&  t.height.nodripedge  &&  (e.value = t.height.nodripedge), "id_noDripEdge_origin_height"   == =  e.localId  &&  t.height.nodripedge  &&  (e.value = t.height.nodripedge), "id_backsplash_height"   == =  e.localId  &&  t.height.backsplash  &&  (e.value = t.height.backsplash), "id_global_position_z"   == =  e.localId  &&  (e.value = t.height.nodripedge - t.height.countertop)
})),
i
}
var B = function(e, t) {

    return e.reduce((function(e, t) {

        return e  &&  e[t] ? e[t] : null
    }), t)
},
L = function(e, t, n, a) {

    for (var o = [], i = function(i) {

        var l = [];
        n.forEach((function(n, o) {

            n.forEach((function(n) {

                if (m(n)  ==  t[i]  &&  n instanceof r.HSCore.Model.PAssembly) {

                    var o = [];
                    Object.values(n.contents).forEach((function(e) {

                        (e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.Sink)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.RangeCooktop))  &&  o.push(e)
                    })), o.forEach((function(o) {

                    if (T(o), r.HSCore.Util.Math.isClockwise(o.profile)  ||  (o.profile = o.profile.slice(0).reverse()), r.HSCore.Util.Math.isPolygonOverlapped(o.profile, e[i])) {

                        var s, c = B(["extension", "objInfo", "planes", "cbnt_snap_plane", "points"], o.metadata),
                        d = B(["extension", "objInfo", "planes", "cbnt_top_plane", "points"], o.metadata),
                        u = c;
                        if (a  &&  "top"  ! ==   a.sinkPosition  &&  (u = d  ||  c), u ? (r.HSCore.Util.Math.isClockwise(u)  ||  (u = u.slice(0).reverse()), s = [], u.forEach((function(e) {

                            var a = e.x,
                            l = e.y,
                            c = r.HSCore.Util.Math.rotatePointCW({

                                x: 0,
                                y: 0
                            }, {

                            x: a,
                            y: l
                        }, n.rotation);
                    c.x = c.x + o.x, c.y = c.y + o.y, c.z = t[i], s.push(c)
                }))) : (s = o.profile).forEach((function(e) {

                e.z = t[i]
            })), a  &&  ("top"   == =  a.sinkPosition  &&  !c  ||  "bottom"   == =  a.sinkPosition)) {

            var p = r.HSCore.Util.Collision.OffsetPolygon([s], -.01);
            p  &&  p.length > 0 ? l.push(p[0]) : l.push(s)
        } else l.push(s)
}
}))
}
}))
})), o.push(l)
}, l = 0, s = e.length; l < s; l++) i(l);
return o
},
U = function(e) {

    var t = _(e);
    t.forEach((function(e) {

        e = b(e)
    }));
var n = C(t),
a = [];
return n.forEach((function(e) {

    e.forEach((function(e) {

        a.push(e)
    }))
})),
a
},
O = (t.calcIncludeCabinets = function(e, t) {

    var n = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(a) {

        (a.contentType.isTypeOf("base cabinet")  ||  a.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  a.z + a.ZSize < 1.5  ||  a.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  a.contentType.isTypeOf("open cabinet")  &&  a.z + a.ZSize < 1.5)  &&  m(a)  ==  t  &&  (T(a), r.HSCore.Util.Math.isPolygonOverlapped(a.profile, e)  &&  n.push(a.ID))
    })), HSApp.App.getApp().floorplan.forEachContent((function(a) {

    E(a)  &&  m(a)  ==  t  &&  (T(a), r.HSCore.Util.Math.isPolygonOverlapped(a.profile, e)  &&  n.push(a.ID))
})), n
}, function(e, t, n) {

for (var a = [], o = function(o) {

    var i = [];
    n.forEach((function(n) {

        n.forEach((function(n) {

            m(n)  ==  t[o]  &&  r.HSCore.Util.Math.isPolygonOverlapped(n.profile, e[o])  &&  i.push(n)
        }))
})), a.push(i)
}, i = 0, l = e.length; i < l; i++) o(i);
return a
}),
F = function(e, t, n, a) {

    for (var o = k(n), i = function(n) {

        var i = h(e[n].map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: 0
            }
    }))),
l = r.HSCore.Util.Collision.ClipPolygon([i], o, {

    operation: r.HSCore.Util.Collision.ClipType.diff
});
if (l = r.HSCore.Util.Collision.ClipPolygon([i], l, {

    operation: r.HSCore.Util.Collision.ClipType.diff
}), 1  ==  (l = r.HSCore.Util.Collision.FixPolygon(l, .001)).length) e[n] = l[0];
else
for (var s = t[n][0], c = 0, d = l.length; c < d; c++) r.HSCore.Util.Math.isPolygonOverlapped(s.profile, l[c])  &&  (e[n] = l[c]);
e[n] = e[n].map((function(e) {

    return {

        x: e.x,
        y: e.y,
        z: a[n]
    }
}))
}, l = 0, s = e.length; l < s; l++) i(l);
return I(e, "room", !0)
},
N = function(e) {

    for (var t = [], n = function() {

        var n = [];
        e[a].forEach((function(e) {

            n.push(e.ID)
        })), t.push(n)
}, a = 0, o = e.length; a < o; a++) n();
return t
},
W = function(e, t) {

    for (var n = [], a = 0, o = e.length, i = t.length, l = 5e-4, s = 0; s < o; s++)
    for (var c = 0; c < i; c++)
    if (r.HSCore.Util.Math.nearlyEquals(Math.abs(e[s].x - t[c].x), 0, l)  &&  r.HSCore.Util.Math.nearlyEquals(Math.abs(e[s].y - t[c].y), 0, l)) {

        var d = [];
        if (d.push(e[s].x), d.push(e[s].y), n.push(d), 2  ==  (a  +=  1)) return n
    }
return n
},
V = function(e, t) {

    for (var n = [], a = e.length, o = t.length, i = 0; i < a; i++)
    for (var r = 0; r < o; r++) {

        var l = !1,
        s = !1,
        c = {

            x: e[(i + 1) % a].y - e[i].y,
            y: e[i].x - e[(i + 1) % a].x
        },
    d = c.x * t[r].x + c.y * t[r].y,
    u = c.x * t[(r + 1) % o].x + c.y * t[(r + 1) % o].y;
    e[i].x,
    e[i].y;
    d  ==  u  &&  (l = !0);
    if (Math.abs(e[i].x - t[r].x) < R  &&  Math.abs(e[i].x - e[(i + 1) % a].x) < R  &&  Math.abs(t[(r + 1) % o].x - t[r].x) < R ? (Math.min(e[i].y, e[(i + 1) % a].y) < t[r].y  &&  t[r].y < Math.max(e[i].y, e[(i + 1) % a].y)  ||  Math.min(e[i].y, e[(i + 1) % a].y) < t[(r + 1) % o].y  &&  t[(r + 1) % o].y < Math.max(e[i].y, e[(i + 1) % a].y)  ||  Math.min(t[r].y, t[(r + 1) % o].y) < e[i].y  &&  e[i].y < Math.max(t[r].y, t[(r + 1) % o].y)  ||  Math.min(t[r].y, t[(r + 1) % o].y) < e[(i + 1) % a].y  &&  e[(i + 1) % a].y < Math.max(t[r].y, t[(r + 1) % o].y))  &&  (s = !0) : Math.abs(e[i].y - t[r].y) < R  &&  Math.abs(e[i].y - e[(i + 1) % a].y) < R  &&  Math.abs(t[(r + 1) % o].y - t[r].y) < R  &&  (Math.min(e[i].x, e[(i + 1) % a].x) < t[r].x  &&  t[r].x < Math.max(e[i].x, e[(i + 1) % a].x)  ||  Math.min(e[i].x, e[(i + 1) % a].x) < t[(r + 1) % o].x  &&  t[(r + 1) % o].x < Math.max(e[i].x, e[(i + 1) % a].x)  ||  Math.min(t[r].x, t[(r + 1) % o].x) < e[i].x  &&  e[i].x < Math.max(t[r].x, t[(r + 1) % o].x)  ||  Math.min(t[r].x, t[(r + 1) % o].x) < e[(i + 1) % a].x  &&  e[(i + 1) % a].x < Math.max(t[r].x, t[(r + 1) % o].x))  &&  (s = !0), l  &&  s) {

        var p = [];
        if (p.push(e[i]), p.push(e[(i + 1) % a]), p.push(t[r]), p.push(t[(r + 1) % o]), p[0].x  !=  p[1].x)
        for (var g = 0, f = 0, h = 1; h < p.length; h++) p[h].x > p[g].x ? g = h : p[h].x < p[f].x  &&  (f = h);
        else if (p[0].y  !=  p[1].y) {

            g = 0,
            f = 0;
            for (var m = 1; m < p.length; m++) p[m].y > p[g].y ? g = m : p[m].y < p[f].y  &&  (f = m)
        }
    for (var y = [], _ = 0; _ < p.length; _++) _  !=  g  &&  _  !=  f  &&  y.push(_);
    var v = [];
    v.push(p[y[0]].x),
    v.push(p[y[0]].y);
    var C = [];
    C.push(p[y[1]].x),
    C.push(p[y[1]].y);
    var b = [];
    b.push(p[g].x),
    b.push(p[g].y);
    var S = [];
    if (S.push(p[f].x), S.push(p[f].y), Math.abs(v[0] + v[1] - C[0] - C[1]) < R) continue;
    return n.push(v),
    n.push(C),
    n.push(b),
    n.push(S),
    n
}
}
return n
},
j = function(e, t, n, a) {

    var o = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : -1,
    i = 0,
    r = [];
    return t.forEach((function(t, l) {

        if (i > n)
        for (var s = 0; s < t.length; s++)
        if (a) {

            var c = V(e, t[s]);
            4  ==  c.length  &&  (r.push(c[0]), r.push(c[1]), r.push(c[2]), r.push(c[3]), r.push(o), r.push(l))
        } else {

        var d = W(e, t[s]);
        2  ==  d.length  &&  (r.push(d[0]), r.push(d[1]))
    }
i  +=  1
})),
r
};

function q(e, t) {

    var n = 0,
    a = [];
    return t ? e.forEach((function(o, i) {

        for (var r = 0; r < o.length; r++)
        for (var l = j(o[r], e, n, t, i), s = 0; s < l.length; s++) a.push(l[s]);
        n  +=  1
    })) : e.forEach((function(t) {

    for (var o = 0; o < t.length; o++)
    for (var i = j(t[o], e, n, void 0, void 0), r = 0; r < i.length; r++) a.push(i[r]);
    n  +=  1
})),
a
}

function G(e, t) {

    for (var n = [], a = 0, o = e.length; a < o; a++) {

        var i = [];
        i.push(e[a]),
        i[0].push(i[0][0]);
        var s = w(i, -.02, t, -.015);
        s = s.map((function(e) {

            return {

                start: e[0],
                end: e[1]
            }
    })).map((function(e) {

    return [(new l.Vector3).copy(e.start), (new l.Vector3).copy(e.end)]
})),
(s = r.HSCore.Util.Math.mergePaths(s)).forEach((function(e) {

    return e.pop()
})),
n = n.concat(r.HSCore.Util.Math.removeDuplicatePoints(s))
}
return n
}
t.calcCounterTopWithoutHighLowCountertop = function(e, t, n) {

    var a = [];
    if (void 0  ! ==   n) HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        if (e.contentType.isTypeOf("base cabinet")  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BarCounter)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CornerBaseCabinet)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.z + e.ZSize < 1.5  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  e.contentType.isTypeOf("open cabinet")  &&  e.z + e.ZSize < 1.5) {

            var t = S(e);
            t  &&  a.push(t)
        }
})),
a = a.filter((function(e, t, a) {

    return r.HSCore.Util.Math.isPolygonOverlapped(e.profile, n.customizedPath)
}));
else if (e)
for (var o = 0, i = e.length; o < i; o++) {

    var l = HSApp.Util.Entity.getEntity(e[o]);
    l  &&  a.push(l)
} else HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

if (e.contentType.isTypeOf("base cabinet")  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BarCounter)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.z + e.ZSize < 1.5  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CornerBaseCabinet)  ||  e.contentType.isTypeOf("open cabinet")  &&  e.z + e.ZSize < 1.5) {

    var t = S(e);
    t  &&  a.push(t)
}
})),
HSApp.App.getApp().floorplan.forEachContent((function(e) {

    if (x(e)  &&  !e.isFlagOn(r.HSCore.Model.EntityFlagEnum.hidden)  &&  !(e._host  &&  e._host.contentType  &&  e._host.contentType.isTypeOf("high cabinet"))) {

        var t = S(e);
        t  &&  a.push(t)
    }
}));
if (0   == =  a.length) return [];
var s = [],
c = [],
d = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
u = null  ==  d ? void 0 : d.getTargetRoom();
a = a.filter((function(e) {

    return r.HSCore.Util.Room.isEntityInRoom(e, u)
})),
a = y(a);
var p = void 0;
if (void 0   == =  n) {

    var g = _(a, t),
    h = q(g, void 0);
    h.length % 2  !=  0  &&  (h = []),
    g.forEach((function(e) {

        e = b(e)
    })),
C(g).forEach((function(e, t) {

    e.forEach((function(e) {

        s.push(e), c.push(t)
    }))
})),
s = G(s, h),
p = U(a)
} else s.push(n.customizedPath),
c.push(f(n.customizedPath[0].z)),
p = [n.customizedPath.slice()];
var m = O(p, c, a);
s = F(s, m, u, c),
s = M(s, u, "countertop", c);
var w = v(s, c, u, r.HSCore.Model.CabinetMoldingEnum.Backsplash, !0, !0),
I = v(s, c, u, r.HSCore.Model.CabinetMoldingEnum.NoDripEdge, !0, !0),
A = L(p, c, a, void 0);
m = N(m);
for (var T = [], E = function(e) {

    s[e].length > 0  &&  s[e].push(s[e][0]), r.HSCore.Util.Math.isClockwise(s[e])  &&  (s[e] = s[e].slice(0).reverse()), s[e] = s[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: c[e]
        }
})), T.push({

countertop: s[e],
backsplash: w[e],
noDripEdge: I[e],
cabinets: m[e],
holePath: A[e]  ||  [],
z: c[e],
extend: t
})
}, k = 0, P = s.length; k < P; k++) E(k);
return T
};
t.calcCounterTop = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {

        left: 0,
        right: 0,
        front: 0,
        back: 0
    },
n = arguments.length > 2 ? arguments[2] : void 0,
a = arguments.length > 3 ? arguments[3] : void 0,
o = [];
if (e)
for (var i = 0, l = e.length; i < l; i++) {

    var s = HSApp.Util.Entity.getEntity(e[i]);
    s.isFlagOn(r.HSCore.Model.EntityFlagEnum.hidden)  ||  s  &&  o.push(s)
} else HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

if (!e.isFlagOn(r.HSCore.Model.EntityFlagEnum.hidden)  &&  !o.includes(e)) {

    var t = e.getHost();
    if (e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BaseCabinet)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BaseArcCabinet)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CornerBaseCabinet)  ||  function(e) {

        if (!(e  &&  e.contentType  &&  e instanceof r.HSCore.Model.PAssembly)) return !1;
        var t = [r.HSCatalog.ContentTypeEnum.CabinetLightBoard, r.HSCatalog.ContentTypeEnum.CabinetZipBoardI],
        n = e.getHost()  &&  e.getHost().contentType  &&  e.getHost().contentType.isTypeOf("base cabinet");
        return e.contentType.isTypeOf(t)  &&  n  &&  e.z + e.ZSize < 1.5
    }(e)  ||  e.contentType.isTypeOf("open cabinet")  &&  e.z + e.ZSize < 1.5  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BarCounter)  ||  x(e)  &&  !(t  &&  t.contentType  &&  t.contentType.isTypeOf("high cabinet"))) {

    var n = S(e);
    n  &&  o.push(n)
}
}
})),
HSApp.App.getApp().floorplan.forEachContent((function(e) {

    if (!e.isFlagOn(r.HSCore.Model.EntityFlagEnum.hidden)  &&  !o.includes(e)) {

        var t = e.getHost();
        if (x(e)  &&  !(t  &&  t.contentType  &&  t.contentType.isTypeOf("high cabinet"))) {

            var n = S(e);
            n  &&  o.push(n)
        }
}
}));
if (!o.length) return [];
var c = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
d = a  ||  (null  ==  c ? void 0 : c.getTargetRoom());
o = o.filter((function(e) {

    return r.HSCore.Util.Room.isEntityInRoom(e, d)
})),
o = y(o);
var u = _(o, t),
p = q(u, void 0);
p.length % 2  !=  0  &&  (p = []),
u.forEach((function(e) {

    e = b(e)
}));
var g = C(u),
f = [],
h = [];
g.forEach((function(e, t) {

    e.forEach((function(e) {

        f.push(e), h.push(t)
    }))
}));
var m = U(o),
w = O(m, h, o);
f = G(f, p),
f = F(f, w, d, h),
f = M(f, d, "countertop", h);
var I = v(f, h, d, r.HSCore.Model.CabinetMoldingEnum.Backsplash),
A = v(f, h, d, r.HSCore.Model.CabinetMoldingEnum.NoDripEdge),
T = L(m, h, o, n);
w = N(w);
for (var E = [], k = function(e) {

    f[e].length > 0  &&  f[e].push(f[e][0]), r.HSCore.Util.Math.isClockwise(f[e])  &&  (f[e] = f[e].slice(0).reverse()), f[e] = f[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: h[e]
        }
})), E.push({

countertop: f[e],
backsplash: I[e],
noDripEdge: A[e],
cabinets: w[e],
holePath: T[e]  ||  [],
z: h[e],
extend: t
})
}, P = 0, H = f.length; P < H; P++) k(P);
return E
};

function Q(e, t) {

    for (var n = -1, a = void 0, o = 0; o < e.length; o++) {

        var i = r.HSCore.Util.Math.getDistance(e[o], t);
        (void 0   == =  a  ||  i < a)  &&  (n = o, a = i)
    }
return n
}
t.calcCounterTopHighLowConnection = function(e, t, n, a, o) {

    for (var i = [e, t], s = [], c = null, d = 0; d < n.length; d++)
    if (-1  !=  n[d].cabinets.indexOf(e.ID)) {

        c = n[d];
        break
    }
if (!c) return null;
var u = [];
Array.from(new Set(c.cabinets)).forEach((function(e) {

    var t = HSApp.Util.Entity.getEntity(e);
    t  &&  u.push(t)
}));
var p = y(u),
g = U(p);
s.push(g);
var f = [i[1]];
Object.values(i[1].contents).forEach((function(e, t, n) {

    e instanceof r.HSCore.Model.PAssembly  &&  f.push(e)
}));
var h = y(f),
_ = U(h);
s.push(_);
var v = [],
C = null,
b = null;
if (s[1].forEach((function(e) {

    var t = [],
    n = 0;
    e.forEach((function(e) {

        s[0].forEach((function(a) {

            r.HSCore.Util.Math.isPointInPolygon(e, a, !0, .0020001)  &&  (v.push(e), t.push(n))
        })), n++
})), 2  ==  v.length  &&  0   == =  t[0]  &&  t[1]   == =  e.length - 1  &&  (v = [v[1], v[0]])
})), 2  !=  v.length) return null;
var S = c.backsplash[0];
if (S instanceof Array  &&  S.length > 1) {

    r.HSCore.Util.Math.closestDistanceToPolygon(v[0], S)  <=  r.HSCore.Util.Math.closestDistanceToPolygon(v[1], S) ? (C = v[1], b = v[0]) : (C = v[0], b = v[1])
} else {

var w = i.filter((function(e, t, n) {

    return !e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BarCounter)
}));
if (!(w.length > 0)) return null;
H(v[0], w[0]).y > 0 ? (C = v[1], b = v[0]) : (C = v[0], b = v[1])
}
var I = c.countertop,
M = Q(I, b),
A = Q(I, C),
T = void 0,
x = new l.Vector2;
x.subVectors(C, b).normalize().multiplyScalar(.05);
for (var E = new l.Vector2(b.x, b.y).add(x), k = new l.Vector2(C.x, C.y).add(x), D = 0; !T  &&  D < I.length - 1; D++) T = r.HSCore.Util.Math.segmentSegmentIntersection(E, k, I[D], I[D + 1], !0, 1e-4);
if (!T) return null;
b = P(b),
T = P(T),
I[M].x = b.x,
I[M].y = b.y,
I[A].x = T.x,
I[A].y = T.y,
0   == =  M ? (I[I.length - 1].x = b.x, I[I.length - 1].y = b.y) : 0   == =  A  &&  (I[I.length - 1].x = T.x, I[I.length - 1].y = T.y),
c.backsplash.forEach((function(e) {

    var t = Q(e, b);
    r.HSCore.Util.Math.getDistance(e[t], b) < .05  &&  (e[t].x = b.x, e[t].y = b.y);
    var n = Q(e, T);
    r.HSCore.Util.Math.getDistance(e[n], T) < .05  &&  (e[n].x = T.x, e[n].y = T.y)
})),
c.noDripEdge.forEach((function(e) {

    r.HSCore.Util.Math.isSamePoint(e[0], e[e.length - 1]);
    for (var t = Q(e, T), n = void 0, a = 0; !n  &&  a < e.length - 1; a++) r.HSCore.Util.Math.isParallel(T, b, e[a], e[a + 1])  ||  (n = r.HSCore.Util.Math.raySegmentIntersection(b, T, e[a], e[a + 1], 1e-4))  &&  r.HSCore.Util.Math.isSamePoint(n, b)  &&  (n = void 0);
    n  &&  r.HSCore.Util.Math.getDistance(e[t], n) < .05  &&  (e[t].x = n.x, e[t].y = n.y);
    var o = Q(e, b);
    r.HSCore.Util.Math.getDistance(e[o], b) < .05 ? 0   == =  o ? e.shift() : o   == =  e.length - 1  &&  e.pop() : (t  ! ==   e.length - 1  &&  r.HSCore.Util.Math.getDistance(e[e.length - 1], T) < .05  &&  e.pop(), 0  ! ==   t  &&  r.HSCore.Util.Math.getDistance(e[0], T) < .05  &&  e.shift())
}));
var R = [];
R.push({

    x: v[0].x,
    y: v[0].y,
    z: m(t)
}),
R.push({

    x: v[0].x,
    y: v[0].y,
    z: m(e) + o
}),
R.push({

    x: v[1].x,
    y: v[1].y,
    z: m(e) + o
}),
R.push({

    x: v[1].x,
    y: v[1].y,
    z: m(t)
}),
R.push({

    x: v[0].x,
    y: v[0].y,
    z: m(t)
});
var z = new l.Vector3(R[2].x - R[1].x, R[2].y - R[1].y, R[2].z - R[1].z);
z.normalize();
var B = new l.Vector3(R[0].x - R[1].x, R[0].y - R[1].y, R[0].z - R[1].z);
B.normalize();
var L = new l.Vector3;
L.cross(z, B);
var O = r.HSCore.Util.Math.Vec2.fromCoordinate(v[0]).subtract(v[1]);
O = O.rotate(r.HSCore.Util.Math.toRadians(90));
var F = new l.Vector3(O.x, O.y, 0);
return F.normalize(),
L.dot(F) < 0  &&  R.reverse(),
{

    countertop: R,
    z: 0,
    extend: a
}
},
t.calcCounterTopWithHighLowConnection = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {

        left: 0,
        right: 0,
        front: 0,
        back: 0
    },
n = arguments.length > 2 ? arguments[2] : void 0,
a = arguments.length > 3 ? arguments[3] : void 0,
o = [];
if (e)
for (var i = 0, s = e.length; i < s; i++) {

    var c = HSApp.Util.Entity.getEntity(e[i]);
    c  &&  !c.isFlagOn(r.HSCore.Model.EntityFlagEnum.hidden)  &&  o.push(c)
} else HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

if ((e.contentType.isTypeOf("base cabinet")  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.z + e.ZSize < 1.5  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  e.contentType.isTypeOf("open cabinet")  &&  e.z + e.ZSize < 1.5  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BarCounter))  &&  !e.isFlagOn(r.HSCore.Model.EntityFlagEnum.hidden)) {

    var t = S(e);
    t  &&  o.push(t)
}
})),
HSApp.App.getApp().floorplan.forEachContent((function(e) {

    if (x(e)  &&  !e.isFlagOn(r.HSCore.Model.EntityFlagEnum.hidden)  &&  !(e._host  &&  e._host.contentType  &&  e._host.contentType.isTypeOf("high cabinet"))) {

        var t = S(e);
        t  &&  o.push(t)
    }
}));
var d = o.slice(0);
if (0   == =  o.length) return [];
var u = .02,
p = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
g = null  ==  p ? void 0 : p.getTargetRoom();
o = o.filter((function(e) {

    return r.HSCore.Util.Room.isEntityInRoom(e, g)
})),
o = y(o);
var f = _(o, t),
m = _(o, t),
v = q(f, void 0),
I = q(m, !0);
v.length % 2  !=  0  &&  (v = []),
I.length % 2  !=  0  &&  (I = []),
f.forEach((function(e) {

    e = b(e)
}));
var M = C(f),
T = C(m),
E = [],
P = [],
H = [],
D = [];
M.forEach((function(e, t) {

    e.forEach((function(e) {

        E.push(e), D.push(t)
    }))
})),
T.forEach((function(e, t) {

    e.forEach((function(e) {

        P.push(e), H.push(t)
    }))
}));
for (var z = U(o), B = O(z, D, o), L = [], F = [], N = a + n.profileSizeX, W = 0, V = E.length; W < V; W++) {

    var j = [];
    j.push(E[W]),
    j[0].push(j[0][0]);
    var G = w(j, 0, v, -N);
    G = G.map((function(e) {

        return {

            start: e[0],
            end: e[1]
        }
})).map((function(e) {

return [(new l.Vector3).copy(e.start), (new l.Vector3).copy(e.end)]
})),
(G = r.HSCore.Util.Math.mergePaths(G)).forEach((function(e) {

    return e.pop()
})),
L = L.concat(r.HSCore.Util.Math.removeDuplicatePoints(G))
}
for (var Q = 0, J = P.length; Q < J; Q++) {

    var $ = [];
    $.push(P[Q]),
    $[0].push($[0][0]);
    var ee = $;
    (ee = r.HSCore.Util.Math.mergePaths(ee)).forEach((function(e) {

        return e.pop()
    })),
F = F.concat(r.HSCore.Util.Math.removeDuplicatePoints(ee))
}
P = F;
for (var te = r.HSCore.Util.ProfileParser.parse(n.profile), ne = (1 - r.HSCore.Util.PAssemblyBody.getProfileY(te)) * n.profileSizeY, ae = function(e) {

    P[e].length > 0  &&  P[e].push(P[e][0]), r.HSCore.Util.Math.isClockwise(P[e])  &&  (P[e] = P[e].slice(0).reverse()), P[e] = P[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: H[e]
        }
}))
}, oe = 0, ie = P.length; oe < ie; oe++) ae(oe);
E = function(e, t, n, a) {

    for (var o = k(n), i = function(n) {

        var i = h(e[n].map((function(e) {

            return {

                x: e.x,
                y: e.y,
                z: 0
            }
    }))),
l = r.HSCore.Util.Collision.ClipPolygon([i], o, {

    operation: r.HSCore.Util.Collision.ClipType.diff
});
if (1  ==  (l = r.HSCore.Util.Collision.ClipPolygon([i], l, {

    operation: r.HSCore.Util.Collision.ClipType.diff
})).length) e[n] = l[0];
else
for (var s = t[n][0], c = 0, d = l.length; c < d; c++) r.HSCore.Util.Math.isPolygonOverlapped(s.profile, l[c])  &&  (e[n] = l[c]);
e[n] = e[n].map((function(e) {

    return {

        x: e.x,
        y: e.y,
        z: a[n]
    }
}))
}, l = 0, s = e.length; l < s; l++) i(l);
return e
}(E = L, B, g, D),
E = function(e, t, n) {

    for (var a = 0; a < t.length; a++) {

        for (var o = [], i = 0; i < e.length; i++)
        for (var l = 0; l < e[i].length; l++)
        if (r.HSCore.Util.Math.nearlyEquals(Math.abs(e[i][l].x - t[a][0]), n)  &&  Math.abs(e[i][l].y - t[a][1]) < .02) {

            var s = "x";
            (c = []).push(i),
            c.push(l),
            c.push(a),
            c.push(s),
            o.push(c)
        } else if (r.HSCore.Util.Math.nearlyEquals(Math.abs(e[i][l].y - t[a][1]), n)  &&  Math.abs(e[i][l].x - t[a][0]) < .02) {

        var c;
        s = "y";
        (c = []).push(i),
        c.push(l),
        c.push(a),
        c.push(s),
        o.push(c)
    }
if (2  ==  o.length) {

    var d = o[0][0],
    u = o[0][1],
    p = o[0][2],
    g = o[0][3],
    f = o[1][0],
    h = o[1][1],
    m = o[1][2];
    e[d][u].z < e[f][h].z ? "x"  ==  g ? e[d][u].x = t[p][0] : "y"  ==  g  &&  (e[d][u].y = t[p][1]) : e[d][u].z > e[f][h].z  &&  ("x"  ==  g ? e[f][h].x = t[m][0] : "y"  ==  g  &&  (e[f][h].y = t[m][1]))
}
}
return e
}(E = A(E, g, "countertop", D), v, N);
for (var re = function(e) {

    E[e].length > 0  &&  E[e].push(E[e][0]), r.HSCore.Util.Math.isClockwise(E[e])  &&  (E[e] = E[e].slice(0).reverse()), E[e] = E[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: D[e]
        }
}))
}, le = 0, se = E.length; le < se; le++) re(le);
E.slice(0);
for (var ce = [], de = [], ue = [], pe = [], ge = [], fe = 0; fe < v.length / 2; fe++) {

    var he = X(v[2 * fe], E, N),
    me = X(v[2 * fe + 1], E, N),
    ye = K(v[2 * fe], E);
    if (he  &&  me  &&  ye) {

        var _e = Math.abs(me.z - ye.z) - n.profileSizeY + ne,
        ve = ye.z,
        Ce = !1;
        me.z < ye.z  &&  (Ce = !0, ve = me.z),
        ge[fe] = [],
        ge[fe][0] = {

            x: v[2 * fe][0],
            y: v[2 * fe][1],
            z: ve
        },
    ge[fe][1] = {

        x: he.x,
        y: he.y,
        z: ve
    },
ge[fe][2] = {

    x: me.x,
    y: me.y,
    z: ve
},
ge[fe][3] = {

    x: v[2 * fe + 1][0],
    y: v[2 * fe + 1][1],
    z: ve
},
ge[fe][4] = {

    x: v[2 * fe][0],
    y: v[2 * fe][1],
    z: ve
},
de[fe] = [],
de[fe][0] = {

    x: v[2 * fe][0],
    y: v[2 * fe][1],
    z: ve
},
de[fe][1] = {

    x: v[2 * fe][0],
    y: v[2 * fe][1],
    z: ve + _e
},
de[fe][2] = {

    x: v[2 * fe + 1][0],
    y: v[2 * fe + 1][1],
    z: ve + _e
},
de[fe][3] = {

    x: v[2 * fe + 1][0],
    y: v[2 * fe + 1][1],
    z: ve
};
for (var be = de[fe][0], Se = -1, we = -1, Ie = "-1", Me = 1; Me < 4; Me++) de[fe][Me].z  ==  be.z  &&  (3  ==  Me  &&  de[fe][2].z < be.z  ||  3  ==  Me  &&  de[fe][2].z > be.z)  &&  (Se = 0, we = 1, Ie = Y(de[fe], 2, 3, 0, 1));
"y-"  ==  Ie ? (de[fe][Se].y = de[fe][Se].y - u, de[fe][we].y = de[fe][we].y - u) : "y+"  ==  Ie ? (de[fe][Se].y = de[fe][Se].y + u, de[fe][we].y = de[fe][we].y + u) : "x-"  ==  Ie ? (de[fe][Se].x = de[fe][Se].x - u, de[fe][we].x = de[fe][we].x - u) : "x+"  ==  Ie  &&  (de[fe][Se].x = de[fe][Se].x + u, de[fe][we].x = de[fe][we].x + u),
r.HSCore.Util.Math.isClockwise(ge[fe])  &&  !Ce  ||  (de[fe] = de[fe].slice(0).reverse());
var Ae = new l.Vector3(de[fe][1].x - de[fe][0].x, de[fe][1].y - de[fe][0].y, de[fe][1].z - de[fe][0].z),
Te = new l.Vector3(de[fe][3].x - de[fe][0].x, de[fe][3].y - de[fe][0].y, de[fe][3].z - de[fe][0].z),
xe = new l.Vector3(Ae.y * Te.z - Ae.z * Te.y, Ae.z * Te.x - Ae.x * Te.z, Ae.x * Te.y - Ae.y * Te.x).normalize(),
Ee = 0,
ke = new l.Vector3(xe.x * Ee, xe.y * Ee, xe.z * Ee);
de[fe][0].x = de[fe][0].x + ke.x,
de[fe][0].y = de[fe][0].y + ke.y,
de[fe][1].x = de[fe][1].x + ke.x,
de[fe][1].y = de[fe][1].y + ke.y,
de[fe][2].x = de[fe][2].x + ke.x,
de[fe][2].y = de[fe][2].y + ke.y,
de[fe][3].x = de[fe][3].x + ke.x,
de[fe][3].y = de[fe][3].y + ke.y,
_e = a + n.profileSizeX,
pe[fe] = [],
pe[fe][0] = [],
ce.push({

    countertop: de[fe],
    z: _e,
    extend: t
})
}
}
for (var Pe = 0; Pe < I.length / 6; Pe++) {

    var He = [];
    He.push(I[6 * Pe + 4]),
    He.push(I[6 * Pe + 5]);
    for (var De = He[0], Re = He[0], ze = 1; ze < He.length; ze++) He[ze] > De ? De = He[ze] : He[ze] < Re  &&  (Re = He[ze]);
    var Be = Math.abs(De - Re) - n.profileSizeY;
    ue[Pe] = [],
    ue[Pe][0] = {

        x: I[6 * Pe][0],
        y: I[6 * Pe][1],
        z: Re
    },
ue[Pe][1] = {

    x: I[6 * Pe][0],
    y: I[6 * Pe][1],
    z: Re + Be
},
ue[Pe][2] = {

    x: I[6 * Pe + 1][0],
    y: I[6 * Pe + 1][1],
    z: Re + Be
},
ue[Pe][3] = {

    x: I[6 * Pe + 1][0],
    y: I[6 * Pe + 1][1],
    z: Re
};
be = ue[Pe][0],
Se = -1,
we = -1,
Ie = "-1";
var Le = {

    x: I[6 * Pe][0] - I[6 * Pe + 1][0],
    y: I[6 * Pe][1] - I[6 * Pe + 1][1],
    z: 0
},
Ue = new l.Vector2(Le.x, Le.y).normalize(),
Oe = Z(d, I[6 * Pe], Re, t);
if (-1  !=  Oe) {

    var Fe = {

        x: 0,
        y: 0,
        z: 0
    };
r.HSCore.Util.Math.nearlyEquals((Oe + 360) % 360, 0) ? (Fe.y = -1, Math.abs(Ue.x - 0) < R  &&  Math.abs(Ue.y - 1) < R ? (Se = 2, we = 3, Ie = Y(ue[Pe], 0, 1, 2, 3)) : Math.abs(Ue.x - 0) < R  &&  Math.abs(Ue.y + 1) < R  &&  (Se = 0, we = 1, Ie = Y(ue[Pe], 2, 3, 0, 1))) : r.HSCore.Util.Math.nearlyEquals((Oe + 360) % 360, 180) ? (Fe.y = 1, Math.abs(Ue.x - 0) < R  &&  Math.abs(Ue.y + 1) < R ? (Se = 2, we = 3, Ie = Y(ue[Pe], 0, 1, 2, 3)) : Math.abs(Ue.x - 0) < R  &&  Math.abs(Ue.y - 1) < R  &&  (Se = 0, we = 1, Ie = Y(ue[Pe], 2, 3, 0, 1))) : r.HSCore.Util.Math.nearlyEquals((Oe + 360) % 360, 90) ? (Fe.x = -1, Math.abs(Ue.y - 0) < R  &&  Math.abs(Ue.x - 1) < R ? (Se = 2, we = 3, Ie = Y(ue[Pe], 0, 1, 2, 3)) : Math.abs(Ue.y - 0) < R  &&  Math.abs(Ue.x + 1) < R  &&  (Se = 0, we = 1, Ie = Y(ue[Pe], 2, 3, 0, 1))) : r.HSCore.Util.Math.nearlyEquals((Oe + 360) % 360, 270)  &&  (Fe.x = 1, Math.abs(Ue.y - 0) < R  &&  Math.abs(Ue.x + 1) < R ? (Se = 2, we = 3, Ie = Y(ue[Pe], 0, 1, 2, 3)) : Math.abs(Ue.y - 0) < R  &&  Math.abs(Ue.x - 1) < R  &&  (Se = 0, we = 1, Ie = Y(ue[Pe], 2, 3, 0, 1))),
"y-"  ==  Ie ? (ue[Pe][Se].y = ue[Pe][Se].y - u, ue[Pe][we].y = ue[Pe][we].y - u) : "y+"  ==  Ie ? (ue[Pe][Se].y = ue[Pe][Se].y + u, ue[Pe][we].y = ue[Pe][we].y + u) : "x-"  ==  Ie ? (ue[Pe][Se].x = ue[Pe][Se].x - u, ue[Pe][we].x = ue[Pe][we].x - u) : "x+"  ==  Ie  &&  (ue[Pe][Se].x = ue[Pe][Se].x + u, ue[Pe][we].x = ue[Pe][we].x + u);
Ae = new l.Vector3(ue[Pe][1].x - ue[Pe][0].x, ue[Pe][1].y - ue[Pe][0].y, ue[Pe][1].z - ue[Pe][0].z),
Te = new l.Vector3(ue[Pe][3].x - ue[Pe][0].x, ue[Pe][3].y - ue[Pe][0].y, ue[Pe][3].z - ue[Pe][0].z),
xe = new l.Vector3(Ae.y * Te.z - Ae.z * Te.y, Ae.z * Te.x - Ae.x * Te.z, Ae.x * Te.y - Ae.y * Te.x).normalize(),
Ee = n.profileSizeX,
ke = new l.Vector3(xe.x * Ee, xe.y * Ee, xe.z * Ee);
ue[Pe][0].x = ue[Pe][0].x + ke.x,
ue[Pe][0].y = ue[Pe][0].y + ke.y,
ue[Pe][1].x = ue[Pe][1].x + ke.x,
ue[Pe][1].y = ue[Pe][1].y + ke.y,
ue[Pe][2].x = ue[Pe][2].x + ke.x,
ue[Pe][2].y = ue[Pe][2].y + ke.y,
ue[Pe][3].x = ue[Pe][3].x + ke.x,
ue[Pe][3].y = ue[Pe][3].y + ke.y,
r.HSCore.Util.Math.isClockwise(ue[Pe])  &&  (ue[Pe] = ue[Pe].slice(0).reverse());
var Ne = a;
pe[Pe] = [],
pe[Pe][0] = [],
ce.push({

    countertop: ue[Pe],
    z: Ne,
    extend: t
})
}
}
return ce
};

function Y(e, t, n, a, o) {

    if (r.HSCore.Util.Math.nearlyEquals(Math.abs(e[t].y - e[n].y), 0)  &&  e[t].y - e[a].y > 0) var i = "y-";
    else if (r.HSCore.Util.Math.nearlyEquals(Math.abs(e[t].y - e[n].y), 0)  &&  e[t].y - e[a].y < 0) i = "y+";
    else if (r.HSCore.Util.Math.nearlyEquals(Math.abs(e[t].x - e[n].x), 0)  &&  e[t].x - e[a].x > 0) i = "x-";
    else if (r.HSCore.Util.Math.nearlyEquals(Math.abs(e[t].x - e[n].x), 0)  &&  e[t].x - e[a].x < 0) i = "x+";
    return i
}

function Z(e, t, n, a) {

    for (var o = e.length, r = -1, l = -1, c = 0; c < o; c++) {

        var d = [];
        d.push(e[c]);
        var u,
        p = y(d),
        g = [],
        f = [],
        h = s(_(p, a));
        try {

            for (h.s(); !(u = h.n()).done;) {

                var m = (0, i.default)(u.value, 2),
                v = m[0],
                C = m[1];
                g.push(v),
                f.push(C)
            }
    } catch (e) {

    h.e(e)
} finally {

h.f()
}
if (g[0]  ==  n)
for (var b = f[0][0].length, S = 0; S < b; S++)
if (Math.abs(f[0][0][S].x - t[0]) < R  &&  Math.abs(f[0][0][S].y - t[1]) < R) {

    r = e[c];
    break
}
}
return -1  !=  r  &&  (l = r.rotation),
l
}

function X(e, t, n) {

    for (var a = t.length, o = 0; o < a; o++)
    for (var i = 0; i < t[o].length; i++) {

        if (r.HSCore.Util.Math.nearlyEquals(Math.abs(t[o][i].x - e[0]), n)  &&  r.HSCore.Util.Math.nearlyEquals(Math.abs(t[o][i].y - e[1]), 0)) return t[o][i];
        if (r.HSCore.Util.Math.nearlyEquals(Math.abs(t[o][i].x - e[0]), 0)  &&  r.HSCore.Util.Math.nearlyEquals(Math.abs(t[o][i].y - e[1]), n)) return t[o][i]
    }
}

function K(e, t) {

    for (var n = t.length, a = -1, o = 0; o < n; o++)
    for (var i = 0; i < t[o].length; i++) r.HSCore.Util.Math.nearlyEquals(Math.abs(t[o][i].x - e[0]), 0)  &&  r.HSCore.Util.Math.nearlyEquals(Math.abs(t[o][i].y - e[1]), 0)  &&  (a = t[o][i]);
    if (-1  ==  a)
    for (var l = 0; l < n; l++)
    for (var s = 0; s < t[l].length; s++) Math.abs(t[l][s].x - e[0]) < .0151  &&  Math.abs(t[l][s].y - e[1]) < .0151  &&  (a = t[l][s]);
    return a
}

function J(e) {

    return e instanceof r.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.Countertop)
}
}
