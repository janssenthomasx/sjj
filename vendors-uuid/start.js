/**
 * Module: START
 * Original ID: 129
 * Exports: START, END, TRIGGER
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
e.createLogger = e.UsefulTimeLogger = e.LogTriggerType = void 0;
var l,
c = n(371),
u = n(336),
h = n(906),
p = n(281);
! function(t) {

    t.START = "start",
    t.END = "end",
    t.TRIGGER = "trigger"
}(l = e.LogTriggerType  ||  (e.LogTriggerType = {
}));
var d = function(t) {

    function e(e, n) {

        var o,
        r = t.call(this, e, n)  ||  this;
        return r.timeStartLogList = [],
        r.performanceTimeStartLogList = [],
        r.freeTimeList = [],
        r.performanceFreeTimeList = [],
        r.freeTimeThreshold = n  &&  n.freeTimeThreshold  ||  c.default.freeTimeThreshold,
        r._userOperation = r._userOperation.bind(r),
        r._unload = r._unload.bind(r),
        r._initEventListener(),
        r.onClose = n.onClose,
        r.pushLogMap = ((o = {
        })[l.START] = r.pushStartLog.bind(r), o[l.END] = r.pushEndLog.bind(r), o[l.TRIGGER] = r._pushLog.bind(r), o),
    r.initLastNotEndLog(),
    r
}
return r(e, t),
e.prototype.push = function(t, e, n) {

    e = i({
    }, e  ||  {
}),
(n = n  ||  {
}).currentTime = n.currentTime  ||  Date.now(),
n.performanceCurrentTime = n.performanceCurrentTime  ||  (0, u.performanceDateNow)();
var o = null,
r = n.triggerType,
a = void 0   == =  r ? l.TRIGGER : r,
s = this.pushLogMap[a];
return s  &&  (o = s(t, e, n)),
this.timeStartLogList.length ? this._startFreeTimer() : this.freeTimeList = [],
o
},
e.prototype.initLastNotEndLog = function() {

    var t = this,
    e = new p.default(this.getNotEndLogStorageName(), {

        storageType: p.StorageTypes.localStorage
    });
e.get("not-send").then((function(n) {

    e.clear("not-send"), n  &&  n.forEach((function(e) {

        t.logSender.push(e, !1)
    }))
}))
},
e.prototype.pushStartLog = function(t, e, n) {

    var o = n.enableNotes,
    r = void 0   == =  o  ||  o,
    i = n.actionTypeSuffix;
    n.noDuration  ||  (this.timeStartLogList.push({

        name: t,
        params: e,
        options: n,
        endParamsCallback: n.endParamsCallback,
        timestamp: n.currentTime  ||  Date.now()
    }), this.performanceTimeStartLogList.push({

    name: t,
    params: e,
    options: n,
    endParamsCallback: n.endParamsCallback,
    timestamp: n.performanceCurrentTime  ||  (0, u.performanceDateNow)()
}));
var a = null  !=  i ? i : ".Start";
return r  &&  this._pushLog("".concat(t).concat(a), e, n)
},
e.prototype.pushEndLog = function(t, e, n) {

    var o,
    r = n.noDuration,
    i = n.enableNotes,
    l = void 0   == =  i  ||  i,
    c = this.getValidation();
    if (n.validation  ||  (n.validation = []), c  &&  (n.validation = n.validation.concat(c)), this.timeStartLogList  &&  !r) {

        var h = this._getStartLog(t, this.timeStartLogList),
        p = n.currentTime  ||  Date.now();
        if (h) {

            var d = s([], a(this.freeTimeList), !1);
            this.freeStartTimestamp  &&  d.push({

                startTimestamp: this.freeStartTimestamp,
                endTimestamp: p,
                duration: p - this.freeStartTimestamp
            });
        var f = this._computerFreeDuration(h.timestamp, p, d);
        e.duration = p - h.timestamp,
        e.realDuration = p - h.timestamp - f
    } else e.duration = 0,
e.realDuration = 0
}
this.performanceTimeStartLogList  &&  !r  &&  (h = this._getStartLog(t, this.performanceTimeStartLogList), p = n.performanceCurrentTime  ||  (0, u.performanceDateNow)(), h ? (d = s([], a(this.performanceFreeTimeList), !1), this.performanceFreeStartTimestamp  &&  d.push({

    startTimestamp: this.performanceFreeStartTimestamp,
    endTimestamp: p,
    duration: p - this.performanceFreeStartTimestamp
}), f = this._computerFreeDuration(h.timestamp, p, d), e.performanceDuration = p - h.timestamp, e.performanceRealDuration = p - h.timestamp - f) : (e.performanceDuration = 0, e.performanceRealDuration = 0)),
this._removeStartLog(t);
var m = null  ! ==   (o = null  ==  n ? void 0 : n.actionTypeSuffix)  &&  void 0  ! ==   o ? o : ".End";
return l  &&  this._pushLog("".concat(t).concat(m), e, n)
},
e.prototype.getValidation = function() {

    return [{

            field: "".concat(this.customizedName, ".duration"),
            check: function(t) {

                return t  >=  0 ? {

                    error: ""
                } : {

                error: "不能为负"
            }
    }
},
{

    field: "".concat(this.customizedName, ".realDuration"),
    check: function(t) {

        return t  >=  0 ? {

            error: ""
        } : {

        error: "不能为负"
    }
}
}]
},
e.prototype._pushLog = function(e, n, o) {

    return n = i({
    }, n),
t.prototype.push.call(this, e, n, o)
},
e.prototype._getStartLog = function(t, e) {

    for (var n = null, o = e.length - 1; o  >=  0; o--) {

        var r = e[o];
        if (t   == =  r.name) {

            n = r;
            break
        }
}
return n
},
e.prototype._removeStartLog = function(t) {

    this.timeStartLogList = this.timeStartLogList.filter((function(e) {

        return e.name  !=  t
    })),
this.performanceTimeStartLogList = this.performanceTimeStartLogList.filter((function(e) {

    return e.name  !=  t
}))
},
e.prototype._computerFreeDuration = function(t, e, n) {

    return n.reduce((function(n, o) {

        if (o.endTimestamp  <=  t  ||  o.startTimestamp  >=  e) return n;
        var r = 0;
        return o.endTimestamp  <=  e  &&  o.startTimestamp  >=  t ? r = o.duration : o.endTimestamp > t  &&  o.startTimestamp  <=  t  &&  o.endTimestamp < e ? r = o.endTimestamp - t : o.endTimestamp > e  &&  o.startTimestamp < e  &&  o.startTimestamp > t ? r = e - o.startTimestamp : o.startTimestamp  <=  t  &&  o.endTimestamp  >=  e  &&  (r = e - t), n + r
    }), 0)
},
e.prototype._userOperation = function() {

    if (this.freeTimer  &&  (window.clearTimeout(this.freeTimer), this.freeTimer = null), this.freeStartTimestamp) {

        var t = this.freeStartTimestamp,
        e = Date.now();
        this.timeStartLogList.length  &&  this.freeTimeList.push({

            startTimestamp: t,
            endTimestamp: e,
            duration: e - t
        }),
    this.freeStartTimestamp = null
}
this.performanceFreeStartTimestamp  &&  (t = this.performanceFreeStartTimestamp, e = (0, u.performanceDateNow)(), this.performanceTimeStartLogList.length  &&  this.performanceFreeTimeList.push({

    startTimestamp: t,
    endTimestamp: e,
    duration: e - t
}), this.performanceFreeStartTimestamp = null),
this.timeStartLogList.length  &&  this._startFreeTimer()
},
e.prototype._startFreeTimer = function() {

    var t = this,
    e = Date.now(),
    n = (0, u.performanceDateNow)();
    !this.freeTimer  &&  (this.freeTimer = window.setTimeout((function() {

        t.freeTimer = null, t.freeStartTimestamp = e, t.performanceFreeStartTimestamp = n
    }), this.freeTimeThreshold))
},
e.prototype._initEventListener = function() {

    window.addEventListener("keydown", this._userOperation, !0),
    window.addEventListener("mousedown", this._userOperation, !0),
    window.addEventListener("beforeunload", this._unload)
},
e.prototype.destroy = function() {

    this.freeTimer  &&  (clearTimeout(this.freeTimer), this.freeTimer = null),
    window.removeEventListener("keydown", this._userOperation, !0),
    window.removeEventListener("mousedown", this._userOperation, !0),
    window.removeEventListener("beforeunload", this._unload)
},
e.prototype._unload = function() {

    this.emit("before-close", {

        timeStartLogList: this.timeStartLogList
    }),
this._pushNotSentEnd(this.freeTimeList, Date.now(), (0, u.performanceDateNow)()),
this.emit("close", {

    timeStartLogList: this.timeStartLogList
}),
this.destroy()
},
e.prototype._pushNotSentEnd = function(t, e, n) {

    if (this.enable) {

        this.pauseSend();
        for (var o = []; this.timeStartLogList.length > 0;) {

            var r,
            c = this.timeStartLogList[this.timeStartLogList.length - 1];
            r = c.endParamsCallback ? i(i({
            }, c.endParamsCallback(c.name, c.params, c.options)  ||  {
        }), {

        extendText: "关闭软件"
    }) : i(i({
}, c.params  ||  {
}), {

extendText: "关闭软件"
});
var u = this.push(c.name, r, {

    notSend: !0,
    triggerType: l.END,
    currentTime: e,
    performanceCurrentTime: n
});
o.push(u)
}
if (this.onClose) {

    var h = this.onClose();
    h  &&  (u = this.push(h.name, h.params, {

        notSend: !0,
        currentTime: e,
        performanceCurrentTime: n
    }), o.push(u))
}
if (o.length) {

    var d = new p.default(this.getNotEndLogStorageName(), {

        storageType: p.StorageTypes.localStorage
    });
d.get("not-send", (function(t) {

    o = s(s([], a(t  ||  []), !1), a(o), !1), d.set("not-send", o)
}))
}
}
},
e.prototype.getNotEndLogStorageName = function() {

    return "".concat(this.name, "-notEnd")
},
e
}(h.DependOtherLogger);
e.UsefulTimeLogger = d,
e.createLogger = function(t, e) {

    return new d(t, e)
}
}
