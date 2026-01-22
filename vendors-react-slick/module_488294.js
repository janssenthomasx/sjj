/**
 * Module: module_488294
 * Original ID: 488294
 */

(e, t) => {

    "use strict";

    function r(e) {

        return "string"  ==  typeof e  &&  -1  ! ==   e.indexOf(".")  &&  1   == =  parseFloat(e)
    }

function a(e) {

    return "string"  ==  typeof e  &&  -1  ! ==   e.indexOf("%")
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.bound01 = function(e, t) {

    r(e)  &&  (e = "100%");
    var n = a(e);
    e = 360   == =  t ? e : Math.min(t, Math.max(0, parseFloat(e))),
    n  &&  (e = parseInt(String(e * t), 10) / 100);
    if (Math.abs(e - t) < 1e-6) return 1;
    e = 360   == =  t ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
    return e
},
t.boundAlpha = function(e) {

    e = parseFloat(e),
    (isNaN(e)  ||  e < 0  ||  e > 1)  &&  (e = 1);
    return e
},
t.clamp01 = function(e) {

    return Math.min(1, Math.max(0, e))
},
t.convertToPercentage = function(e) {

    if (e  <=  1) return "".concat(100 * Number(e), "%");
    return e
},
t.isOnePointZero = r,
t.isPercentage = a,
t.pad2 = function(e) {

    return 1   == =  e.length ? "0" + e : String(e)
}
}
