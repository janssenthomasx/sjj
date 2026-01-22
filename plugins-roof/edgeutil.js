/**
 * Module: EdgeUtil
 * Original ID: 388344
 * Exports: EdgeUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EdgeUtil = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589);
t.EdgeUtil = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "syncPointsFlag",
        value: function(e, t) {

            if (t   == =  i.HSCore.Model.ExSketchFlagEnum.hoverOn  ||  t   == =  i.HSCore.Model.EntityFlagEnum.selected) {

                var n = e.sketch,
                a = 0;
                t   == =  i.HSCore.Model.EntityFlagEnum.selected ? a = i.HSCore.Model.ExSketchFlagEnum.selectedDriven : t   == =  i.HSCore.Model.ExSketchFlagEnum.hoverOn  &&  (a = i.HSCore.Model.ExSketchFlagEnum.hoverOnDriven);
                var r = e.isFlagOn(t);
                i.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromEdges([e.srcModel]).map((function(e) {

                    return n.findMapModel(e)
                })).forEach((function(e) {

                r ? e.setFlagOn(a, !0) : e.setFlagOff(a, !0)
            }))
    }
}
}])
}()
}
