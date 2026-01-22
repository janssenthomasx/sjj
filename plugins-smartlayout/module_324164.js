/**
 * Module: module_324164
 * Original ID: 324164
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(420799)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(545947)),
s = o(n(154412)),
c = HSFPConstants.RequestType,
u = HSFPConstants.PluginType;
t.default = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this._signalHook = new HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e, t) {

            this._app = e.app, this._cmdManager = this._app.cmdManager, this._selectionManager = this._app.selectionManager, this._transManager = this._app.transManager, this._catalogManager = this._app.catalogManager, this._transManager.register(c.ApplyMaterialToRoofObstacleRequest, l.default), this._contextToolsPlugin = t[u.ContextualTools], this._propertyBarPlugin = t[u.PropertyBar], this._materialImagePlugin = t[u.MaterialImage], this._catalogPlugin = t[u.Catalog], this._menuPlugin = t[u.LeftMenu], this._signalHook.listen(this._propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBarV2).listen(this._contextToolsPlugin.signalRetiringStatusBar, this._onRetiringStatusBar).listen(this._selectionManager.signalSelectionChanged, this._onSelectionChanged).listen(this._catalogPlugin.signalItemClicked, this._onCatalogItemClick).listen(this._menuPlugin.signalPopulateCustomizedItems, this._onPopulateRightmenuCustomized), this._ui = new s.default(this, this._catalogManager, this._catalogPlugin, this._contextToolsPlugin), this._entities = [], this._commands = new Map, this._originalMateriapMaps = new Map, this._catalogItemClickHandler = void 0
        }
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "refreshStatusBar",
value: function() {

    this._app.signalContextualtoolRefresh.dispatch()
}
}, {

key: "refreshPropertyBarV2",
value: function() {

    this._app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "getMaterialSeekId",
value: function() {

    if (this._entities  &&  this._entities.length  &&  this._entities[0] instanceof HSCore.Model.Beam) {

        var e = this._entities[0].getMaterialData(),
        t = [];
        return e.forEach((function(e) {

            t.push(e)
        })), t[0].seekId
}
return ""
}
}, {

key: "onObstacleMaterialClicked",
value: function() {

    var e = this,
    t = HSCatalog.CategoryTypeEnum.ext_material;
    if ((this._catalogItemClickHandler = this.onObstacleMaterialSelected, this._entities  &&  this._entities.length)  &&  this._entities[0] instanceof HSCore.Model.Beam) {

        var n = this._entities[0].getMaterialData(),
        o = [];
        n.forEach((function(e) {

            o.push(e)
        }));
    var a = o[0];
    this._app.catalogManager.getProductBySeekId(a.seekId).then((function(n) {

        e._catalogPlugin.openIndependentPanel({

            types: t,
            undefined: void 0,
            query: {

                seekId: a.seekId,
                categoryId: n  &&  n.categories  &&  n.categories.length ? n.categories[0] : ""
            }
    })
})).catch((function(n) {

e._catalogPlugin.openIndependentPanel({

    types: t
})
}))
}
this._catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this)
}
}, {

key: "_onCatalogItemClick",
value: function(e) {

    var t = this,
    n = e.data;
    this._catalogItemClickHandler  &&  (this._temphandler = this._catalogItemClickHandler, this._entities = this._app.selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Beam
    })), this._entities.length > 0  &&  this._temphandler(n), this._entities.forEach((function(e) {

    t._app.selectionManager.unselect(e), t._app.selectionManager.select(e)
})), this.refreshStatusBar())
}
}, {

key: "onObstacleMaterialSelected",
value: function(e) {

    var t = this;
    e.productType   == =  HSCatalog.ProductTypeEnum.Material  &&  (this._app.switchTo3DView(), this._app.getActive3DView()  &&  this._entities.forEach((function(n) {

        var o = new Map,
        a = HSCore.Material.Util.getDefaultCustomizedModelMaterialData(),
        i = HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(e),
        r = function() {

            a.setMaterialData(i), n.getGraphicsData().faces.forEach((function(e) {

                n.isMoldingData(e)  ||  o.set(e.meshKey, a)
            }));
        var e = n.getMaterialData();
        if (!HSCore.Util.Object.isSameMap(e, o, (function(e, t) {

            return e  &&  t ? "function"  ==  typeof e.equals  ||  "function"  ==  typeof t.equals ? e.equals(t) : JSON.stringify(e)   == =  JSON.stringify(t) : e   == =  t
        }))) {

        var t = this._transManager.createRequest(c.ApplyMaterialToRoofObstacleRequest, [n, e, o]);
        this._transManager.commit(t)
    }
this.refreshStatusBar()
}.bind(t);
if (i.seamFillerSupported) {

    var l = i.tileSize_x / i.tileSize_y;
    t._materialImagePlugin.getMaterialUrlWithSeamFiller(i.defaultTextureURI  ||  i.textureURI, i.seamWidth, i.seamColor, l).then((function(e) {

        void 0   == =  i.defaultTextureURI  &&  (i.defaultTextureURI = i.textureURI), i.textureURI = e, r()
    }))
} else r()
})))
}
}, {

key: "_onSelectionChanged",
value: function() {

    var e = this,
    t = this._selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Beam
    })).map((function(e) {

    return e.ID
}));
this._commands.forEach((function(n, o) {

    t.includes(o)  ||  (e._cmdManager.complete(n), e._commands.delete(o))
}))
}
}, {

key: "_onIndependentHidden",
value: function() {

    var e = this._contextToolsPlugin.getStatusBarControlById("obstacleMaterialButton");
    e  &&  e.update({

        isActive: !1
    }), this._catalogPlugin.signalIndependentHidden.unlisten(this._onIndependentHidden, this)
}
}, {

key: "_onRetiringStatusBar",
value: function() {

    this._signalHook.unlisten(this._contextToolsPlugin.signalRetiringStatusBar)
}
}, {

key: "_onPopulatePropertyBarV2",
value: function(e) {

    var t = e.data,
    n = HSApp.App.getApp(),
    o = n.selectionManager.selected(!1);
    if (this._entities = (o  ||  []).map((function(e) {

        return e.entity
    })).filter((function(e) {

    return e instanceof HSCore.Model.Beam
})), 0  ! ==   this._entities.length) {

var a = n.activeView,
i = this._ui.initPropertyBarItemsV2(this._entities[0], a);
t.xInsertCollection(1, i)
}
}
}, {

key: "_onPopulateRightmenuCustomized",
value: function(e) {

    var t = e.data.customizedItems,
    n = this._app.selectionManager.selected().filter((function(e) {

        return HSCore.Util.Content.isRoofObstacle(e)
    }));
if (n  &&  !(n.length < 1)) {

    var o = this._ui.initRightMenuItems(n[0]);
    t.push.apply(t, (0, a.default)(o))
}
}
}])
}()
}
