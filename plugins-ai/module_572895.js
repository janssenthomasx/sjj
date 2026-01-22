/**
 * Module: module_572895
 * Original ID: 572895
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
n(822736),
a(n(760779));
var o = n(724403),
i = a(n(444941)),
r = a(n(67312)),
l = a(n(729864)),
s = a(n(7810));
t.default = function(e) {

    return function(t) {

        return (0, o.DeleteCamera)(e).then((function() {

            t((0, i.default)());
            var n = s.default.getState(),
            a = n.navi.activeCamera;
            if (e < a  &&  t((0, r.default)(a > 0 ? a - 1 : a)), e  ==  a  &&  t((0, r.default)(-1)), n.navi.startIndex  >=  n.positions.size) {

                var o = n.navi.startIndex - n.navi.pageSize;
                t((0, l.default)(o))
            }
    }))
}
}
}
