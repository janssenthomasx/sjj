/**
 * Module: module_939860
 * Original ID: 939860
 */

(e, t, r) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.fromRatio = function(e, t) {

    var r = {

        r: (0, n.convertToPercentage)(e.r),
        g: (0, n.convertToPercentage)(e.g),
        b: (0, n.convertToPercentage)(e.b)
    };
void 0  ! ==   e.a  &&  (r.a = Number(e.a));
return new a.TinyColor(r, t)
},
t.legacyRandom = function() {

    return new a.TinyColor({

        r: Math.random(),
        g: Math.random(),
        b: Math.random()
    })
};
var a = r(710308),
n = r(488294)
}
