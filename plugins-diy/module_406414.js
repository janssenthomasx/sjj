/**
 * Module: module_406414
 * Original ID: 406414
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "buildAssemblyData",
        value: function(e) {

            var t = new HSCore.Util.BrepBound;
            t.reset();
            var n = 1 / 0,
            a = -1 / 0;
            e.forEach((function(e) {

                if (!e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) {

                    t.appendBound(e.bound);
                    var o = e.z;
                    o < n  &&  (n = o);
                    var i = o + e.ZSize;
                    a < i  &&  (a = i)
                }
        }));
    var o = {

        x: t.width,
        y: t.height,
        z: a - n
    },
i = t.center(),
r = i.x,
l = i.y,
s = n,
c = function(e) {

    return 100 * e
},
d = {

    meta: HSCore.Doc.AssemblyMeta,
    boundingBox: {
    },
Products: []
};
return d.boundingBox.xLen = c(o.x), d.boundingBox.yLen = c(o.y), d.boundingBox.zLen = c(o.z), e.forEach((function(e) {

    var t = {

        id: e.seekId,
        position: {

            x: c(e.x - r),
            y: c(e.y - l),
            z: c(e.z - s)
        },
    rotation: e.rotation,
    scale: {

        XScale: e.XScale,
        YScale: e.YScale,
        ZScale: e.ZScale
    }
};
e.variationId  ! ==   e.seekId  &&  (t.variation = e.variationId), d.Products.push(t)
})), JSON.stringify(d, (function(e, t) {

return t  &&  t.toFixed ? Number(t.toFixed(6)) : t
}))
}
}])
}()
}
