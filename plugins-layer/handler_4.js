/**
 * Module: Handler
 * Original ID: 721268
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = i(n(420799)),
r = i(n(684190)),
o = i(n(999944)),
s = i(n(242813)),
l = i(n(555943)),
u = n(894204),
c = HSFPConstants.RequestType,
d = HSFPConstants.PluginType;
t.Handler = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this._signalHook = new HSCore.Util.SignalHook(this)
    }), [{

        key: "init",
        value: function(e, t) {

            this._app = e.app, this._cmdManager = this._app.cmdManager, this._selectionManager = this._app.selectionManager, this._transManager = this._app.transManager, this.catalogManager = this._app.catalogManager, this._transManager.register(c.ApplyMaterialToObstacleRequest, s.default), this._transManager.register(c.SetObstacleMolding, l.default), this._contextToolsPlugin = t[d.ContextualTools], this._propertyBarPlugin = t[d.PropertyBar], this._materialImagePlugin = t[d.MaterialImage], this._catalogPlugin = t[d.Catalog], this._menuPlugin = t[HSFPConstants.PluginType.LeftMenu], this._wallMoldingPlugin = t["hsw.plugin.WallMolding.Plugin"], this._signalHook.listen(this._propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBarV2).listen(this._contextToolsPlugin.signalRetiringStatusBar, this._onRetiringStatusBar).listen(this._selectionManager.signalSelectionChanged, this._onSelectionChanged).listen(this._catalogPlugin.signalItemClicked, this._onCatalogItemClick).listen(this._menuPlugin.signalPopulateCustomizedItems, this._onPopulateRightmenuCustomized), this._ui = new u.UI(this, this.catalogManager, this._catalogPlugin, this._contextToolsPlugin), this._entities = [], this._commands = new Map, this._originalMateriapMaps = new Map, this._catalogItemClickHandler = void 0, this.isSliderClear = !1, this._3dUtil = HSApp.View.T3d.Util
        }
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "refreshStatusBar",
value: function(e) {

    this._contextToolsPlugin.refresh(void 0, e ? {

        refreshStatusBar: e.refreshStatusBar
    } : void 0)
}
}, {

key: "refreshPropertyBarV2",
value: function() {

    this._app.signalPropertyBarRefresh.dispatch()
}
}, {

key: "onAddMolding",
value: function(e, t) {

    var n = this;
    e ? t   == =  HSCore.Model.MoldingTypeEnum.Cornice ? this._wallMoldingPlugin.getDefaultCornice().then((function(e) {

        n._entities.forEach((function(i) {

            var a = n._transManager.createRequest(c.SetObstacleMolding, [e, i, t]);
            n._transManager.commit(a)
        })), n.refreshStatusBar({

        refreshStatusBar: !1
    }), n.refreshPropertyBarV2()
})) : this._wallMoldingPlugin.getDefaultBaseboard().then((function(e) {

n._entities.forEach((function(i) {

    var a = n._transManager.createRequest(c.SetObstacleMolding, [e, i, t]);
    n._transManager.commit(a)
})), n.refreshStatusBar({

refreshStatusBar: !1
}), n.refreshPropertyBarV2()
})) : this._entities.forEach((function(e) {

var i = n._transManager.createRequest(c.SetObstacleMolding, [void 0, e, t]);
n._transManager.commit(i)
}))
}
}, {

key: "getMaterialSeekId",
value: function() {

    if (this._entities  &&  this._entities.length) {

        var e = this._entities[0].getMaterialData(),
        t = Array.from(e);
        if (t  &&  t.length  &&  t[0].length) return t[0][1].seekId
    }
return ""
}
}, {

key: "onObstacleMaterialClicked",
value: function() {

    var e, t = this;
    HSCatalog.CategoryTypeEnum.ext_material;
    if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((e = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }])[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE), this._catalogItemClickHandler = this.onObstacleMaterialSelected, this._entities  &&  this._entities.length) {

var n = this._entities[0];
HSApp.App.getApp().getActive3DView().displayList[n.id].ungroupMesh();
var i = n.getMaterialData(),
a = Array.from(i);
if (a  &&  a.length  &&  a[0].length) {

    var r = a[0][1];
    this._app.catalogManager.getProductBySeekId(r.seekId).then((function(n) {

        t._catalogPlugin.openIndependentPanel({

            optionFilters: e,
            query: {

                seekId: r  &&  r.seekId ? r.seekId : "",
                categoryId: n  &&  n.categories  &&  n.categories.length ? n.categories[0] : ""
            },
        notFilter: !0,
        excludeType: HSCatalog.CategoryTypeEnum.CeilingOnly,
        mydata: {

            types: HSCatalog.CategoryTypeEnum.ext_mixpaint_material,
            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Material
            }
    },
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
}, "192bcf0c-d231-4ebb-8fbb-d147d428e7e7")
})).catch((function(n) {

t._catalogPlugin.openIndependentPanel({

    optionFilters: e,
    notFilter: !0,
    excludeType: HSCatalog.CategoryTypeEnum.CeilingOnly,
    mydata: {

        types: HSCatalog.CategoryTypeEnum.ext_mixpaint_material,
        modelSearchFilter: {

            sceneType: HSApp.Catalog.DataConfig.SceneType.Material
        }
},
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
}, "192bcf0c-d231-4ebb-8fbb-d147d428e7e7")
}))
} else this._catalogPlugin.openIndependentPanel({

optionFilters: e,
notFilter: !0,
excludeType: HSCatalog.CategoryTypeEnum.CeilingOnly,
mydata: {

    types: HSCatalog.CategoryTypeEnum.ext_mixpaint_material,
    modelSearchFilter: {

        sceneType: HSApp.Catalog.DataConfig.SceneType.Material
    }
},
sceneType: HSApp.Catalog.DataConfig.SceneType.Material
}, "192bcf0c-d231-4ebb-8fbb-d147d428e7e7")
}
this._catalogPlugin.signalIndependentHidden.listen(this._onIndependentHidden, this)
}
}, {

key: "getRotateValue",
value: function() {

    var e = 0,
    t = this._entities[0];
    if (t) {

        var n = this._app.getActive3DView().displayList[t.ID];
        if (n)
        if (n.getMaterialsArea().size > 0) e = n.getMaterialsArea().values().next().value.material.rotation  ||  0
    }
return e
}
}, {

key: "selectMeshes",
value: function(e) {

    var t = this._3dUtil,
    n = t.getMeshName,
    i = t.isMeshNode,
    a = t.getMeshId,
    r = t.traverseNode;
    e.selectMesh(void 0);
    var o = [];
    void 0  ! ==   e.moldingMeshMap  &&  e.moldingMeshMap.forEach((function(e, t) {

        e.meshes.forEach((function(e) {

            o.push(n(e))
        }))
})), r(e.node, (function(t) {

i(t)  &&  o.indexOf(n(t)) < 0  &&  e.selectMesh(a(t), !0)
}))
}
}, {

key: "_onCatalogItemClick",
value: function(e) {

    var t = e.data;
    this._catalogItemClickHandler  &&  (this._temphandler = this._catalogItemClickHandler, this._entities = this._app.selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Obstacle  ||  e instanceof HSCore.Model.Obstacle
    })), this._entities.length > 0  &&  this._temphandler(t), this.refreshStatusBar(), this.refreshPropertyBarV2())
}
}, {

key: "onObstacleMaterialSelected",
value: function(e) {

    var t = this;
    e.productType  ! ==   HSCatalog.ProductTypeEnum.Material  &&  e.productType  ! ==   HSCatalog.ProductTypeEnum.ParamPaintTemplate  ||  (this._app.switchTo3DView(), this._entities.forEach((function(n) {

        var i = new Map,
        a = HSCore.Material.Util.getDefaultCustomizedModelMaterialData(),
        r = HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(e),
        o = function() {

            a.setMaterialData(r), n.getGraphicsData().faces.forEach((function(e) {

                n.isMoldingData(e)  ||  i.set(e.meshKey, a)
            }));
        var e = n.getMaterialData();
        if (!HSCore.Util.Object.isSameMap(e, i, (function(e, t) {

            return e  &&  t ? "function"  ==  typeof e.equals  ||  "function"  ==  typeof t.equals ? e.equals(t) : JSON.stringify(e)   == =  JSON.stringify(t) : e   == =  t
        }))) {

        var t = this._transManager.createRequest(c.ApplyCustomizedModelMaterial, [n, i, {

                removeFaceIds: Array.from(i.keys())
            }]);
    this._transManager.commit(t), this.isSliderClear = !0
}
this.refreshStatusBar(), this.refreshPropertyBarV2()
}.bind(t);
if (r.seamFillerSupported) {

    var s = r.tileSize_x / r.tileSize_y;
    t._materialImagePlugin.getMaterialUrlWithSeamFiller(r.defaultTextureURI  ||  r.textureURI, r.seamWidth, r.seamColor, s).then((function(e) {

        void 0   == =  r.defaultTextureURI  &&  (r.defaultTextureURI = r.textureURI), r.textureURI = e, o()
    }))
} else if (e.productType   == =  HSCatalog.ProductTypeEnum.ParamPaintTemplate) {

var l = HSApp.PaintPluginHelper.Kernel.DefaultMaterials,
u = e.userFreeData,
d = HSApp.App.getApp().catalogManager;
if (Array.isArray(u.resources)  ||  (u.resources = Object.keys(u.resources)), "single05"  ! ==   u.localId) {

    for (var p = new Map, f = 0; f < u.resources.length; f++) p.set(u.resources[f], l.materials[f]);
    u.children.forEach((function(e) {

        e.material = p.get(e.material)
    })), u.resources = l.materials.slice(0, u.resources.length), u.resources.push(l.fallback)
}
d.getProductsBySeekIds(u.resources, !0).then((function(e) {

    var t = Object.values(e);
    if (u.resources.length  &&  t.length  ! ==   u.resources.length) {

        var n = u.resources.filter((function(e) {

            return !t.find((function(t) {

                return t.seekId   == =  e
            }))
    })),
i = t.length > 0 ? t[t.length - 1].seekId : l.fallback;
u.children.forEach((function(e) {

    n.includes(e.material)  &&  (e.material = i)
}))
}
u.resources = e, o()
}))
} else o()
})))
}
}, {

key: "_onEditObstacleHandler",
value: function(e) {

    var t = this._cmdManager.createCommand(HSFPConstants.CommandType.EditCustomizedModel, [e, e.getParentRoom()]);
    this._cmdManager.execute(t)
}
}, {

key: "_onSelectionChanged",
value: function() {

    var e = this,
    t = this._selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Obstacle  ||  e instanceof HSCore.Model.Obstacle
    })).map((function(e) {

    return e.ID
}));
this._commands.forEach((function(n, i) {

    t.includes(i)  ||  (e._cmdManager.complete(n), e._commands.delete(i))
}))
}
}, {

key: "getMoldingMeshNames",
value: function(e) {

    var t = [],
    n = this._3dUtil.getMeshName;
    return void 0  ! ==   e.moldingMeshMap  &&  e.moldingMeshMap.forEach((function(e, i) {

        e.meshes.forEach((function(e) {

            t.push(n(e))
        }))
})), t
}
}, {

key: "getEntityID",
value: function() {

    return this._entities[0]
}
}, {

key: "getEntityMaterialDataAsArray",
value: function() {

    var e = [],
    t = this._app.getActive3DView(),
    n = this._entities[0],
    i = t.displayList[n.ID],
    a = this.getMoldingMeshNames(i);
    return n.getMaterialData().forEach((function(t, n) {

        a.indexOf(n) < 0  &&  e.push(t)
    })), e
}
}, {

key: "getEntityMaterialDataAsArrayForPropertyBar",
value: function() {

    var e = [],
    t = this._app.getActive3DView(),
    n = this._entities[0],
    i = t.displayList[n.ID],
    a = this.getMoldingMeshNames(i);
    return n.getMaterialData().forEach((function(t, n) {

        a.indexOf(n) < 0  &&  e.push(t)
    })), e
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
    n = this._app.selectionManager.selected(!1);
    if (this._entities = (n  ||  []).map((function(e) {

        return e.entity
    })).filter((function(e) {

    return e instanceof HSCore.Model.Obstacle
})), 0  ! ==   this._entities.length  &&  this._app.is3DViewActive()) {

var i = this._ui.initPropertyBarItemsV2(this._entities[0]);
t.xInsertCollection(1, i)
}
}
}, {

key: "onBaseboardTypeHandler",
value: function() {

    var e = this;
    if (this._entities = this._app.selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Obstacle  ||  e instanceof HSCore.Model.Obstacle
    })), 0  ! ==   this._entities.length) {

    var t = {

        types: HSCatalog.CategoryTypeEnum.ext_baseboard
    };
this._catalogItemClickHandler = this.onBaseboardTypeSelected;
var n = this._entities[0].getMolding("baseboard");
this._app.catalogManager.getProductBySeekId(n ? n.seekId : "").then((function(i) {

    var a = {

        seekId: n.seekId,
        categoryId: i  &&  i.categories  &&  i.categories.length ? i.categories[0] : ""
    };
t.query ? Object.assign(t.query, a) : t.query = a, e._catalogPlugin.openIndependentPanel(t)
})).catch((function(n) {

e._catalogPlugin.openIndependentPanel(t)
}))
}
}
}, {

key: "onBaseboardTypeSelected",
value: function(e) {

    var t = this,
    n = HSCore.Model.MoldingTypeEnum.Baseboard;
    this._entities.forEach((function(i) {

        var a = i.getMolding(n);
        if (!a  ||  !e  ||  e.id  ! ==   a.metadata.id) {

            var r = t._transManager.createRequest(c.SetObstacleMolding, [{

                    metadata: e
                }, i, n]);
        t._transManager.commit(r)
    }
})), this._app.signalContextualtoolRefresh.dispatch()
}
}, {

key: "onBaseboardTextureHandler",
value: function() {

    var e = this;
    if (this._entities = this._app.selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Obstacle  ||  e instanceof HSCore.Model.Obstacle
    })), 0  ! ==   this._entities.length) {

    var t = {

        types: HSCatalog.CategoryTypeEnum.ext_baseboard_material,
        sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
        mydata: {

            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Material
            }
    }
};
if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID) {

    var n = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }];
n[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE, t.optionFilters = n
}
this._catalogItemClickHandler = this.onBaseboardTextureSelected;
var i = this._entities[0].getMolding("baseboard").material;
this._app.catalogManager.getProductBySeekId(i.seekId).then((function(n) {

    var i = {

        seekId: n.seekId,
        categoryId: n  &&  n.categories  &&  n.categories.length ? n.categories[0] : ""
    };
t.query ? Object.assign(t.query, i) : t.query = i, e._catalogPlugin.openIndependentPanel(t)
})).catch((function(n) {

e._catalogPlugin.openIndependentPanel(t)
}))
}
}
}, {

key: "onBaseboardTextureSelected",
value: function(e) {

    var t = this,
    n = HSCore.Model.MoldingTypeEnum.Baseboard;
    this._entities.forEach((function(i) {

        var a = t._transManager.createRequest(c.SetObstacleMolding, [{

                material: e
            }, i, n]);
    t._transManager.commit(a)
})), this.refreshStatusBar(), this.refreshPropertyBarV2()
}
}, {

key: "onMoldingSizeHandler",
value: function(e, t) {

    var n = this;
    this._entities.forEach((function(i) {

        var a = n._transManager.createRequest(c.SetObstacleMolding, [e, i, t]);
        n._transManager.commit(a)
    })), this.refreshStatusBar(), this.refreshPropertyBarV2()
}
}, {

key: "onCorniceTypeHandler",
value: function() {

    var e = this;
    if (this._entities = this._app.selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Obstacle  ||  e instanceof HSCore.Model.Obstacle
    })), 0  ! ==   this._entities.length) {

    var t = {

        types: HSCatalog.CategoryTypeEnum.ext_cornice
    };
this._catalogItemClickHandler = this.onCorniceTypeSelected;
var n = this._entities[0].getMolding("cornice");
this._app.catalogManager.getProductBySeekId(n ? n.seekId : "").then((function(i) {

    var a = {

        seekId: n.seekId,
        categoryId: i  &&  i.categories  &&  i.categories.length ? i.categories[0] : ""
    };
t.query ? Object.assign(t.query, a) : t.query = a, e._catalogPlugin.openIndependentPanel(t)
})).catch((function(n) {

e._catalogPlugin.openIndependentPanel(t)
}))
}
}
}, {

key: "onCorniceTypeSelected",
value: function(e) {

    var t = this,
    n = HSCore.Model.MoldingTypeEnum.Cornice;
    this._entities.forEach((function(i) {

        var a = i.getMolding(n);
        if (!a  ||  !e  ||  e.id  ! ==   a.metadata.id) {

            var r = t._transManager.createRequest(c.SetObstacleMolding, [{

                    metadata: e
                }, i, n]);
        t._transManager.commit(r)
    }
})), this.refreshStatusBar(), this.refreshPropertyBarV2()
}
}, {

key: "onCorniceTextureHandler",
value: function() {

    var e = this;
    if (this._entities = this._app.selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Obstacle  ||  e instanceof HSCore.Model.Obstacle
    })), 0  ! ==   this._entities.length) {

    var t = {

        types: HSCatalog.CategoryTypeEnum.ext_diy_cornice_material,
        sceneType: HSApp.Catalog.DataConfig.SceneType.Material,
        mydata: {

            modelSearchFilter: {

                sceneType: HSApp.Catalog.DataConfig.SceneType.Material
            }
    }
};
if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID) {

    var n = [{

            categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
            filters: {
            }
    }];
n[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE, t.optionFilters = n
}
this._catalogItemClickHandler = this.onCorniceTextureSelected;
var i = this._entities[0].getMolding(HSCore.Model.MoldingTypeEnum.Cornice).material;
this._app.catalogManager.getProductBySeekId(i.seekId).then((function(n) {

    var i = {

        seekId: n.seekId,
        categoryId: n  &&  n.categories  &&  n.categories.length ? n.categories[0] : ""
    };
t.query ? Object.assign(t.query, i) : t.query = i, e._catalogPlugin.openIndependentPanel(t)
})).catch((function(n) {

e._catalogPlugin.openIndependentPanel(t)
}))
}
}
}, {

key: "onCorniceTextureSelected",
value: function(e) {

    var t = this,
    n = HSCore.Model.MoldingTypeEnum.Cornice;
    this._entities.forEach((function(i) {

        var a = t._transManager.createRequest(c.SetObstacleMolding, [{

                material: e
            }, i, n]);
    t._transManager.commit(a)
})), this.refreshStatusBar(), this.refreshPropertyBarV2()
}
}, {

key: "onCorniceSizeHandler",
value: function() {
}
}, {

key: "_onPopulateRightmenuCustomized",
value: function(e) {

    var t = e.data.customizedItems,
    n = this._app.selectionManager.selected().filter((function(e) {

        return e instanceof HSCore.Model.Obstacle
    }));
if (!(!n  ||  n.length < 1  ||  n.length  >=  2)) {

    var i = this._ui.initRightMenuItems(n[0]);
    t.push.apply(t, (0, a.default)(i))
}
}
}])
}()
}
