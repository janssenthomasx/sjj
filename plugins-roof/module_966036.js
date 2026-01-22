/**
 * Module: module_966036
 * Original ID: 966036
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589),
s = n(518193);
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "getThicknessOptions",
        value: function(e) {

            return [80, 120, 150, 200, 400].map((function(t) {

                var n = (t * e * .001).toFixed(2);
                return {

                    id: n,
                    title: n
                }
        }))
}
}, {

key: "getRoof",
value: function() {

    var e = s.HSApp.App.getApp();
    return e.activeEnvironmentId   == =  HSFPConstants.Environment.AddRoofEnv ? e.activeEnvironment.status.getRoof() : e.selectionManager.selected(!0).find((function(e) {

        return e instanceof i.HSCore.Model.NCustomizedParametricRoof
    }))
}
}, {

key: "getShowNameByNode",
value: function(e) {

    return "thickness"   == =  e.name ? ResourceManager.getString("plugin_right_propertybar_thickness") : "offset"   == =  e.name ? ResourceManager.getString("plugin_right_propertybar_offset") : "height"   == =  e.name ? ResourceManager.getString("plugin_right_propertybar_height") : e.friendlyName
}
}, {

key: "getEntityFaceMaterial",
value: function(e, t) {

    var n, a = i.HSCore.Material.Util.getEntityMaterial(e, t);
    return a  ||  (n = e.getFaceMaterialData(t), i.HSCore.Material.Material.create(n))
}
}, {

key: "getCatalogQuery",
value: function(e) {

    var t = "",
    n = "";
    if (e  &&  (n = e.categoryId, t = e.seekId), i.HSCore.Util.PaintMaterial.isMixPaintMaterial(e)) {

        var a = i.HSCore.Util.PaintMaterial.getPaintDataFromMixPaintEntity(e);
        a  &&  a.data  &&  a.data.backgroundMaterial.parent  &&  (n = a.data.backgroundMaterial.categoryId, t = a.data.backgroundMaterial.seekId)
    }
if (s.HSApp.Util.Material.isParamPaint(e)) {

    var r = i.HSCore.Util.PaintMaterial.getPaintDataFromMixPaintEntity(e),
    o = e.patterns[null  ==  r ? void 0 : r.data.paints[0].pattern],
    l = o  &&  o.metadata;
    l  &&  (n = l.categories[0], t = l.seekId)
}
return {

    seekId: t,
    categoryId: n
}
}
}])
}()
}
