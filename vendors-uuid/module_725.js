/**
 * Module: module_725
 * Original ID: 725
 */

function(t, e, n) {

    "use strict";
    var o,
    r = this  &&  this.__extends  ||  (o = function(t, e) {

        return o = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(t, e) {

        t.__proto__ = e
    }  ||  function(t, e) {

    for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n])
}, o(t, e)
}, function(t, e) {

if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");

function n() {

    this.constructor = t
}
o(t, e), t.prototype = null   == =  e ? Object.create(e) : (n.prototype = e.prototype, new n)
}),
i = this  &&  this.__assign  ||  function() {

    return i = Object.assign  ||  function(t) {

        for (var e, n = 1, o = arguments.length; n < o; n++)
        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
        return t
    },
i.apply(this, arguments)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.PerformanceLogger = void 0;
var a = n(779),
s = n(914),
l = function(t) {

    function e(e) {

        var n = this;
        return e.loggerName = s.LoggerName.PerformanceLogger,
        (n = t.call(this, e)  ||  this).fpsUtil = new a.FpsUtil,
        n
    }
return r(e, t),
e.prototype.pushStartLog = function(e, n, o) {

    return this.fpsUtil.start(e),
    t.prototype.pushStartLog.call(this, e, n, i(i({
    }, o), {

    enableNotes: !1,
    notSend: !0
}))
},
e.prototype.pushEndLog = function(e, n, o) {

    var r = this.fpsUtil.end(e),
    a = !!r  ||  o.ignoreFpsNull;
    return (n = n  ||  {
    }).fps = r,
t.prototype.pushEndLog.call(this, e, n, i(i({
}, o), {

enableNotes: a,
actionTypeSuffix: ""
}))
},
e.prototype._pushNotSentEnd = function() {
},
e
}(n(72).UserTrackLogger);
e.PerformanceLogger = l
}
