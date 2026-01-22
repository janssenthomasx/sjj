/**
 * Module: module_994419
 * Original ID: 994419
 */

(e, t, a) => {

    "use strict";
    var n = a(283673)(a(420799)),
    r = a(635589),
    o = a(208816),
    i = a(306931),
    l = a(377347),
    c = a(627907),
    s = a(814011),
    u = a(233980),
    d = a(919367);

    function p(e) {

        var t = [];
        return t.push.apply(t, (0, n.default)(function(e) {

            var t = [],
            a = l.HSApp.App.getApp();
            return a.floorplan.scene.forEachLayer((function(a) {

                return t.push.apply(t, (0, n.default)(function(e, t) {

                    var a = [],
                    n = [],
                    o = function(e) {

                        if (e.material  &&  e.material.mixpaint  &&  !n.includes(e.id)) {

                            if (!d.Utils.isFaceGroupIndependentOutput()) {

                                var o = e.material.mixpaint.faceGroup.getFaceIds();
                                if (o  &&  o.length > 1  &&  o[0]  ! ==   e.id) return
                            }
                        var i;
                        if (r.HSCore.Util.FaceGroup.isFaceGroup(e)) {

                            var l = r.HSCore.Util.FaceGroup.faceGroupNeedClearRCP(e);
                            i = [r.HSCore.Util.FaceGroup.getPaveOutline(e, l)]
                        }
                    var c = {

                        mixPaint: e.material.mixpaint,
                        srcEntity: e,
                        faceType: e.id,
                        outline: i
                    };
                a.push((new u.PaveEntity).accept(c, t)), n.push(e.id)
            }
    };
return e.layerInfo.getSpaceInfos().forEach((function(e) {

    e.floors  &&  e.floors.forEach((function(e) {

        o(e)
    })), e.ceilings  &&  e.ceilings.forEach((function(e) {

    o(e)
})), e.structureFaces  &&  e.structureFaces.forEach((function(e) {

o(e)
})), e.beamFaces  &&  e.beamFaces.forEach((function(e) {

d.Utils.isNotOverlappingBeamFaces(e)  &&  o(e)
}))
})), a
}(a, e)))
})), a.floorplan.scene.forEachLayer((function(a) {

return t.push.apply(t, (0, n.default)(c.DIYCollector.collect(a, e)))
})), a.floorplan.scene.forEachLayer((function(a) {

return t.push.apply(t, (0, n.default)(s.OpenCollector.collect(a, e)))
})), t
}(e))),
(0, i.wrapPromiseEntities)(t)
}(0, o.registerProvider)({

type: "Pave"
}, {

collectEntity: p
})
}
