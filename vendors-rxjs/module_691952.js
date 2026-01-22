/**
 * Module: module_691952
 * Original ID: 691952
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    var n,
    r = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),
    i = [];
    if (t = t  ||  r.length, e)
    for (n = 0; n < e; n++) i[n] = r[0 | Math.random() * t];
    else {

        var o = void 0;
        for (i[8] = i[13] = i[18] = i[23] = "-", i[14] = "4", n = 0; n < 36; n++) i[n]  ||  (o = 0 | 16 * Math.random(), i[n] = r[19  ==  n ? 3 & o | 8 : o])
    }
return i.join("")
}
}
