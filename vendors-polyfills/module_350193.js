/**
 * Module: module_350193
 * Original ID: 350193
 */

(e, n, t) => {

    var r = t(595956),
    a = t(230153),
    o = ["api",
        "success",
        "time",
        "code",
        "msg",
        "trace",
        "traceId",
        "begin",
        "pv_id",
        "sid",
        "seq",
        "domain",
        "flag"],
    i = function(e) {

        var n = (e.key  ||  "default").split("::");
        return n.length > 1 ? r.ext(e, {

            group: n[0],
            key: n[1]
        }) : r.ext(e, {

        group: "default_group",
        key: n[0]
    })
},
l = function(e) {

    var n;
    a.call(this, e);
    try {

        n = "object"  ==  typeof performance ? performance.timing.fetchStart : Date.now()
    } catch (e) {

    n = Date.now()
}
return this._startTime = n,
this
};
l.prototype = r.createObject(a.prototype),
r.ext(a.dftCon, {

    startTime: null
}),
r.ext(l.prototype, {

    constructor: l,
    _super: a,
    sum: function(e, n, t) {

        try {

            var a = r.dealParam(e, n, 1);
            return this._lg("sum", i(a), t)
        } catch (e) {

        r.warn("[retcode] can not get parseStatData: " + e)
    }
},
avg: function(e, n, t) {

    try {

        var a = r.dealParam(e, n, 0);
        return this._lg("avg", i(a), t)
    } catch (e) {

    r.warn("[retcode] can not get parseStatData: " + e)
}
},
percent: function(e, n, t, a) {

    try {

        return this._lg("percent", i({

            key: e,
            subkey: n,
            val: t  ||  0,
            begin: Date.now()
        }), a)
} catch (e) {

r.warn("[retcode] can not get parseStatData: " + e)
}
},
msg: function(e, n) {

    if (e  &&  !(e.length > 180)) return this.custom({

        msg: e
    }, n)
},
error: function(e, n) {

    if (!e) return r.warn("[retcode] invalid param e: " + e), this;
    1   == =  arguments.length ? ("string"  ==  typeof e  &&  (e = {

        message: e
    }, n = {
}), "object"  ==  typeof e  &&  (n = e = e.error  ||  e)) : ("string"  ==  typeof e  &&  (e = {

message: e
}), "object"  !=  typeof n  &&  (n = {
}));
var t = e.name  ||  "CustomError",
a = e.message  ||  "",
o = e.stack  ||  "";
n = n  ||  {
};
var i = "object"  ==  typeof location  &&  "string"  ==  typeof location.href  &&  location.href.substring(0, 500)  ||  "";
if (r.checkSDKError(a, n.filename)) {

    var l = /^Script error\.?$/,
    c = e.msg  ||  e.message;
    if (r.ignoreByRule(c, l)  ||  r.ignoreByRule(r.decode(c), l)) return this;
    var s = {

        msg: r.selfErrKey,
        err: {

            msg_raw: r.encode(e.msg  ||  e.message)
        }
};
return this._self("error", s, 1)
}
for (var u = {

    begin: Date.now(),
    cate: t,
    msg: a  &&  a.substring(0, 1e3),
    stack: o  &&  o.substring(0, 1e3),
    file: r.removeUrlSearch(n.filename  ||  ""),
    line: n.lineno  ||  "",
    col: n.colno  ||  "",
    err: {

        msg_raw: r.encode(a),
        stack_raw: r.encode(o)
    },
dl: i
}, d = ["tag", "c1", "c2", "c3"], f = 0; f < d.length; f++) {

var p = d[f];
n[p]  &&  (u[p] = n[p])
}
var m = (this.getConfig("ignore")  ||  {
}).ignoreErrors;
return r.ignoreByRule(u.msg, m)  ||  r.ignoreByRule(r.decode(u.msg), m) ? this : (this.beforeSend  &&  this.beforeSend("error", u), this._lg("error", u, 1))
},
behavior: function(e) {

    if (e) {

        var n = "object"  ==  typeof e  &&  e.behavior ? e : {

            behavior: e
        };
    return this.beforeSend  &&  this.beforeSend("behavior", n), this._lg("behavior", n, 1)
}
},
api: function(e, n, t, a, i, l, c, s, u, d, f, p) {

    if (!e) return r.warn("[retcode] api is null"), this;
    if (e = "string"  ==  typeof e ? {

        api: e,
        success: n,
        time: t,
        code: a,
        msg: i,
        begin: l,
        traceId: c,
        pv_id: s,
        apiSnapshot: u,
        domain: d,
        flag: p
    } : r.sub(e, o), !r.checkAPI(e.api, !0)) return this;
e.code = e.code  ||  "";
var m = e.msg  ||  "";
if (m = "string"  ==  typeof m ? m.substring(0, 1e3) : m, e.msg = m, e.success = e.success ? 1 : 0, e.time = +e.time, e.begin = e.begin, e.traceId = e.traceId  ||  "", e.pv_id = e.pv_id  ||  "", e.domain = e.domain  ||  "", e.flag = e.flag, e.dl = "object"  ==  typeof location  &&  "string"  ==  typeof location.href  &&  location.href.substring(0, 500)  ||  "", e.success ? e.apiSnapshot  &&  delete e.apiSnapshot : e.apiSnapshot = u, f  &&  (e.traceOrigin = f), !e.api  ||  isNaN(e.time)) return r.warn("[retcode] invalid time or api"), this;
var h = (this.getConfig("ignore")  ||  {
}).ignoreApis;
return r.ignoreByRule(e.api, h)  ||  r.ignoreByRule(r.decode(e.api), h) ? this : (this.beforeSend  &&  this.beforeSend("api", e), this._lg("api", e, e.success  &&  this.getConfig("sample"), e.flag))
},
speed: function(e, n, t) {

    var a = this,
    o = this.getConfig("startTime")  ||  this._startTime;
    return /^s(\d|1[0])$/.test(e) ? (n = "number"  !=  typeof n ? Date.now() - o : n  >=  o ? n - o : n, a.speedCache = a.speedCache  ||  {
    }, a.speedCache[e] = n, a.speedCache.begin = o, clearTimeout(a.speedTimmer), a.speedTimmer = setTimeout((function() {

    t  ||  (a.speedCache.page = a.getPage(!0)), a._lg("speed", a.speedCache), a.speedCache = null
}), 5e3), a) : (r.warn("[retcode] invalid point: " + e), a)
},
performance: function(e) {

    if (e  &&  "object"  ==  typeof e  &&  !this.hasSendPerf) {

        var n = {
        },
    t = {
    },
a = this.getConfig("autoSendPerf");
if (e.autoSend  &&  a) return t = r.ext(this.perfData  ||  {
}, e), this.hasSendPerf = !0, this._lg("perf", t, this.getConfig("sample"));
if (e.autoSend  &&  !a) return delete e.autoSend, this.perfData ? (t = r.ext(this.perfData  ||  {
}, e), this.hasSendPerf = !0, this._lg("perf", t, this.getConfig("sample"))) : void(this.perfData = e);
for (var o in e)(/^t([1-9]|1[0])$/.test(o)  ||  "ctti"   == =  o  ||  "cfpt"   == =  o)  &&  (n[o] = e[o]);
if (!0   == =  e.autoSend  ||  !a  &&  (a  ||  this.perfData)) return !0  ! ==   e.autoSend  &&  !1   == =  a  &&  this.perfData ? (n = r.ext(this.perfData  ||  {
}, n), this.hasSendPerf = !0, this._lg("perf", n, this.getConfig("sample"))) : void 0;
this.perfData = r.ext(this.perfData  ||  {
}, n)
}
},
resource: function(e, n) {

    if (!e  ||  !r.isPlainObject(e)) return r.warn("[arms] invalid param data: " + e), this;
    var t = Object.keys(e),
    a = ["begin", "dom", "load", "res", "dl"],
    o = !1;
    for (var i in a)
    if (t.indexOf(a[i]) < 0) {

        o = !0;
        break
    }
if (o) return r.warn("[arms] lack param data: " + e), this;
var l = {

    begin: e.begin  ||  Date.now(),
    dom: e.dom  ||  "",
    load: e.load  ||  "",
    res: r.isArray(e.res) ? JSON.stringify(e.res) : JSON.stringify([]),
    dl: e.dl  ||  ""
};
return this._lg("res", l, n)
},
event: function(e, n) {

    if ("object"  ==  typeof e  &&  e  &&  e.key) {

        var t = {
        },
    r = ["key", "success", "time", "c1", "c2", "c3"];
    for (var a in e) r.indexOf(a) > -1  &&  (t[a] = e[a]);
    t.success = !1   == =  e.success ? 0 : 1, this._lg("event", t, n)
}
}
}),
l._super = a,
l._root = a,
a.Reporter = l,
e.exports = l
}
