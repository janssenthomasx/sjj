/**
 * Module: module_561995
 * Original ID: 561995
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = n(635589);
t.default = function() {

    function e() {

        (0, a.default)(this, e)
    }
return (0, r.default)(e, null, [{

        key: "getCanReplaceSameMaterialModels",
        value: function(t, n) {

            var i = [],
            a = HSApp.App.getApp().activeEnvironment.getAllFeatureModels();
            if (t instanceof s.HSCore.Model.NCustomizedModelMolding) a.forEach((function(a) {

                var r = Object.values(a.children).filter((function(e) {

                    return e instanceof s.HSCore.Model.NCustomizedModelMolding
                }));
            i.push.apply(i, (0, o.default)(e.getSameMaterialMoldings(r, t, n)))
        }));
    else {

        i.push.apply(i, (0, o.default)(a));
        var r = [];
        a.forEach((function(e) {

            var t = Object.values(e.children).filter((function(e) {

                return e instanceof s.HSCore.Model.NCustomizedModelLightSlot
            }));
        r.push.apply(r, (0, o.default)(t))
    })), i.push.apply(i, r)
}
return i
}
}, {

key: "getSameMaterialFaceIds",
value: function(e, t, n) {

    var i, o = [],
    a = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper,
    r = a.getCModelMaterialKey(t, n),
    s = !(null   == =  (i = t.isFaceSupportPaintMaterialByMeshKey)  ||  void 0   == =  i  ||  !i.call(t, n));
    return r  &&  s  &&  e.faceIds.forEach((function(t) {

        e.isFaceSupportPaintMaterialByMeshKey  &&  !e.isFaceSupportPaintMaterialByMeshKey(t)  ||  a.getCModelMaterialKey(e, t)   == =  r  &&  o.push(t)
    })), o
}
}, {

key: "getSameMaterialMoldings",
value: function(e, t, n) {

    var i = t.materialData;
    return e.filter((function(e) {

        var t = e.materialData;
        return i.seekId   == =  t.seekId  &&  i.blendColor   == =  t.blendColor
    }))
}
}])
}()
}
