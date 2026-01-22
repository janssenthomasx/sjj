/**
 * Module: SvgCommon
 * Original ID: 234274
 * Exports: SvgCommon
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgCommon = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589);
t.SvgCommon = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), [{

        key: "drawImage",
        value: function(e) {

            var t = e.unitScale,
            n = e.image,
            a = e.box2d,
            o = e.svgContext,
            i = e.svgNode,
            l = 1e3,
            s = a.getCornerPts().map((function(e) {

                return {

                    x: Math.round(e.x * t * l) / l,
                    y: Math.round(-e.y * t * l) / l
                }
        })),
    c = r.HSCore.Util.Math.getBounds(s);
    if (c) {

        var d = [{

                x: c[0],
                y: c[1]
            }, {

            x: c[0],
            y: c[1] + c[3]
        }, {

        x: c[0] + c[2],
        y: c[1] + c[3]
    }, {

    x: c[0] + c[2],
    y: c[1]
}].map((function(e) {

return "".concat(e.x, ", ").concat(e.y)
})).join(", "),
u = i.group().polygon(d).stroke({

    width: 0
}),
p = c[2],
g = c[3],
f = o.context().pattern(p, g, (function(e) {

    e.image(n).size(p, g)
}));
f.attr({

    x: c[0],
    y: c[1]
}), u.fill(f)
}
}
}])
}()
}
