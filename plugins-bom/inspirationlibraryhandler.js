/**
 * Module: InspirationLibraryHandler
 * Original ID: 998055
 * Exports: InspirationLibraryHandler
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InspirationLibraryHandler = void 0;
var r = n(a(796219)),
o = n(a(797560)),
i = n(a(420799)),
l = n(a(751224)),
c = n(a(684190)),
s = n(a(999944)),
u = a(635589),
d = a(986453),
p = a(387899);

function f(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function m(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? f(Object(a), !0).forEach((function(t) {

        (0, o.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : f(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function g(e, t) {

    var a = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!a) {

        if (Array.isArray(e)  ||  (a = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var a = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  a  &&  e.constructor  &&  (a = e.constructor.name), "Map"   == =  a  ||  "Set"   == =  a ? Array.from(e) : "Arguments"   == =  a  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

a  &&  (e = a);
var n = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return n  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[n++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
l = !1;
return {

    s: function() {

        a = a.call(e)
    },
n: function() {

    var e = a.next();
    return i = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  a.return  ||  a.return()
    } finally {

    if (l) throw o
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
    return n
}
t.InspirationLibraryHandler = function() {

    return (0, s.default)((function e() {

        var t = this;
        (0, c.default)(this, e), this._app = HSApp.App.getApp(), this._strategyManager = void 0, this._buildModelData = function() {

            var e = (0, l.default)(r.default.mark((function e(a) {

                var n, o, i, l, c, s, u, d;
                return r.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        return e.prev = 0, n = a.instanceIds, o = a.templateData, i = a.templateImportData, l = t._getProducts({

                            templateData: o,
                            entityIds: n
                        }), c = t._getGroupMetaData(i), s = t._getMaterialData(i), u = t._getSeekId(l), e.next = 1, t._getMetaData(u);
                    case 1:
                    return d = e.sent, e.abrupt("return", t._buildProductsData(l, d, c, s));
                    case 2:
                    return e.prev = 2, e.catch(0), e.abrupt("return", []);
                    case 3:
                    case "end":
                    return e.stop()
                }
        }), e, null, [
        [0, 2]
    ])
})));
return function(t) {

    return e.apply(this, arguments)
}
}(), this._buildCustomizeData = function() {

var e = (0, l.default)(r.default.mark((function e(a) {

    var n, o, i, l, c;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.prev = 0, n = a.instanceIds, o = a.templateData, i = a.templateDataUrl, l = a.version, e.next = 1, t._getCustomizeData(n, o, i, l);
            case 1:
            if (!(c = e.sent)) {

                e.next = 2;
                break
            }
        return e.abrupt("return", c);
        case 2:
        e.next = 4;
        break;
        case 3:
        e.prev = 3, e.catch(0);
        case 4:
        return e.abrupt("return", []);
        case 5:
        case "end":
        return e.stop()
    }
}), e, null, [
[0, 3]
])
})));
return function(t) {

    return e.apply(this, arguments)
}
}(), this._buildDiy2Data = function() {

var e = (0, l.default)(r.default.mark((function e(a) {

    var n, o, i, l, c, s, d, f, m, g;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (e.prev = 0, n = a.instanceIds, o = a.templateData, i = a.templateDataUrl, l = a.version, c = [], !((s = t._getDIY2s({

                templateData: o,
                entityIds: n
            })).length > 0)) {

            e.next = 3;
            break
        }
    if (d = t._strategyManager.getData(l), f = d.diyImportData) {

        e.next = 2;
        break
    }
return e.next = 1, (0, p.queryImportData)({

    url: i,
    replaceJsonName: "/diyImportData.json"
});
case 1:
f = e.sent;
case 2:
return c = (c = s.map((function(e) {

    return f.find((function(t) {

        return t.entityId   == =  e.id
    }))
}))).filter((function(e) {

return !!e
})), m = c.map((function(e) {

return u.HSCore.Model.EntityProxyFactory.getProxyObject(e.proxyId)
})), g = m.map((function(e, t) {

return e  &&  e.prepareLoadResource(c[t])
})), e.next = 3, Promise.all(g);
case 3:
return e.abrupt("return", c);
case 4:
return e.prev = 4, e.catch(0), e.abrupt("return", []);
case 5:
case "end":
return e.stop()
}
}), e, null, [
[0, 4]
])
})));
return function(t) {

    return e.apply(this, arguments)
}
}(), this._getProducts = function(e) {

var t = e.templateData,
a = e.entityIds,
n = t.room,
r = [],
o = function(e, t) {

    return e.some((function(e) {

        return e.members ? o(e.members, t) : e.entityId   == =  t
    }))
};
a.forEach((function(e) {

    for (var t = 0; t < n.length; t++) {

        for (var a, l = n[t], c = [].concat((0, i.default)(l.furniture_info), (0, i.default)(l.decorate_info)), s = 0; s < c.length; s++) {

            var u = c[s];
            u.isCustomModel  ||  (u.entityId   == =  e  ||  u.members  &&  o(u.members, e))  &&  r.push(u)
        }
    for (var d = (null   == =  (a = l.ceiling_info)  ||  void 0   == =  a ? void 0 : a.model_ceiling_info)  ||  [], p = 0; p < d.length; p++) {

        var f = d[p];
        f.id   == =  e  &&  r.push({

            entityId: f.id,
            position: [f.pos.x, f.pos.y, f.pos.z],
            id: f.seekId
        })
}
}
}));
var l = new Set(r);
return Array.from(l)
}, this._getDIY2s = function(e) {

var t = e.templateData,
a = e.entityIds,
n = t.room,
r = [];
a.forEach((function(e) {

    for (var t = 0; t < n.length; t++) {

        var a = n[t].diy_info;
        if (a)
        for (var o = 0; o < a.length; o++) {

            var i = a[o];
            i.id   == =  e  &&  r.push(i)
        }
}
}));
var o = new Set(r);
return Array.from(o)
}, this._getSeekId = function(e) {

var a = [];
return e.forEach((function(e) {

    "none"   == =  e.id  &&  e.members  &&  e.members.length > 0 ? a.push.apply(a, (0, i.default)(t._getSeekId(e.members))) : a.push(e.id)
})), a
}, this._buildProductsData = function(e, a, n, r) {

return e.map((function(e) {

    var o = a[e.id],
    l = [];
    e.members  &&  "none"   == =  e.id  &&  n  &&  (o = n[e.entityId], e.members.forEach((function(e) {

        var o = t._buildProductsData([e], a, n, r);
        l.push.apply(l, (0, i.default)(o))
    })));
var c = {

    meta: o,
    position: {

        x: e.position[0]  ||  0,
        y: e.position[1]  ||  0,
        z: e.position[2]  ||  0
    },
rotation: {

    x: e.rotation  &&  e.rotation[0]  ||  0,
    y: e.rotation  &&  e.rotation[1]  ||  0,
    z: e.rotation  &&  e.rotation[2]  ||  0
},
scale: {

    XScale: e.scale  &&  e.scale[0]  ||  1,
    YScale: e.scale  &&  e.scale[1]  ||  1,
    ZScale: e.scale  &&  e.scale[2]  ||  1
},
entityId: e.entityId
};
l.length > 0  &&  (c.members = l);
var s = r[e.entityId];
if (s) {

    var u = new Map;
    Object.keys(s).forEach((function(e) {

        u.set(e, s[e])
    })), c.materialMap = u
}
return c
}))
}, this._strategyManager = new d.StrategyManager
}), [{

    key: "createPickIpModelByRoomId",
    value: (n = (0, l.default)(r.default.mark((function e(t, a) {

        var n, o, i, l, c, s;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (i = this._strategyManager.getData(a), l = i.templateData, c = null  ==  l  ||  null   == =  (n = l.room)  ||  void 0   == =  n ? void 0 : n.find((function(e) {

                    return e.id   == =  t
                })), s = null  ==  c  ||  null   == =  (o = c.furniture_info)  ||  void 0   == =  o ? void 0 : o.map((function(e) {

                return e.entityId
            })), i  &&  i.templateData  &&  c  &&  s  &&  0  ! ==   s.length) {

            e.next = 1;
            break
        }
    return LiveHint.show(ResourceManager.getString("carousel_panel_viewer_pick_all_error"), 3e3, null, {

        status: LiveHint.statusEnum.warning
    }), e.abrupt("return");
case 1:
return LiveHint.show(ResourceManager.getString("carousel_panel_viewer_pick_all_loading"), void 0, null, {

    status: LiveHint.statusEnum.loading
}), e.next = 2, this.createPickupModel(s, a);
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, t) {

return n.apply(this, arguments)
})
}, {

key: "createPickupModel",
value: (a = (0, l.default)(r.default.mark((function e(t, a) {

    var n, o, i, l, c, s, u;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (e.prev = 0, n = this._strategyManager.getData(a), 0  ! ==   t.length  &&  n) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if (o = n.templateData, i = n.templateDataUrl, l = n.templateImportData) {

            e.next = 3;
            break
        }
    return e.next = 2, (0, p.queryImportData)({

        url: i,
        replaceJsonName: "/templateImportData.json"
    });
case 2:
l = e.sent;
case 3:
return e.next = 4, this._buildModelData({

    instanceIds: t,
    templateData: o,
    templateImportData: l
});
case 4:
return c = e.sent, e.next = 5, this._buildDiy2Data({

    instanceIds: t,
    templateData: o,
    templateDataUrl: i,
    version: a
});
case 5:
return s = e.sent, e.next = 6, this._buildCustomizeData({

    instanceIds: t,
    templateData: o,
    templateDataUrl: i,
    version: a
});
case 6:
u = e.sent, s.length > 0  ||  u.length > 0  ||  c.length > 0 ? this._addContents({

    diyProxyData: s,
    customizeProxyData: u,
    softModelData: c
}) : this._applyFaceMaterial(t[0], l), e.next = 8;
break;
case 7:
e.prev = 7, e.catch(0);
case 8:
case "end":
return e.stop()
}
}), e, this, [
[0, 7]
])
}))), function(e, t) {

return a.apply(this, arguments)
})
}, {

key: "_getCustomizeData",
value: (t = (0, l.default)(r.default.mark((function e(t, a, n, o) {

    var i, l, c, s, d, f, h, y, v, b;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (i = function(e) {

                var t, n = "",
                r = g(a.room);
                try {

                    for (r.s(); !(t = r.n()).done;) {

                        var o, i = t.value;
                        if (null  ! ==   (o = i.customizedProducts_info)  &&  void 0  ! ==   o  &&  o.dModelIds) {

                            var l = i.customizedProducts_info.dModelIds.find((function(t) {

                                return t.some((function(t) {

                                    return e   == =  t
                                }))
                        }));
                    if (l  &&  l.length > 0) {

                        n = l[0];
                        break
                    }
            }
    }
} catch (e) {

r.e(e)
} finally {

r.f()
}
return n
}, (l = Array.from(new Set(t.map(i).filter((function(e) {

return e
}))))).length) {

e.next = 1;
break
}
return e.abrupt("return");
case 1:
if (c = this._strategyManager.getData(o), s = c.customizedProductsImportData) {

    e.next = 3;
    break
}
return e.next = 2, (0, p.queryImportData)({

    url: n,
    replaceJsonName: "/customizedProductsImportData.json"
});
case 2:
if (s = e.sent, null  ! ==   (d = s)  &&  void 0  ! ==   d  &&  d.length) {

    e.next = 3;
    break
}
return e.abrupt("return");
case 3:
f = u.HSCore.Model.EntityProxyFactory.getProxyObject(u.HSCore.Model.EntityProxyTypeEnum.CustomizationProduct), h = [], y = r.default.mark((function e() {

    var t, a, n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = b[v], !(a = s.find((function(e) {

                return e[0]   == =  t
            })))) {

            e.next = 2;
            break
        }
    return n = a[1], e.next = 1, null  ==  f ? void 0 : f.prepareLoadResource(n);
    case 1:
    h.push(m(m({
    }, n), {
}, {

id: a[0]
}));
case 2:
case "end":
return e.stop()
}
}), e)
})), v = 0, b = l;
case 4:
if (!(v < b.length)) {

    e.next = 6;
    break
}
return e.delegateYield(y(), "t0", 5);
case 5:
v++, e.next = 4;
break;
case 6:
return e.abrupt("return", h);
case 7:
case "end":
return e.stop()
}
}), e, this)
}))), function(e, a, n, r) {

return t.apply(this, arguments)
})
}, {

key: "_getMetaData",
value: (e = (0, l.default)(r.default.mark((function e(t) {

    var a;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!((t = Array.from(new Set(t))).length > 0)) {

                e.next = 2;
                break
            }
        return a = u.HSCatalog.Manager.instance(), e.next = 1, a.getProductsBySeekIds(t, !0);
        case 1:
        return e.abrupt("return", e.sent);
        case 2:
        return e.abrupt("return", {
        });
    case 3:
    case "end":
    return e.stop()
}
}), e)
}))), function(t) {

return e.apply(this, arguments)
})
}, {

key: "_getGroupMetaData",
value: function(e) {

    return e.templateData.groupmetadatum
}
}, {

key: "_getMaterialData",
value: function(e) {

    var t;
    return (null  ==  e  ||  null   == =  (t = e.templateData)  ||  void 0   == =  t  ||  null   == =  (t = t.materials)  ||  void 0   == =  t ? void 0 : t.contentMaterials)  ||  {
    }
}
}, {

key: "_addContents",
value: function(e) {

    this._userTrackLogger(e);
    var t = this._app.cmdManager;
    t.cancel();
    var a = t.createCommand(HSFPConstants.CommandType.AddMultiProducts, [e]);
    t.execute(a), LiveHint.hide()
}
}, {

key: "_userTrackLogger",
value: function(e) {

    try {

        var t = e.softModelData,
        a = e.customizeProxyData,
        n = e.diyProxyData,
        r = [],
        o = [],
        l = "单模型选取";
        if (t.length > 0) {

            r.push("3D模型");
            var c = function(e) {

                var t, a = [],
                n = null   == =  (t = e.meta)  ||  void 0   == =  t ? void 0 : t.id;
                return e.members ? e.members.forEach((function(e) {

                    a.push.apply(a, (0, i.default)(c(e)))
                })) : n  &&  "none"  ! ==   n  &&  a.push(n), a
        };
    t.forEach((function(e) {

        o.push.apply(o, (0, i.default)(c(e)))
    }))
}
a.length > 0  &&  r.push("定制模型"), n.length > 0  &&  r.push("自由造型"), t.length + a.length + n.length > 1  &&  (l = "多模型选取");
var s = r.join("/"),
u = o.join(", "),
d = {

    id: l,
    name: l,
    subItem: {

        id: s,
        name: s
    }
};
u  &&  Object.assign(d.subItem, {

    subItem: {

        id: u,
        name: u
    }
}), this._app.userTrackLogger.push("catalog.templateRoom.InspirationLibraryCreating", {

activeSection: "templateRoom",
activeSectionName: "灵感库",
description: "灵感拾取",
clicksRatio: d
})
} catch (e) {
}
}
}, {

key: "_applyFaceMaterial",
value: function(e, t) {

    var a, n = t.templateData.roomList,
    r = e;
    e  &&  e.includes("/")  &&  (r = e.split("/")[0]);
    var o, i = g(n);
    try {

        for (i.s(); !(o = i.n()).done;) {

            var l = o.value;
            if (l.roomId   == =  r  &&  l.materials.floor  &&  l.materials.floor.materialDumps) {

                a = l.materials.floor.materialDumps;
                break
            }
        if (l.roomInfo.ceiling  &&  l.roomInfo.ceiling.faceID   == =  r  &&  l.materials.ceiling  &&  l.materials.ceiling.materialDumps) {

            a = l.materials.ceiling.materialDumps;
            break
        }
    if (l.materials.wall  &&  l.materials.wall.wallMaterials) {

        var c, s = g(l.materials.wall.wallMaterials);
        try {

            for (s.s(); !(c = s.n()).done;) {

                var d = c.value,
                p = Object.keys(d).find((function(e) {

                    return e   == =  r
                }));
            if (p) {

                a = d[p];
                break
            }
    }
} catch (e) {

s.e(e)
} finally {

s.f()
}
if (a) break
}
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
if (a) {

    var f;
    try {

        f = u.HSCore.Util.Entity.cloneEntityFromJSON(a)
    } catch (e) {

    f = void 0
}
if (f) {

    this._app.userTrackLogger.push("catalog.templateRoom.InspirationLibraryCreating", {

        activeSection: "templateRoom",
        activeSectionName: "灵感库",
        description: "单模型选取",
        clicksRatio: {

            id: "modelCreating",
            name: "2D材质",
            ids: ""
        }
});
var m = this._app.cmdManager.createCommand(HSFPConstants.CommandType.MixPaint.PickMaterialToFaces, [f]);
this._app.cmdManager.execute(m)
}
}
}
}, {

key: "getStrategyManager",
value: function() {

    return this._strategyManager
}
}, {

key: "mergeSameIdsForIdMap",
value: function(e) {

    var t = {
    },
a = {
};
e.filter((function(e) {

    var n, r = null  ==  e  ||  null   == =  (n = e.ids)  ||  void 0   == =  n ? void 0 : n.instanceid;
    if (r.includes("/")) {

        var o = r.split("/");
        a[o[0]] ? a[o[0]].push(r) : a[o[0]] = [r]
    } else t[r] = ""
}));
var n = {
};
return Object.keys(a).forEach((function(e) {

    if (t.hasOwnProperty(e)) n[e] = a[e];
    else {

        var r = a[e].shift();
        r  &&  (n[r] = a[e])
    }
})), n
}
}]);
var e,
t,
a,
n
}()
}
