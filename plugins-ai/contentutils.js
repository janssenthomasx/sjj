/**
 * Module: ContentUtils
 * Original ID: 416345
 * Exports: ContentUtils
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentUtils = void 0;
var o = a(n(796219)),
i = a(n(797560)),
r = a(n(416996)),
l = a(n(751224)),
s = a(n(684190)),
c = a(n(999944)),
u = n(635589),
p = n(815362),
d = n(223720);

function g(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function m(e, t) {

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
t.ContentUtils = function() {

    function e() {

        (0, s.default)(this, e)
    }
return (0, c.default)(e, null, [{

        key: "replaceContentsOrMaterial",
        value: (h = (0, l.default)(o.default.mark((function e(t, n) {

            var a, i, r, l, s, c, u, p, d, g, f, h, y, v, C;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    i = new Map, r = new Map, l = [], s = m(t);
                    try {

                        for (s.s(); !(c = s.n()).done;) u = c.value, p = u.addContentInfo.seekId, l.push(p)
                    } catch (e) {

                    s.e(e)
                } finally {

                s.f()
            }
        if (d = n.searchResults.at(n.selectedLayoutIndex), !(g = null  ==  d  ||  null   == =  (a = d.room_id)  ||  void 0   == =  a ? void 0 : a.split("_")[0])  ||  !l.length) {

            e.next = 2;
            break
        }
    return e.next = 1, NWTK.mtop.ConstraintLayout.replaceProducts({

        data: {

            designId: g,
            jidList: l
        }
});
case 1:
if ((f = e.sent).data) {

    h = m(l);
    try {

        for (h.s(); !(y = h.n()).done;) v = y.value, (C = f.data[v])  &&  (C.startsWith("material_") ? r.set(v, C.split("_")[1]) : i.set(v, C))
    } catch (e) {

    h.e(e)
} finally {

h.f()
}
}
case 2:
return e.abrupt("return", {

    seekIdMap: i,
    seekIdMaterialMap: r
});
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e, t) {

return h.apply(this, arguments)
})
}, {

key: "replaceMainMaterial",
value: (g = (0, l.default)(o.default.mark((function t(n) {

    var a, i, r, l, s, c, p, d, g, f, m, h = arguments;
    return o.default.wrap((function(t) {

        for (;;) switch (t.prev = t.next) {

            case 0:
            if (i = h.length > 1  &&  void 0  ! ==   h[1] ? h[1] : "2882f4e5-d0d7-40ad-bb74-71fe4e692ad7", !Array.isArray(null   == =  (a = n.metadata.extension)  ||  void 0   == =  a  ||  null   == =  (a = a.objInfo)  ||  void 0   == =  a ? void 0 : a.bounding)) {

                t.next = 2;
                break
            }
        if (l = n.metadata.extension.objInfo.bounding.map((function(e) {

            var t = Math.abs(e.max_vertex.x - e.min_vertex.x),
            n = Math.abs(e.max_vertex.y - e.min_vertex.y),
            a = Math.abs(e.max_vertex.z - e.min_vertex.z);
            return {

                name: e.obj_name,
                volume: t * n * a
            }
    })).filter((function(e) {

    return e.name.startsWith("solid")
})).sort((function(e, t) {

return t.volume - e.volume
})), !(s = null   == =  (r = l[0])  ||  void 0   == =  r ? void 0 : r.name)) {

t.next = 2;
break
}
return c = !1, t.next = 1, u.HSCatalog.Manager.instance().getProductsBySeekIds([i], !0);
case 1:
m = i, (p = t.sent[m])  &&  (d = u.HSCore.Material.Util.getMaterialData(p), g = e.getMaterialInitTileSize(n, d, s, c), d.initTileSize_x = g.initTileSize_x, d.initTileSize_y = g.initTileSize_y, (f = new u.HSCore.Material.Material).set(d), n.setMaterial(s, f));
case 2:
case "end":
return t.stop()
}
}), t)
}))), function(e) {

return g.apply(this, arguments)
})
}, {

key: "replaceMaterialByMaterialMap",
value: (i = (0, l.default)(o.default.mark((function e(t, n) {

    var a, i, l, s, c, p, d, g, f, m, h, y;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return a = Object.values(n), i = a.map((function(e) {

                return e.seekId
            })), e.next = 1, u.HSCatalog.Manager.instance().getProductsBySeekIds(i, !0);
        case 1:
        l = e.sent, s = new Map, c = 0, p = Object.entries(n);
        case 2:
        if (!(c < p.length)) {

            e.next = 5;
            break
        }
    if (d = (0, r.default)(p[c], 2), g = d[0], f = d[1], m = l[f.seekId]) {

        e.next = 3;
        break
    }
return e.abrupt("continue", 4);
case 3:
delete f.id, (h = u.HSCore.Material.MaterialData.createFromDump(f)).metadata = m, (y = new u.HSCore.Material.Material).set(h), s.set(g, y);
case 4:
c++, e.next = 2;
break;
case 5:
t.materialsMap = s;
case 6:
case "end":
return e.stop()
}
}), e)
}))), function(e, t) {

return i.apply(this, arguments)
})
}, {

key: "getMaterialInitTileSize",
value: function(e, t, n) {

    var a, o = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
    i = {

        initTileSize_x: t.initTileSize_x,
        initTileSize_y: t.initTileSize_y
    },
r = e.metadata;
if (!o) return i;
var l = ((null   == =  (a = r.extension)  ||  void 0   == =  a  ||  null   == =  (a = a.objInfo)  ||  void 0   == =  a ? void 0 : a.bounding)  ||  []).find((function(e) {

    return e.obj_name   == =  n
}))  ||  {
},
s = l.uSize,
c = l.vSize;
return i.initTileSize_x = s, i.initTileSize_y = c, i
}
}, {

key: "collectAddProductInfos",
value: function(e) {

    var t = [];
    return e.forEach((function(e) {

        var n = e.addContentInfo;
        if (n)
        if (n.children) n.children.forEach((function(e) {

            var n = e,
            a = n.targetContent  ||  n.content;
            a  &&  t.push({

                seekId: e.seekId,
                originTag: e.originTag,
                base: f(f({
                }, e), {
            }, {

            position: new p.Vector3(a.x, a.y, a.z),
            rotation: new p.Vector3(a.XRotation, a.YRotation, a.ZRotation)
        })
})
}));
else {

    var a = n,
    o = a.targetContent  ||  a.content;
    o  &&  t.push({

        seekId: n.seekId,
        originTag: n.originTag,
        base: f(f({
        }, n), {
    }, {

    position: new p.Vector3(o.x, o.y, o.z),
    rotation: new p.Vector3(o.XRotation, o.YRotation, o.ZRotation)
})
})
}
})), t
}
}, {

key: "instantiateFakeContents",
value: (a = (0, l.default)(o.default.mark((function e(t, n, a) {

    var i, r, l, s, c, u, p;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (i = this.collectAddProductInfos(t), r = HSApp.App.getApp(), l = [], s = i.map((function(e) {

                var t = null  ==  n ? void 0 : n.get(e.seekId);
                return t ? (l.push(t), t) : e.seekId
            })), !l.length) {

            e.next = 2;
            break
        }
    return e.next = 1, r.catalogManager.getProductsBySeekIds(l, !0, !1);
    case 1:
    c = e.sent, i.forEach((function(e) {

        var t = null  ==  n ? void 0 : n.get(e.seekId);
        if (t) {

            e.seekId = t;
            var o = e.base.scale,
            i = o.XScale,
            r = o.YScale,
            l = o.ZScale;
            switch (a.scaleType) {

                case "inherit":
                default:
                break;
                case "no-scale":
                i = r = l = 1;
                break;
                case "same-size":
                var s = c[t],
                u = e.base.content;
                s  &&  u  &&  (i = u.XSize / s.XLength, r = u.YSize / s.YLength, l = u.ZSize / s.ZLength)
            }
        e.base.scale = {

            XScale: i,
            YScale: r,
            ZScale: l
        }
}
}));
case 2:
return s.forEach((function(e) {

    var t = r.catalogManager.getBuildingProductMeta(e);
    t  &&  t.contentType.isTypeOf(d.ContentTypeEnum.Unknown)  &&  r.catalogManager.deleteBuildingResultCache(e)
})), e.next = 3, r.catalogManager.getProductsBySeekIds(s);
case 3:
return u = e.sent, p = i.map((function(e) {

    return f(f({
    }, e.base), {
}, {

meta: u[e.seekId]
})
})), e.abrupt("return", HSApp.Util.ImportUtil.addProducts(p).map((function(e, t) {

return {

    content: e,
    tag: i[t].originTag
}
})));
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t, n) {

return a.apply(this, arguments)
})
}, {

key: "addContentsToFloor",
value: (n = (0, l.default)(o.default.mark((function e(t) {

    var n, a, i, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = t.map((function(e) {

                return e.seekId
            })), a = HSApp.App.getApp(), e.next = 1, a.catalogManager.getProductsBySeekIds(n);
        case 1:
        return i = e.sent, r = t.map((function(e) {

            return f(f({
            }, e), {
        }, {

        meta: i[e.seekId]
    })
})), e.abrupt("return", HSApp.Util.ImportUtil.addProducts(r));
case 2:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "getTargetContent",
value: function(e, t, n) {

    var a = this;
    e instanceof Array ? e.forEach((function(e) {

        a.getTargetContent(e, t, n)
    })) : e instanceof u.HSCore.Model.Group ? e.forEachMember((function(e) {

    a.getTargetContent(e, t, n)
})) : this._isTargetContent(e, n)  &&  t.push(e)
}
}, {

key: "getTargetContentsOnFloor",
value: function(t) {

    var n = [];
    return t.getUniqueParent().forEachContent((function(a) {

        e.getTargetContent(a, n, t)
    })), n
}
}, {

key: "getAllContentsOnFloor",
value: function(e) {

    var t = [];
    return e.getUniqueParent().forEachContent((function(n) {

        n instanceof Array ? n.forEach((function(n) {

            n instanceof u.HSCore.Model.Content  &&  n.isContentInRoom(e)  &&  t.push(n)
        })) : n instanceof u.HSCore.Model.Group ? n.forEachMember((function(n) {

        n.isContentInRoom(e)  &&  t.push(n)
    })) : n.isContentInRoom(e)  &&  t.push(n)
})), t
}
}, {

key: "removeContentsOnFloor",
value: function(e) {

    var t, n = m(this.getAllContentsOnFloor(e));
    try {

        for (n.s(); !(t = n.n()).done;) {

            var a = t.value;
            u.HSCore.Util.Content.removeContent(a)
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "_isTargetContent",
value: function(e, t) {

    return !!e.isFlagOff(u.HSCore.Model.EntityFlagEnum.removed)  &&  (!e.isFlagOn(u.HSCore.Model.EntityFlagEnum.hidden)  &&  (!(!e.contentType  ||  e.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.ext_CeilingAttached)  ||  e.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.CustomizedPersonalizedModel)  ||  e instanceof u.HSCore.Model.Opening  ||  e instanceof u.HSCore.Model.CornerWindow  ||  e instanceof u.HSCore.Model.Door  ||  e instanceof u.HSCore.Model.Window  ||  e instanceof u.HSCore.Model.Opening  ||  e instanceof u.HSCore.Model.BayWindow  ||  e instanceof u.HSCore.Model.CornerFlatWindow  ||  e instanceof u.HSCore.Model.POrdinaryWindow  ||  e instanceof u.HSCore.Model.ParametricOpening)  &&  (e.isContentInRoom(t)  &&  !(e instanceof u.HSCore.Model.Group)  &&  !this._isParametricContent(e)  &&  this.isContentInCategoryWhitelist(e, t.roomType))))
}
}, {

key: "isContentInCategoryWhitelist",
value: function(e, t) {

    return !0
}
}, {

key: "_isParametricContent",
value: function(e) {

    return e instanceof u.HSCore.Model.NCustomizedStructure  ||  e instanceof u.HSCore.Model.PAssembly  ||  e instanceof u.HSCore.Model.DAssembly  ||  e instanceof u.HSCore.Model.DExtruding  ||  e instanceof u.HSCore.Model.DMolding  ||  e instanceof u.HSCore.Model.MeshContent  ||  e instanceof u.HSCore.Model.WaterJetTile  ||  e instanceof u.HSCore.Model.ParametricContentBase  ||  e instanceof u.HSCore.Model.CustomizedModel  ||  e instanceof u.HSCore.Model.NCustomizedFeatureModel  ||  e instanceof u.HSCore.Model.NCustomizedBeam  ||  e instanceof u.HSCore.Model.ParametricModelContent  ||  e instanceof u.HSCore.Model.Obstacle
}
}, {

key: "copyContent",
value: (t = (0, l.default)(o.default.mark((function e(t) {

    var n, a, i, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = [t.seekId], a = HSApp.App.getApp(), e.next = 1, a.catalogManager.getProductsBySeekIds(n);
            case 1:
            return i = e.sent, r = n.map((function(e) {

                return {

                    meta: i[e]
                }
        })), e.abrupt("return", HSApp.Util.ImportUtil.addProducts(r)[0]);
    case 2:
    case "end":
    return e.stop()
}
}), e)
}))), function(e) {

return t.apply(this, arguments)
})
}]);
var t,
n,
a,
i,
g,
h
}()
}
