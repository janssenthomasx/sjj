/**
 * Module: module_448
 * Original ID: 448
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
e.ApiLogger = e.apiLoggerConfig = void 0;
var a = n(129),
s = n(914);
e.apiLoggerConfig = {

    dependLoggerList: [{

            dependLoggerName: s.LoggerName.UserTrackLogger,
            dependLength: 1,
            dependKeyList: ["traceId"]
        }]
};
var l = function(t) {

    function n(o) {

        var r = this;
        if (n.logger) return n.logger;
        o.logParamsCollecterOptions = o.logParamsCollecterOptions  ||  {
        };
    var a = i({
    }, o.logParamsCollecterOptions.collecterConfig  ||  {
});
return a.linkUserTraceId = function() {

    var t = r.dependLogMap[s.LoggerName.UserTrackLogger]  ||  [];
    return t.length ? t[t.length - 1].traceId : void 0
},
o.logParamsCollecterOptions.collecterConfig = a,
o.dependLoggerList = o.dependLoggerList  ||  e.apiLoggerConfig.dependLoggerList,
r = t.call(this, s.LoggerName.MtopApiLogger, o)  ||  this,
n.logger = r,
r
}
return r(n, t),
n
}(a.UsefulTimeLogger);
e.ApiLogger = l
}
