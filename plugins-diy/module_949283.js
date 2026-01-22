/**
 * Module: module_949283
 * Original ID: 949283
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calctoeKick = t.calcWrapToeKick = t.calcIncludeCabinets = void 0,
t.fillInToekickParameters = function(e, t, n) {

    var a = JSON.parse(JSON.stringify(e.userFreeData)),
    o = {
    };
return a.children.forEach((function(e) {

    if (e.localId   == =  n) {

        var a = t[e.localId];
        a.forEach((function(e) {

            e.forEach((function(e) {

                e.z = 0
            }))
    })), o[e.localId] = a
}
})),
a.children.forEach((function(e) {

    var t = o[e.localId];
    0  ! ==   t.length  &&  (e.parameters.paths = t)
})),
a.states.forEach((function(e) {

    "id_toekick_height"   == =  e.localId  &&  (e.value = t.position)
})),
a
},
t.fillInWrapToekickParameters = function(e, t, n) {

    var a = JSON.parse(JSON.stringify(e.userFreeData)),
    o = {
    };
return a.children.forEach((function(e) {

    if (e.localId   == =  n) {

        var a = t[e.localId];
        a.forEach((function(e) {

            e.forEach((function(e) {
            }))
    })), o[e.localId] = a
}
})),
a.children.forEach((function(e) {

    var t = o[e.localId];
    0  ! ==   t.length  &&  (e.parameters.paths = t.reverse())
})),
a.states.forEach((function(e) {

    "id_toekick_height"   == =  e.localId  &&  (e.value = t.height)
})),
a
},
t.getAllToeKicks = function(e, t) {

    var n = HSApp.App.getApp().floorplan,
    o = [];
    return n.forEachPAssembly((function(n) {

        t  &&  !a.HSCore.Util.Room.isEntityInRoom(n, t)  ||  w(n, e)  &&  o.push(n)
    })),
o
},
t.getAllWrapToeKicks = function(e) {

    var t = HSApp.App.getApp().floorplan,
    n = [];
    return t.forEachPAssembly((function(t) {

        e  &&  !a.HSCore.Util.Room.isEntityInRoom(t, e)  ||  I(t)  &&  n.push(t)
    })),
n
},
t.isToeKick = w,
t.isWrapToeKick = I,
t.loadToeKick = function(e) {

    var t,
    n = function(e, t) {

        console.assert(e  &&  t);
        var n = JSON.parse(JSON.stringify(_));
        return n.children[0].productId = e,
        n.children[0].material = t,
        n.material = t,
        n.resources[0] = t,
        n.resources[1] = e,
        n
    }(v, b),
o = HSApp.App.getApp().catalogManager,
i = "b819854a-bc28-4a45-9910-c30f204c2adb";
e  &&  "wardrobe"   == =  e.tag ? (t = "".concat(a.HSCatalog.ContentTypeEnum.CustomizedWardrobe, "/").concat(a.HSCatalog.ContentTypeEnum.BaseMolding), i = "b819854b-bc28-4a45-9910-c30f204c2adb") : t = "".concat(a.HSCatalog.ContentTypeEnum.CustomizedCabinet, "/").concat(a.HSCatalog.ContentTypeEnum.BaseMolding);
var r = {

    contentType: t = new a.HSCatalog.ContentType(t),
    productType: "PAssembly",
    id: i,
    name: "脚线",
    seekId: i,
    unit: "cm",
    userFreeData: n,
    productDataById: ""
},
l = n.children.filter((function(e) {

    return e.type   == =  a.HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}));
return l = l.concat(n.resources),
o.getProductsBySeekIds(l).then((function(e) {

    r.productDataById = e
})).then((function() {

return r
}))
},
t.loadWrapToekick = function(e) {

    var t,
    n = function(e, t) {

        console.assert(e  &&  t);
        var n = JSON.parse(JSON.stringify(_));
        return n.children[0].localId = "wraptoekick",
        n.localId = "local-id_passembly_default_wraptoekick",
        n.children[0].productId = e,
        n.children[0].material = t,
        n.material = t,
        n.resources[0] = t,
        n.resources[1] = e,
        n
    }(C, S),
o = HSApp.App.getApp().catalogManager;
t = e  &&  "wardrobe"   == =  e.tag ? "".concat(a.HSCatalog.ContentTypeEnum.CustomizedWardrobe, "/").concat(a.HSCatalog.ContentTypeEnum.BaseWrapMolding) : "".concat(a.HSCatalog.ContentTypeEnum.CustomizedCabinet, "/").concat(a.HSCatalog.ContentTypeEnum.BaseWrapMolding);
var i = {

    contentType: t = new a.HSCatalog.ContentType(t),
    productType: "PAssembly",
    id: "726061b6-15f2-493a-be71-0f6b8e3f4bff",
    name: "包边",
    seekId: "726061b6-15f2-493a-be71-0f6b8e3f4bff",
    unit: "cm",
    userFreeData: n,
    productDataById: ""
},
r = n.children.filter((function(e) {

    return e.type   == =  a.HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}));
return r = r.concat(n.resources),
o.getProductsBySeekIds(r).then((function(e) {

    i.productDataById = e
})).then((function() {

return i
}))
};
var a = n(635589),
o = n(496933),
i = o.fixpoints,
r = o.fixnumber,
l = o.zCounter,
s = o.mapZCounter,
c = o.mapWrapToekickHeight,
d = o.calcClipPaths,
u = o.calcWaterBar,
p = o.calcClipPolygon,
g = o.updateToleranceOfPaths,
f = o.calcBoardPath,
h = o.calcAddRoomPath,
m = o.refreshProfile,
y = o.isZipBoardI,
_ = {

    children: [{

            localId: "toekick",
            material: "e78e16ea-b9dc-4d0f-865a-70397517d8db",
            parameters: {

                YSize: "id_toekick_height",
                paths: []
            },
        productId: "eaffa55a-7b0e-42b6-b2c5-58fd08ad08f2",
        type: "molding"
    }],
constraints: [],
localId: "local-id_passembly_default_toekick",
material: "e78e16ea-b9dc-4d0f-865a-70397517d8db",
resources: ["e78e16ea-b9dc-4d0f-865a-70397517d8db",
    "eaffa55a-7b0e-42b6-b2c5-58fd08ad08f2"],
states: [{

        _des: "全局位置z",
        isEditable: !1,
        localId: "id_global_position_z",
        value: 0
    },
{

    _des: "脚线高度",
    isEditable: !0,
    localId: "id_toekick_height",
    value: .1
}],
type: "passembly"
},
v = "eaffa55a-7b0e-42b6-b2c5-58fd08ad08f2",
C = "cd6c3056-9f94-4845-a2d5-0fd8efa306fd",
b = "e78e16ea-b9dc-4d0f-865a-70397517d8db",
S = "4894d159-b323-496e-8310-8ad458cba5f1";
t.calcIncludeCabinets = function(e, t) {

    var n = [];
    return HSApp.App.getApp().floorplan.forEachPAssembly((function(o) {

        (o.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseCabinet)  ||  o.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseArcCabinet)  ||  o.contentType.isTypeOf("high cabinet")  &&  o.z < .8  ||  o.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  o.z < .8  ||  o.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  o.contentType.isTypeOf("open cabinet")  &&  o.z < .8)  &&  l(o)   == =  t  &&  (m(o), a.HSCore.Util.Math.isPolygonOverlapped(o.profile, e)  &&  n.push(o.ID))
    })),
HSApp.App.getApp().floorplan.forEachContent((function(o) {

    y(o)  &&  o.z < .8  &&  l(o)   == =  t  &&  (m(o), a.HSCore.Util.Math.isPolygonOverlapped(o.profile, e)  &&  n.push(o.ID))
})),
n
},
t.calctoeKick = function(e) {

    var t = [];
    if (HSApp.App.getApp().floorplan.forEachPAssembly((function(e) {

        if (e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseCabinet)  ||  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseArcCabinet)  ||  e.contentType.isTypeOf("high cabinet")  &&  e.z < .8  ||  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.CabinetLightBoard)  &&  e.z < .8  ||  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.CornerBaseCabinet)  ||  e.contentType.isTypeOf("open cabinet")  &&  e.z < .8  ||  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseWardrobe)  ||  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseCornerWardrobe)  ||  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.CloseBoardL)) {

            var n = e.z;
            if ((isNaN(n)  ||  null   == =  n)  &&  (console.assert(!1, "z should be a number"), n = 0), !a.HSCore.Util.Math.nearlyEquals(0, n)) {

                var o = f(e, !1, !0);
                o  &&  !t.includes(o)  &&  t.push(o)
            }
    }
})), HSApp.App.getApp().floorplan.forEachContent((function(e) {

if (y(e)  &&  e.z < .8  &&  !a.HSCore.Util.Math.nearlyEquals(0, e.z)) {

    var n = f(e, !1, !0);
    n  &&  !t.includes(n)  &&  t.push(n)
}
})), 0   == =  t.length) return [];
var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
o = e  ||  (null  ==  n ? void 0 : n.getTargetRoom());
t = t.filter((function(e) {

    return a.HSCore.Util.Room.isEntityInRoom(e, o)
})),
t = s(t, !0);
var l = d(t, null, {

    flagOfHighLowCountertop: !1,
    flagofDoor: !0
});
l.forEach((function(e) {

    e = g(e)
}));
var c = p(l),
m = [],
_ = [];
c.forEach((function(e, t) {

    e.forEach((function(e) {

        m.push(i(e)), _.push(t)
    }))
})),
m = h(m, o, "toekick", _);
for (var v = u(m, _, o, a.HSCore.Model.CabinetMoldingEnum.ToeKick), C = [], b = function(e) {

    var n;
    t.forEach((function(t, o) {

        t.forEach((function(t) {

            a.HSCore.Util.Math.nearlyEquals(r(t.z), _[e])  &&  a.HSCore.Util.Math.isPolygonOverlapped(i(t.profile), m[e])  &&  (n = r(t.z))
        }))
})), C.push(n)
}, S = 0, w = m.length; S < w; S++) b(S);
for (var I = [], M = function(e) {

    m[e].length > 0  &&  m[e].push(m[e][0]), a.HSCore.Util.Math.isClockwise(m[e])  &&  (m[e] = m[e].slice(0).reverse()), m[e] = m[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: _[e]
        }
})), I.push({

countertop: m[e],
toekick: v[e].map((function(e) {

    return i(e, 3)
})),
z: _[e],
position: C[e]
})
}, A = 0, T = m.length; A < T; A++) M(A);
return I
},
t.calcWrapToeKick = function() {

    var e = [],
    t = [a.HSCatalog.ContentTypeEnum.WardrobeFrame,
        a.HSCatalog.ContentTypeEnum.BaseArcCornerWardrobe];
    if (HSApp.App.getApp().floorplan.forEachPAssembly((function(n) {

        if (n.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.ext_FloorBasedWardrobe)  &&  !n.contentType.isTypeOf(t)) {

            var o = f(n, !1, !1);
            o  &&  e.push(o)
        }
})), 0   == =  e.length) return [];
var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom),
o = null  ==  n ? void 0 : n.getTargetRoom();
e = e.filter((function(e) {

    return a.HSCore.Util.Room.isEntityInRoom(e, o)
}));
var r = [];
return c(e).forEach((function(e, t) {

    var n = d(e, null, {

        flagOfHighLowCountertop: !1,
        flagofDoor: !1,
        detectCloseEntity: !0
    });
n.forEach((function(e) {

    e = g(e)
}));
var l = p(n),
s = [],
c = [],
f = [];
l.forEach((function(e, n) {

    e.forEach((function(e) {

        s.push(i(e)), c.push(t), f.push(n)
    }))
})), s = h(s, o, "toekick", c);
for (var m = u(s, c, o, a.HSCore.Model.CabinetMoldingEnum.WrapToekick), y = function(e) {

    s[e].length > 0  &&  s[e].push(s[e][0]), a.HSCore.Util.Math.isClockwise(s[e])  &&  (s[e] = s[e].slice(0).reverse()), s[e] = s[e].map((function(t) {

        return {

            x: t.x,
            y: t.y,
            z: c[e]
        }
})), r.push({

countertop: s[e],
wraptoekick: m[e].map((function(e) {

    return i(e)
})),
z: t,
height: f[e]
})
}, _ = 0, v = s.length; _ < v; _++) y(_)
})),
r
};

function w(e, t) {

    var n;
    return n = "wardrobe"   == =  t ? a.HSCatalog.ContentTypeEnum.CustomizedCabinet : a.HSCatalog.ContentTypeEnum.CustomizedWardrobe,
    e instanceof a.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseMolding)  &&  !e.contentType.isTypeOf(n)
}

function I(e) {

    return e instanceof a.HSCore.Model.PAssembly  &&  e.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.BaseWrapMolding)
}
}
