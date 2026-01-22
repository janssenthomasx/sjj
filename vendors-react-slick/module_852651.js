/**
 * Module: module_852651
 * Original ID: 852651
 */

(e, t, r) => {

    "use strict";
    var a = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getTwoToneColor = function() {

    var e = o.default.getTwoToneColors();
    if (!e.calculated) return e.primaryColor;
    return [e.primaryColor,
        e.secondaryColor]
},
t.setTwoToneColor = function(e) {

    var t = (0, u.normalizeTwoToneColors)(e),
    r = (0, n.default)(t, 2),
    a = r[0],
    i = r[1];
    return o.default.setTwoToneColors({

        primaryColor: a,
        secondaryColor: i
    })
};
var n = a(r(416996)),
o = a(r(105638)),
u = r(444642)
}
