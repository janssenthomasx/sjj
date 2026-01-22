/**
 * Module: module_499231
 * Original ID: 499231
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.loadDesignData = function(e, t) {

    return u.apply(this, arguments)
},
t.loadJSON = function(e, t) {

    return c.apply(this, arguments)
},
t.loadUniversalDesignJson = d;
var a = i(n(796219)),
o = i(n(751224)),
r = n(635589),
l = {

    magic: "cabinetteamrocks"
},
s = {

    magic: "cabinetteamnb"
};

function c() {

    return (c = (0, o.default)(a.default.mark((function e(t, n) {

        var i, o, r, l;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, d(t, n);
                case 1:
                if (!n) {

                    e.next = 2;
                    break
                }
            return r = {

                customData: {

                    furnishingData: n
                }
        }, l = null   == =  (i = HSApp.App.getApp())  ||  void 0   == =  i  ||  null   == =  (i = i.pluginManager)  ||  void 0   == =  i ? void 0 : i.getPlugin("hsw.plugin.persistence.Plugin"), e.next = 2, null  ==  l  ||  null   == =  (o = l.openDumpServicesData)  ||  void 0   == =  o ? void 0 : o.call(l, {

        ext: r
    });
case 2:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}

function u() {

    return (u = (0, o.default)(a.default.mark((function e(t, n) {

        var i, o, r, l, s, c;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (!n) {

                    e.next = 1;
                    break
                }
            return r = null   == =  (i = HSApp.App.getApp())  ||  void 0   == =  i  ||  null   == =  (i = i.pluginManager)  ||  void 0   == =  i ? void 0 : i.getPlugin("hsw.plugin.persistence.Plugin"), e.next = 1, null  ==  r  ||  null   == =  (o = r.dumpServicesBeforeOpenDocument)  ||  void 0   == =  o ? void 0 : o.call(r, {

                ext: n
            });
        case 1:
        return e.next = 2, d(t, void 0);
        case 2:
        if (!n) {

            e.next = 3;
            break
        }
    return c = null   == =  (l = HSApp.App.getApp())  ||  void 0   == =  l  ||  null   == =  (l = l.pluginManager)  ||  void 0   == =  l ? void 0 : l.getPlugin("hsw.plugin.persistence.Plugin"), e.next = 3, null  ==  c  ||  null   == =  (s = c.openDumpServicesData)  ||  void 0   == =  s ? void 0 : s.call(c, {

        ext: n
    });
case 3:
case "end":
return e.stop()
}
}), e)
})))).apply(this, arguments)
}

function d(e, t) {

    return p.apply(this, arguments)
}

function p() {

    return p = (0, o.default)(a.default.mark((function e(t, n) {

        var i, c, u, d, p, m, v, y;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (i = HSApp.App.getApp(), c = t.meta, !n) {

                    e.next = 1;
                    break
                }
            return p = {

                customData: {

                    furnishingData: n
                }
        }, m = null   == =  (u = HSApp.App.getApp())  ||  void 0   == =  u  ||  null   == =  (u = u.pluginManager)  ||  void 0   == =  u ? void 0 : u.getPlugin("hsw.plugin.persistence.Plugin"), e.next = 1, null  ==  m  ||  null   == =  (d = m.dumpServicesBeforeOpenDocument)  ||  void 0   == =  d ? void 0 : d.call(m, {

        ext: p
    });
case 1:
if (c) {

    e.next = 2;
    break
}
return e.next = 2, i.openDocument(t);
case 2:
y = c.magic, e.next = "3614ec83716a"   == =  y ? 3 : y   == =  r.HSCore.Doc.FloorplanMeta.magic ? 4 : y   == =  l.magic ? 6 : y   == =  s.magic ? 7 : (r.HSCore.Doc.AssemblyMeta.magic, 8);
break;
case 3:
return (v = i.pluginManager.getPlugin("hsw.plugin.migrationService.Plugin"))  &&  (i.createEmptyFloorplan(), v.migrateToV2(t).then(function() {

    var e = (0, o.default)(a.default.mark((function e(t) {

        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (!t) {

                    e.next = 1;
                    break
                }
            return e.next = 1, i.openDocument(t);
            case 1:
            case "end":
            return e.stop()
        }
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}())), e.abrupt("continue", 9);
case 4:
return e.next = 5, i.openDocument(t);
case 5:
return e.abrupt("continue", 9);
case 6:
return h(t), e.abrupt("continue", 9);
case 7:
return f(t), e.abrupt("continue", 9);
case 8:
return g(t), e.abrupt("continue", 9);
case 9:
case "end":
return e.stop()
}
}), e)
}))),
p.apply(this, arguments)
}

function g(e) {

    var t = HSApp.App.getApp(),
    n = t.cmdManager,
    i = t.catalogManager,
    a = {

        id: "local",
        unit: "cm",
        productType: HSCatalog.ProductTypeEnum.Assembly,
        contentType: new HSCatalog.ContentType,
        XLength: e.boundingBox.xLen,
        YLength: e.boundingBox.yLen,
        ZLength: e.boundingBox.zLen,
        products: e.Products.map((function(e) {

            return e.position.x  *=  .01, e.position.y  *=  .01, e.position.z  *=  .01, e
        }))
},
o = a.products.map((function(e) {

    return e.id
}));
i.getProductsBySeekIds(o).then((function(e) {

    a.productDataById = e;
    var t = n.createCommand(HSFPConstants.CommandType.AddProduct, [a]);
    n.execute(t)
}))
}

function h(e) {

    var t = {

        id: "local",
        unit: "cm",
        productType: HSCatalog.ProductTypeEnum.PAssembly,
        contentType: new HSCatalog.ContentType(e.meta.contentType),
        XLength: 2,
        YLength: 2,
        ZLength: 2,
        userFreeData: e
    },
n = e.children.filter((function(e) {

    return e.type   == =  r.HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}));
n = n.concat(e.resources);
var i = HSApp.App.getApp(),
a = i.cmdManager;
i.catalogManager.getProductsBySeekIds(n).then((function(e) {

    t.productDataById = e;
    var n = a.createCommand(HSFPConstants.CommandType.AddProduct, [t]);
    a.execute(n)
}))
}

function f(e) {

    var t = {

        id: "local",
        unit: "cm",
        productType: HSCatalog.ProductTypeEnum.PAssemblyPackage,
        contentType: new HSCatalog.ContentType(e.meta.contentType),
        XLength: 2,
        YLength: 2,
        ZLength: 2,
        userFreeData: e
    },
n = [];
e.assemblies.forEach((function(e) {

    var t = e.json;
    e.defaultValues  &&  e.defaultValues.forEach((function(e) {

        e.material  &&  n.push(e.material)
    })), n.concat(t.children.filter((function(e) {

    return e.type   == =  r.HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}))), n = n.concat(t.resources)
}));
var i = HSApp.App.getApp(),
a = i.cmdManager;
i.catalogManager.getProductsBySeekIds(n).then((function(e) {

    t.productDataById = e;
    var n = a.createCommand(HSFPConstants.CommandType.AddProduct, [t]);
    a.execute(n)
}))
}
}
