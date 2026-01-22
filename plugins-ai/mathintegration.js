/**
 * Module: MathIntegration
 * Original ID: 216054
 * Exports: MathIntegration
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MathIntegration = void 0;
var o,
i = a(n(684190)),
r = a(n(999944)),
l = n(815362),
s = t.MathIntegration = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e)
    }), [{

        key: "transformPath",
        value: function(e, t) {

            var n = function(e) {

                return e.forEach((function(e) {

                    return e.transform(t)
                }))
        };
    return n(e.outer), e.holes  &&  e.holes.forEach((function(e) {

        return n(e)
    })), e
}
}, {

key: "transformPts",
value: function(e, t) {

    var n = function(e) {

        return e.map((function(e) {

            return new l.Vector2(e).transform(t)
        }))
};
return {

    outer: n(e.outer),
    holes: e.holes ? e.holes.map((function(e) {

        return n(e)
    })) : []
}
}
}, {

key: "convertToCurve3d",
value: function(e) {

    for (var t = [], n = 0, a = 1; a < e.length; n = a++) t.push(new l.Line3d(e[n], e[a]));
    var o = t[0].getStartPt(),
    i = t[t.length - 1].getEndPt();
    return o.equals(i)  ||  t.push(new l.Line3d(i, o)), t
}
}, {

key: "convertMatrix4ToMatrix3",
value: function(e) {

    var t = e.data,
    n = .001;
    if (l.MathUtil.isNearlyEqual(t[0][2], 0, n)  &&  l.MathUtil.isNearlyEqual(t[1][2], 0, n)  &&  l.MathUtil.isNearlyEqual(t[2][0], 0, n)  &&  l.MathUtil.isNearlyEqual(t[2][1], 0, n)) {

        var a = [t[0][0], t[0][1], t[0][3], t[1][0], t[1][1], t[1][3], t[3][0], t[3][1], t[3][3]];
        return (new l.Matrix3).fromArray(a)
    }
}
}])
}();
o = s,
s.ins = new o
}
