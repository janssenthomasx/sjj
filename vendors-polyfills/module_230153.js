/**
 * Module: module_230153
 * Original ID: 230153
 */

(e, n, t) => {

    var r = t(595956),
    a = t(675166),
    o = "aokcdqn3ly@e629dabd48a9933",
    i = function(e, n) {

        var t;
        if ("error"  ! ==   n.t  ||  !(t = e.requestQueue[0])  ||  "error"  ! ==   t.t  ||  n.msg  ! ==   t.msg) {

            if ("behavior"   == =  n.t) {

                var a = e.requestQueue  &&  e.requestQueue.length;
                if (a > 0  &&  "behavior"   == =  e.requestQueue[a - 1].t) {

                    var o = n.behavior  ||  [];
                    e.requestQueue[a - 1].behavior.concat(o)
                } else e.requestQueue.push(n)
        } else e.requestQueue.unshift(n);
    return e.onReady((function() {

        e.requestTimmer = r.delay((function() {

            e.clear()
        }), e.requestQueue[0]  &&  "error"   == =  e.requestQueue[0].t ? 3e3 : -1)
})),
!0
}
t.times++
},
l = function(e) {

    return this.ver = "1.8.30",
    this._conf = r.ext({
    }, l.dftCon),
this.sampleCache = {
},
this.requestQueue = [],
this.selfQueue = [],
this.sdkFlag = !0,
this.hash = r.seq(),
this.resetPageview(),
this.setConfig(e),
this.rip = r.getRandIP(),
this.record = 999,
this["EagleEye-TraceID"] = this.getTraceId()["EagleEye-TraceID"],
this._common = {
},
this
};
l.dftCon = {

    sample: 1,
    pvSample: 1,
    tag: "",
    imgUrl: "https://arms-retcode.aliyuncs.com/r.png?",
    region: null,
    ignore: {

        ignoreUrls: [],
        ignoreApis: [],
        ignoreErrors: [/^Script error\.?$/],
        ignoreResErrors: []
    },
release: void 0,
environment: "prod"
},
l.prototype = {

    constructor: l,
    onReady: function(e) {

        return e()
    },
getPage: function() {

    var e = this._conf.page;
    return r.safetyCall(e, [], e + "")
},
setPage: function() {
},
setConfig: function(e) {

    e  &&  "object"  ==  typeof e  &&  (r.verifyConfig(e), e = this.setImgUrl(e), this._conf = r.ext({
    }, this._conf, e))
},
setImgUrl: function(e) {

    var n = e.region,
    t = e.imgUrl;
    if (n) {

        var a = r.regionMap[n];
        return e.imgUrl = a  ||  r.defaultImgUrl,
        e
    }
return t  &&  (e.imgUrl = t),
e
},
checkImgUrl: function(e) {

    if (this.getConfig("debug")) return !0;
    var n = r.regionMap,
    t = !1;
    for (var a in n)
    if (n[a]   == =  e) {

        t = !0;
        break
    }
return !t  &&  r.warn("[retcode] invalid url: " + e),
t
},
sendRequest: function() {
},
sendBeacon: function(e) {

    a(e, this.getConfig("imgUrl"))
},
postData: function() {
},
commonInfo: function() {

    return {
    }
},
setCommonInfo: function(e) {

    e  &&  "object"  ==  typeof e  &&  (this._common = r.ext({
    }, this._common, e))
},
resetPageview: function() {

    this.pageview = r.uu(),
    this.sBegin = Date.now()
},
getUsername: function() {

    if (this.username) return this.username;
    var e = this._conf,
    n = e  &&  e.setUsername;
    if ("function"  ==  typeof n) try {

        var t = n();
        "string"  ==  typeof t  &&  (t = t.substr(0, 40), this.username = t)
    } catch (e) {

    r.warn("[arms] setUsername fail", e)
}
return this.username
},
getTraceId: function() {

    var e = this.rip,
    n = Date.now(),
    t = r.getSortNum(this.record),
    a = e + n + t + r.getRandNum(this._conf.pid);
    return this["EagleEye-TraceID"] = a,
    this.record = t,
    {

        "EagleEye-TraceID": a
    }
},
getUberTraceId: function(e) {

    var n = this.rip,
    t = Date.now(),
    a = r.getSortNum(this.record),
    o = r.getRandNum(this._conf.pid),
    i = n + t + a + r.getNum(2) + o,
    l = i.substring(0, 16);
    return {

        "uber-trace-id": i + ":" + l + ":0:" + (e = e ? "1" : "0"),
        traceId: i
    }
},
getPageviewId: function() {

    return {

        "EagleEye-SessionID": this.pageview
    }
},
getConfig: function(e) {

    return e ? this._conf[e] : r.ext({
    }, this._conf)
},
sampling: function(e) {

    return 1   == =  e  ||  ("boolean"  ==  typeof this.sampleCache[e]  ||  (this.sampleCache[e] = r.pick(e)), this.sampleCache[e])
},
clear: function(e) {

    var n;
    clearTimeout(this.requestTimmer),
    this.requestTimmer = null;
    for (var t = this._conf  &&  "function"  ==  typeof this._conf.sendRequest; n = this.requestQueue.pop();) "res"   == =  n.t ? this.postData(n, "res") : "error"   == =  n.t ? this.postData(n, "err") : "api"   == =  n.t ? this.postData(n, "apiSnapshot") : "behavior"   == =  n.t ? this.postData(n, "behavior") : "health"   == =  n.t  &&  !t  &&  window  &&  window.navigator  &&  "function"  ==  typeof window.navigator.sendBeacon ? this.sendBeacon(n) : this.sendRequest(n);
    return e  &&  this.clearSelf(),
    this
},
clearSelf: function() {

    var e;
    for (clearTimeout(this.Timmer), this.Timmer = null; e = this.selfQueue.pop();) this.postData(e, "err");
    return this
},
_lg: function(e, n, t, a) {

    var o = this._conf,
    l = this.getPage(),
    c = o.ignore  ||  {
    },
s = c.ignoreErrors,
u = c.ignoreResErrors,
d = c.ignoreUrls,
f = c.ignoreApis;
if (this._isRobot) return this;
if (r.ignoreByRule(l, d)  ||  r.ignoreByRule(r.decode(l), d)) return this;
if ("error"   == =  e  &&  (r.ignoreByRule(n.msg, s)  ||  r.ignoreByRule(r.decode(n.msg), s))) return this;
if ("resourceError"   == =  e  &&  (r.ignoreByRule(n.src, u)  ||  r.ignoreByRule(r.decode(n.src), u))) return this;
if ("api"   == =  e  &&  (r.ignoreByRule(n.api, f)  ||  r.ignoreByRule(r.decode(n.api), f))) return this;
if (!this.checkImgUrl(o.imgUrl)) return this;
if (!n  ||  o.disabled  ||  !o.pid) return this;
if (0   == =  a) return this;
var p = n.dl;
return delete n.dl,
n = r.ext({

    t: e,
    times: 1,
    page: l,
    tag: o.tag  ||  "",
    release: o.release  ||  "",
    environment: o.environment,
    begin: Date.now(),
    c1: o.c1,
    c2: o.c2,
    c3: o.c3
}, n, this.commonInfo(), this._common, {

pid: o.pid,
_v: this.ver,
pv_id: this.pageview,
username: this.getUsername(),
sampling: t  ||  1,
dl: p,
z: r.seq()
}),
1   == =  a ? i(this, n) : t  &&  !this.sampling(t) ? this : i(this, n)
},
_self: function(e, n, t) {

    var a = this,
    i = a._conf;
    if ("error"  ! ==   e) return a;
    if (!a.checkImgUrl(i.imgUrl)) return a;
    if (!n  ||  i.disabled  ||  !i.pid) return a;
    if (t  &&  !a.sampling(t)) return a;
    n = r.ext({

        t: e,
        times: 1,
        page: r.selfErrPage,
        tag: i.pid,
        begin: Date.now()
    }, n, {

    pid: o,
    _v: a.ver,
    sampling: t  ||  1,
    z: r.seq()
});
var l = a.selfQueue[0];
if (l) {

    l.times++;
    try {

        l.err  &&  n.err  &&  l.err.msg_raw  &&  n.err.msg_raw  &&  l.err.msg_raw.split("&").indexOf(n.err.msg_raw) < 0  &&  l.err.msg_raw.length < 1e3  &&  (l.err.msg_raw  +=  "&" + n.err.msg_raw)
    } catch (e) {
}
} else a.selfQueue.unshift(n),
a.onReady((function() {

    a.sdkFlag  &&  (a.sdkFlag = !1, a.Timmer = r.delay((function() {

        a.clearSelf()
    }), 1e4))
}))
},
custom: function(e, n) {

    if (!e  ||  "object"  !=  typeof e) return this;
    var t = !1,
    a = {

        begin: Date.now()
    };
return r.each(e, (function(e, n) {

    return !(t = n  &&  n.length  <=  20)  &&  r.warn("[retcode] invalid key: " + n), a["x-" + n] = e, t
})),
t ? this._lg("custom", a, n  ||  1) : this
}
},
e.exports = l
}
