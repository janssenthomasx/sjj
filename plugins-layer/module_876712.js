/**
 * Module: module_876712
 * Original ID: 876712
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isLayerSlabsEdited = t.isFloorsOverlapAfterOffset = t.hasSketchCeiling = void 0;
var i = n(635589),
a = n(815362),
r = n(158960);
t.isLayerSlabsEdited = function(e) {

    var t = function(e) {

        return e.reduce((function(e, t) {

            var n;
            return e  +=  new a.Loop(t.outer).calcArea(), null   == =  (n = t.holes)  ||  void 0   == =  n  ||  n.forEach((function(t) {

                e  +=  new a.Loop(t).calcArea()
            })), e
    }), 0)
},
n = i.HSCore.Util.TgSlab.getLayerSlabRegionsInfo(e),
o = i.HSCore.Geometry.TgUtil.clip(n.floorSlabData.regions, n.floorSlabData.autoRegions, r.ClipMode.Diff),
s = i.HSCore.Geometry.TgUtil.clip(n.floorSlabData.autoRegions, n.floorSlabData.regions, r.ClipMode.Diff),
l = t(o),
u = t(s);
return l  >=  1e-4  ||  u  >=  1e-4
},
t.hasSketchCeiling = function(e) {

    return Object.values(e.contents).some((function(e) {

        return e.Class   == =  HSConstants.ModelClass.NCustomizedCeilingModel
    }))
},
t.isFloorsOverlapAfterOffset = function(e, t) {

    var n = !0;
    return e.forEachFloorSlab((function(e) {

        var a = e.slabInfo.rawPath.outer;
        if (a) {

            var r = a.map((function(e) {

                return e.clone().translate(t)
            }));
        n = n  &&  i.HSCore.Geometry.TgUtil.isCurvesOverLap(a, r)
    }
})),
n
}
}
