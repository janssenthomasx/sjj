/**
 * Module: module_29576
 * Original ID: 29576
 */

(e, t, a) => {

    "use strict";
    var n = a(283673)(a(420799)),
    r = a(208816),
    o = a(306931),
    i = a(889726);
    a(698785),
    a(372734),
    a(949245),
    a(229079);
    (0, r.registerProvider)({

        type: "Customization"
    }, {

    collectEntity: function() {

        var e = [];
        return e.push.apply(e, (0, n.default)(function() {

            var e = [];
            return HSApp.App.getApp().floorplan.scene.forEachLayer((function(t) {

                t.forEachChild((function(t) {

                    var a = i.CustomizationEntityFactory.createEntity(t.Class, t);
                    a  &&  e.push(a)
                }))
        })), e
}())), (0, o.wrapPromiseEntities)(e)
}
})
}
