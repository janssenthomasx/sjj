/**
 * Module: Handler
 * Original ID: 715123
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = n(635589),
d = n(70794),
p = n(101165),
h = n(602883),
f = n(66039),
g = n(396819),
m = n(334277),
v = n(337130),
y = n(565661),
b = n(95272),
_ = n(518193);

function C(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, k() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function k() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (k = function() {

    return !!e
})()
}
n(84218);
n(660226);
var x = "hsw.plugin.facematerial",
S = _.HSApp.Util.Core.define(x),
w = "hsw.plugin.customizedtiles",
T = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = C(this, t, [{

                name: "FaceMaterial plugin",
                description: "face material plugin",
                dependencies: ["hsw.plugin.contextmenu.Plugin", HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.MaterialImage, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.Ngmmixpaint, HSFPConstants.PluginType.CustomizedTiles, HSFPConstants.PluginType.PropertyBar]
            }])).needEnvironment = function() {

        return [HSFPConstants.Environment.NCustomizedBackgroundWall,
            HSFPConstants.Environment.NCustomizedCeilingModel,
            HSFPConstants.Environment.NCustomizedPlatform].includes(e.app.activeEnvironmentId)
    },
e.onCatalogItemClick = function(t) {

    var n = t.data;
    if (e.needEnvironment()  &&  (n instanceof HSCatalog.Material  ||  n instanceof HSCatalog.ExtentionMaterial))
    if (!!_.HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  _.HSApp.App.getApp().activeEnvironment.getEditViewModel()   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_ELEVATION  &&  !_.HSApp.Catalog.BaseApiManager.getInstance().getIndependentMode()) e.app.cmdManager.executeCommand(HSFPConstants.CommandType.NCustomizedFeatureModel.CmdElevationAddCatalogMaterial, [n]);
    else {

        var i = e.app.activeEnvironment.face.customizedFeatureModel;
        e._faceMeshHandler.init(i);
        var o = e.app.cmdManager.current;
        o  &&  o.type   == =  HSFPConstants.CommandType.AddDIYMaterial  ||  (e.app.cmdManager.executeCommand(HSFPConstants.CommandType.AddDIYMaterial, [e._handler, e._faceMeshHandler]), e.app.cmdManager.receive("dragStart", {

            icon: n.iconImg
        })),
    e.app.cmdManager.receive(HSFPConstants.CommandMessage.Content, n)
}
},
e.onMaterialReplace = function(t) {

    var n = t.data;
    null  !=  n  &&  n.isShowIndependent ? e._faceMeshHandler.isMaterialReplaceByDragging = !1 : e._faceMeshHandler.clearHighlightSameMaterialEntities()
},
e
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.app = e.app, this.cmdMgr = this.app.cmdManager, this.catalogPlugin = t[HSFPConstants.PluginType.Catalog], this.pageHeaderPlugin = t[HSFPConstants.PluginType.PageHeader], this.toolbarPlugin = t[HSFPConstants.PluginType.Toolbar], this.menuPlugin = t[HSFPConstants.PluginType.LeftMenu], this.contextualToolsPlugin = t[HSFPConstants.PluginType.ContextualTools], this.resizeWidgetPlugin = t[HSFPConstants.PluginType.ResizeWidget], this.materialImagePlugin = t[HSFPConstants.PluginType.MaterialImage], this.propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar];
            var n = t[HSFPConstants.PluginType.Ngmmixpaint],
            i = t[HSFPConstants.PluginType.CustomizedTiles];
            this._faceMeshHandler = new p.FaceMeshHandler, this._handler = new M({

                app: this.app,
                catalogPlugin: this.catalogPlugin,
                pageHeaderPlugin: this.pageHeaderPlugin,
                toolbarPlugin: this.toolbarPlugin,
                contextualToolsPlugin: this.contextualToolsPlugin,
                materialImagePlugin: this.materialImagePlugin,
                mixpaintPlugin: n,
                customTilesPlugin: i,
                faceMeshHandler: this._faceMeshHandler
            }), this.app.registerEnvironment(HSFPConstants.Environment.FaceMaterial, new d.FaceMaterialEnv({

            app: this.app,
            handler: this._handler,
            catalogPlugin: this.catalogPlugin,
            pageHeaderPlugin: this.pageHeaderPlugin,
            toolbarPlugin: this.toolbarPlugin,
            resizeWidgetPlugin: this.resizeWidgetPlugin,
            menuPlugin: this.menuPlugin,
            propertyBarPlugin: this.propertyBarPlugin,
            faceMeshHandler: this._faceMeshHandler
        })), this.cmdMgr.register(HSFPConstants.CommandType.AddMaterial, h.CmdAddMaterial), this.cmdMgr.register(HSFPConstants.CommandType.AddDIYMaterial, f.CmdAddDIYMaterial), this.app.transManager.register(HSFPConstants.RequestType.ApplyCustomizedModelMaterial, g.ApplyCustomizedModelMaterialRequest), this.app.transManager.register(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, m.ApplyNCustomizedModelMaterialRequest), this.app.transManager.register(HSFPConstants.RequestType.ApplyNCustomizedModelMoldingMaterial, y.ApplyNCustomizedModelMoldingMaterialRequest), this.app.transManager.register(HSFPConstants.RequestType.ClearCustomizedModelMaterial, v.ClearCustomizedModelMaterialRequest), this.app.transManager.register(HSFPConstants.RequestType.ApplyNCustomizedParametricBackgroundWall, b.ApplyNCustomizedParametricBackgroundWallRequest), HSCatalog.Builder.addMetaProcessor(S.MetaProcess.process), this.catalogPlugin.addMiniMetaProcessor(S.MetaProcess.miniProcess), this.catalogPlugin.signalItemClicked.listen(this.onCatalogItemClick), this.catalogPlugin.signalIndependentPanelShow.listen(this.onMaterialReplace)
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "startFaceMaterial",
value: function(e, t) {

    this._handler.startFaceMaterial(e, t)
}
}, {

key: "refreshCatalogPanel",
value: function() {

    this._handler.refreshCatalogPanel()
}
}, {

key: "canGroupFaces",
value: function(e) {

    return this._faceMeshHandler.canGroupFaces(e)
}
}, {

key: "canUnGroupFaces",
value: function(e) {

    return this._faceMeshHandler.canUnGroupFaces(e)
}
}, {

key: "groupMixpaint",
value: function(e, t) {

    this._faceMeshHandler.groupMixpaint(e, t)
}
}, {

key: "unGroupMixpaint",
value: function(e, t) {

    this._faceMeshHandler.unGroupMixpaint(e, t)
}
}, {

key: "highlightAllFeatureModelSameMaterial",
value: function(e, t) {

    this._faceMeshHandler.highlightAllFeatureModelSameMaterial(e, t)
}
}])
}(_.HSApp.Plugin.IPlugin),
M = t.Handler = function() {

    return (0, r.default)((function e(t) {

        (0, a.default)(this, e), this.app = t.app, this.cmdMgr = this.app.cmdManager, this.catalogPlugin = t.catalogPlugin, this.pageHeaderPlugin = t.pageHeaderPlugin, this.toolbarPlugin = t.toolbarPlugin, this.contextualToolsPlugin = t.contextualToolsPlugin, this.materialImagePlugin = t.materialImagePlugin, this._faceMeshHandler = t.faceMeshHandler, this.mixpaintPlugin = t.mixpaintPlugin, this.customTilesPlugin = t.customTilesPlugin, this.fromEnvironmentId = "", this.catalogData = null, this.totalStep = {

            x: 0,
            y: 0
        }, this.lockImageScaleRatio = !0, this.lockTextureScale = !1
}), [{

    key: "activate",
    value: function() {

        this._mixPaintPluginHelper = _.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper, this.PluginModeEnum = _.HSApp.PaintPluginHelper.Enum.PluginModeEnum, this.editMaterialSeamPopup = _.HSApp.PaintPluginHelper.UI.SeamSettingPopup, this.editMaterialSeamPopup.init()
    }
}, {

key: "deactivate",
value: function() {

    this.catalogData = null
}
}, {

key: "startFaceMaterial",
value: function(e, t) {

    this.catalogData = t, this.fromEnvironmentId = this.app.activeEnvironmentId, this.app.environmentManager.isWallCeilingPlatformEnv(this.fromEnvironmentId)  &&  this.app.suspendActiveEnvironment(), this.app.activateEnvironment(HSFPConstants.Environment.FaceMaterial, e)
}
}, {

key: "refreshCatalogPanel",
value: function(e) {

    this.catalogData  &&  (e  &&  this.catalogPlugin.hideCatalog(), Object.assign(this.catalogData, {

        supportEnterpriseCategory: !0
    }), this.catalogPlugin.openIndependentPanel(this.catalogData, "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd"))
}
}, {

key: "_openCatalogPanel",
value: function(e) {

    var t = this;
    if (e.length) {

        var n, i, o = {

            mydata: {

                modelSearchFilter: {

                    sceneType: _.HSApp.Catalog.DataConfig.SceneType.Material
                },
            types: this._faceMeshHandler.isSelectedContainsMolding(e) ? HSCatalog.CategoryTypeEnum.ext_diy_cornice_material : HSCatalog.CategoryTypeEnum.ext_diy_material
        },
    isKeepCategory: !1,
    notFilter: !0,
    uiControl: {

        type: "pickMaterial"
    },
supportEnterpriseCategory: !0,
sceneType: _.HSApp.Catalog.DataConfig.SceneType.Material
};
_.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID  &&  ((n = [{

        categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
        filters: {
        }
}])[0].filters[_.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = _.HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE), o.optionFilters = n;
var a = this._faceMeshHandler.entity.getFaceMaterial(e[0]);
if (a) {

    var r = this._getCatalogQuery(a);
    r.seekId = u.HSCore.Material.MaterialIdEnum.generated, i = Promise.resolve(r)
} else {

var s = this._faceMeshHandler.entity.getFaceMaterialData(e[0]);
i = this.app.catalogManager.getProductBySeekId(s.seekId).then((function(e) {

    return {

        seekId: s  &&  s.seekId ? s.seekId : "",
        categoryId: e  &&  e.categories  &&  e.categories.length ? e.categories[0] : ""
    }
}))
}
i  &&  i.then((function(e) {

    o.query ? Object.assign(o.query, e) : o.query = e, t.catalogPlugin.openIndependentPanel(o, "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd")
})).catch((function() {

t.catalogPlugin.openIndependentPanel(o, "20a3b3c7-e75c-4b34-ba02-aa9c0446d2dd")
}))
}
}
}, {

key: "complete",
value: function() {

    var e = this;
    this.cmdMgr.getRunningCommands().forEach((function(t) {

        e.cmdMgr.complete(t)
    })), this.app.getPendingSuspendedEnvironment() ? this.app.resumeSuspendedEnvironment() : this.app.activateEnvironment(this.fromEnvironmentId  ||  this.app.defaultEnvironmentId, {

    keepViewMode: !0,
    keepCamera: !0
})
}
}, {

key: "activateFaceMaterialToolbar",
value: function() {

    this.toolbarPlugin.activateToolbar(FACE_MATERIAL_TOOLBAR_ID)
}
}, {

key: "onFaceSameMaterialReplace",
value: function() {

    if (this._faceMeshHandler.editMode  ! ==   p.EditModeEnum.editSameFace) {

        this._faceMeshHandler.setEditMode(p.EditModeEnum.editSameFace);
        var e = this._faceMeshHandler.getSelectedMeshNames();
        e.length  &&  this._openCatalogPanel(e)
    } else this._faceMeshHandler.removeMultiMaterialsOrder()
}
}, {

key: "_getCatalogQuery",
value: function(e) {

    var t = "",
    n = "";
    if (e  &&  (n = e.categoryId, t = e.seekId), u.HSCore.Util.PaintMaterial.isMixPaintMaterial(e)) {

        var i = u.HSCore.Util.PaintMaterial.getPaintDataFromMixPaintEntity(e);
        i  &&  i.data  &&  i.data.backgroundMaterial.parent  &&  (n = i.data.backgroundMaterial.categoryId, t = i.data.backgroundMaterial.seekId)
    }
if (_.HSApp.Util.Material.isParamPaint(e)) {

    var o = u.HSCore.Util.PaintMaterial.getPaintDataFromMixPaintEntity(e),
    a = e.patterns[o.data.paints[0].pattern],
    r = a  &&  a.metadata;
    r  &&  (n = r.categories[0], t = r.seekId)
}
return {

    seekId: t,
    categoryId: n
}
}
}, {

key: "_openReplacePanel",
value: function() {

    this._faceMeshHandler.setEditMode(p.EditModeEnum.editFace);
    var e = this._faceMeshHandler.getSelectedMeshNames();
    e.length  &&  this._openCatalogPanel(e)
}
}, {

key: "_addClipMaterialItems",
value: function(e, t, n, i) {

    var o, a = this,
    r = _.HSApp.App.getApp(),
    s = r.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialImage);
    if (o = u.HSCore.Util.PaintMaterial.isMixPaintMaterial(n) ? n.mixpaint.polygons[0].material : n.getMaterialData(), i  &&  i.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_TilesWithClip)  &&  !_.HSApp.PaintPluginHelper.Util.MixPaintUtil.needConvertPattern(i)) {

        o.textureURIDefault  ||  (o.textureURIDefault = o.defaultTextureURI);
        var l, c = o.clone();
        u.HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(o) ? l = u.HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(o) : void 0  ! ==   o.tileSize_x ? l = {

            type: this.PluginModeEnum.EditSize,
            seekId: o.seekId,
            tileSize_x: i.tileSize_x,
            tileSize_y: i.tileSize_y,
            textureURIDefault: i.images[0],
            clip: {

                x: 0,
                y: 0,
                width: o.tileSize_x,
                height: o.tileSize_y
            }
    } : c.userDefined  &&  c.userDefined[w]  &&  (l = JSON.parse(c.userDefined[w]));
return {

    id: "tileEditor",
    label: ResourceManager.getString("plugin_right_propertybar_custom_tile"),
    labelData: {

        title: ResourceManager.getString("plugin_scalecontent_recover"),
        onclick: function() {

            var n;
            if (u.HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(o)) {

                var d = u.HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(o);
                n = {

                    x: 0,
                    y: 0,
                    width: d.tileSize_x,
                    height: d.tileSize_y
                }
        } else n = {

        x: 0,
        y: 0,
        width: i.tileSize_x,
        height: i.tileSize_y
    };
ResourceManager.load(c.textureURIDefault, _.HSApp.Io.Load.LoadTypeEnum.TextureImage, {
}).then((function(i) {

l.clip = n;
var o = n.width / l.tileSize_x,
u = n.height / l.tileSize_y;
c.tileSize_x = n.width, c.tileSize_y = n.height;
var d = _.HSApp.Util.Url.addParam(c.textureURIDefault.replace("s3.cn-north-1.amazonaws.com.cn", "oss-cn-beijing.aliyuncs.com"), "x-oss-process", "image/crop, w_".concat(Math.round(i.width * o), ", h_").concat(Math.round(i.height * u))),
p = c.tileSize_x / c.tileSize_y;
s.getMaterialUrlWithSeamFiller(d, c.seamWidth, c.seamColor, p).then((function(n) {

    c.userDefined  ||  (c.userDefined = {
    }), c.userDefined[w] = JSON.stringify(l), c.paintData.pinhua = JSON.stringify(l), c.textureURIClip = c.textureURI, c.textureURI = n;
var i = new Map;
i.set(t, c), r.transManager.commit(a._mixPaintPluginHelper.getCustomizedModelRequest(e, i)), r.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
})
}))
}))
}
},
items: [r.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedTiles).renderPropertybarItem(o, l, 0, (function(n) {

        l.clip = n;
        var i = o.tileSize_x / o.tileSize_y;
        s.getMaterialUrlWithSeamFiller(o.textureURIDefault, o.seamWidth, o.seamColor, i).then((function(i) {

            c.userDefined  ||  (c.userDefined = {
            }), c.userDefined[w] = JSON.stringify(l), c.paintData.pinhua = JSON.stringify(l), c.textureURIClip = o.textureURI, c.textureURI = i, c.tileSize_x = n.width, c.tileSize_y = n.height, c.seamColor = o.seamColor, c.seamWidth = o.seamWidth;
        var s = new Map;
        s.set(t, c), r.transManager.commit(a._mixPaintPluginHelper.getCustomizedModelRequest(e, s)), r.signalContextualtoolRefresh.dispatch({

            forceUpdate: !0
        })
}))
}))]
}
}
}
}, {

key: "_addClipMaterialItemsV2",
value: function(e, t, n, i) {

    var o, a = this,
    r = _.HSApp.App.getApp(),
    s = r.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialImage);
    if (o = u.HSCore.Util.PaintMaterial.isMixPaintMaterial(n) ? n.mixpaint.polygons[0].material : n.getMaterialData(), i  &&  i.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_TilesWithClip)  &&  !_.HSApp.PaintPluginHelper.Util.MixPaintUtil.needConvertPattern(i)) {

        o.textureURIDefault  ||  (o.textureURIDefault = o.defaultTextureURI);
        var l, c = o.clone();
        u.HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(o) ? l = u.HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(o) : void 0  ! ==   o.tileSize_x ? l = {

            type: this.PluginModeEnum.EditSize,
            seekId: o.seekId,
            tileSize_x: i.tileSize_x,
            tileSize_y: i.tileSize_y,
            textureURIDefault: i.images[0],
            clip: {

                x: 0,
                y: 0,
                width: o.tileSize_x,
                height: o.tileSize_y
            }
    } : c.userDefined  &&  c.userDefined[w]  &&  (l = JSON.parse(c.userDefined[w]));
return {

    id: "tileEditor",
    parentId: "face-style-setting-base",
    disableClose: !1,
    label: ResourceManager.getString("plugin_right_propertybar_custom_tile"),
    resetItem: {

        text: ResourceManager.getString("plugin_scalecontent_recover"),
        onResetClick: function() {

            var n;
            if (u.HSCore.Util.PaintMaterial.isCustomizedTilesMaterial(o)) {

                var d = u.HSCore.Util.PaintMaterial.parseCustomizedTilePaintData(o);
                n = {

                    x: 0,
                    y: 0,
                    width: d.tileSize_x,
                    height: d.tileSize_y
                }
        } else n = {

        x: 0,
        y: 0,
        width: i.tileSize_x,
        height: i.tileSize_y
    };
ResourceManager.load(c.textureURIDefault, _.HSApp.Io.Load.LoadTypeEnum.TextureImage, {
}).then((function(i) {

l.clip = n;
var o = n.width / l.tileSize_x,
u = n.height / l.tileSize_y;
c.tileSize_x = n.width, c.tileSize_y = n.height;
var d = _.HSApp.Util.Url.addParam(c.textureURIDefault.replace("s3.cn-north-1.amazonaws.com.cn", "oss-cn-beijing.aliyuncs.com"), "x-oss-process", "image/crop, w_".concat(Math.round(i.width * o), ", h_").concat(Math.round(i.height * u))),
p = c.tileSize_x / c.tileSize_y;
s.getMaterialUrlWithSeamFiller(d, c.seamWidth, c.seamColor, p).then((function(n) {

    c.userDefined  ||  (c.userDefined = {
    }), c.userDefined[w] = JSON.stringify(l), c.paintData.pinhua = JSON.stringify(l), c.textureURIClip = c.textureURI, c.textureURI = n;
var i = new Map;
i.set(t, c), r.transManager.commit(a._mixPaintPluginHelper.getCustomizedModelRequest(e, i)), r.signalContextualtoolRefresh.dispatch({

    forceUpdate: !0
})
}))
}))
}
},
items: [r.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedTiles).renderPropertybarItem(o, l, 0, (function(n) {

        l.clip = n;
        var i = o.tileSize_x / o.tileSize_y;
        s.getMaterialUrlWithSeamFiller(o.textureURIDefault, o.seamWidth, o.seamColor, i).then((function(i) {

            c.userDefined  ||  (c.userDefined = {
            }), c.userDefined[w] = JSON.stringify(l), c.paintData.pinhua = JSON.stringify(l), c.textureURIClip = o.textureURI, c.textureURI = i, c.tileSize_x = n.width, c.tileSize_y = n.height, c.seamColor = o.seamColor, c.seamWidth = o.seamWidth;
        var s = new Map;
        s.set(t, c), r.transManager.commit(a._mixPaintPluginHelper.getCustomizedModelRequest(e, s)), r.signalContextualtoolRefresh.dispatch({

            forceUpdate: !0
        })
}))
}))]
}
}
}
}, {

key: "onPopulatePropertyBar",
value: function(e) {

    var t, n = this.getPropertyItemsV2();
    (t = e.data).push.apply(t, (0, o.default)(n))
}
}, {

key: "_addClipMaterialItem",
value: function(e, t, n) {

    var i = app.materialManager.getMetaData(seekId),
    o = this._addClipMaterialItems(t, self.faceId, e, i);
    o  &&  n.push(o)
}
}, {

key: "getPropertyItemsV2",
value: function() {

    var e = [],
    t = this._faceMeshHandler.getSelectedMeshNames();
    if (!t.length) return e;
    var n = _.HSApp.App.getApp(),
    i = this._faceMeshHandler.entity;
    this.faceId = t[0];
    var a = t.length > 1;
    this.hasFaceMaterial = i.hasFaceMaterial(this.faceId);
    var r = a ? void 0 : this.hasFaceMaterial ? i.getFaceMaterial(this.faceId) : i.createFaceMaterial(this.faceId);
    e.push({

        id: "parameter-setting-first-level",
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        disableShow: !0
    }, {

    id: "face-material-style-setting",
    label: ResourceManager.getString("plugin_propertybar_style_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [{
        }],
order: 10
}, {

id: "face-style-setting-base",
parentId: "face-material-style-setting",
label: ResourceManager.getString("plugin_propertybar_base_property_style"),
type: HSFPConstants.PropertyBarType.SecondLevelNode,
items: [],
order: 10
});
var s = {

    material: this._getBlendColorProps(i, t, r)
},
l = {

    entity: i,
    material: r,
    faceType: this.faceId,
    secondNodeId: "face-style-setting-base",
    propertyParam: s
};
if (r) {

    var c = this._mixPaintPluginHelper.getRealMaterialSeekId(r);
    n.materialManager.getMetaData(c)  ||  ["customized", "generated"].includes(c) ? (s.seam = this._getSeamProps(i, r), s.picture = this._getPictureProps(i, r), s.pavingOption = this._getPavingOptionProps(i, r), s.scale = this._getScaleCardProps(i, r), s.isShowUnitStyle = this.hasFaceMaterial) : n.catalogManager.getProductBySeekId(c).then((function(e) {

        n.materialManager.setMetaData(e), n.signalContextualtoolRefresh.dispatch({

            forceUpdate: !0
        }), n.signalPropertyBarRefresh.dispatch()
}))
}
var u, d = this._mixPaintPluginHelper.getFaceMaterialPropertyBarItems(l);
return d.length > 0  &&  e.push.apply(e, (0, o.default)(d)), this._faceMeshHandler.isSingleGroupSelected ? u = this._getUngroupBtnV2() : !a  &&  this._faceMeshHandler.isSelectedContainsFace ? u = this._getApplyFaceBtnV2() : !a  &&  this._faceMeshHandler.isSelectedContainsMolding(t)  &&  (u = this._getApplyMoldingBtnV2()), u  &&  e.push(u), e
}
}, {

key: "_getSeamProps",
value: function(e, t) {

    var n = this,
    i = _.HSApp.App.getApp(),
    o = i.transManager,
    a = {

        entity: e,
        faceIds: n.faceId  &&  [n.faceId]
    },
r = n.hasFaceMaterial  &&  t.mixpaint.mixPave.getUniqueRegion();
return {

    onReplaceClick: function() {

        n._faceMeshHandler.isCmdActive  ||  n.cmdMgr.cancel(), n.catalogPlugin.openIndependentPanel({

            types: [HSCatalog.CategoryTypeEnum.SC_Seam_Filler]
        })
},
onWidthValueChange: function(t) {

    if (n.hasFaceMaterial) {

        var s = {

            width: t.detail.value
        },
    l = o.createRequest(HSFPConstants.RequestType.ChangePolygonSeam, [r, s, a]);
    o.commit(l), i.signalPropertyBarRefresh.dispatch()
} else n._mixPaintPluginHelper.getSeamDataAsync(e, [n.faceId], {

width: 1e3 * t.detail.value
}).then((function(t) {

i.transManager.commit(n._mixPaintPluginHelper.getCustomizedModelRequest(e, t)), i.signalPropertyBarRefresh.dispatch()
}))
}
}
}
}, {

key: "_getPictureProps",
value: function(e, t) {

    var n = this,
    i = _.HSApp.App.getApp(),
    o = i.transManager,
    a = {

        entity: e,
        faceIds: n.faceId  &&  [n.faceId]
    },
r = n.hasFaceMaterial  &&  t.mixpaint.mixPave.getUniqueRegion(),
s = function(t) {

    var a = n.hasFaceMaterial ? o.createRequest(HSFPConstants.RequestType.EditPicture, t) : n._mixPaintPluginHelper.getCustomizedModelRequest(e, t);
    a  &&  (i.transManager.commit(a), i.signalPropertyBarRefresh.dispatch())
};
return {

    lockImageScaleRatio: n.lockImageScaleRatio,
    onFitClick: function(t) {

        var i = n.hasFaceMaterial ? [r, {

                fit: t.target.checked
            }, a] : n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

        fit: t.target.checked
    });
s(i)
},
onWidthValueChange: function(i) {

    var o;
    if (n.hasFaceMaterial) o = [r, {

            width: i.detail.value,
            lockRatio: n.lockImageScaleRatio
        }, a];
else {

    var l = n._mixPaintPluginHelper.getPictureSize(t, {

        width: i.detail.value
    }, n.lockImageScaleRatio);
o = n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

    tileSize_x: l.width,
    tileSize_y: l.height
})
}
s(o)
},
onHeightValueChange: function(i) {

    var o;
    if (n.hasFaceMaterial) o = [r, {

            height: i.detail.value,
            lockRatio: n.lockImageScaleRatio
        }, a];
else {

    var l = n._mixPaintPluginHelper.getPictureSize(t, {

        height: i.detail.value
    }, n.lockImageScaleRatio);
o = n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

    tileSize_x: l.width,
    tileSize_y: l.height
})
}
s(o)
},
onLockClick: function() {

    n.lockImageScaleRatio = !n.lockImageScaleRatio, i.signalPropertyBarRefresh.dispatch()
},
onFlipChange: function(i) {

    var o;
    if (n.hasFaceMaterial) {

        o = [r, i ? {

                clickFlipY: !0
            } : {

            clickFlipX: !0
        }, a]
} else {

var l = i ? {

    flipY: !t.flipY
} : {

flipX: !t.flipX
};
o = n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], l)
}
s(o)
}
}
}
}, {

key: "_getPavingOptionProps",
value: function(e, t) {

    var n = this,
    i = _.HSApp.App.getApp(),
    o = i.transManager,
    a = {

        entity: e,
        faceIds: n.faceId  &&  [n.faceId]
    },
r = n.hasFaceMaterial  &&  t.mixpaint.mixPave.getUniqueRegion(),
s = function(t) {

    var a = n.hasFaceMaterial ? o.createRequest(HSFPConstants.RequestType.EditPavingOption, t) : n._mixPaintPluginHelper.getCustomizedModelRequest(e, t);
    a  &&  (i.transManager.commit(a), i.signalPropertyBarRefresh.dispatch())
};
return {

    onResetClick: function() {

        var t = n.hasFaceMaterial ? [r, {

                reset: !0
            }, a] : n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

        rotation: 0,
        offsetX: 0,
        offsetY: 0
    });
s(t)
},
onAlignmentChange: function(t) {

    var i = n.hasFaceMaterial ? [r, {

            alignType: t
        }, a] : n._mixPaintPluginHelper.getAlignData(e, [n.faceId], t);
s(i)
},
onRotationChange: function(t) {

    var i = t.detail.value,
    o = n.hasFaceMaterial ? [r, {

            rotation: i
        }, a] : n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

    rotation: i
});
s(o)
},
onOffsetXChange: function(t) {

    var i = t.detail.value,
    o = n.hasFaceMaterial ? [r, {

            sliderOffsetX: i
        }, a] : n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

    offsetX: -i
});
s(o)
},
onOffsetYChange: function(t) {

    var i = t.detail.value,
    o = n.hasFaceMaterial ? [r, {

            sliderOffsetY: i
        }, a] : n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

    offsetY: i
});
s(o)
}
}
}
}, {

key: "_getBlendColorProps",
value: function(e, t, n) {

    var i = this,
    o = {

        entity: e,
        faceIds: t
    },
a = i.hasFaceMaterial  &&  n.mixpaint.mixPave.getUniqueRegion(),
r = _.HSApp.App.getApp(),
s = r.transManager,
l = function(t) {

    var n;
    n = i.hasFaceMaterial ? s.createRequest(HSFPConstants.RequestType.ChangeMaterialColorMode, [a, t, o]) : i._mixPaintPluginHelper.getCustomizedModelRequest(e, i._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [i.faceId], t)), r.transManager.commit(n), r.signalPropertyBarRefresh.dispatch()
};
return {

    blendRadioOnCheck: function(e) {

        var t = _.HSApp.Util.ColorModeUtil.getColorModeCheckBoxValue(e);
        l({

            colorMode: t
        })
},
wallpaperOnClick: function() {

    i._openReplacePanel(t)
},
colorModeOnClick: function() {

    var e = u.HSCore.Material.ColorModeEnum.blend;
    i.hasFaceMaterial ? e = new u.HSPaveSDK.RegionDecorator(a).getDefaultMaterial().isUseBlendOfMaterial() ? u.HSCore.Material.ColorModeEnum.texture : u.HSCore.Material.ColorModeEnum.blend : e = u.HSCore.Material.Util.isUseBlendOfMaterial(n) ? u.HSCore.Material.ColorModeEnum.texture : u.HSCore.Material.ColorModeEnum.blend;
    l({

        colorMode: e
    })
},
colorOnValueChange: function(e) {

    l({

        colorMode: u.HSCore.Material.ColorModeEnum.blend,
        blendColor: e
    })
}
}
}
}, {

key: "_getScaleCardProps",
value: function(e, t) {

    var n = this,
    i = _.HSApp.App.getApp(),
    o = i.transManager,
    a = {

        entity: e,
        faceIds: n.faceId  &&  [n.faceId]
    },
r = n.hasFaceMaterial  &&  t.mixpaint.mixPave.getUniqueRegion(),
s = function(e) {

    var t;
    (t = n.hasFaceMaterial ? o.createRequest(HSFPConstants.RequestType.EditScale, e) : o.createRequest(HSFPConstants.RequestType.ApplyCustomizedModelMaterial, e))  &&  (o.commit(t), i.signalPropertyBarRefresh.dispatch())
};
return {

    lockTextureScale: n.lockTextureScale,
    onScaleXChanged: function(i) {

        var o;
        if (n.hasFaceMaterial) o = [r, {

                scaleX: i.detail.value,
                lockRatio: n.lockTextureScale
            }, a];
    else {

        var l = (new u.HSPaveSDK.Material).setFrom({

            scaleX: t.tileSize_x / t.initTileSize_x,
            scaleY: t.tileSize_y / t.initTileSize_y
        });
    u.HSPaveSDK.MaterialApi.editScale(l, {

        lockRatio: n.lockTextureScale,
        scaleX: i.detail.value
    });
var c = n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

    tileSize_x: t.initTileSize_x * l.scaleX,
    tileSize_y: t.initTileSize_y * l.scaleY
});
o = [e, c]
}
s(o)
},
onScaleYChanged: function(i) {

    var o;
    if (n.hasFaceMaterial) o = [r, {

            scaleY: i.detail.value,
            lockRatio: n.lockTextureScale
        }, a];
else {

    var l = (new u.HSPaveSDK.Material).setFrom({

        scaleX: t.tileSize_x / t.initTileSize_x,
        scaleY: t.tileSize_y / t.initTileSize_y
    });
u.HSPaveSDK.MaterialApi.editScale(l, {

    lockRatio: n.lockTextureScale,
    scaleY: i.detail.value
});
var c = n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

    tileSize_x: t.initTileSize_x * l.scaleX,
    tileSize_y: t.initTileSize_y * l.scaleY
});
o = [e, c]
}
s(o)
},
onLockClick: function() {

    n.lockTextureScale = !n.lockTextureScale, i.signalPropertyBarRefresh.dispatch()
},
onReset: function() {

    var i;
    if (n.hasFaceMaterial) i = [r, {

            reset: !0
        }, a];
else {

    var o = n._mixPaintPluginHelper.getEntityMaterialUpdateData(e, [n.faceId], {

        tileSize_x: t.initTileSize_x,
        tileSize_y: t.initTileSize_y
    });
i = [e, o]
}
s(i)
}
}
}
}, {

key: "_getApplyMoldingBtn",
value: function() {

    var e = this;
    return {

        id: "applyToAllMoldingsButton",
        type: PropertyBarControlTypeEnum.linkButton,
        order: 120,
        data: {

            className: "applyBtn apply-all-btn applyToAllMoldingsButton",
            text: ResourceManager.getString("plugin_facematerial_applyToAllMoldings"),
            onclick: function() {

                return e._faceMeshHandler.applySelectedToAllMoldings()
            }
    }
}
}
}, {

key: "_getApplyMoldingBtnV2",
value: function() {

    var e = this;
    return {

        id: "applyToAllMoldingsButton",
        parentId: "face-material-style-setting",
        type: HSFPConstants.PropertyBarType.Button,
        order: 120,
        data: {

            text: ResourceManager.getString("plugin_facematerial_applyToAllMoldings"),
            onClick: function() {

                return e._faceMeshHandler.applySelectedToAllMoldings()
            }
    }
}
}
}, {

key: "_getApplyFaceBtn",
value: function() {

    var e = this;
    return {

        id: "applyToAllFacesButton",
        type: PropertyBarControlTypeEnum.linkButton,
        order: 110,
        data: {

            className: "applyBtn apply-all-btn applyToAllFacesButton",
            text: ResourceManager.getString("plugin_facematerial_applyAll"),
            onclick: function() {

                return e._faceMeshHandler.applySelectedToAll()
            }
    }
}
}
}, {

key: "_getApplyFaceBtnV2",
value: function() {

    var e = this;
    return {

        id: "applyToAllFacesButton",
        parentId: "face-material-style-setting",
        type: HSFPConstants.PropertyBarType.Button,
        order: 110,
        data: {

            text: ResourceManager.getString("plugin_facematerial_applyAll"),
            onClick: function() {

                return e._faceMeshHandler.applySelectedToAll()
            }
    }
}
}
}, {

key: "_getUngroupBtn",
value: function() {

    var e = this;
    return {

        id: "ungroupButton",
        type: PropertyBarControlTypeEnum.linkButton,
        order: 110,
        data: {

            className: "applyBtn apply-all-btn applyToAllFacesButton",
            text: ResourceManager.getString("customized_model_facematerial_edit_group"),
            onclick: function() {

                return e._faceMeshHandler.unGroup()
            }
    }
}
}
}, {

key: "_getUngroupBtnV2",
value: function() {

    var e = this;
    return {

        id: "ungroupButton",
        parentId: "face-material-style-setting",
        type: HSFPConstants.PropertyBarType.Button,
        order: 110,
        data: {

            text: ResourceManager.getString("customized_model_facematerial_edit_group"),
            onClick: function() {

                return e._faceMeshHandler.unGroup()
            }
    }
}
}
}])
}();
_.HSApp.Plugin.registerPlugin(x + ".Plugin", T)
}
