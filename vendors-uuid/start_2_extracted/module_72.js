/**
 * Module: module_72
 * Original ID: 72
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
e.UserTrackLogger = void 0;
var i = n(914),
a = function(t) {

    function e(e) {

        var n = this,
        o = e.loggerName;
        return (n = t.call(this, o  ||  i.LoggerName.UserTrackLogger, e)  ||  this).freeBetweenTimeThreshold = e.freeBetweenTimeThreshold  ||  3e5,
        n
    }
return r(e, t),
e.prototype.setEnableStatus = function(e) {

    t.prototype.setEnableStatus.call(this, e),
    this.extendLogger  &&  Object.values(this.extendLogger).forEach((function(t) {

        return t.setEnableStatus(e)
    }))
},
e.prototype.push = function(e, n, o) {

    this.emit("usertack-push-log", {

        id: e,
        params: n,
        options: o
    });
var r = o  &&  o.triggerType  ||  "";
n.betweenLogsDuration = this.getDurationBetweenLogs(r);
var i = t.prototype.push.call(this, e, n, o);
return this.emit("usertack-push-end", {

    id: e,
    params: n,
    options: o,
    log: i
}),
i
},
e.prototype.getDurationBetweenLogs = function(t) {

    var e = this.lastTrackLog,
    n = e  &&  e.customizedInfo;
    if (!e  ||  e  &&  (!e.actionType  ||  !n)  ||  "end"   == =  t) return 0;
    var o = e.currentTime,
    r = Date.now() - o;
    return r > 0  &&  r  <=  this.freeBetweenTimeThreshold ? (n.group  &&  !n.isCumulatingTime  ||  (r  +=  n.betweenLogsDuration), r) : 0
},
e
}(n(129).UsefulTimeLogger);
e.UserTrackLogger = a
}
