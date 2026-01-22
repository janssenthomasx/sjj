/**
 * Module: ApplyMoodBoardLayoutRequest
 * Original ID: 792227
 * Exports: ApplyMoodBoardLayoutRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyMoodBoardLayoutRequest = void 0,
t.applyMaterials = b;
var o = a(n(796219)),
i = a(n(797560)),
r = a(n(420799)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(126007)),
u = a(n(474653)),
p = a(n(690294)),
d = a(n(416996)),
g = a(n(751224)),
f = n(635589),
m = n(750121),
h = n(416345),
y = n(223720),
v = n(857121),
C = a(n(325289));

function _(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}

function b(e, t, n) {

    var a = [],
    o = t.modelInfo.filter((function(e) {

        var t;
        return e.isMaterial  &&  (null   == =  (t = e.materialType)  ||  void 0   == =  t ? void 0 : t.startsWith("wall"))
    })).map((function(e) {

    return n[e.modelId]
})).filter((function(e) {

return e instanceof y.Material
}))[0];
if (null  !=  o  &&  o.seekId) {

    var i = e.roomInfos.reduce((function(e, t) {

        return t.spaceInfos.reduce((function(e, t) {

            return t.structureFaces.forEach((function(t) {

                return e.add(t)
            })), e
    }), new Set).forEach((function(t) {

    return e.add(t)
})), e
}), new Set);
M(o, Array.from(i))  &&  a.push(o.seekId)
} else {

var r = t.modelInfo.find((function(e) {

    var t, n;
    return e.isMaterial  &&  (null   == =  (t = e.materialType)  ||  void 0   == =  t ? void 0 : t.startsWith("wall"))  &&  "color"   == =  e.paintType  &&  (null   == =  (n = e.regHex)  ||  void 0   == =  n ? void 0 : n.length) > 1
}));
if (r) {

    var l = e.roomInfos.reduce((function(e, t) {

        return t.spaceInfos.reduce((function(e, t) {

            return t.structureFaces.forEach((function(t) {

                return e.add(t)
            })), e
    }), new Set).forEach((function(t) {

    return e.add(t)
})), e
}), new Set);
x(r, Array.from(l))  &&  a.push(r.modelId)
}
}
var s = t.modelInfo.filter((function(e) {

    var t;
    return e.isMaterial  &&  (null   == =  (t = e.materialType)  ||  void 0   == =  t ? void 0 : t.startsWith("floor"))
})).map((function(e) {

return n[e.modelId]
})).filter((function(e) {

return e instanceof y.Material
}))[0];
if (null  !=  s  &&  s.seekId) {

    var c = e.roomInfos.reduce((function(e, t) {

        return t.spaceInfos.reduce((function(e, t) {

            return t.floors.forEach((function(t) {

                return e.add(t)
            })), e
    }), new Set).forEach((function(t) {

    return e.add(t)
})), e
}), new Set);
M(s, Array.from(c))  &&  a.push(s.seekId)
} else {

var u = t.modelInfo.find((function(e) {

    var t, n;
    return e.isMaterial  &&  (null   == =  (t = e.materialType)  ||  void 0   == =  t ? void 0 : t.startsWith("floor"))  &&  "color"   == =  e.paintType  &&  (null   == =  (n = e.regHex)  ||  void 0   == =  n ? void 0 : n.length) > 1
}));
if (u) {

    var p = e.roomInfos.reduce((function(e, t) {

        return t.spaceInfos.reduce((function(e, t) {

            return t.floors.forEach((function(t) {

                return e.add(t)
            })), e
    }), new Set).forEach((function(t) {

    return e.add(t)
})), e
}), new Set);
x(u, Array.from(p))  &&  a.push(u.modelId)
}
}
return a
}

function M(e, t) {

    if (!t.length) return !1;
    try {

        var n = HSApp.App.getApp(),
        a = new f.HSCore.Material.Material;
        a.initByMeta(e);
        var o = n.transManager.createRequest(HSFPConstants.RequestType.ConstraintLayout.ApplyMaterialToFacesWithoutMixpaint, [a, t]);
        return n.transManager.commit(o),
        !0
    } catch (e) {

    return console.error("应用材质失败:", e),
    !1
}
}

function P(e) {

    var t = e.slice(1);
    return 3   == =  t.length  &&  (t = t.split("").map((function(e) {

        return e + e
    })).join("")),
parseInt(t, 16)
}

function x(e, t) {

    try {

        var n = !1;
        return t.forEach((function(t) {

            var a = t.material,
            o = a.mixpaint  &&  a.mixpaint.mixPave.getUniqueRegion(),
            i = o.pattern;
            i instanceof v.DefaultPattern  &&  (i.material.setFrom({

                colorMode: v.ColorMode.Color,
                blendColor: P(e.regHex),
                color: P(e.regHex)
            }), n = !0, o.dirtyMaterial(), t.dirtyMaterial())
    })),
n
} catch (e) {

return !1
}
}

function w(e) {

    return {

        xLength: e.XLength,
        yLength: e.YLength,
        type: m.EntityTypeChecker.inferringType(e.categories, e.contentType.getTypeString()),
        categoryIds: e.categories,
        memberTypes: []
    }
}

function T(e, t, n) {

    return H.apply(this, arguments)
}

function H() {

    return (H = (0, g.default)(o.default.mark((function e(t, n, a) {

        var i, r, l, s, c, u, p, d, g;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (i = [], e.prev = 1, r = new m.ConstraintLayout(t), 0  ! ==   (l = Object.values(a).filter((function(e) {

                    return e instanceof y.Content
                }))).length) {

                e.next = 2;
                break
            }
        return e.abrupt("return", i);
        case 2:
        return e.next = 3, r.search(t, {

            groupInfos: l.map((function(e) {

                return w(e)
            })),
        roomTypes: (0, m.getGroupedRoomTypes)(n.roomType),
        subSearchOptions: [{

                extractMethod: "extractRoomMany",
                searchMethod: "layoutSearchGroupFloorOpening",
                whenSucceed: "interrupt"
            }, {

            extractMethod: "extractRoomBySkeleton",
            searchMethod: "layoutSearchGroupFloorOpening",
            whenSucceed: "interrupt"
        }]
});
case 3:
return r.givenMetas = l, e.next = 4, r.constraint("apply-with-given-metas");
case 4:
if (s = e.sent, c = s.targetCOs, u = s.roomEntityObject, c  &&  0  ! ==   c.length) {

    e.next = 5;
    break
}
return e.abrupt("return", i);
case 5:
return p = c.map((function(e) {

    return e.targetContent
})), e.next = 6, h.ContentUtils.instantiateFakeContents(p);
case 6:
return d = e.sent, e.next = 7, r.postProcess(d, c, u);
case 7:
i = d.map((function(e) {

    return e.content.seekId
})).filter(Boolean), e.next = 9;
break;
case 8:
e.prev = 8, g = e.catch(1), console.error("约束布局应用软装失败:", g);
case 9:
return e.abrupt("return", i);
case 10:
case "end":
return e.stop()
}
}), e, null, [
[1, 8]
])
})))).apply(this, arguments)
}
var k = function(e) {

    return e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ext_WallAttached])
},
E = function(e) {

    return e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ext_CeilingAttached])
};

function R(e) {

    var t = JSON.parse('{
        "design_id":"", "design_version":"", "design_meta":{
            "attributes":{
                "compass_degree":0
            }}, "style":"EmptyStyle", "version":"2.1", "room":[{
            "id":"730", "type":"Bedroom", "area":99, "height":2.8, "floor":[-109.96158136326089, -110.79357706413333, -109.9615813632609, 117.45064996539938, 119.07792171863974, 117.45064996539936, 119.07792171863974, -110.79357706413334], "innerLoops":[], "door_info":[], "hole_info":[], "window_info":[], "other_hole_info":[], "baywindow_info":[], "furniture_info":[{
                    "id":"62d3f66a-3744-4c1c-a747-db4d12538d24", "type":"bed/king-size bed", "style":"现代", "size":[2.41617, 2.61154, 1.04048], "scale":[1, 1, 1], "position":[-106.88088481558314, 114.62541205321311, 0], "rotation":[0, 0, 0], "entityId":"1343", "categories":["41ac92b5-5f88-46d0-a59a-e1ed31739154"], "flip":0, "isCustomModel":false, "hidden":false, "name":"双人床S-0", "hostType":"floor", "materials":{
                    }, "host":"730"
            }, {
            "id":"eed71fc7-85d1-46d4-a3d5-534ace3abf8e", "type":"sofa/single seat sofa", "style":"现代", "size":[0.8797780000000001, 0.8240000000000001, 0.689511], "scale":[1, 1, 1], "position":[116.40163639609442, -108.50916093381042, 0], "rotation":[0, 0, 0], "entityId":"1345", "categories":["c2dcb449-4729-4cfe-9e38-1fc1453211a5"], "flip":0, "isCustomModel":false, "hidden":false, "name":"单人沙发S-3", "hostType":"floor", "materials":{
            }, "host":"730"
    }], "decorate_info":[], "hard_deco_info":{
"730":{
    "seekId":"9437af46-1820-432b-b882-a1455d4d1be9", "contentType":"material/flooring - hardwood", "type":"wood"
}}, "diy_info":[], "customizedProducts_info":{
"dModelIds":[], "libraryIds":[], "groupList":[]
}, "backgroundwall_info":{
"param_backgroundwall_info":[]
}, "parametricModel_info":{
"parametricCurtain_info":[], "parametricBathroomCabinet_info":[]
}, "layerAltitude":0, "wall_info":[{
    "id":"689", "from":{
        "x":119.07792171863979, "y":-110.91357706413336
    }, "to":{
    "x":-109.96158136326086, "y":-110.91357706413336
}, "width":0.24, "height":2.8
}, {
"id":"688", "from":{
    "x":119.1979217186398, "y":117.45064996539935
}, "to":{
"x":119.1979217186398, "y":-110.79357706413336
}, "width":0.24, "height":2.8
}, {
"id":"687", "from":{
    "x":-109.96158136326085, "y":117.57064996539937
}, "to":{
"x":119.0779217186398, "y":117.57064996539937
}, "width":0.24, "height":2.8
}, {
"id":"690", "from":{
    "x":-110.08158136326087, "y":-110.79357706413334
}, "to":{
"x":-110.08158136326087, "y":117.45064996539936
}, "width":0.24, "height":2.8
}], "face_info":[], "struct_info":[], "altitude":0, "coord":{
"origin":{
    "x":-109.9615813632609, "y":-110.79357706413336, "z":0
}, "xAxis":{
"x":1, "y":0, "z":0
}, "yAxis":{
"x":0, "y":1, "z":0
}}
}], "height":2.8
}'),
n = t.room[0],
a = n.furniture_info[0],
o = n.furniture_info[1],
i = function(e, t) {

    var n = (0, d.default)(a.position, 3),
    i = n[0],
    r = n[1],
    l = n[2],
    s = (0, d.default)(o.position, 3),
    c = s[0],
    u = s[1],
    p = (s[2], c - i),
    g = Math.floor(p / 5) + 1;
    if (g  <=  0) return console.error("The area width is smaller than the spacing, cannot place any items."),
    [0,
        0,
        0];
    var f = i + 5 * (t % g),
    m = r + 5 * Math.floor(t / g);
    (f > c  ||  m < u  ||  f < i  ||  m > r)  &&  console.warn("Index ".concat(t, " is out of the defined placement area."));
    var h = l;
    return E(e) ? h = 2.8 - e.ZLength : k(e)  &&  (h = 1.5),
    [f,
        m,
        h]
};
return n.furniture_info = e.map((function(e, t) {

    return {

        id: e.id,
        type: e.contentType.getTypeString(),
        style: e.productStyle,
        size: [e.XLength, e.YLength, e.ZLength],
        scale: [1, 1, 1],
        position: i(e, t),
        rotation: [0, 0, 0],
        entityId: String(1e4 + t),
        categories: e.categories,
        flip: 0,
        isCustomModel: !1,
        hidden: !1,
        name: e.name,
        hostType: "floor",
        materials: {
        },
    host: "730"
}
})),
t
}

function A(e, t, n) {

    return I.apply(this, arguments)
}

function I() {

    return (I = (0, g.default)(o.default.mark((function e(t, n, a) {

        var r, l, s, c, u, p, d, g, f, m, h, v, _, S;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (r = [], 0  ! ==   (l = Object.values(a).filter((function(e) {

                    return e instanceof y.Content
                }))).length) {

                e.next = 1;
                break
            }
        return e.abrupt("return", r);
        case 1:
        if (s = HSApp.Util.Recommend.getDataForAutoStyler(!1, t, {

            isNeedHostType: !1,
            needPavingCeilingInfo: !1,
            needWallInfo: !1
        }), c = s.room.find((function(e) {

        return e.id   == =  t.id
    }))) {

    e.next = 2;
    break
}
return e.abrupt("return", r);
case 2:
return c.type = n.roomType, u = R(l), p = C.default.uuid(), d = {

    house_data: s,
    sample_house_json: u,
    layout_mode: 0,
    requestId: p
}, e.next = 3, NWTK.mtop.TemplateRoom.templateRoomSoftDecorationAlgorithm({

data: d,
options: {

    timeout: 25e3
}
}).then((function(e) {

return e.data  ||  null
}));
case 3:
if (g = e.sent) {

    e.next = 4;
    break
}
throw new Error("Failed to get softDecoData");
case 4:
return f = [], m = {
}, Object.values(g).forEach((function(e) {

var t = e.contents;
t  &&  t.forEach((function(e) {

    f = f.concat(HSApp.Util.ImportUtil.getSeekIds(e, m))
}))
})), e.next = 5, HSApp.Util.ImportUtil.getProductBySeekIds(f, m);
case 5:
return h = u.room[0], v = {

    id: C.default.uuid(),
    name: "placeholder",
    description: "placeholder",
    image: "",
    productType: "",
    contentType: "",
    designId: C.default.uuid(),
    customizedRoom: {

        roomId: h.id,
        roomArea: h.area,
        roomStyle: u.style
    },
roomId: h.id,
apply: "softDecoration"
}, _ = new HSApp.Util.SudaDefaultProvider(v), e.next = 6, _.applyContentsInRooms(void 0, g, (0, i.default)({
}, t.id, {
}), !1, [t.id], m, {
});
case 6:
return S = HSApp.Util.ImportUtil.getContentsInRoom(t)  ||  [], r = S.map((function(e) {

    return e.seekId
})), e.abrupt("return", r);
case 7:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}
t.ApplyMoodBoardLayoutRequest = function(e) {

    function t(e, n, a) {

        var o;
        return (0, l.default)(this, t),
        (o = _(this, t)).room = void 0,
        o.moodBoardData = void 0,
        o.products = void 0,
        o.room = e,
        o.moodBoardData = n,
        o.products = a,
        o
    }
return (0, p.default)(t, e),
(0, s.default)(t, [{

        key: "doRequest",
        value: (a = (0, g.default)(o.default.mark((function e() {

            var t, n, a;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (this.room  &&  this.moodBoardData  &&  this.products) {

                        e.next = 1;
                        break
                    }
                return console.error("请求参数无效"), e.abrupt("return", []);
                case 1:
                return t = b(this.room, this.moodBoardData, this.products), n = [], e.prev = 2, e.next = 3, A(this.room, this.moodBoardData, this.products);
                case 3:
                n = e.sent, e.next = 6;
                break;
                case 4:
                return e.prev = 4, a = e.catch(2), console.error("速搭应用软装失败，尝试通过约束布局应用:", a), e.next = 5, T(this.room, this.moodBoardData, this.products);
                case 5:
                n = e.sent;
                case 6:
                return e.abrupt("return", [].concat((0, r.default)(t), (0, r.default)(n)));
                case 7:
                case "end":
                return e.stop()
            }
    }), e, this, [
    [2, 4]
])
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "onCommitAsync",
value: (n = (0, g.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.prev = 0, e.next = 1, this.doRequest();
            case 1:
            return e.abrupt("return", e.sent);
            case 2:
            return e.prev = 2, t = e.catch(0), console.error("提交应用情绪板布局请求失败:", t), e.abrupt("return", []);
            case 3:
            case "end":
            return e.stop()
        }
}), e, this, [
[0, 2]
])
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "canTransactField",
value: function() {

    return !0
}
}]);
var n,
a
}(f.HSCore.Transaction.Common.StateRequest)
}
