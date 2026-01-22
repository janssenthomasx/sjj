/**
 * Module: MouseStateEnum
 * Original ID: 10448
 * Exports: WallStyleHandler, MouseStateEnum
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallStyleHandler = t.MouseStateEnum = void 0;
var a = i(n(999944)),
o = i(n(684190)),
r = n(476056),
l = n(990225),
s = n(674479),
c = n(635589),
u = "mixpaint",
d = t.MouseStateEnum = function(e) {

    return e[e.Disabled = 0] = "Disabled",
    e[e.Paint = 1] = "Paint",
    e[e.Ceiling = 2] = "Ceiling",
    e
}({
});
t.WallStyleHandler = (0, a.default)((function e(t, n) {

    var i = this;
    (0, o.default)(this, e), this.app = void 0, this.cmdMgr = void 0, this.selectionMgr = void 0, this.catalogPlugin = void 0, this.wallMoldingPlugin = void 0, this.entity = void 0, this._signalHook = new c.HSCore.Util.SignalHook(this), this._editingEntityViewObjects = [], this.PaintService = void 0, this.PaintTypeEnum = void 0, this.dispose = function() {

        i._signalHook.unlisten(i._onDesignOpened), i.selectionMgr.signalSelectionChanged.unlisten(i._onSelectionChanged), i.catalogPlugin.signalItemClicked.unlisten(i._onCatalogItemClick), i.cmdMgr.signalCommandStarted.unlisten(i._beginShowCommandDisplay), i.cmdMgr.signalCommandResumed.unlisten(i._beginShowCommandDisplay), i.cmdMgr.signalCommandSuspending.unlisten(i._endShowCommandDisplay), i.cmdMgr.signalCommandTerminating.unlisten(i._endShowCommandDisplay)
    }, this._onDesignOpened = function() {

    i._migratePaintData()
}, this.updateCursor = function(e) {

var t = i.app.getActive3DView();
t  &&  t.context.cursorStatus.setCurrentStatus(e)
}, this._beginShowCommandDisplay = function(e) {

var t = e.data.cmd;
if (t  &&  t.showGizmo  &&  (0, s.isThisPluginInCmd)(t)) {

    var n = HSFPConstants.CommandType;
    t.onMouseStateChanged(i._onMouseStateChanged);
    var a = [n.MixPaint.CopyMaterialToFaces, n.MixPaint.PickMaterialToFaces, n.MixPaint.ApplyMixPaintPlanToFaces, n.MixPaint.MixDecoration, n.CustomizedFeatureModel.CustomizedFeatureModelMake, n.NCustomizedFeatureModel.CmdNCustomizedFeatureModelMake, n.CmdCopyMolding];
    (t instanceof r.CmdDecoration  ||  t instanceof l.CmdAddCatalogMolding  ||  a.includes(t.type))  &&  (t.onDrawOutline(i._onDrawOutline), t.onHideOutline(i._onHideOutline))
}
}, this._endShowCommandDisplay = function(e) {

var t = e.data.cmd;
(0, s.isThisPluginInCmd)(t)  &&  i.updateCursor(HSApp.View.CursorEnum.default)
}, this._onCatalogItemClick = function(e) {

var t = e.data;
if (!(t.productType  ! ==   c.HSCatalog.ProductTypeEnum.Material  &&  t.productType  ! ==   c.HSCatalog.ProductTypeEnum.Profile  &&  t.productType  ! ==   c.HSCatalog.ProductTypeEnum.ParamPaintTemplate  ||  i.entity  &&  i.entity.instanceOf(c.HSConstants.ModelClass.NgBeam)  ||  i.entity  &&  i.entity.instanceOf(c.HSConstants.ModelClass.NgObstacle)  ||  i.entity  &&  i.entity.contentType  &&  i.entity.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.ext_Wainscot))  &&  "contentmaterialreplace"  ! ==   i.app.activeEnvironmentId  &&  i.app.getActive3DView()) {

    var n, a, o, r = HSApp.Util.EventTrack.instance(),
    l = !!HSApp.Util.NCustomizedFeatureModel.isNCustomizedEnv()  &&  HSApp.App.getApp().activeEnvironment.getEditViewModel()   == =  HSFPConstants.EditViewModels.EDIT_VIEW_MODEL_SECTION;
    if (t.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.Baseboard)  ||  t.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.Decoline))(null  ! ==   (n = t.userFreeData)  &&  void 0  ! ==   n  &&  n.materialMeta ? HSApp.App.getApp().catalogManager.getProductBySeekId(t.userFreeData.materialMeta.seekId) : i.wallMoldingPlugin.getDefaultBaseboardMaterial()).then((function(e) {

        var n = {

            profile: t,
            material: e
        },
    a = c.HSCore.Model.MoldingTypeEnum.Baseboard,
    o = t.iconImg;
    r.track(HSApp.Util.EventGroupEnum.Catalog, "add_molding_event", {

        IF_env: i.app.activeEnvironmentId,
        sMoldingType: a
    }), l ? (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.NCustomizedFeatureModel.CmdSectionAddCatalogMolding, n, a, o) : (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.AddCatalogMolding, n, a, o)
}));
else if (t.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.Cornice))(null  ! ==   (a = t.userFreeData)  &&  void 0  ! ==   a  &&  a.materialMeta ? HSApp.App.getApp().catalogManager.getProductBySeekId(t.userFreeData.materialMeta.seekId) : i.wallMoldingPlugin.getDefaultCorniceMaterial()).then((function(e) {

    var n = {

        profile: t,
        material: e
    },
a = c.HSCore.Model.MoldingTypeEnum.Cornice,
o = t.iconImg;
r.track(HSApp.Util.EventGroupEnum.Catalog, "add_molding_event", {

    IF_env: i.app.activeEnvironmentId,
    sMoldingType: a
}), l ? (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.NCustomizedFeatureModel.CmdSectionAddCatalogMolding, n, a, o) : (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.AddCatalogMolding, n, a, o)
}));
else if (t.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.Mitre))(null  ! ==   (o = t.userFreeData)  &&  void 0  ! ==   o  &&  o.materialMeta ? HSApp.App.getApp().catalogManager.getProductBySeekId(t.userFreeData.materialMeta.seekId) : i.wallMoldingPlugin.getDefaultMitreMaterial()).then((function(e) {

    var n = {

        profile: t,
        material: e
    },
a = c.HSCore.Model.MoldingTypeEnum.Mitre;
r.track(HSApp.Util.EventGroupEnum.Catalog, "add_molding_event", {

    IF_env: i.app.activeEnvironmentId,
    sMoldingType: a
}), i.app.environmentManager.isWallCeilingPlatformEnv() ? l ? (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.NCustomizedFeatureModel.CmdSectionAddCatalogMolding, n, a, t.iconImg) : (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.AddCatalogMolding, n, a, t.iconImg) : (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.AddMitreMolding, n, a, t.iconImg)
}));
else t.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.WaistlineTiles)  &&  i.wallMoldingPlugin.getDefaultWallBoardWaistLineMaterial().then((function(e) {

    var n = {

        profile: t,
        material: e
    },
a = c.HSCore.Model.MoldingTypeEnum.WallBoardWaistLine,
o = t.iconImg;
r.track(HSApp.Util.EventGroupEnum.Catalog, "add_molding_event", {

    IF_env: i.app.activeEnvironmentId,
    sMoldingType: a
}), l ? (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.NCustomizedFeatureModel.CmdSectionAddCatalogMolding, n, a, o) : (0, s.executeCmd)(i.cmdMgr, HSFPConstants.CommandType.AddCatalogMolding, n, a, o)
})).catch((function() {
}))
}
}, this._onSelectionChanged = function() {

i.entity = void 0;
var e = i.selectionMgr.selected(!1);
if (1   == =  e.length) {

    var t = e[0].entity;
    (t instanceof c.HSCore.Model.Obstacle  ||  t instanceof c.HSCore.Model.Beam  ||  t instanceof c.HSCore.Model.Face  ||  t  &&  t.contentType  &&  t.contentType.isTypeOf(c.HSCatalog.ContentTypeEnum.ext_Wainscot))  &&  (i.entity = t)
}
}, this._onMouseStateChanged = function(e) {

var t = HSApp.View.CursorEnum.paintdisabled;
switch (e) {

    case d.Disabled:
    t = HSApp.View.CursorEnum.paintdisabled;
    break;
    case d.Paint:
    t = HSApp.View.CursorEnum.wallpaint;
    break;
    case d.Ceiling:
    t = HSApp.View.CursorEnum.ceilingpaint
}
i.updateCursor(t)
}, this._onDrawOutline = function(e, t) {

i._onHideOutline();
var n = i.app.getActive3DView();
n  &&  e.forEach((function(e) {

    var a = n.displayList[e.ID];
    a  &&  (a.drawOutline(t), i._editingEntityViewObjects.push(a))
}))
}, this._onHideOutline = function() {

i._editingEntityViewObjects.forEach((function(e) {

    return e.hideOutline()
})), i._editingEntityViewObjects = []
}, this._migratePaintData = function() {

i.app.floorplan.forEachMaterial((function(e, t) {

    var n = this;
    if (!e.paintData) {

        var i = "hsw.plugin.walldecoration.wallstylehandler._migratePaintData: ".concat(e.constructor.name, " ").concat(e.id, "'s paintData is undefined");
        return log.error(i, "Material.Error"), void HSApp.App.getApp().errorLogger.push("Migrate Paint Data Error", {

            errorStack: new Error(i),
            description: i,
            errorInfo: {

                info: i,
                path: {

                    file: "homestyler-tools-web/web/plugin/walldecoration/wallstylehandler.ts",
                    functionName: "_migratePaintData()"
                }
        }
})
}
var a = e.paintData[u];
if (a) {

    var o = a;
    if (c.HSCore.Util.Version.isEarlierThan(a.meta.version, "0.2")  &&  this.PaintTypeEnum.mix   == =  a.meta.type) {

        var r = this.PaintService.getPaintBoundingSize(t),
        l = a.data.paints,
        s = o.data.paints = [];
        s.push({

            material: a.data.backgroundMaterial.clone(),
            path: [{

                    x: 0,
                    y: 0
                }, {

                x: r.width,
                y: 0
            }, {

            x: r.width,
            y: r.height
        }, {

        x: 0,
        y: r.height
    }]
}), l  &&  l.forEach((function(e) {

if (e.pos) {

    var t = e.pos.topOffset,
    n = e.pos.leftOffset,
    i = r.width - e.pos.rightOffset,
    a = r.height - e.pos.bottomOffset;
    s.push({

        material: e.material,
        path: [{

                x: n,
                y: t
            }, {

            x: i,
            y: t
        }, {

        x: i,
        y: a
    }, {

    x: n,
    y: a
}]
})
}
}))
}
if (c.HSCore.Util.Version.isEarlierThan(a.meta.version, "0.3")  &&  this.PaintTypeEnum.mix   == =  a.meta.type) {

    o.data.backgroundMaterial;
    c.HSCore.Material.Util.switchMaterialTextureURI(o.data.backgroundMaterial), o.data.paints.forEach((function(e) {

        c.HSCore.Material.Util.switchMaterialTextureURI(e.material)
    }))
}
if (c.HSCore.Util.Version.isEarlierThan(a.meta.version, "0.4")  &&  this.PaintTypeEnum.mix   == =  a.meta.type) {

    var d = o.data.backgroundMaterial;
    d.offsetX = 0, d.offsetY = 0, d.rotation = 0, o.data.paints.forEach((function(e) {

        var t = ClipperLib.Clipper.GetBounds([n.PaintService.preparePath(e.path)]),
        i = n.PaintService.getPavingPointFromMaterial(t, e.material);
        e.pavingOption = {

            type: c.HSCore.Model.PavingPointTypeEnum.Default,
            point: i,
            rotation: e.material.rotation  ||  0
        }, e.material.offsetX = 0, e.material.offsetY = 0, e.material.rotation = 0
}))
}
o.meta.version = "0.4", e.paintData[u] = o
}
}))
}, this.app = t.app, this.cmdMgr = this.app.cmdManager, this.selectionMgr = this.app.selectionManager, this.catalogPlugin = n[HSFPConstants.PluginType.Catalog], this.wallMoldingPlugin = n["hsw.plugin.WallMolding.Plugin"], this._signalHook.listen(this.app.signalDocumentOpened, this._onDesignOpened), this.selectionMgr.signalSelectionChanged.listen(this._onSelectionChanged), this.catalogPlugin.signalItemClicked.listen(this._onCatalogItemClick), this.cmdMgr.signalCommandStarted.listen(this._beginShowCommandDisplay), this.cmdMgr.signalCommandResumed.listen(this._beginShowCommandDisplay), this.cmdMgr.signalCommandSuspending.listen(this._endShowCommandDisplay), this.cmdMgr.signalCommandTerminating.listen(this._endShowCommandDisplay), this.PaintService = HSApp.PaintPluginHelper.Util.PaintService, this.PaintTypeEnum = HSApp.PaintPluginHelper.Enum.PaintTypeEnum
}))
}
