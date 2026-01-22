/**
 * Module: OpenCollector
 * Original ID: 814011
 * Exports: OpenCollector
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpenCollector = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(635589),
l = a(233980);
t.OpenCollector = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "collect",
        value: function(e, t) {

            var a = [];
            return e.forEachOpening((function(e) {

                if (i.HSCore.Util.Content.isSlabNiche(e)  ||  i.HSCore.Util.Content.isWallNiche(e)  ||  i.HSCore.Util.Content.isSlabHole(e)) e.faceList.forEach((function(e) {

                    if (e.material.mixpaint) {

                        var n = {

                            mixPaint: e.material.mixpaint,
                            srcEntity: e,
                            faceType: e.id
                        };
                    a.push((new l.PaveEntity).accept(n, t))
                }
        }));
    else if (i.HSCore.Util.Content.isWallOpening(e)  &&  e instanceof i.HSCore.Model.Opening) {

        var n = e.isDoorStoneMaterialEnabled(),
        r = e.getBottomFace();
        e.sideFaces.forEach((function(e) {

            if (e.material.mixpaint) {

                var o = {

                    mixPaint: e.material.mixpaint,
                    srcEntity: e,
                    faceType: e.id
                };
            r  &&  r.id   == =  e.id ? n  &&  r  &&  a.push((new l.PaveEntity).accept(o, t)) : a.push((new l.PaveEntity).accept(o, t))
        }
}))
}
})), a
}
}])
}()
}
