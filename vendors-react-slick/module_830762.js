/**
 * Module: module_830762
 * Original ID: 830762
 */

(e, t, r) => {

    "use strict";
    r.d(t, {

        A: () => n
    });
var a = r(336441);

function n(e) {

    var t = function(e, t) {

        if ("object"  !=  (0, a.default)(e)  ||  !e) return e;
        var r = e[Symbol.toPrimitive];
        if (void 0  ! ==   r) {

            var n = r.call(e, t  ||  "default");
            if ("object"  !=  (0, a.default)(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
    return ("string"   == =  t ? String : Number)(e)
}(e, "string");
return "symbol"  ==  (0, a.default)(t) ? t : t + ""
}
}
