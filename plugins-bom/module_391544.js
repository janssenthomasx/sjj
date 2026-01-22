/**
 * Module: module_391544
 * Original ID: 391544
 */

(e, t, a) => {

    "use strict";
    var n = a(283673)(a(420799)),
    r = a(366053),
    o = a(208816),
    i = a(306931),
    l = a(788801);

    function c() {

        var e = [];
        return e.push.apply(e, (0, n.default)(function() {

            var e = [];
            return HSApp.App.getApp().floorplan.scene.forEachLayer((function(t) {

                return e.push.apply(e, (0, n.default)(function(e) {

                    var t = HSApp.App.getApp().floorplan.scene;
                    if (!e.concealedWork) return [];
                    var a = function(e) {

                        return ResourceManager.getString(e)
                    },
                n = new r.HSCWSDK.Bom4Decorator(e.concealedWork),
                o = n.getCWBom4Data(t, a);
                if (!o) return [];
                return [(new l.CWEntity).accept(o)]
            }(t)))
    })), e
}())),
(0, i.wrapPromiseEntities)(e)
}(0, o.registerProvider)({

type: "concealedWork"
}, {

collectEntity: c
})
}
