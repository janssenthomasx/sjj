/**
 * Module: module_596519
 * Original ID: 596519
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.throttleByAnimationFrame = i,
n.throttleByAnimationFrameDecorator = function() {

    return function(e, n, t) {

        var r = t.value,
        a = !1;
        return {

            configurable: !0,
            get: function() {

                if (a  ||  this   == =  e.prototype  ||  this.hasOwnProperty(n)) return r;
                var t = i(r.bind(this));
                return a = !0,
                Object.defineProperty(this, n, {

                    value: t,
                    configurable: !0,
                    writable: !0
                }),
            a = !1,
            t
        }
}
}
};
var a = r(t(34197)),
o = r(t(967297));

function i(e) {

    var n,
    t = function() {

        if (null  ==  n) {

            for (var t = arguments.length, r = new Array(t), i = 0; i < t; i++) r[i] = arguments[i];
            n = (0, o.default)(function(t) {

                return function() {

                    n = null, e.apply(void 0, (0, a.default)(t))
                }
        }(r))
}
};
return t.cancel = function() {

    return o.default.cancel(n)
},
t
}
}
