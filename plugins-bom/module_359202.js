/**
 * Module: module_359202
 * Original ID: 359202
 */

(e, t, a) => {

    "use strict";
    var n = a(283673)(a(420799)),
    r = a(208816),
    o = a(306931),
    i = a(635589),
    l = a(377347),
    c = a(105785);

    function s() {

        var e = [];
        return l.HSApp.App.getApp().floorplan.scene.getCustomizedPms().forEach((function(t) {

            return e.push.apply(e, (0, n.default)(function(e) {

                var t = [];
                return e.getAllChildren().forEach((function(e) {

                    t.push.apply(t, (0, n.default)(function(e) {

                        var t = [],
                        a = e.isFlagOn(i.HSCore.Model.EntityFlagEnum.removed);
                        if (a) return t;
                        e instanceof i.HSCore.Model.CustomizedPMInstanceModel  &&  t.push((new c.CustomizedPMInsEntity).accept(e));
                        return t
                    }(e)))
            })), t
    }(t)))
})),
(0, o.wrapPromiseEntities)(e)
}(0, r.registerProvider)({

type: "CustomizedPMModel"
}, {

collectEntity: s
})
}
