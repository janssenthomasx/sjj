/**
 * Module: module_2350
 * Original ID: 2350
 */

(t, r, e) => {

    "use strict";
    var n = e(8983),
    i = e(9778),
    o = n(e(7483));
    /*!
    * @pixi/polyfill - v5.2.4
    * Compiled Sun,
    03 May 2020 22:38:52 UTC
    *
    * @pixi/polyfill is licensed under the MIT License.
    * http://www.opensource.org/licenses/mit-license
    */
    window.Promise  ||  (window.Promise = i.Polyfill),
    Object.assign  ||  (Object.assign = o.default);
    var a = "undefined"  !=  typeof globalThis ? globalThis : "undefined"  !=  typeof window ? window : void 0  ! ==   e.g ? e.g : "undefined"  !=  typeof self ? self : {
    };
if (Date.now  &&  Date.prototype.getTime  ||  (Date.now = function() {

    return (new Date).getTime()
}), !a.performance  ||  !a.performance.now) {

var s = Date.now();
a.performance  ||  (a.performance = {
}),
a.performance.now = function() {

    return Date.now() - s
}
}
for (var u = Date.now(), l = ["ms", "moz", "webkit", "o"], c = 0;
c < l.length  &&  !a.requestAnimationFrame;
++c) {

    var h = l[c];
    a.requestAnimationFrame = a[h + "RequestAnimationFrame"],
    a.cancelAnimationFrame = a[h + "CancelAnimationFrame"]  ||  a[h + "CancelRequestAnimationFrame"]
}
a.requestAnimationFrame  ||  (a.requestAnimationFrame = function(t) {

    if ("function"  !=  typeof t) throw new TypeError(t + "is not a function");
    var r = Date.now(),
    e = 16 + u - r;
    return e < 0  &&  (e = 0), u = r, setTimeout((function() {

        u = Date.now(), t(performance.now())
    }), e)
}),
a.cancelAnimationFrame  ||  (a.cancelAnimationFrame = function(t) {

    return clearTimeout(t)
}),
Math.sign  ||  (Math.sign = function(t) {

    return 0   == =  (t = Number(t))  ||  isNaN(t) ? t : t > 0 ? 1 : -1
}),
Number.isInteger  ||  (Number.isInteger = function(t) {

    return "number"  ==  typeof t  &&  isFinite(t)  &&  Math.floor(t)   == =  t
}),
window.ArrayBuffer  ||  (window.ArrayBuffer = Array),
window.Float32Array  ||  (window.Float32Array = Array),
window.Uint32Array  ||  (window.Uint32Array = Array),
window.Uint16Array  ||  (window.Uint16Array = Array),
window.Uint8Array  ||  (window.Uint8Array = Array),
window.Int32Array  ||  (window.Int32Array = Array)
}
