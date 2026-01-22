/**
 * Module: module_413011
 * Original ID: 413011
 */

(e, t, a) => {

    "use strict";
    var n = a(283673)(a(420799)),
    r = a(208816),
    o = a(306931),
    i = a(635589),
    l = a(377347),
    c = a(171035),
    s = a(98261),
    u = a(114210);

    function d() {

        var e = [];
        return e.push.apply(e, (0, n.default)(function() {

            var e = [];
            return l.HSApp.App.getApp().floorplan.scene.forEachLayer((function(t) {

                e.push.apply(e, (0, n.default)(function(e) {

                    var t = [];
                    return e.forEachContent((function(e) {

                        e.isFlagOn(i.HSCore.Model.EntityFlagEnum.removed)  ||  (e instanceof i.HSCore.Model.CustomizedModel ? t.push((new c.CustomizedEntity).accept(e)) : e instanceof i.HSCore.Model.NCustomizedFeatureModel  &&  t.push((new u.NCustomizedFeatureModelEntity).accept(e)))
                    })), e.forEachStructure((function(e) {

                    e.isFlagOn(i.HSCore.Model.EntityFlagEnum.removed)  ||  t.push((new s.NStructureEntity).accept(e))
                })), e.forEachBeam((function(e) {

                e.isFlagOn(i.HSCore.Model.EntityFlagEnum.removed)  ||  t.push((new s.NStructureEntity).accept(e))
            })), t
    }(t)))
})), e
}())),
(0, o.wrapPromiseEntities)(e)
}(0, r.registerProvider)({

type: "CustomizationModel"
}, {

collectEntity: d
})
}
