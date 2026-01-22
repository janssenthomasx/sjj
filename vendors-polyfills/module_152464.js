/**
 * Module: module_152464
 * Original ID: 152464
 */

(e, n, t) => {

    var r = t(595956),
    a = t(350193),
    o = t(812653),
    i = t(959202),
    l = r.win,
    c = l.document,
    s = /^(error|api|speed|sum|avg|percent|custom|msg|setPage|setConfig|behavior|performance)$/,
    u = function(e) {

        var n = this;
        return a.call(n, e),
        n._initialPage = e.page  &&  r.safetyCall(e.page, [], e.page + "")  ||  null,
        n._isRobot = r.isRobot(),
        n._health = {

            errcount: 0,
            apisucc: 0,
            apifail: 0
        },
    n.beforeSend = function(e, t) {

        "error"   == =  e ? n._health.errcount++ : "api"   == =  e  &&  n._health[t.success ? "apisucc" : "apifail"]++
    },
!1  ! ==   e.enableInstanceAutoSend  &&  (n.initHandler(), n.initHook(), n.initFmpObserver(1e4), n._conf  &&  n._conf.behavior  &&  "function"  ==  typeof n.initBehavior  &&  n.initBehavior()),
Object.defineProperty  &&  l.addEventListener  &&  Object.defineProperty(n, "pipe", {

    set: n.sendPipe
}),
n
};
u.prototype = r.createObject(a.prototype),
r.ext(a._root.dftCon, {

    uid: null,
    setUsername: null,
    ignoreUrlPath: null,
    ignoreApiPath: null,
    urlHelper: [{

            rule: /\/([a-z\-_]+)?\d{
                2, 20
            }/g,
        target: "/$1**"
    }, /\/$/],
apiHelper: {

    rule: /\/([a-z\-_]+)?\d{
        2, 20
    }/g,
target: "/$1**"
},
ignoreUrlCase: !0,
imgUrl: "https://arms-retcode.aliyuncs.com/r.png?",
disableHook: !1,
autoSendPv: !0,
autoSendPerf: !0,
enableSPA: !1,
enableLinkTrace: !1,
linkType: "arms",
enableApiCors: !1,
sendResource: !0,
behavior: !0,
enableConsole: !1,
parseHash: function(e) {

    return (e ? r.cutUrlSearch(e.replace(/^#\/?/, "")) : "")  ||  "[index]"
},
parseResponse: function(e) {

    if (!e  ||  "object"  !=  typeof e) return {
    };
var n = e.code,
t = e.msg  ||  e.message  ||  e.subMsg  ||  e.errorMsg  ||  e.ret  ||  e.errorResponse  ||  "";
return "object"  ==  typeof t  &&  (n = n  ||  t.code, t = t.msg  ||  t.message  ||  t.info  ||  t.ret  ||  JSON.stringify(t)), {

    msg: t,
    code: n,
    success: !0
}
}
}),
r.ext(u.prototype, {

    constructor: u,
    _super: a,
    onReady: function(e) {

        var n = this;
        if (n.hasReady) return e();
        "complete"   == =  c.readyState ? (n.hasReady = !0, e()) : r.on(l, "load", (function() {

            n.hasReady = !0, e()
        }), !0)
},
getPage: function(e) {

    var n = this._conf,
    t = n.page,
    a = location,
    o = a.host + a.pathname;
    return t  &&  !e ? r.safetyCall(t, [], t + "") : this._initialPage  ||  r.filterByRule(n.ignoreUrlCase ? o.toLowerCase() : o, n.ignoreUrlPath ? n.ignoreUrlPath : n.urlHelper)
},
setPage: function(e, n) {

    var t = this,
    r = t.prevPage;
    if (!1  ! ==   n) {

        if (!e  ||  e   == =  r) return t;
        t.prevPage = e, clearTimeout(t.sendPVTimmer), t.handleUnload(1), t.resetPageview(), t.sendPVTimmer = setTimeout((function() {

            t.sendPV()
        }), 10)
} else t.prevPage = e;
return t._conf.page = e, t
},
setConfig: function(e, n) {

    if (e  &&  "object"  ==  typeof e) {

        r.verifyConfig(e), e = this.setImgUrl(e);
        var t = this._conf;
        if (this._conf = r.ext({
        }, t, e), !n) {

        var a = "disableHook";
        a in e  &&  t[a]  ! ==   e[a]  &&  (e[a] ? this.removeHook() : this.addHook()), (a = "enableSPA") in e  &&  t[a]  ! ==   e[a]  &&  this.bindHashChange(e[a])
    }
}
},
sendRequest: function(e) {

    o(e, this.getConfig("imgUrl"))
},
postData: function(e, n) {

    var t = {
    };
t[n] = e[n], delete e[n];
var a = "";
"object"  ==  typeof e  &&  (a = r.serialize(e)), i(t, this.getConfig("imgUrl") + a + "&post_res=")
},
sendPipe: function(e) {

    var n = this;
    if (!e  ||  !e.length) return n;
    try {

        if ("Array"   == =  r.T(e[0])) return r.each(e, (function(e) {

            return n.sendPipe(e)
        }));
    if ("Array"  ! ==   r.T(e)) return n;
    var t = e.shift();
    if (!s.test(t)) return n;
    n[t].apply(n, e)
} catch (e) {

return r.warn("[retcode] error in sendPipe", e), n
}
},
sendHealth: function() {

    var e = r.ext({
    }, this._health);
e.healthy = e.errcount > 0 ? 0 : 1, e.begin = Date.now();
var n = e.begin - this.sBegin;
e.stay = n, this._lg("health", e, 1), this._health = {

    errcount: 0,
    apisucc: 0,
    apifail: 0
}
},
createInstance: function(e) {

    e = r.ext({

        pid: this._conf.pid
    }, e);
var n = this.__proto__.constructor(e);
return e.page  &&  n.sendPV(), n
}
}),
t(937706)(u, l),
t(155850)(u, l, c),
t(638473)(u, l, c),
t(149447)(u, l),
t(452325)(u, l),
u._super = a,
u._root = a._root,
a.Browser = u,
e.exports = u
}
