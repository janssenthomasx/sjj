/**
 * Module: module_731930
 * Original ID: 731930
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isVip = s,
t.popVip = function() {

    if (s()) return;
    var e,
    t,
    n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
    n  &&  (null   == =  (e = (t = n).showMarketModal)  ||  void 0   == =  e  ||  e.call(t, "render", "stair-type-list"))
},
t.replaceMaterial = function(e, t, n) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
    s = HSApp.App.getApp();
    if (t.every((function(t) {

        return e.isFaceSupportPaintMaterialByMeshKey(t)  ||  e.isFaceSupportPaintMaterial(t)
    }))) return void HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getPatternDataAsync(e, t, n).then((function(t) {

    var n, r = new Map;
    if (t.forEach((function(e, t) {

        if (e instanceof o.HSCore.Material.Material) {

            var n = e.mixpaint;
            r.set(t, n)
        } else r.set(t, e)
})), e instanceof o.HSCore.Model.NCustomizedFeatureModel) {

var l = a ? null : s.transManager.startSession();
n = s.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, r]), s.transManager.commit(n, a), l  &&  l.commit()
} else n = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(e, t), s.transManager.commit(n, a);
i()
})).catch((function() {

i()
}));
var l = _.cloneDeep(n),
u = o.HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(l),
c = new Map;
if (t.forEach((function(t) {

    var a = u.clone();
    if (n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Wallwrap)) {

        var i = e,
        s = i.getFacePaths(t),
        l = i.getFaceProjectionPlane(t);
        if (l  &&  s  &&  s.length) {

            var d = o.HSCore.Util.Math.getPlaneProjectionMatrix(l, l.projectPoint(new THREE.Vector3)),
            p = o.HSCore.Util.Math.getBounds(s[0].map((function(e) {

                return new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(d)
            }))),
        f = (0, r.default)(p, 4),
        g = f[2],
        h = f[3];
        a.tileSize_x = g, a.tileSize_y = h
    }
}
c.set(t, a)
})), e instanceof o.HSCore.Model.NCustomizedModelMolding) {

var d,
p = (null   == =  (d = c.values())  ||  void 0   == =  d  ||  null   == =  (d = d.next())  ||  void 0   == =  d ? void 0 : d.value)  ||  {
},
f = s.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMoldingMaterial, [
    [e], p
]);
return s.transManager.commit(f, a),
void i()
}
if (e instanceof o.HSCore.Model.NCustomizedFeatureModel) {

    var g = s.transManager.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, c]);
    s.transManager.commit(g, a),
    i()
} else s.transManager.commit(HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getCustomizedModelRequest(e, c), a),
i()
},
t.stairLogger = function(e, t) {

    HSApp.App.getApp().userTrackLogger.push("hsw.property.stair.change", {

        description: "修改楼梯属性",
        activeSection: "StairStyleReplace",
        activeSectionName: "属性面板替换楼梯操作",
        clicksRatio: {

            id: e,
            name: t
        }
}, {
}),
HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Propertybar, "stair_property_change_".concat(e, "_event"))
};
var r = a(n(416996)),
o = n(635589);

function i() {

    var e,
    t,
    n,
    a = HSApp.App.getApp();
    null   == =  (e = a.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools))  ||  void 0   == =  e  ||  e.refresh(),
    null   == =  (t = a.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar))  ||  void 0   == =  t  ||  t.update(),
    null   == =  (n = a.pluginManager.getPlugin(HSFPConstants.PluginType.MaterialImage))  ||  void 0   == =  n  ||  n.resetMaterialUrlCache()
}

function s() {

    var e,
    t,
    n,
    a;
    return (null   == =  (e = adskUser)  ||  void 0   == =  e  ||  null   == =  (e = e.checkBenefit("stairModelUse"))  ||  void 0   == =  e ? void 0 : e.useful)  ||  [HSFPConstants.GlobalMemberType.Pro,
        HSFPConstants.GlobalMemberType.Master].includes(adskUser.memberInfo.memberType)  ||  !(null   == =  (t = adskUser)  ||  void 0   == =  t  ||  !t.isEnterprise  ||  null   == =  (n = adskUser)  ||  void 0   == =  n  ||  null   == =  (n = n.memberInfo)  ||  void 0   == =  n  ||  !n.validMember)  ||  (null   == =  (a = adskUser)  ||  void 0   == =  a ? void 0 : a.apartmentCustomizedUI)
}
}
