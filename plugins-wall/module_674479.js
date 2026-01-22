/**
 * Module: module_674479
 * Original ID: 674479
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.executeCmd = function(e, t, n, i, o, r, l) {

    var s = e.createCommand(t, [n, i, o, r, l]);
    s instanceof a.CmdEditMaterial  &&  (s.showGizmo = !1);
    return e.execute(s),
    s
},
t.isThisPluginInCmd = function(e) {

    var t = HSFPConstants.CommandType,
    n = [t.MixPaint.CopyMaterialToFaces,
        t.MixPaint.PickMaterialToFaces,
        t.MixPaint.ApplyMixPaintPlanToFaces,
        t.MixPaint.MixDecoration,
        t.CustomizedFeatureModel.CustomizedFeatureModelMake,
        t.NCustomizedFeatureModel.CmdNCustomizedFeatureModelMake];
    return e instanceof i.CmdDecoration  ||  e instanceof a.CmdEditMaterial  ||  e instanceof o.CmdAddCatalogMolding  ||  n.includes(e.type)
};
var i = n(476056),
a = n(833730),
o = n(990225)
}
