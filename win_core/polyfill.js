/**
 * Module: Polyfill
 * Original ID: 128
 * Exports: Polyfill
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Polyfill = void 0;
var r = (i.initialize = function() {

    i.instance  ||  (i.instance = new i)
}
,
i.prototype.flatDetect = function() {

    Array.prototype.flat  ||  Object.defineProperty(Array.prototype, "flat", {

        value: function(e) {

            return void 0   == =  e  &&  (e = 1),
            this.reduce((function(t, n) {

                return t.concat(Array.isArray(n)  &&  1 < e ? n.flat(e - 1) : n)
            }
    ), [])
}
})
}
,
i);
function i() {

    this.flatDetect()
}
t.Polyfill = r
}
