/**
 * Module: module_866289
 * Original ID: 866289
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, a, o) {

    var u = n.getValueByParamId(r.ParamIds.CountertopConnection);
    if (void 0  ! ==   n.customizationData) {

        var p = !1;
        if (1   == =  n.customizationData.customizedPath.length) {

            var g = n.customizationData.customizedPath[0],
            f = g[0].z;
            if (n.customizationData.countertopSelected) {

                var h = n.customizationData.selectedCabinets[0],
                m = h.getChild("noDripEdge").getPaths(),
                y = h.getChild("backsplash").getPaths();
                p = m.length > 0  ||  y.length > 0
            } else p = !g.find((function(e, t, n) {

            return !HSCore.Util.Math.nearlyEquals(e.z, f)
        }))
}
if (!p) return function(e, t, n) {

    var a = [];
    if (n.customizationData.countertopSelected) {

        var o = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, n.customizationData.selectedCabinets);
        a.push(o)
    }
var c,
d = n.customizationData.customizedPath,
u = function(e, t) {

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
}(d);
try {

    var p = function() {

        var o = c.value,
        s = o[0].z;
        if (void 0  ! ==   o.find((function(e) {

            return !HSCore.Util.Math.nearlyEquals(e.z, s)
        }))) {

        var d = t;
        if (Object.keys(t.userFreeData).length > 0) {

            var u = n,
            p = u.getMetaById(r.StyleIds.CountertopMaterial),
            g = (0, r.getCountertopHeightFromStyle)(p);
            g = g ? parseInt(g, 10) / 1e3 : (0, i.getHeightFromMeta)(t.userFreeData);
            var f = u.getMetaById(r.StyleIds.FrontsplashStyle);
            u.getMetaById(r.StyleIds.BacksplashStyle);
            f.profileSizeY = n.getNumberByParamId(r.ParamIds.CountertopExtendNodripedgeHeight);
            var h = o.slice(0, o.length - 1),
            m = n.getNumberByParamId(r.ParamIds.CountertopHeight);
            n.customizationData.countertopSelected  ||  (h.reverse(), h.forEach((function(e) {

                e.z  +=  m
            }))),
        [{

                countertop: h,
                z: 0,
                extend: {

                    left: 0,
                    right: 0,
                    front: 0,
                    back: 0
                }
        }].forEach((function(t) {

    var n = {

        height: {

            countertop: m,
            nodripedge: 0,
            backsplash: 0,
            nodripedgeOffset: 0
        }
},
o = Object.assign(t, n),
l = (0, i.fillInParameters)(d.userFreeData, o, 1, !0);
l.resources.length = 0, delete d.productDataById[l.material], l.material = p.seekId, d.productDataById[p.seekId] = p, l.resources.push(l.material), l.children.forEach((function(e) {

    if ("noDripEdge"   == =  e.localId) delete d.productDataById[e.productId], e.material = p.seekId, e.productId = f.seekId, d.productDataById[e.productId] = f, l.resources.push(e.productId);
    else if ("backsplash"   == =  e.localId) {

        delete d.productDataById[e.productId];
        var t = u.getMetaById(r.StyleIds.BacksplashStyle);
        e.material = p.seekId, e.productId = t.seekId, d.productDataById[e.productId] = t, l.resources.push(e.productId)
    } else "countertop"   == =  e.localId  &&  (e.material = p.seekId)
})), d.userSchema = l;
var s = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [d]);
a.push(s)
}))
} else "".concat(d.seekId, " has no userFreeData")
} else if (n.customizationData.customizedPath = o, Object.keys(t.userFreeData).length > 0) {

var y = n,
_ = y.getMetaById(r.StyleIds.CountertopMaterial),
v = (0, r.getCountertopHeightFromStyle)(_);
v = v ? parseInt(v) / 1e3 : (0, i.getHeightFromMeta)(t.userFreeData);
var C = y.getMetaById(r.StyleIds.FrontsplashStyle),
b = y.getMetaById(r.StyleIds.BacksplashStyle);
C.profileSizeY = n.getNumberByParamId(r.ParamIds.CountertopExtendNodripedgeHeight);
var S = [];
HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

    e.contentType.isTypeOf("base cabinet")  &&  S.push(e)
})),
S = S.filter((function(e, t, n) {

    return HSCore.Util.Math.isPolygonOverlapped(e.profile, o)
}));
var w = {

    sinkPosition: y.getValueByParamId("cabinet_countertop_sinkposition"),
    thickness: v
},
I = e.createRequest(l.default.AdjustContentOnCounterTop, [S, v, w]);
a.push(I);
var M = (0, i.calcCounterTopWithCustomizedPath)(n.customizationData);
b.profileSizeY;
v = n.getNumberByParamId(r.ParamIds.CountertopHeight);
var A = HSCore.Util.ProfileParser.parse(C.profile),
T = {

    height: {

        countertop: v,
        nodripedge: 0,
        backsplash: 0,
        nodripedgeOffset: (1 - HSCore.Util.PAssemblyBody.getProfileY(A)) * C.profileSizeY
    }
};
M.forEach((function(n) {

    var o = (0, i.fillInParametersWithoutDiffCountertop)(t.userFreeData, Object.assign(n, T), 0, !0);
    o.resources.length = 0, delete t.productDataById[o.material], o.material = _.seekId, t.productDataById[_.seekId] = _, o.resources.push(o.material), o.children.forEach((function(e) {

        if ("noDripEdge"   == =  e.localId) delete t.productDataById[e.productId], e.material = _.seekId, e.productId = C.seekId, t.productDataById[e.productId] = C, o.resources.push(e.productId);
        else if ("backsplash"   == =  e.localId) {

            delete t.productDataById[e.productId];
            var n = y.getMetaById(r.StyleIds.BacksplashStyle);
            e.material = _.seekId, e.productId = n.seekId, t.productDataById[e.productId] = n, o.resources.push(e.productId)
        } else "countertop"   == =  e.localId  &&  (e.material = _.seekId)
})), t.userSchema = o;
var l = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [t]);
a.push(l)
}))
} else "".concat(t.seekId, " has no userFreeData")
};
for (u.s(); !(c = u.n()).done;) p()
} catch (e) {

u.e(e)
} finally {

u.f()
}
return a
}(e, t, n);
u = !1,
n.customizationData.customizedPath = n.customizationData.customizedPath[0]
}
if (u) return c(e, t, n, a, o);
return d(e, t, n, a, o)
},
t.generateCreateCountertopRequestsWithHighLowCountertop = c,
t.generateCreateCountertopRequestsWithoutHighLowCountertop = d;
var o = a(n(420799)),
i = n(455494),
r = n(509398),
l = a(n(689077));

function s(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function c(e, t, n, a, s) {

    var c = [],
    d = t,
    u = (0, i.getAllCounterTops)(s),
    p = HSApp.App.getApp();
    p.selectionManager  &&  p.selectionManager.unselectAll(),
    u.forEach((function(t) {

        var n = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, [t]);
        c.push(n)
    }));
var g = (0, i.getAllCabinet)(a);
if (g.push.apply(g, (0, o.default)(function(e) {

    var t = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        e instanceof HSCore.Model.PAssembly  &&  e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.BarCounter])  &&  t.push(e)
    })), e ? t.filter((function(t) {

    return HSCore.Util.Room.getRoomContentIn(t)   == =  e
})) : t
}())), Object.keys(t.userFreeData).length > 0) {

var f = n,
h = f.getMetaById(r.StyleIds.CountertopMaterial),
m = (0, r.getCountertopHeightFromStyle)(h);
m = m ? parseInt(m, 10) / 1e3 : (0, i.getHeightFromMeta)(t.userFreeData);
var y = f.getMetaById(r.StyleIds.FrontsplashStyle),
_ = f.getMetaById(r.StyleIds.BacksplashStyle);
y.profileSizeY = n.getNumberByParamId(r.ParamIds.CountertopExtendNodripedgeHeight);
parseFloat(f.getMetaById(r.StyleIds.DoorThickness)),
y.profileSizeX;
y.profileSizeY  <=  .015  &&  void 0;
var v = m;
y.profileSizeY > m  &&  (v = y.profileSizeY);
var C = {

    sinkPosition: f.getValueByParamId("cabinet_countertop_sinkposition"),
    thickness: m
},
b = e.createRequest(l.default.AdjustContentOnCounterTop, [g, v, C]);
c.push(b);
for (var S = n.getNumberByParamId(r.ParamIds.CountertopExtendLeft), w = n.getNumberByParamId(r.ParamIds.CountertopExtendRight), I = n.getNumberByParamId(r.ParamIds.CountertopExtendFront), M = n.getNumberByParamId(r.ParamIds.CountertopExtendBack), A = (0, i.calcCounterTop)(a, {

    left: S,
    right: w,
    front: I,
    back: M
}, C, s), T = [], x = 0; x < A.length; x++)
for (var E = x + 1; E < A.length; E++)
if (A[E].countertop.length  &&  A[x].countertop.length) {

    var k = A[E].countertop[0].z,
    P = A[x].countertop[0].z,
    H = null;
    if (A[E].cabinets)
    for (var D = 0; D < A[E].cabinets.length; D++)
    for (var R = 0; R < A[x].cabinets.length; R++) {

        var z = HSApp.Util.Entity.getEntity(A[E].cabinets[D]),
        B = HSApp.Util.Entity.getEntity(A[x].cabinets[R]);
        k < P ? H = (0, i.calcCounterTopHighLowConnection)(z, B, A, {

            left: 0,
            right: 0,
            front: 0,
            end: 0
        }, v) : k > P  &&  (H = (0, i.calcCounterTopHighLowConnection)(B, z, A, {

        left: 0,
        right: 0,
        front: 0,
        end: 0
    }, v)),
H  &&  T.push(H)
}
}
var L = _.profileSizeY;
m = n.getNumberByParamId(r.ParamIds.CountertopHeight);
var U = HSCore.Util.ProfileParser.parse(y.profile),
O = (1 - HSCore.Util.PAssemblyBody.getProfileY(U)) * y.profileSizeY,
F = {

    height: {

        countertop: m,
        nodripedge: y.profileSizeY,
        backsplash: L,
        nodripedgeOffset: O
    }
};
A.forEach((function(n) {

    var a = Object.assign(n, F),
    o = (0, i.fillInParameters)(t.userFreeData, a);
    o.resources.length = 0, delete t.productDataById[o.material], o.material = h.seekId, t.productDataById[h.seekId] = h, o.resources.push(o.material), o.children.forEach((function(e) {

        if ("noDripEdge"   == =  e.localId) delete t.productDataById[e.productId], e.material = h.seekId, e.productId = y.seekId, t.productDataById[e.productId] = y, o.resources.push(e.productId);
        else if ("backsplash"   == =  e.localId) {

            delete t.productDataById[e.productId];
            var n = f.getMetaById(r.StyleIds.BacksplashStyle);
            e.material = h.seekId, e.productId = n.seekId, t.productDataById[e.productId] = n, o.resources.push(e.productId)
        } else "countertop"   == =  e.localId  &&  (e.material = h.seekId)
})), t.userSchema = o;
var l = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [t]);
c.push(l)
})),
T.forEach((function(t) {

    var n = {

        height: {

            countertop: m + y.profileSizeX,
            nodripedge: 0,
            backsplash: 0,
            nodripedgeOffset: O
        }
},
a = Object.assign(t, n);
a.z = 0;
var o = (0, i.fillInParameters)(d.userFreeData, a, 1);
o.resources.length = 0, delete d.productDataById[o.material], o.material = h.seekId, d.productDataById[h.seekId] = h, o.resources.push(o.material), o.children.forEach((function(e) {

    if ("noDripEdge"   == =  e.localId) delete d.productDataById[e.productId], e.material = h.seekId, e.productId = y.seekId, d.productDataById[e.productId] = y, o.resources.push(e.productId);
    else if ("backsplash"   == =  e.localId) {

        delete d.productDataById[e.productId];
        var t = f.getMetaById(r.StyleIds.BacksplashStyle);
        e.material = h.seekId, e.productId = t.seekId, d.productDataById[e.productId] = t, o.resources.push(e.productId)
    } else "countertop"   == =  e.localId  &&  (e.material = h.seekId)
})), d.userSchema = o;
var l = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [d]);
c.push(l)
}))
} else "".concat(d.seekId, " has no userFreeData");
return c
}

function d(e, t, n, a, o) {

    var s = [],
    c = void 0  ! ==   n.customizationData;
    if (c) {

        if (n.customizationData.countertopSelected) {

            var d = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, n.customizationData.selectedCabinets);
            s.push(d)
        }
} else {

var u = (0, i.getAllCounterTops)(o),
p = HSApp.App.getApp();
p.selectionManager  &&  p.selectionManager.unselectAll(),
u.forEach((function(t) {

    var n = e.createRequest(HSFPConstants.RequestType.DeletePAssembly, [t]);
    s.push(n)
}))
}
var g = (0, i.getAllCabinet)(a);
if (Object.keys(t.userFreeData).length > 0) {

    var f = n,
    h = f.getMetaById(r.StyleIds.CountertopMaterial),
    m = (0, r.getCountertopHeightFromStyle)(h);
    m = m ? parseInt(m) / 1e3 : (0, i.getHeightFromMeta)(t.userFreeData);
    var y = f.getMetaById(r.StyleIds.FrontsplashStyle),
    _ = f.getMetaById(r.StyleIds.BacksplashStyle);
    y.profileSizeY = n.getNumberByParamId(r.ParamIds.CountertopExtendNodripedgeHeight);
    parseFloat(f.getMetaById(r.StyleIds.DoorThickness)),
    y.profileSizeX;
    y.profileSizeY  <=  .015  &&  void 0;
    var v = m;
    y.profileSizeY > m  &&  (v = y.profileSizeY);
    var C = {

        sinkPosition: f.getValueByParamId("cabinet_countertop_sinkposition"),
        thickness: m
    },
b = e.createRequest(l.default.AdjustContentOnCounterTop, [g, v, C]);
s.push(b);
var S = n.getNumberByParamId(r.ParamIds.CountertopExtendLeft),
w = n.getNumberByParamId(r.ParamIds.CountertopExtendRight),
I = n.getNumberByParamId(r.ParamIds.CountertopExtendFront),
M = n.getNumberByParamId(r.ParamIds.CountertopExtendBack),
A = (0, i.calcCounterTopWithoutHighLowCountertop)(a, {

    left: S,
    right: w,
    front: I,
    back: M
}, n.customizationData),
T = _.profileSizeY;
m = n.getNumberByParamId(r.ParamIds.CountertopHeight);
var x = HSCore.Util.ProfileParser.parse(y.profile),
E = (1 - HSCore.Util.PAssemblyBody.getProfileY(x)) * y.profileSizeY,
k = {

    height: {

        countertop: m,
        nodripedge: y.profileSizeY,
        backsplash: T,
        nodripedgeOffset: E
    }
};
A.forEach((function(n) {

    var a = (0, i.fillInParametersWithoutDiffCountertop)(t.userFreeData, Object.assign(n, k), 0, c);
    a.resources.length = 0, delete t.productDataById[a.material], a.material = h.seekId, t.productDataById[h.seekId] = h, a.resources.push(a.material), a.children.forEach((function(e) {

        if ("noDripEdge"   == =  e.localId) delete t.productDataById[e.productId], e.material = h.seekId, e.productId = y.seekId, t.productDataById[e.productId] = y, a.resources.push(e.productId);
        else if ("backsplash"   == =  e.localId) {

            delete t.productDataById[e.productId];
            var n = f.getMetaById(r.StyleIds.BacksplashStyle);
            e.material = h.seekId, e.productId = n.seekId, t.productDataById[e.productId] = n, a.resources.push(e.productId)
        } else "countertop"   == =  e.localId  &&  (e.material = h.seekId)
})), t.userSchema = a;
var o = e.createRequest(HSFPConstants.RequestType.AddPAssembly, [t]);
s.push(o)
}))
} else "".concat(t.seekId, " has no userFreeData");
return s
}
}
