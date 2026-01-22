/**
 * Module: module_360352
 * Original ID: 360352
 */

(e, t, n) => {

    "use strict";
    var a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calctopLine = t.calcIncludeCabinets = void 0,
t.fillInParameters = function(e, t) {

    var n = JSON.parse(JSON.stringify(e.userFreeData)),
    a = {
    };
return n.children.forEach((function(e) {

    if ("topline"   == =  e.localId) {

        var n = t[e.localId];
        n.forEach((function(e) {

            e.forEach((function(e) {

                e.z = t.z
            }))
    })), a[e.localId] = n
}
})),
n.children.forEach((function(e) {

    var t = a[e.localId];
    0  ! ==   t.length  &&  (e.parameters.paths = t)
})),
n
},
t.getAllTopLines = function(e, t) {

    var n = HSApp.App.getApp().floorplan,
    a = [];
    return n.forEachPAssembly((function(n) {

        t  &&  !i.HSCore.Util.Room.isEntityInRoom(n, t)  ||  w(n, e)  &&  a.push(n)
    })),
a
},
t.getWallIntersected = v,
t.isTopLine = w,
t.loadTopLine = function(e) {

    var t,
    n = HSApp.App.getApp().catalogManager,
    a = function(e, t) {

        console.assert(e  &&  t);
        var n = JSON.parse(JSON.stringify(C));
        return n.children[0].productId = e,
        n.children[0].material = t,
        n.material = t,
        n.resources[0] = t,
        n.resources[1] = e,
        n
    }(b, S),
o = "0cd366d1-28fc-4223-b160-7c9a1149b27c";
e  &&  "wardrobe"   == =  e.tag ? (t = "".concat(i.HSCatalog.ContentTypeEnum.CustomizedWardrobe, "/").concat(i.HSCatalog.ContentTypeEnum.CrownMolding), o = "0cd366d2-28fc-4223-b160-7c9a1149b27c") : t = "".concat(i.HSCatalog.ContentTypeEnum.CustomizedCabinet, "/").concat(i.HSCatalog.ContentTypeEnum.CrownMolding);
var r = {

    contentType: t = new i.HSCatalog.ContentType(t),
    productType: "PAssembly",
    id: o,
    name: "顶线",
    seekId: o,
    unit: "cm",
    userFreeData: a,
    productDataById: ""
},
l = C.children.filter((function(e) {

    return e.type   == =  i.HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}));
return l = l.concat(C.resources),
n.getProductsBySeekIds(l).then((function(e) {

    r.productDataById = e
})).then((function() {

return r
}))
};
var o = n(786643),
i = n(635589),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612));
var l = n(496933),
s = l.fixpoints,
c = l.zCounter,
d = l.mapZCounter,
u = l.calcClipPaths,
p = l.calcWaterBar,
g = l.calcClipPolygon,
f = l.updateToleranceOfPaths,
h = l.calcBoardPath,
m = l.refreshProfile,
y = l.isZipBoardI,
_ = l.calcAddRoomPath;

function v(e, t) {

    var n = new Map;
    t.forEachWall((function(t) {

        var a = (new r.Vector2).subVectors(t.to, t.from).normalize().clone().rotateAround(new r.Vector2, Math.PI / 2).multiplyScalar(t.width / 2),
        o = a.clone().add(t.from),
        l = a.clone().add(t.to);
        e.forEach((function(e) {

            i.HSCore.Util.Math.isPointInLineSegment(e, o, l, 1e-4)  &&  (n.get(t)  ||  n.set(t, []), n.get(t).push(e))
        }))
}));
var a = [];
return n.forEach((function(e, t) {

    var n = {

        wall: t,
        intersection: 0
    };
if (e.length > 1) {

    var o = e[0].x - e[e.length - 1].x,
    i = e[0].y - e[e.length - 1].y;
    n.intersection = Math.sqrt(o * o + i * i)
}
a.push(n)
})),
a.sort((function(e, t) {

    return t.intersection - e.intersection
})),
a.length > 0 ? a[0] : null
}
var C = {

    children: [{

            localId: "topline",
            material: "19e81464-d4b4-4fc1-8886-a9677a0f03af",
            parameters: {

                XSize: "id_topline_width",
                YSize: "id_topline_height",
                paths: []
            },
        productId: "4211d1f2-8638-4584-a551-59feb1dee91f",
        type: "molding",
        seekId: ""
    }],
constraints: [{

        inputs: [{

                method: "mul",
                states: ["id_topline_origin_height",
                    "id_topline_thickness_ratio"]
            }],
    localId: "id_constraints_topline_height",
    output: "id_topline_height",
    type: "position"
},
{

    inputs: [{

            method: "mul",
            states: ["id_topline_origin_width",
                "id_topline_thickness_ratio"]
        }],
localId: "id_constraints_topline_width",
output: "id_topline_width",
type: "position"
}],
localId: "local-id_passembly_default_topline",
material: "19e81464-d4b4-4fc1-8886-a9677a0f03af",
resources: ["19e81464-d4b4-4fc1-8886-a9677a0f03af",
    "4211d1f2-8638-4584-a551-59feb1dee91f"],
states: [{

        _des: "全局位置z",
        isEditable: !1,
        localId: "id_global_position_z",
        value: 0
    },
{

    _des: "顶线高度",
    isEditable: !0,
    localId: "id_topline_height",
    value: .04
},
{

    _des: "顶线宽度",
    isEditable: !0,
    localId: "id_topline_width",
    value: .04
},
{

    _des: "顶线初始高度",
    isEditable: !1,
    localId: "id_topline_origin_height",
    value: .04
},
{

    _des: "顶线初始宽度",
    isEditable: !1,
    localId: "id_topline_origin_width",
    value: .04
},
{

    _des: "顶线高度比例",
    isEditable: !1,
    localId: "id_topline_thickness_ratio",
    value: 1
}],
type: "passembly"
},
b = "4211d1f2-8638-4584-a551-59feb1dee91f",
S = "19e81464-d4b4-4fc1-8886-a9677a0f03af";
t.calcIncludeCabinets = function(e, t) {

    var n = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(a) {

        (a.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.WallCabinet)  ||  a.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.WallArcCabinet)  ||  a.contentType.isTypeOf("open cabinet")  &&  a.z + a.ZSize  >=  1.5  &&  a.ZSize < 1.5  ||  a.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  a.z + a.ZSize  >=  1.5  ||  a.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  a.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  &&  a.z + a.ZSize  >=  1.5  ||  a.contentType.isTypeOf("high cabinet")  &&  a.z + a.ZSize  >=  1.5)  &&  c(a)  ==  t  &&  (m(a), i.HSCore.Util.Math.isPolygonOverlapped(a.profile, e)  &&  n.push(a.ID))
    })),
HSApp.App.getApp().floorplan.forEachContent((function(a) {

    y(a)  &&  a.z + a.ZSize  >=  1.5  &&  c(a)  ==  t  &&  (m(a), i.HSCore.Util.Math.isPolygonOverlapped(a.profile, e)  &&  n.push(a.ID))
})),
n
};
t.calctopLine = function(e, t) {

    var n,
    a = [];
    if (HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        (e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.WallCabinet)  ||  e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.WallArcCabinet)  ||  e.contentType.isTypeOf("open cabinet")  &&  e.z + e.ZSize  >=  1.5  &&  e.ZSize < 1.5  ||  e.contentType.isTypeOf("high cabinet")  &&  e.z + e.ZSize  >=  1.5  ||  e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CustomizedWardrobe)  &&  !e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.ParamDrawerKBCombo))  &&  (n = h(e, !1, !0, !1, "topline"))  &&  !a.includes(n)  &&  a.push(n)
    })), HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

    (e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.z + e.ZSize  >=  1.5  ||  e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  &&  e.z + e.ZSize  >=  1.5)  &&  (e._host  &&  a.includes(e._host) ? (n = h(e, !1, !0, !1, "topline"))  &&  !a.includes(n)  &&  a.push(n) : function(e, t) {

        var n = t;
        n  ||  HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

            e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetLightBoard)  ||  e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  n.push(e)
        })), m(e);
    for (var a = e.profile, o = 0; o < n.length; o++) {

        var r = n[o],
        l = r.profile;
        m(r);
        var s = r.profile;
        if (s) {

            for (var c = void 0, d = void 0, u = !1, p = 0; p < s.length; p++) {

                c = s[p], d = s[(p + 1) % s.length];
                for (var g = 0; g < a.length; g++) {

                    var f = a[g],
                    h = a[(g + 1) % a.length];
                    if (u = i.HSCore.Util.Math.isPointInLineSegment(f, c, d, 1e-4)  &&  i.HSCore.Util.Math.isPointInLineSegment(h, c, d, 1e-4)) break
                }
            if (u) break
        }
    if (u) return r.profile = l, !0
}
r.profile = l
}
return !1
}(e, a)  &&  (n = h(e, !1, !0, !1, "topline"))  &&  !a.includes(n)  &&  a.push(n))
})), HSApp.App.getApp().floorplan.forEachContent((function(e) {

if ((y(e)  ||  (0, o.isZipboard)(e))  &&  e.z + e.ZSize  >=  1.5) {

    var t = h(e, !1, !0, !1);
    t  &&  !a.includes(t)  &&  a.push(t)
}
})), !a.length) return [];
var r = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
l = null  ==  r ? void 0 : r.getTargetRoom();
a = a.filter((function(e) {

    return i.HSCore.Util.Room.isEntityInRoom(e, l)
}));
var c = function(e) {

    function t(e, t) {

        for (var n = 0; n < e.length; n++)
        if (!i.HSCore.Util.Math.isPointInPolygon(e[n], t, !0, .022001)) return !1;
        return !0
    }
var n = new Map;
return e.forEach((function(e, a) {

    var o = [];
    e.forEach((function(e) {

        var n = !1;
        HSApp.App.getApp().floorplan.forEachPAssembly((function(a) {

            i.HSCore.Util.Math.nearlyEquals(a.z, e.z + e.ZLength, 1e-4)  &&  (m(a, !0), n  ||  !t(e.profile, a.profile)  &&  !t(a.profile, e.profile)  ||  (n = !0))
        })), n ? o.includes(e)  &&  e.splice(e.indexOf(e), 1) : o.push(e)
})), n.set(a, o)
})),
n
}(a = d(a)),
C = u(c, null, {

    flagOfHighLowCountertop: !1,
    flagofDoor: !0,
    detectCloseEntity: !1,
    type: "topline"
}),
b = Array.from(C.entries());
C = new Map,
b.forEach((function(e) {

    e[1] = e[1].filter((function(e) {

        return !e.some((function(e) {

            return i.HSCore.Util.Math.nearlyEquals(e.x, 0)  &&  i.HSCore.Util.Math.nearlyEquals(e.y, 0)
        }))
})), e[1].length > 0  &&  C.set(e[0], e[1])
})),
C.forEach((function(e) {

    e = f(e)
}));
var S = g(C),
w = [],
I = [];
S.forEach((function(e, t) {

    e.forEach((function(e) {

        w.push(s(e)), I.push(t)
    }))
})),
w = _(w, l, "topline", I);
for (var M = p(w, I, l, i.HSCore.Model.CabinetMoldingEnum.TopLine, !1, !1, e), A = [], T = function(e) {

    w[e].length > 0  &&  w[e].push(w[e][0]), i.HSCore.Util.Math.isClockwise(w[e])  &&  (w[e] = w[e].slice(0).reverse()), w[e] = w[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: I[e]
        }
}));
var t = v(w[e], l);
A.push({

    countertop: w[e],
    topline: M[e].map((function(e) {

        return s(e)
    })),
z: I[e],
host: t ? t.wall : null
})
}, x = 0, E = w.length; x < E; x++) T(x);
return A
};

function w(e, t) {

    var n;
    return n = "wardrobe"   == =  t ? i.HSCatalog.ContentTypeEnum.CustomizedCabinet : i.HSCatalog.ContentTypeEnum.CustomizedWardrobe,
    e instanceof i.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.CrownMolding)  &&  !e.contentType.isTypeOf(n)
}
}
