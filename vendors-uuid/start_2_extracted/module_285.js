/**
 * Module: module_285
 * Original ID: 285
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
});
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.loggerManager = void 0;
var i = function(t) {

    function e() {

        var e = t.call(this)  ||  this;
        return e.loggerMap = {
        },
    e.enable = !0,
    e
}
return r(e, t),
e.prototype.loggerInit = function(t) {

    if (this.loggerMap[t.name]) throw new Error("logger name '".concat(t.name, "'已经存在"));
    this.loggerMap[t.name] = t.logger,
    this.emit("logger-init", t)
},
e.prototype.getLogger = function(t) {

    return this.loggerMap[t]
},
e.prototype.setEnableStatus = function(t) {

    this.enable = t,
    Object.values(this.loggerMap).forEach((function(e) {

        return e.setEnableStatus(t)
    }))
},
e.prototype.getEnableStatus = function() {

    return this.enable
},
e
}(n(704).default);
e.loggerManager = new i,
e.default = e.loggerManager
}
