/**
 * Module: module_183
 * Original ID: 183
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
},
a = this  &&  this.__read  ||  function(t, e) {

    var n = "function"  ==  typeof Symbol  &&  t[Symbol.iterator];
    if (!n) return t;
    var o,
    r,
    i = n.call(t),
    a = [];
    try {

        for (;
        (void 0   == =  e  ||  e-- > 0)  &&  !(o = i.next()).done;) a.push(o.value)
    } catch (t) {

    r = {

        error: t
    }
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (r) throw r.error
}
}
return a
},
s = this  &&  this.__spreadArray  ||  function(t, e, n) {

    if (n  ||  2   == =  arguments.length)
    for (var o, r = 0, i = e.length; r < i; r++) !o  &&  r in e  ||  (o  ||  (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
    return t.concat(o  ||  Array.prototype.slice.call(e))
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.Logger = e.LoggerEventEmitter = void 0;
var l,
c = n(909),
u = n(946),
h = n(371),
p = n(704),
d = n(761),
f = n(285);
(l = e.LoggerEventEmitter  ||  (e.LoggerEventEmitter = {
})).logBeforeCollect = "log-before-collect",
l.logCollected = "log-collected",
l.logValidated = "log-validated",
l.logBeforePushSend = "log-before-push-send",
l.logPushed = "log-pushed";
var m = function(t) {

    function e(e, n) {

        var o = t.call(this)  ||  this;
        if (o.name = e, o.logParamsCollecter = (0, c.createLogParamsCollecter)(e, n.logParamsCollecterOptions), !n.logSenderOptions) throw new Error("logSenderOptions cannot be empty");
        return o.baseValidation = n.validation  ||  [],
        o.customizedName = n.customizedName  ||  h.default.customizedName,
        o.logSender = new u.default(e, n.logSenderOptions),
        f.default.loggerInit({

            name: e,
            options: n,
            logger: o
        }),
    o.enable = void 0   == =  n.enable  ||  n.enable,
    o
}
return r(e, t),
e.prototype.push = function(t, e, n) {

    if (this.enable) {

        n = n  ||  {
        },
    e = e  ||  {
    };
try {

    e = JSON.parse(JSON.stringify(e))
} catch (t) {

e = {
}
}
return this.lastTrackLog = this.collectAndPushSend(t, e, n),
this.lastTrackLog
}
},
e.prototype.collectAndPushSend = function(t, e, n) {

    var o = n.sendNow,
    r = void 0  ! ==   o  &&  o,
    l = n.validation,
    c = void 0   == =  l ? [] : l;
    this.emit("log-before-collect", {

        logger: this,
        id: t,
        params: e,
        options: n
    });
var u = i({
}, this.logParamsCollecter.getLogParams(t, e, n));
return u[this.customizedName] = e,
this.emit("log-collected", {

    logger: this,
    id: t,
    params: u,
    options: n
}),
d.default.validate(s(s([], a(c), !1), a(this.baseValidation), !1), u),
this.emit("log-validated", {

    logger: this,
    id: t,
    params: u,
    options: n
}),
n.notSend  ||  (this.emit("log-before-push-send", {

    logger: this,
    id: t,
    params: u,
    options: n
}), u = JSON.parse(JSON.stringify(u)), this.logSender.push(u, r)),
this.emit("log-pushed", {

    logger: this,
    id: t,
    params: u,
    options: n
}),
u
},
e.prototype.send = function() {

    this.logSender.send()
},
e.prototype.pauseSend = function() {

    this.logSender.pause()
},
e.prototype.startSend = function() {

    this.logSender.start()
},
e.prototype.setEnableStatus = function(t) {

    this.enable = t
},
e.prototype.getEnableStatus = function() {

    return this.enable
},
e.prototype.getLastTrackLog = function() {

    return this.lastTrackLog
},
e
}(p.default);
e.Logger = m
}
