/**
 * Module: DIYUtils
 * Original ID: 349388
 * Exports: DIYUtils
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DIYUtils = void 0;
var i = a(n(796219)),
r = a(n(751224)),
l = a(n(416996)),
s = a(n(684190)),
c = a(n(999944)),
d = n(518193),
u = function(e, t) {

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
}(n(815362)),
p = n(635589);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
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

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function h(e) {

    return e  &&  e  !=  p.HSCore.Material.MaterialIdEnum.local  &&  e  !=  p.HSCore.Material.MaterialIdEnum.generated  &&  e  !=  p.HSCore.Material.MaterialIdEnum.customized  &&  !e.includes(p.HSPaveSDK.PaveMetaPrefix)  &&  !e.includes(p.HSCore.Material.MaterialIdEnum.modelMaterial)
}
t.DIYUtils = function() {

    function e() {

        (0, s.default)(this, e)
    }
return (0, c.default)(e, null, [{

        key: "forEachShowLayer",
        value: function(e) {

            for (var t = d.HSApp.App.getApp().floorplan, n = t.scene.rootLayer; n;) e(n), n = n.next;
            for (n = t.scene.rootLayer.prev; n;) e(n), n = n.prev
        }
}, {

key: "showLiveHint",
value: function(e, t, n) {

    LiveHint.show(e, t  ||  5e3, n, {

        canclose: !0
    })
}
}, {

key: "hideLiveHint",
value: function() {

    LiveHint.hide()
}
}, {

key: "showLoadingIcon",
value: function() {

    d.HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_product_start"))
}
}, {

key: "hideLoadingIcon",
value: function() {

    d.HSApp.UI.FullScreenLoading.hide()
}
}, {

key: "getMaterialJsonData",
value: function(e) {

    var t, n, a = null   == =  (t = e.mixpaint)  ||  void 0   == =  t ? void 0 : t.mixPave.regions.find((function(e) {

        return d.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.isDefaultPattern(e.pattern)
    }));
if (n = a ? p.HSCore.Material.MaterialData.fromMaterialObj(a.pattern.patternUnits[0].materials[0]) : p.HSCore.Material.Util.getDIYMaterialDataFromMaterialEntity(e)) {

    h(n.seekId)  ||  delete n.seekId;
    var o = n.toJson ? n.toJson() : n;
    return o.isTransparent = n.isTransparent, o
}
}
}, {

key: "roundBuildNum",
value: function(e) {

    return Math.round(1e3 * e) / 1e3
}
}, {

key: "collectWallsInfoFromFace",
value: function(t, n, a, o) {

    if (t  &&  !(t.length  <=  0))
    for (var i = function() {

        var i = t[r],
        l = i.getFirstParent();
        if (!l  &&  r < n.length  &&  (l = n[r]), !l.instanceOf(HSConstants.ModelClass.NgWall)) return 0;
        var s = function(e) {

            var t = d.HSApp.App.getApp().geometryManager.getGeometryObject(e.id).provider.getFacePath(e);
            if ((!t  ||  t.length < 4)  &&  (t = e.getOuterLoopPolygon()), t) {

                var n = 0,
                a = t[0].z;
                return t.forEach((function(e, t) {

                    e.z > a  &&  (n = t, a = e.z)
                })), t.filter((function(e) {

                return p.HSCore.Util.Math.isZero(e.z - t[n].z, .001)
            }))
    }
}(i);
if (!s  ||  s.length < 2) return 0;
var c = {

    wall: {
    }
};
c.layerAltitude = o;
var u = e.roundBuildNum(s[0].x),
g = e.roundBuildNum(s[0].y),
f = e.roundBuildNum(s[1].x),
h = e.roundBuildNum(s[1].y);
c.wall.from = {

    x: u,
    y: g
}, c.wall.to = {

x: f,
y: h
}, c.wall.outerFrom = {

x: u,
y: g
}, c.wall.outerTo = {

x: f,
y: h
}, c.wall.height = e.roundBuildNum(i.getUniqueParent().height3d), c.wall.drawInner = !0, c.wall.drawOuter = !1, c.wall.drawSide = !1, c.wall.drawTop = !1, c.wall.ID = l.id, c.wall.edgeID = l.id;
var m = i.material,
y = e.getMaterialJsonData(m);
c.wall.fpMaterialData = y;
var _ = !0,
v = i.getUniqueParent();
c.wallFaces = function(e) {

    var t = {
    },
n = function(e) {

    return e.map((function(e) {

        var t = {
        },
    n = e.outerLoop.toPolygon();
    return n.pop(), t.outerLoop = n, t.innerLoops = [], Object.values(e.innerLoops).forEach((function(e) {

        e.toPolygon().pop(), t.innerLoops.push(pts_inner)
    })), t
}))
},
a = Object.values(e.faces.front),
o = Object.values(e.faces.back),
i = Object.values(e.faces.left),
r = Object.values(e.faces.right),
l = Object.values(e.faces.top),
s = Object.values(e.faces.bottom);
return t.frontFaces = n(a), t.backFaces = n(o), t.leftFaces = n(i), t.rightFaces = n(r), t.topFaces = n(l), t.bottomFaces = n(s), t
}(v), c.isOuterWall = void 0  ! ==   d.HSApp.App.getApp().geometryManager.getWallInfo(v).outerWallSide, c.wallRoomFloorIds = d.HSApp.App.getApp().geometryManager.getWallRoomsInfo(v).map((function(e) {

return e.floor.id
})), c.id = v.id, v.isFlagOn(p.HSCore.Model.WallFlagEnum.heightEditable)  &&  (c.wall.drawOuter = !0, c.wall.drawSide = !0, c.wall.drawTop = !0, c.wall.isLowWall = !0, _ = !1), _  &&  (c.openings = [], c.openingPockets = [], v.forEachOpening((function(t) {

var n = p.HSCore.Util.ProfileParser.parse(t.profile),
a = t.XScale,
o = t.ZScale;
n.forEach((function(e) {

    e.x  *=  a, e.y  *=  o
}));
var i = {
};
i.loop = n, i.position = {

    x: e.roundBuildNum(t.x),
    y: e.roundBuildNum(t.y),
    z: e.roundBuildNum(t.z)
}, c.openings.push(i);
var r = e.collectOpeningPocketInfo(t, n);
r  &&  c.openingPockets.push(r)
}))), a.walls.push(c)
}, r = 0; r < t.length; ++r) i()
}
}, {

key: "collectWallsInfo",
value: function(t, n, a) {

    if (t  &&  !(t.length  <=  0)) {

        var o = [];
        t.forEach((function(t) {

            for (var i = !1, r = 0; r < o.length; r++)
            if (t   == =  o[r]) {

                i = !0;
                break
            }
        if (!i)
        if (p.HSCore.Util.Wall.isArcWall(t)) {

            o.push(t);
            var l = e.collectWallInfo(t, a);
            l.isInnerWall = !0, n.walls.push(l)
        } else {

        var s = e.getCoWallsInLine(t);
        if (!s  ||  s.length  <=  0) return;
        s.forEach((function(t) {

            if (o.push(t), p.HSCore.Util.Wall.isValidWall(t)) {

                var i = e.collectWallInfo(t, a);
                i.isInnerWall = !0, n.walls.push(i)
            }
    }))
}
}))
}
}
}, {

key: "getCoWallsInLine",
value: function(e) {

    var t = [],
    n = p.HSCore.Util.Geometry.findWallsInLine(e);
    if (!n  ||  n.length  <=  0) return t;
    for (var a = n[0].height3d, o = !0, i = 1; i < n.length; i++)
    if (!p.HSCore.Util.Math.nearlyEquals(a, n[i].height3d)) {

        o = !1;
        break
    }
return o ? t = n : t.push(e), t
}
}, {

key: "collectWallInfo",
value: function(t, n) {

    var a = {
    },
o = p.HSCore.Util.Geometry.getWallGeometryInfo(t),
i = p.HSCore.Util.Geometry.getWallDimension(t);
if (!o  ||  !i) return a;
var r = o.innerFrom,
l = o.innerTo,
s = o.outerTo,
c = o.outerFrom;
a.wall = {
}, a.layerAltitude = n, a.wall.from = {

x: r.x,
y: r.y
}, a.wall.to = {

x: l.x,
y: l.y
}, a.wall.outerFrom = {

x: c.x,
y: c.y
}, a.wall.outerTo = {

x: s.x,
y: s.y
}, a.wall.height = t.height3d, a.wall.drawInner = !0, a.wall.drawOuter = !1, a.wall.drawSide = !1, a.wall.drawTop = !1, a.wall.ID = t.id, a.wall.edgeID = t.id;
var d = t.faces,
u = [d.left[Object.keys(d.left)[0]], d.right[Object.keys(d.right)[0]]];
if (u[0]) {

    var g = u[0].material,
    f = e.getMaterialJsonData(g);
    a.wall.fpMaterialData = f
}
if (u[1]) {

    var h = u[1].material,
    m = e.getMaterialJsonData(h);
    a.wall.fpMaterialDataAnother = m
}
if (p.HSCore.Util.Wall.isArcWall(t)) return a;
var y = !0;
if (t.isFlagOn(p.HSCore.Model.WallFlagEnum.heightEditable)  &&  (a.wall.drawOuter = !0, a.wall.drawSide = !0, a.wall.drawTop = !0, y = !1), y) {

    a.openings = [], a.openingPockets = [];
    var _ = t.openings,
    v = function() {

        var t = _[C],
        n = p.HSCore.Util.ProfileParser.parse(t.profile),
        o = t.XScale,
        i = t.ZScale;
        n.forEach((function(e) {

            e.x  *=  o, e.y  *=  i
        }));
    var r = {
    };
r.loop = n, r.position = {

    x: t.x,
    y: t.y,
    z: t.z
}, a.openings.push(r);
var l = e.collectOpeningPocketInfo(t, n);
l  &&  a.openingPockets.push(l)
};
for (var C in _) v()
}
return a
}
}, {

key: "collectOpeningPocketInfo",
value: function(t, n) {

    if (n  &&  !(n.legnth  <=  0)) {

        if (t instanceof p.HSCore.Model.Opening) {

            var a = t.getPocket(),
            o = a ? a.XSize : 0;
            if (!o) return;
            var i = p.HSCore.Util.Collision.OffsetPolygon([n], o);
            n = i.length > 0 ? i[0] : [], t instanceof p.HSCore.Model.Hole  &&  n  &&  n.forEach((function(e) {

                e.y < 0  &&  (e.y = 0)
            }))
    } else {

    if (!(t instanceof p.HSCore.Model.Parametrization.WindowHole)) return;
    for (var r = void 0, l = 0, s = Object.values(t.parents); l < s.length; l++) {

        var c = s[l];
        if (c instanceof p.HSCore.Model.POrdinaryWindow) {

            r = c;
            break
        }
}
if (!r  ||  !r.showPocket) return;
var d = r.getWindowPockets();
if (!(d  &&  d.length > 0)) return;
var u = d[0] ? d[0].parameters.profileData.profileSizeX : 0;
if (!u) return;
var g = p.HSCore.Util.Collision.OffsetPolygon([n], u);
n = g.length > 0 ? g[0] : [];
var f = r.getWindowSills();
r.showSill  &&  f  &&  f.length > 0  &&  n  &&  n.forEach((function(e) {

    e.y < 0  &&  (e.y = 0)
}))
}
var h = {
};
return h.loop = n, h.position = {

    x: e.roundBuildNum(t.x),
    y: e.roundBuildNum(t.y),
    z: e.roundBuildNum(t.z)
}, h
}
}
}, {

key: "collectOpeningPocketLoop",
value: function(t, n) {

    if (n  &&  !(n.legnth  <=  0)) {

        var a = t.getPocket(),
        o = a ? a.XSize : 0;
        if (o) {

            var i = p.HSCore.Util.Collision.OffsetPolygon([n], o);
            n = i.length > 0 ? i[0] : [];
            var r = {
            };
        return r.loop = n, r.position = {

            x: e.roundBuildNum(t.x),
            y: e.roundBuildNum(t.y),
            z: e.roundBuildNum(t.z)
        }, r
}
}
}
}, {

key: "getMixPaintInfo",
value: function(e) {

    var t;
    if (e) {

        if (p.HSCore.Util.PaintMaterial.isMixPaintMaterial(e)) {

            var n = p.HSCore.Util.PaintMaterial.getMixPaintMaterialPaintData(e);
            if (!n) return;
            if (!(t = JSON.parse(JSON.stringify(n)).data)) return;
            var a = d.HSApp.App.getApp(),
            o = a.materialManager,
            i = a.geometryManager,
            r = t.paints;
            if (r) {

                r.forEach((function(e) {

                    e.path  &&  e.path.length ? (THREE.ShapeUtils.isClockWise(e.path)  ||  (e.path = e.path.reverse()), e.uvBasePoint = new THREE.Vector2(e.path[0].x, e.path[0].y), o.getIsRectangleFromMaterialData(e.material)  ||  (e = i.getPinhuaPaintsData(e), THREE.ShapeUtils.isClockWise(e.path)  ||  (e.path = e.path.reverse()))) : console.assert(!1, "invalid paint path.")
                }));
            var l = [];
            r.forEach((function(e, t) {

                0  ! ==   t  &&  e.grid  ||  l.push(e)
            })), t.paints = l
    }
}
return t
}
}
}, {

key: "getFloorsByFace",
value: function(e) {

    var t = e.roomInfos;
    return t  &&  t.length ? t[0].floors : []
}
}, {

key: "collectFloorInfo",
value: function(t, n, a, o) {

    var i = {
    };
if (!t) return i;
var r = p.HSCore.Util.Geometry.getPoints(t);
if (!r  ||  !r.length) return i;
var l = [];
r.forEach((function(t) {

    var n = {

        x: e.roundBuildNum(t.x),
        y: e.roundBuildNum(t.y)
    };
l.push(n)
})), i.path2d = l;
var s = [];
r.arcPaths.forEach((function(e) {

    var t = [];
    e.forEach((function(e) {

        t.push({

            x: e.x,
            y: e.y
        })
})), s.push(t)
}));
var c, d = [],
f = new u.Loop(l),
h = g(n);
try {

    var m = function() {

        var t = c.value;
        if (1  ! ==   u.MathAlg.PositionJudge.ptToLoop(new u.Vector2(t.x, t.y), f).type) return 1;
        var n = t.baseProfile.points.map((function(n) {

            return {

                x: e.roundBuildNum(n.x * t.XScale + t.x),
                y: e.roundBuildNum(n.y * t.YScale + t.y)
            }
    }));
d.push({

    position: {

        x: e.roundBuildNum(t.x),
        y: e.roundBuildNum(t.y),
        z: e.roundBuildNum(t.z + t.thickness)
    },
loop: n
})
};
for (h.s(); !(c = h.n()).done;) m()
} catch (e) {

h.e(e)
} finally {

h.f()
}
return i.arcPaths = r.arcPaths, i.fpMaterialData = a, i.paintData = o, i.openings = d, i
}
}, {

key: "collectCeilingInfo",
value: function(t, n, a) {

    var o = {
    };
if (!t) return o;
var i = p.HSCore.Util.Geometry.getPoints(t);
if (!i  ||  !i.length) return o;
var r = [];
return i.forEach((function(t) {

    var n = {

        x: e.roundBuildNum(t.x),
        y: e.roundBuildNum(t.y)
    };
r.push(n)
})), o.path2d = r, o.altitude = n, o.arcPaths = i.arcPaths, o.fpMaterialData = a, o
}
}, {

key: "getContentInfo",
value: function(e) {

    var t = {

        objects: [],
        meshDefs: []
    },
n = d.HSApp.App.getApp().geometryManager,
a = e.getHost() ? e.getHost().id : "",
o = function(e) {

    var a = function(e, t) {

        e.forEach((function(e) {

            t instanceof p.HSCore.Model.CustomizedModel  ||  (e.XLength = t.XLength, e.YLength = t.YLength, e.ZLength = t.ZLength)
        }))
},
i = n.getGraphicsData(e.id)  ||  {

    objects: [],
    meshDefs: []
};
if (e instanceof p.HSCore.Model.DAssembly  ||  e instanceof p.HSCore.Model.ParametricOpening) a(i.objects, e), t.objects = t.objects.concat(i.objects), t.meshDefs = t.meshDefs.concat(i.meshDefs), Object.values(e.children).forEach((function(e) {

    o(e)
}));
else if (e instanceof p.HSCore.Model.NCustomizedStructure  &&  !e.isWallPart()) {

    var r = e.getLocalToWorldTransform().decomposeTRS(),
    l = (new THREE.Matrix4).fromArray(r[0].multiply(r[1]).toArray());
    l.elements[12]  *=  100, l.elements[13]  *=  100, l.elements[14]  *=  100, e.faceIds.forEach((function(e) {

        var a = n.getGraphicsData(e);
        a  &&  (a.meshDefs.forEach((function(e) {

            e.indexCount = e.faceIndices.length
        })), a.objects.forEach((function(e) {

        e.matrixWorld.premultiply(l)
    })), t.objects = t.objects.concat(a.objects), t.meshDefs = t.meshDefs.concat(a.meshDefs))
}))
} else a(i.objects, e), t.objects = t.objects.concat(i.objects), t.meshDefs = t.meshDefs.concat(i.meshDefs);
return i
};
o(e);
var i = {
},
r = t.objects.filter((function(e) {

    return !(!e.graphicsPath  ||  i[e.graphicsPath])  &&  (i[e.graphicsPath] = !0, !0)
})),
s = t.meshDefs.filter((function(e) {

    return !(!e.meshKey  ||  i[e.meshKey])  &&  (i[e.meshKey] = !0, !0)
})),
c = {
};
if (e.meshMaterials) {

    var u, f = g(e.meshMaterials);
    try {

        for (f.s(); !(u = f.n()).done;) {

            var m = (0, l.default)(u.value, 2),
            y = m[0],
            _ = m[1].dump();
            Array.isArray(_)  &&  _.forEach((function(e) {

                h(e.seekId)  ||  delete e.seekId
            })), c[y] = _
    }
} catch (e) {

f.e(e)
} finally {

f.f()
}
}
return {

    meshMaterials: c,
    entityId: e.id,
    graphicsData: {

        objects: r,
        meshDefs: s
    },
parentID: a
}
}
}, {

key: "collectContentsInfoInRoom",
value: function(e, t, n) {

    var a = new Set;
    return Object.values(e).forEach((function(e) {

        !a.has(e.id)  &&  n.some((function(t) {

            return p.HSCore.Util.Room.isContentInRoom(e, t)
        }))  &&  a.add(e.id)
})), t  &&  t.length > 0  &&  t.forEach((function(e) {

e.openings  &&  Object.values(e.openings).forEach((function(e) {

    a.has(e.id)  ||  e instanceof p.HSCore.Model.Parametrization.WindowHole  ||  a.add(e.id)
}))
})), Array.from(a)
}
}, {

key: "getContentTypeString",
value: function(e) {

    return e.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall) ? "plugin_customizedModeling_type_feature_wall" : e.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling) ? "plugin_customizedModeling_type_ceiling" : e.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform) ? "plugin_customizedModeling_type_platform" : "plugin_customizedModeling_type_personalized"
}
}, {

key: "uploadCustomizedPMInstance",
value: (o = (0, r.default)(i.default.mark((function t() {

    var n, a, o, r, l, s, c, u, g, f, h, m;
    return i.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            if (1  ==  (n = d.HSApp.Selection.Manager.selected()).length) {

                t.next = 1;
                break
            }
        return t.abrupt("return");
        case 1:
        if ((a = n[0]) instanceof p.HSCore.Model.CustomizedPMInstanceModel) {

            t.next = 2;
            break
        }
    return t.abrupt("return");
    case 2:
    if (o = a.getUniqueParent(), adskUser.isLogin()) {

        t.next = 3;
        break
    }
return adskUser.openLoginWindow(), t.abrupt("return");
case 3:
if (r = "", s = new THREE.Vector3(0, -1, -1), c = a.contentType.getTypeString(), !a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall)) {

    t.next = 4;
    break
}
r = NWTK.api.catalog.UserDataCategoryType.FeatureWall, l = HSCatalog.CategoryTypeEnum.MyFeatureWall, t.next = 8;
break;
case 4:
if (!a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling)) {

    t.next = 5;
    break
}
r = NWTK.api.catalog.UserDataCategoryType.Ceiling, l = HSCatalog.CategoryTypeEnum.MyCeiling, t.next = 8;
break;
case 5:
if (!a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform)) {

    t.next = 6;
    break
}
r = NWTK.api.catalog.UserDataCategoryType.Floor, l = HSCatalog.CategoryTypeEnum.MyFloor, t.next = 8;
break;
case 6:
if (!a.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstancePersonal)) {

    t.next = 7;
    break
}
r = NWTK.api.catalog.UserDataCategoryType.PersonalizedModel, l = HSCatalog.CategoryTypeEnum.MyPersonalizedModel, t.next = 8;
break;
case 7:
return t.abrupt("return");
case 8:
(u = d.HSApp.App.getApp()).userTrackLogger.push("saveCustomizedPM", {

    description: "收藏到我的素材库",
    group: HSFPConstants.LogGroupTypes.ContentOperation,
    type: "diy2.0"
}), g = u.getActive3DView(), f = g.displayList[a.ID], h = g.getEntityThumbnail(f, s, 256, 256), m = "fp"   == =  d.HSApp.Config.TENANT ? {

resType: "model"
} : {
}, d.HSApp.Io.Request.Design.uploadFile(h, m).then((function(t) {

var n = {

    model3d: DiySdk.DmDiyApi.dumpFirstLevelInstance(o.modelingDocId, a.instanceId),
    modelInfo: {

        unit: o.unit,
        XLength: a.XSize,
        YLength: a.YSize,
        ZLength: a.ZSize,
        scale: [a.XScale, a.YScale, a.ZScale],
        rotation: [a.XRotation, a.YRotation, a.ZRotation],
        pos: {

            x: a.originPos.x,
            y: a.originPos.y,
            z: a.originPos.z
        }
}
},
i = ResourceManager.getString("plugin_customizedModeling_edit_default_name"),
s = {

    description: i,
    thumb: t,
    category: r,
    name: i,
    productType: HSCatalog.ProductTypeEnum.Model,
    contentType: c,
    attributes: [],
    free: JSON.stringify(n),
    boundingBox: "?x=".concat(a.XSize * a.XScale * 100, "&y=").concat(a.YSize * a.YScale * 100, "&z=").concat(a.ZSize * a.ZScale * 100)
},
u = DiySdk.DmDiyApi.isComponentInstance(o.modelingDocId, a.instanceId);
s.attributes.push(e.getComponentTypeAttr(u)), s.notParseUrl = !0, d.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).addCustomizedProduct(s, l), LiveHint.show(ResourceManager.getString("plugin_customizedModeling_add_success"), 2e3, void 0, {

    status: LiveHint.statusEnum.completed,
    canclose: !0
})
}));
case 9:
case "end":
return t.stop()
}
}), t)
}))), function() {

return o.apply(this, arguments)
})
}, {

key: "uploadCustomizedPMInstanceInDiy",
value: (a = (0, r.default)(i.default.mark((function t(n) {

    var a, o, r, l, s;
    return i.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            if (a = "", r = n.contentTypeStr, !(l = new HSCatalog.ContentType(r)).isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceWall)) {

                t.next = 1;
                break
            }
        a = NWTK.api.catalog.UserDataCategoryType.FeatureWall, o = HSCatalog.CategoryTypeEnum.MyFeatureWall, t.next = 5;
        break;
        case 1:
        if (!l.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstanceCeiling)) {

            t.next = 2;
            break
        }
    a = NWTK.api.catalog.UserDataCategoryType.Ceiling, o = HSCatalog.CategoryTypeEnum.MyCeiling, t.next = 5;
    break;
    case 2:
    if (!l.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstancePlatform)) {

        t.next = 3;
        break
    }
a = NWTK.api.catalog.UserDataCategoryType.Floor, o = HSCatalog.CategoryTypeEnum.MyFloor, t.next = 5;
break;
case 3:
if (!l.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedPMInstancePersonal)) {

    t.next = 4;
    break
}
a = NWTK.api.catalog.UserDataCategoryType.PersonalizedModel, o = HSCatalog.CategoryTypeEnum.MyPersonalizedModel, t.next = 5;
break;
case 4:
return t.abrupt("return");
case 5:
d.HSApp.App.getApp().userTrackLogger.push("saveCustomizedPM", {

    description: "收藏到我的素材库",
    group: HSFPConstants.LogGroupTypes.ContentOperation,
    type: "diy2.0"
}), s = "fp"   == =  d.HSApp.Config.TENANT ? {

resType: "model"
} : {
}, d.HSApp.Io.Request.Design.uploadFile(n.thumbnailDataURL, s).then((function(t) {

var i, l = ResourceManager.getString("plugin_customizedModeling_edit_default_name"),
s = null   == =  (i = n.freeData)  ||  void 0   == =  i ? void 0 : i.modelInfo,
c = {

    description: l,
    thumb: t,
    category: a,
    name: l,
    productType: HSCatalog.ProductTypeEnum.Model,
    contentType: r,
    attributes: [],
    free: JSON.stringify(n.freeData),
    notParseUrl: !0,
    boundingBox: "?x=".concat((null  ==  s ? void 0 : s.XLength) * (null  ==  s ? void 0 : s.scale[0]) * 100, "&y=").concat((null  ==  s ? void 0 : s.YLength) * (null  ==  s ? void 0 : s.scale[1]) * 100, "&z=").concat((null  ==  s ? void 0 : s.ZLength) * (null  ==  s ? void 0 : s.scale[2]) * 100)
};
c.attributes.push(e.getComponentTypeAttr(n.isComponentIns)), d.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).addCustomizedProduct(c, o), LiveHint.show(ResourceManager.getString("plugin_customizedModeling_add_success"), 2e3, void 0, {

    status: LiveHint.statusEnum.completed,
    canclose: !0
})
}));
case 6:
case "end":
return t.stop()
}
}), t)
}))), function(e) {

return a.apply(this, arguments)
})
}, {

key: "importCustomizedPMInstanceSync",
value: function(e, t, n, a, o, i, r, l, s) {

    var c = e.modelingDocId,
    u = DiySdk.DmDiyApi.importDocSync(c, t, !0);
    if (void 0  ! ==   u) {

        var g = l ? l[0] : 1,
        f = l ? l[1] : 1,
        h = l ? l[2] : 1,
        m = {

            instanceId: u,
            contentTypeStr: n,
            originPos: a,
            xLength: o / g,
            yLength: i / f,
            zLength: r / h,
            xScale: g,
            yScale: f,
            zScale: h,
            xRotation: s ? s[0] : 0,
            yRotation: s ? s[1] : 0,
            zRotation: s ? s[2] : 0
        },
    y = d.HSApp.Util.CustomizedPMModel.createCustomizedPMInstanceModel(m);
    return y.setFlagOn(p.HSCore.Model.EntityFlagEnum.freezed), e.addChild(y), e._webCADDocument = DiySdk.DmDiyApi.dumpDocument(c), e.dirtyGeometry(), y
}
}
}, {

key: "importCustomizedPMInstance",
value: (n = (0, r.default)(i.default.mark((function e(t, n, a, o, r, s, c, u, f) {

    var h, m, y, _, v, C, b, S, w, I, M, A, T, x, E, k, P;
    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (h = t.modelingDocId, !(m = JSON.parse(n)).paveRefDatas) {

                e.next = 1;
                break
            }
        y = [], _ = g(m.paveRefDatas);
        try {

            for (_.s(); !(v = _.n()).done;) C = (0, l.default)(v.value, 2), b = C[0], ""  ! ==   (S = C[1]) ? HSCatalog.Manager.instance().getProductBySeekIdSync(b, {

                data: S
            }) : y.push(HSCatalog.Manager.instance().getProductBySeekId(b))
    } catch (e) {

    _.e(e)
} finally {

_.f()
}
return e.next = 1, Promise.all(y);
case 1:
return e.next = 2, DiySdk.DmDiyApi.importDoc(h, n, !!m.paveRefDatas);
case 2:
if (void 0  ! ==   (w = e.sent)) {

    e.next = 3;
    break
}
return e.abrupt("return");
case 3:
return I = u ? u[0] : 1, M = u ? u[1] : 1, A = u ? u[2] : 1, T = f ? f[0] : 0, x = f ? f[1] : 0, E = f ? f[2] : 0, k = {

    instanceId: w,
    contentTypeStr: a,
    originPos: o,
    xLength: r / I,
    yLength: s / M,
    zLength: c / A,
    xScale: I,
    yScale: M,
    zScale: A,
    xRotation: T,
    yRotation: x,
    zRotation: E
}, (P = d.HSApp.Util.CustomizedPMModel.createCustomizedPMInstanceModel(k)).setFlagOn(p.HSCore.Model.EntityFlagEnum.freezed), t.addChild(P), t._webCADDocument = DiySdk.DmDiyApi.dumpDocument(h), t.dirtyGeometry(), e.abrupt("return", P);
case 4:
case "end":
return e.stop()
}
}), e)
}))), function(e, t, a, o, i, r, l, s, c) {

return n.apply(this, arguments)
})
}, {

key: "editModel",
value: (t = (0, r.default)(i.default.mark((function e(t, n) {

    var a, o = arguments;
    return i.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = o.length > 2  &&  void 0  ! ==   o[2]  &&  o[2], t.updateByData(n), t.setFlagOn(p.HSCore.Model.EntityFlagEnum.freezed), e.next = 1, d.HSApp.Util.CustomizedPMModel.updateChildrenByWebCADDocument(t, n.instanceMetas, a);
            case 1:
            return a  &&  t.dirtyGeometry(), e.abrupt("return", t);
            case 2:
            case "end":
            return e.stop()
        }
}), e)
}))), function(e, n) {

return t.apply(this, arguments)
})
}, {

key: "getCustomizedPMParams",
value: function(e, t) {

    var n, a, o;
    switch (e) {

        case HSFPConstants.RequestType.CreateCustomizedPMModel:
        o = t[0], a = t[1];
        break;
        case HSFPConstants.RequestType.EditCustomizedPMModel:
        n = t[0], a = t[1], o = t[2]
    }
return {

    rootModel: n,
    modelingHost: a,
    modelingData: o
}
}
}, {

key: "getComponentTypeAttr",
value: function(e) {

    return {

        id: "attr-customized-diy-instance-type",
        values: [{

                id: e ? "customized-diy-instance-component" : "customized-diy-instance-type-group"
            }]
}
}
}, {

key: "diyLoginOut",
value: function() {

    var e, t, n = this;
    e = function() {

        if (adskUser.logOut(), "ezhome"   == =  d.HSApp.App.getApp().appParams.tenant) {

            var e = d.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.signin.Plugin");
            new p.HSCore.Util.SignalHook(n).listen(e.signals.signalSignoutSucceeded, (function() {

                d.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).OpenDesignHandler.emptyUrlPath();
                var e = "".concat(d.HSApp.PartnerConfig.IPASSPORT_SERVER, "logout.htm?site=46 && sessionDomain=tangping&toURL=").concat(encodeURIComponent(window.location.href));
                "ea"   == =  d.HSApp.Config.VERSION  &&  (e = "".concat(d.HSApp.PartnerConfig.PLATFORM_LOGOUT_URL, "?toURL=").concat(encodeURIComponent(window.location.href), "&type=ea")), window.self   == =  window.top ? window.location.href = e : window.parent.location.href = e
            }))
    }
}, (t = d.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin"))  &&  e  &&  "function"  ==  typeof e  &&  t.execteActionWithCheckSavingStatus(e, ResourceManager.getString("toolBar_message"), ResourceManager.getString("toolBar_logout_message"))
}
}]);
var t,
n,
a,
o
}()
}
