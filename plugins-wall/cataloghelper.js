/**
 * Module: CatalogHelper
 * Original ID: 583115
 * Exports: CatalogHelper
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CatalogHelper = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(674479),
l = n(635589),
s = n(518193);
t.CatalogHelper = function() {

    return (0, o.default)((function e(t) {

        var n = this;
        (0, a.default)(this, e), this.handler = t, this.app = void 0, this.catalogPlugin = void 0, this._isPreviewMaterial = !1, this.PaintCmdMessageEnum = void 0, this.PatternUtil = void 0, this.MixPaintUtil = void 0, this.dispose = function() {

            n.catalogPlugin.signalItemMouseOver.unlisten(n._onMaterialMouseEntered), n.catalogPlugin.signalItemMouseOut.unlisten(n._onMaterialMouseLeaved), n.catalogPlugin.signalItemClicked.unlisten(n._onCatalogItemClick)
        }, this._onMaterialMouseEntered = function(e) {

        var t = n.handler,
        i = t.isEditMaterial,
        a = t.entity;
        if (i  &&  a  &&  (!e.data  ||  !(n.PatternUtil.getPatternTypeFromMaterial(e.data)  ||  "ParamPaintTemplate"   == =  e.data.productType  ||  e.data.contentType  &&  e.data.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.KitchenCeiling)  &&  !n._isCeiling(a)))) {

            var o = n.app.getActive3DView();
            if (o) {

                var r = l.HSCore.Util.Entity.isStructureBody(a) ? a.faceList : [a];
                n._isPreviewMaterial = !0, r.forEach((function(t) {

                    var i = o.displayList[t.ID];
                    i  &&  i.startPreviewMaterial  &&  i.startPreviewMaterial(e.data, (function() {

                        return n._isPreviewMaterial
                    }))
            }))
    }
}
}, this._onMaterialMouseLeaved = function() {

var e = n.handler,
t = e.isEditMaterial,
i = e.entity;
if (t  &&  i) {

    var a = n.app.getActive3DView();
    if (a) {

        var o = l.HSCore.Util.Entity.isStructureBody(i) ? i.faceList : [i];
        n._isPreviewMaterial = !1, o.forEach((function(e) {

            var t = a.displayList[e.ID];
            t  &&  t.stopPreviewMaterial  &&  t.stopPreviewMaterial()
        }))
}
}
}, this._isCeiling = function(e) {

if (!(e instanceof l.HSCore.Model.Face)) return !1;
var t = e.getUniqueParent();
return !!(t  &&  t instanceof l.HSCore.Model.Slab)  &&  t.getFaceType(e)   == =  l.HSCore.Model.WallFaceType.bottom
}, this.notNeedEnvironment = function() {

return [HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform].includes(n.app.activeEnvironmentId)
}, this._onCatalogItemClick = function(e) {

var t = n.app;
if (!n.notNeedEnvironment()) {

    var i = n.handler,
    a = i.entity,
    o = i.cmdMgr,
    c = i.contextualToolsPlugin,
    u = i.faceType,
    d = i.signalTextureLoadSuccess,
    p = i.catalogPlugin;
    if (!(a instanceof l.HSCore.Model.NCustomizedParametricRoof  ||  a instanceof s.HSApp.ExtraordinarySketch2d.InteractiveModel)) {

        var g = e.data;
        if (g  &&  g.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.CustomizedTiles)  &&  g.templateData  &&  n.handler.isEditMaterial) LiveHint.show(ResourceManager.getString("liveHint_not_pinhua"), 2e3, void 0, {

            canclose: !1
        });
    else if (g  &&  g.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.MixPaintPlan)) n._onClickMixPaintPlan(g);
    else {

        var h = l.HSCore.Material.Manager.instance();
        if (h.getMetaData(g.seekId)  ||  h.setMetaData(g), !(g.productType  ! ==   l.HSCatalog.ProductTypeEnum.Material  &&  g.productType  ! ==   l.HSCatalog.ProductTypeEnum.ParamPaintTemplate  ||  a  &&  a.instanceOf(l.HSConstants.ModelClass.NgBeam)  ||  a  &&  a.instanceOf(l.HSConstants.ModelClass.NgObstacle)  ||  a  &&  a.contentType  &&  a.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.ext_Wainscot))  &&  "contentmaterialreplace"  ! ==   t.activeEnvironmentId  &&  t.activeEnvironmentId  ! ==   HSFPConstants.Environment.MixPaint  &&  (0   == =  t.appSettings.svgColorModel  ||  (t.switchTo3DView(), t.getActive3DView())))
        if (o.current  &&  [HSFPConstants.CommandType.ChangeMoldingTexture, HSFPConstants.CommandType.ChangeFaceMoldingTexture, HSFPConstants.CommandType.ApplyNCustomizedModelMoldingMaterial].includes(o.current.type)) t.signalContextualtoolRefresh.dispatch(), o.complete();
        else {

            if (g.contentType.isTypeOf(l.HSCatalog.ContentTypeEnum.ext_all_seamfiller)) return void(n.handler.isEditSeamMaterial  &&  n.handler.onSeamParamsChanged({

                metaData: g
            }));
        if (!n.handler.isEditMaterial) t.selectionManager.selected().forEach((function(e) {

            e instanceof l.HSCore.Model.Face  &&  t.selectionManager.unselect(e)
        }));
    if (l.HSCore.Util.Entity.isStructureBody(a)) {

        var f = a.faceList;
        a instanceof l.HSCore.Model.NCustomizedStructure  &&  (f = f.filter((function(e) {

            return ![l.HSCore.Model.StructureFaceType.top, l.HSCore.Model.StructureFaceType.bottom].includes(a.getFaceType(e))
        })));
    var m = o.createCommand(HSFPConstants.CommandType.MixPaint.ReplaceFacesMaterial, [f]);
    return o.execute(m), o.receive(HSFPConstants.CommandMessage.Content, g), void o.complete(m)
}
if (n.MixPaintUtil.needConvertPattern(g)) {

    var v = {

        materialMeta: g
    };
n.handler.isEditMaterial  &&  (v.entity = a, v.faceType = u, v.isEditMaterial = n.handler.isEditMaterial), (0, r.executeCmd)(o, HSFPConstants.CommandType.MixPaint.MixDecoration, v), n.handler.isEditMaterial ? o.receive("click", v) : o.receive("dragStart", {

    event: e,
    icon: g.iconSmallURI
})
} else n.handler.isEditMaterial ? ((0, r.executeCmd)(o, HSFPConstants.CommandType.EditMaterial, a, u, c, d), o.receive(n.PaintCmdMessageEnum.material, g), o.complete()) : (0, r.executeCmd)(o, HSFPConstants.CommandType.Decoration, g, p);
n._isCeiling(a)  &&  n.handler.updateCeilingMaterialMeta()
}
}
}
}
}, this.app = t.app, this.catalogPlugin = t.catalogPlugin, this.catalogPlugin.signalItemMouseOver.listen(this._onMaterialMouseEntered), this.catalogPlugin.signalItemMouseOut.listen(this._onMaterialMouseLeaved), this.catalogPlugin.signalItemClicked.listen(this._onCatalogItemClick), this.PaintCmdMessageEnum = s.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum, this.PatternUtil = s.HSApp.PaintPluginHelper.Util.PatternUtil, this.MixPaintUtil = s.HSApp.PaintPluginHelper.Util.MixPaintUtil
}), [{

    key: "_onClickMixPaintPlan",
    value: function(e) {

        var t = s.HSApp.App.getApp().cmdManager,
        n = t.createCommand(HSFPConstants.CommandType.MixPaint.ApplyMixPaintPlanToFaces, [e]);
        t.execute(n)
    }
}])
}()
}
