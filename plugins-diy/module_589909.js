/**
 * Module: module_589909
 * Original ID: 589909
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = "cabinetteamrocks",
c = "cabinetteamnb";
t.default = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e), this.onDragOver = this.onDragOver.bind(this), this.onDragLeave = this.onDragLeave.bind(this), this.onDrop = this.onDrop.bind(this)
    }), [{

        key: "importAssembly",
        value: function(e) {

            var t = HSApp.App.getApp(),
            n = t.cmdManager,
            a = t.catalogManager,
            o = {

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
    i = o.products.map((function(e) {

        return e.id
    }));
a.getProductsBySeekIds(i).then((function(e) {

    o.productDataById = e;
    var t = n.createCommand(HSFPConstants.CommandType.AddProduct, [o]);
    n.execute(t)
}))
}
}, {

key: "importPAssembly",
value: function(e) {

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

    return e.type   == =  HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}));
n = n.concat(e.resources);
var a = HSApp.App.getApp(),
o = a.cmdManager;
a.catalogManager.getProductsBySeekIds(n).then((function(e) {

    t.productDataById = e;
    var n = o.createCommand(HSFPConstants.CommandType.AddProduct, [t]);
    o.execute(n)
}))
}
}, {

key: "importPAssemblyPackage",
value: function(e) {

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

    return e.type   == =  HSCore.Model.PModelTypes.eContent
})).map((function(e) {

return e.seekId
}))), n = n.concat(t.resources)
}));
var a = HSApp.App.getApp(),
o = a.cmdManager;
a.catalogManager.getProductsBySeekIds(n).then((function(e) {

    t.productDataById = e;
    var n = o.createCommand(HSFPConstants.CommandType.AddProduct, [t]);
    o.execute(n)
}))
}
}, {

key: "loadJSON",
value: function(e) {

    var t = this,
    n = new FileReader;
    n.onload = function() {

        var e = (0, i.default)(o.default.mark((function e(n) {

            var a, r, l, d, u, p, g, f;
            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (e.prev = 0, a = n.target, r = a.result, l = JSON.parse(r), d = HSApp.App.getApp(), u = l.meta) {

                        e.next = 1;
                        break
                    }
                return e.next = 1, d.openDocument(l);
                case 1:
                "0.50"   == =  u.version  &&  (u.version = "1.0", u.magic = "u6tklt3u60yg"), g = u.magic, e.next = "3614ec83716a"   == =  g ? 2 : g   == =  HSCore.Doc.FloorplanMeta.magic  ||  "61cd47b78148"   == =  g ? 3 : g   == =  s ? 5 : g   == =  c ? 6 : (HSCore.Doc.AssemblyMeta.magic, 7);
                break;
                case 2:
                return (p = d.pluginManager.getPlugin("hsw.plugin.migrationService.Plugin"))  &&  (d.createEmptyFloorplan(), p.migrateToV2(l).then(function() {

                    var e = (0, i.default)(o.default.mark((function e(t) {

                        return o.default.wrap((function(e) {

                            for (;;) switch (e.prev = e.next) {

                                case 0:
                                if (!t) {

                                    e.next = 1;
                                    break
                                }
                            return e.next = 1, d.openDocument(t);
                            case 1:
                            case "end":
                            return e.stop()
                        }
                }), e)
        })));
    return function(t) {

        return e.apply(this, arguments)
    }
}())), e.abrupt("continue", 8);
case 3:
return d.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence).OpenDesignHandler.emptyUrlPath(), e.next = 4, d.openDocument(l);
case 4:
return e.abrupt("continue", 8);
case 5:
return t.importPAssembly(l), e.abrupt("continue", 8);
case 6:
return t.importPAssemblyPackage(l), e.abrupt("continue", 8);
case 7:
return t.importAssembly(l), e.abrupt("continue", 8);
case 8:
e.next = 10;
break;
case 9:
e.prev = 9, f = e.catch(0), console.error(f);
case 10:
case "end":
return e.stop()
}
}), e, null, [
[0, 9]
])
})));
return function(t) {

    return e.apply(this, arguments)
}
}(), n.readAsText(e)
}
}, {

key: "register",
value: function() {

    var e = document.body;
    e.addEventListener("dragover", this.onDragOver), e.addEventListener("dragleave", this.onDragLeave), e.addEventListener("drop", this.onDrop, !1)
}
}, {

key: "unregister",
value: function() {

    var e = document.body;
    e.removeEventListener("dragover", this.onDragOver), e.removeEventListener("dragleave", this.onDragLeave), e.removeEventListener("drop", this.onDrop, !1)
}
}, {

key: "onDragOver",
value: function(e) {

    e.preventDefault()
}
}, {

key: "onDragLeave",
value: function(e) {

    e.preventDefault()
}
}, {

key: "onDrop",
value: function(e) {

    var t = e.dataTransfer.files,
    n = t  &&  t[0];
    n  &&  (e.preventDefault(), this.loadJSON(n))
}
}])
}()
}
