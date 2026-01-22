/**
 * Module: DIYCollector
 * Original ID: 627907
 * Exports: DIYCollector
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DIYCollector = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(635589),
l = a(233980),
c = a(919367);
t.DIYCollector = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "collect",
        value: function(e, t) {

            var a = [];
            return e.forEachContent((function(e) {

                if (!e.isFlagOn(i.HSCore.Model.EntityFlagEnum.removed)  &&  (e instanceof i.HSCore.Model.CustomizedModel  ||  e instanceof i.HSCore.Model.NCustomizedFeatureModel)) {

                    var n = function(a, n) {

                        var r = e.getFaceMaterial(a);
                        if (r  &&  r.mixpaint) {

                            if (!c.Utils.isFaceGroupIndependentOutput()) {

                                var o = r.mixpaint.faceGroup.getFaceIds();
                                if (o  &&  o.length > 1  &&  o[0]  ! ==   a) return
                            }
                        var s;
                        if (e instanceof i.HSCore.Model.NCustomizedFeatureModel  &&  i.HSCore.Util.NCustomizedFaceGroup.isFaceGroup(e, a)) {

                            var u = i.HSCore.Util.NCustomizedFaceGroup.faceGroupNeedClearRCP(e, a);
                            s = [i.HSCore.Util.NCustomizedFaceGroup.getPaveOutline(e, a, u)]
                        }
                    var d = n ? {

                        mixPaint: r.mixpaint,
                        srcEntity: e,
                        faceType: a,
                        outline: s,
                        faceOwnerId: e.getHost().id
                    } : {

                    mixPaint: r.mixpaint,
                    srcEntity: e,
                    faceType: a,
                    outline: s
                };
            return (new l.PaveEntity).accept(d, t)
        }
};
c.Utils.getExportDIYFaces(e).forEach((function(e) {

    var t = n(e, !1);
    t  &&  a.push(t)
})), c.Utils.getExportDIYFaces(e, !0).forEach((function(e) {

var t = n(e, !0);
t  &&  a.push(t)
}))
}
})), a
}
}])
}()
}
