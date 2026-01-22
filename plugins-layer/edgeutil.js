/**
 * Module: EdgeUtil
 * Original ID: 948827
 * Exports: EdgeUtil
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EdgeUtil = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = n(635589);
t.EdgeUtil = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e)
    }), null, [{

        key: "syncPointsFlag",
        value: function(e, t) {

            if (t   == =  o.HSCore.Model.ExSketchFlagEnum.hoverOn  ||  t   == =  o.HSCore.Model.EntityFlagEnum.selected) {

                var n = e.sketch,
                i = 0;
                t   == =  o.HSCore.Model.EntityFlagEnum.selected ? i = o.HSCore.Model.ExSketchFlagEnum.selectedDriven : t   == =  o.HSCore.Model.ExSketchFlagEnum.hoverOn  &&  (i = o.HSCore.Model.ExSketchFlagEnum.hoverOnDriven);
                var a = e.isFlagOn(t);
                o.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromEdges([e.srcModel]).map((function(e) {

                    return n.findMapModel(e)
                })).forEach((function(e) {

                a ? e.setFlagOn(i, !0) : e.setFlagOff(i, !0)
            }))
    }
}
}])
}()
}
