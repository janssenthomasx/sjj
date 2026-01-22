/**
 * Module: module_881063
 * Original ID: 881063
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calclightLine = t.calcIncludeCabinets = void 0,
t.fillInParameters = function(e, t) {

    var n = JSON.parse(JSON.stringify(e.userFreeData)),
    a = {
    };
return n.children.forEach((function(e) {

    if ("lightline"   == =  e.localId  ||  "lightstrip"   == =  e.localId) {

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
t.getAllLightLines = function(e, t) {

    var n = HSApp.App.getApp().floorplan,
    a = [];
    return n.forEachPAssembly((function(n) {

        t  &&  !r.HSCore.Util.Room.isEntityInRoom(n, t)  ||  T(n, e)  &&  a.push(n)
    })),
a
},
t.getWallIntersected = b,
t.isLightLine = T,
t.loadLightLine = function(e, t) {

    var n,
    a = HSApp.App.getApp().catalogManager,
    o = function(e) {

        var t = JSON.parse(JSON.stringify(w));
        if (t.children[0].productId = I, t.children[0].material = M, t.material = M, t.resources[0] = M, t.resources[1] = I, e) {

            var n,
            a,
            o,
            r,
            l = JSON.parse(JSON.stringify(S));
            (n = t.children).push.apply(n, (0, i.default)(l.children)),
            (a = t.constraints).push.apply(a, (0, i.default)(l.constraints)),
            (o = t.states).push.apply(o, (0, i.default)(l.states)),
            (r = t.resources).push.apply(r, (0, i.default)(l.resources))
        }
    return t
}(t),
l = "f0f0383e-d108-4150-8bc5-ccec21a059b6";
e  &&  "wardrobe"   == =  e.tag ? (n = "".concat(r.HSCatalog.ContentTypeEnum.CustomizedWardrobe, "/").concat(r.HSCatalog.ContentTypeEnum.LightMolding), l = "89ef9490-1562-424d-8b2b-fab0b6d7df53") : n = "".concat(r.HSCatalog.ContentTypeEnum.CustomizedCabinet, "/").concat(r.HSCatalog.ContentTypeEnum.LightMolding);
n = new r.HSCatalog.ContentType(n);
var s = {

    contentType: n,
    productType: "PAssembly",
    id: l,
    name: "灯线",
    seekId: l,
    unit: "cm",
    userFreeData: o,
    extension: t ? {

        objInfo: {

            lights: [{

                    temperature: 4e3,
                    multiplier: 500
                }]
    }
} : {
},
productDataById: ""
},
c = w.children.filter((function(e) {

    return e.type   == =  r.HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}));
return c = c.concat(w.resources),
a.getProductsBySeekIds(c).then((function(e) {

    s.productDataById = e
})).then((function() {

return s
}))
};
var i = a(n(420799)),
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
var s = n(496933),
c = s.fixpoints,
d = s.zCounter,
u = s.mapZCounter,
p = s.calcClipPaths,
g = s.calcWaterBar,
f = s.calcClipPolygon,
h = s.updateToleranceOfPaths,
m = s.calcBoardPath,
y = s.refreshProfile,
_ = s.isZipBoardI,
v = s.isZipBoard,
C = s.calcAddRoomPath;

function b(e, t) {

    var n = new Map;
    t.forEachWall((function(t) {

        var a = (new l.Vector2).subVectors(t.to, t.from).normalize().clone().rotateAround(new l.Vector2, Math.PI / 2).multiplyScalar(t.width / 2),
        o = a.clone().add(t.from),
        i = a.clone().add(t.to);
        e.forEach((function(e) {

            r.HSCore.Util.Math.isPointInLineSegment(e, o, i, 1e-4)  &&  (n.get(t)  ||  n.set(t, []), n.get(t).push(e))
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
var S = {

    children: [{

            localId: "lightstrip",
            material: "19e81464-d4b4-4fc1-8886-a9677a0f03af",
            parameters: {

                XSize: "id_lightstrip_width",
                YSize: "id_lightstrip_height",
                paths: [],
                z: "id_lightstrip_position_z"
            },
        productId: "",
        type: "molding"
    }],
constraints: [{

        _des: "计算灯带高度",
        localId: "id_lightstrip_height_eq",
        type: "position",
        equation: "id_lightstrip_height = id_lightline_height / 2"
    },
{

    _des: "计算灯带z",
    localId: "id_lightstrip_position_z_eq",
    type: "position",
    equation: "id_lightstrip_position_z = id_lightline_height * -1 / 4"
}],
resources: ["19e81464-d4b4-4fc1-8886-a9677a0f03af"],
states: [{

        _des: "全局位置z",
        isEditable: !1,
        localId: "id_lightstrip_position_z",
        value: .02
    },
{

    _des: "灯带高度",
    isEditable: !1,
    localId: "id_lightstrip_height",
    value: .04
},
{

    _des: "灯带宽度",
    isEditable: !1,
    localId: "id_lightstrip_width",
    value: .002
}],
type: "passembly"
},
w = {

    children: [{

            localId: "lightline",
            material: "19e81464-d4b4-4fc1-8886-a9677a0f03af",
            parameters: {

                XSize: "id_lightline_width",
                YSize: "id_lightline_height",
                paths: []
            },
        productId: "4211d1f2-8638-4584-a551-59feb1dee91f",
        type: "molding",
        seekId: ""
    }],
constraints: [{

        inputs: [{

                method: "mul",
                states: ["id_lightline_origin_height",
                    "id_lightline_thickness_ratio"]
            }],
    localId: "id_constraints_lightline_height",
    output: "id_lightline_height",
    type: "position"
},
{

    inputs: [{

            method: "mul",
            states: ["id_lightline_origin_width",
                "id_lightline_thickness_ratio"]
        }],
localId: "id_constraints_lightline_width",
output: "id_lightline_width",
type: "position"
}],
localId: "local-id_passembly_default_lightline",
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

    _des: "灯线高度",
    isEditable: !1,
    localId: "id_lightline_height",
    value: .04
},
{

    _des: "灯线宽度",
    isEditable: !1,
    localId: "id_lightline_width",
    value: .04
},
{

    _des: "灯线初始高度",
    isEditable: !1,
    localId: "id_lightline_origin_height",
    value: .04
},
{

    _des: "灯线初始宽度",
    isEditable: !1,
    localId: "id_lightline_origin_width",
    value: .04
},
{

    _des: "灯线高度比例",
    isEditable: !1,
    localId: "id_lightline_thickness_ratio",
    value: 1
}],
type: "passembly"
},
I = "4211d1f2-8638-4584-a551-59feb1dee91f",
M = "19e81464-d4b4-4fc1-8886-a9677a0f03af";
t.calcIncludeCabinets = function(e, t) {

    var n = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(a) {

        (a.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.WallCabinet)  ||  a.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.WallArcCabinet)  ||  a.contentType.isTypeOf("open cabinet")  &&  a.z + a.ZSize  >=  1  &&  a.ZSize < 1  ||  a.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  a.z + a.ZSize  >=  1  ||  a.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  a.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  &&  a.z + a.ZSize  >=  1  ||  a.contentType.isTypeOf("high cabinet")  &&  a.z + a.ZSize  >=  1)  &&  d(a)  ==  t  &&  (y(a, !1), r.HSCore.Util.Math.isPolygonOverlapped(a.profile, e)  &&  n.push(a.ID))
    })),
HSApp.App.getApp().floorplan.forEachContent((function(a) {

    _(a)  &&  a.z + a.ZSize  >=  1  &&  d(a)  ==  t  &&  (y(a, !1), r.HSCore.Util.Math.isPolygonOverlapped(a.profile, e)  &&  n.push(a.ID))
})),
n
};

function A(e) {

    var t = new Map;
    return e.forEach((function(e, n) {

        var a = [];
        e.forEach((function(e) {

            var t = !1;
            HSApp.App.getApp().floorplan.forEachPAssembly((function(n) {

                r.HSCore.Util.Math.nearlyEquals(n.z, e.z + e.ZLength, 1e-4)  &&  !t  &&  function(e, t) {

                    for (var n = 0; n < e.length; n++)
                    if (!r.HSCore.Util.Math.isPointInPolygon(e[n], t, !0, .022001)) return !1;
                    return !0
                }(e.profile, n.profile)  &&  (t = !0)
        })), t  ||  a.push(e)
})), t.set(n, a)
})),
t
}
t.calclightLine = function(e, t) {

    var n,
    a = [];
    if (HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        if (e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ext_WallBasedCabinet)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ext_TopWardrobe)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.OpenCabinet)  &&  e.z  >=  1) {

            if (function(e) {

                if (e instanceof r.HSCore.Model.PAssembly) {

                    var t = e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ext_WallBasedCabinet),
                    n = e.metadata  &&  e.metadata.userFreeData.peerSnappingObjects;
                    return t  &&  n  &&  n.length > 0
                }
            return !1
        }(e)  ||  function(e) {

        if (e instanceof r.HSCore.Model.PAssembly) {

            var t = e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.ext_WallBasedCabinet),
            n = e.metadata  &&  e.metadata.name.match("碗碟柜");
            return t  &&  n
        }
    return !1
}(e)) return;
(n = m(e, !1, !0, !1))  &&  !a.includes(n)  &&  a.push(n)
}
})), HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

(e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.z  >=  1  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  &&  e.z  >=  1)  &&  (e._host  &&  a.includes(e._host) ? (n = m(e, !1, !0, !1))  &&  !a.includes(n)  &&  a.push(n) : function(e, t) {

    var n = t;
    n  ||  HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetLightBoard)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardL)  ||  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  n.push(e)
    })), y(e, !0);
for (var a = e.profile, o = 0; o < n.length; o++) {

    var i = n[o],
    l = i.profile;
    y(i, !0);
    var s = i.profile;
    if (s) {

        for (var c = void 0, d = void 0, u = !1, p = 0; p < s.length; p++) {

            c = s[p], d = s[(p + 1) % s.length];
            for (var g = 0; g < a.length; g++) {

                var f = a[g],
                h = a[(g + 1) % a.length];
                if (u = r.HSCore.Util.Math.isPointInLineSegment(f, c, d, 1e-4)  &&  r.HSCore.Util.Math.isPointInLineSegment(h, c, d, 1e-4)) break
            }
        if (u) break
    }
if (u) return i.profile = l, !0
}
i.profile = l
}
return !1
}(e, a)  &&  (n = m(e, !1, !0, !1))  &&  !a.includes(n)  &&  a.push(n))
})), HSApp.App.getApp().floorplan.forEachContent((function(e) {

if ((_(e)  ||  v(e))  &&  e.z  >=  1) {

    var t = m(e, !1, !0, !1);
    t  &&  !a.includes(t)  &&  a.push(t)
}
})), !a.length) return [];
var o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
i = null  ==  o ? void 0 : o.getTargetRoom();
a = a.filter((function(e) {

    return r.HSCore.Util.Room.isEntityInRoom(e, i)
}));
var l = A(a = u(a, !0)),
s = p(l, null, {

    flagOfHighLowCountertop: !1,
    flagofDoor: !0,
    detectCloseEntity: !1
});
s.forEach((function(e) {

    e = h(e)
}));
var d = f(s, "lightLine"),
S = [],
w = [];
d.forEach((function(e, t) {

    e.forEach((function(e) {

        S.push(c(e)), w.push(t)
    }))
})),
S = C(S, i, "lightLine", w);
for (var I = g(S, w, i, r.HSCore.Model.CabinetMoldingEnum.LightLine, !1, !1, t), M = [], T = function(e) {

    S[e].length > 0  &&  S[e].push(S[e][0]), r.HSCore.Util.Math.isClockwise(S[e])  &&  (S[e] = S[e].slice(0).reverse()), S[e] = S[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: w[e]
        }
}));
var t = b(S[e], i);
M.push({

    countertop: S[e],
    lightline: I[e].map((function(e) {

        return c(e)
    })),
lightstrip: I[e].map((function(e) {

    return c(e)
})),
z: w[e],
host: t ? t.wall : null
})
}, x = 0, E = S.length; x < E; x++) T(x);
return M
};

function T(e, t) {

    var n;
    return n = "wardrobe"   == =  t ? r.HSCatalog.ContentTypeEnum.CustomizedCabinet : r.HSCatalog.ContentTypeEnum.CustomizedWardrobe,
    e instanceof r.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.LightMolding)  &&  !e.contentType.isTypeOf(n)
}
}
