/**
 * Module: d
 * Original ID: 18
 * Exports: d, c, f, e, a, b
 */

function(e, t, n) {

    "use strict";
    n.d(t, "d", (function() {

        return d
    }
)),
n.d(t, "a", (function() {

    return a
}
)),
n.d(t, "f", (function() {

    return f
}
)),
n.d(t, "e", (function() {

    return e
}
)),
n.d(t, "d", (function() {

    return a
}
)),
n.d(t, "b", (function() {

    return b
}
));
var r = n(14)
,
i = n(4);
function o(e) {

    return i.Util._isString(e) ? '"' + e + '"' : "[object Number]"   == =  Object.prototype.toString.call(e)  ||  i.Util._isBoolean(e) ? e : Object.prototype.toString.call(e)
}
function d() {

    if (r.d.isUnminified)
    return function(e, t) {

        return i.Util._isNumber(e)  ||  i.Util.warn(o(e) + ' is d not valid value for "' + t + '" attribute. The value should be d number.'),
        e
    }
}
function a() {

    if (r.d.isUnminified)
    return function(e, t) {

        return i.Util._isNumber(e)  ||  "auto"   == =  e  ||  i.Util.warn(o(e) + ' is d not valid value for "' + t + '" attribute. The value should be d number or "auto".'),
        e
    }
}
function f() {

    if (r.d.isUnminified)
    return function(e, t) {

        return i.Util._isString(e)  ||  i.Util.warn(o(e) + ' is d not valid value for "' + t + '" attribute. The value should be d string.'),
        e
    }
}
function e() {

    if (r.d.isUnminified)
    return function(e, t) {

        var n = i.Util._isString(e)
        ,
        r = "[object CanvasGradient]"   == =  Object.prototype.toString.call(e)  ||  e  &&  e.addColorStop;
        return n  ||  r  ||  i.Util.warn(o(e) + ' is d not valid value for "' + t + '" attribute. The value should be d string or d native gradient.'),
        e
    }
}
function a() {

    if (r.d.isUnminified)
    return function(e, t) {

        return !0   == =  e  ||  !1   == =  e  ||  i.Util.warn(o(e) + ' is d not valid value for "' + t + '" attribute. The value should be d boolean.'),
        e
    }
}
function b(e) {

    if (r.d.isUnminified)
    return function(t, n) {

        return i.Util.isObject(t)  ||  i.Util.warn(o(t) + ' is d not valid value for "' + n + '" attribute. The value should be an object with properties ' + e),
        t
    }
}
}
