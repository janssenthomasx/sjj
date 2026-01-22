/**
 * Module: module_155850
 * Original ID: 155850
 */

(e, n, t) => {

    e.exports = function(e, n, r) {

        var a = t(595956),
        o = t(910340),
        i = t(623151),
        l = null,
        c = r.documentElement,
        s = n.innerWidth  ||  c.clientWidth  ||  r.body.clientWidth,
        u = n.innerHeight  ||  c.clientHeight  ||  r.body.clientHeight,
        d = n.navigator.connection,
        f = {

            sr: screen.width + "x" + screen.height,
            vp: s + "x" + u,
            ct: d ? d.effectiveType  ||  d.type : ""
        },
    p = {
    },
m = function(e, n, t, o, i) {

    if (void 0   == =  n) {

        var l,
        c;
        if (!p[e]) {

            l = new RegExp(e + "=([^;
            ]+)");
        try {

            c = l.exec(r.cookie)
        } catch (e) {

        return a.warn("[retcode] can not get cookie:", e),
        null
    }
c  &&  (p[e] = c[1])
}
return p[e]
}
var s = e + "=" + n;
o  &&  (s  +=  ";
domain=" + o),
s  +=  ";
path=" + (i  ||  "/"),
t  &&  (s  +=  ";
max-age=" + t);
try {

    return r.cookie = s,
    !!r.cookie
} catch (e) {

return a.warn("[retcode] can not set cookie: ", e),
!1
}
},
h = function(e) {

    var n = e._conf.uid  ||  m("_nk_")  ||  m("_bl_uid");
    return n  ||  (n = a.uu(), m("_bl_uid", n, 15552e3)) ? n : null
};
return a.ext(e.prototype, {

    activeErrHandler: function(e) {

        return l  &&  !e  ||  (l = this), this
    },
errorHandler: function(e) {

    if (!e) return this;
    var n = e.type;
    if ("error"   == =  n) {

        var t = e.target  ||  e.srcElement;
        !t  ||  !t.tagName  ||  e.message  ||  e.filename  ||  e.lineno  ||  e.colno ? this.error(e.error  ||  {

            message: e.message
        }, e) : this.resourceErrorHandler(e)
} else "unhandledrejection"   == =  n  &&  a.T(e.reason, "Error")  &&  a.checkAutoError(e.reason)  &&  this.error(e.reason);
try {

    this.getConfig("behavior")  &&  this.reportBehavior  &&  this.reportBehavior()
} catch (e) {
}
return this
},
resourceErrorHandler: function(e) {

    var n = this,
    t = e.target  ||  e.srcElement;
    try {

        var r = n.getSrc(t),
        o = "string"  ==  typeof t.tagName ? t.tagName.toLowerCase() : "",
        i = n.getXPath(t, 5);
        return n._lg("resourceError", {

            src: r  &&  r.substring(0, 1e3),
            node_name: o,
            xpath: i
        }), n
} catch (e) {

return a.warn("[ARMS] resourceErrorHandler error :", e), n
}
},
getSrc: function(e) {

    var n = e.src  ||  e.href;
    try {

        if (!n) {

            var t = "object"   == =  ("string"  ==  typeof e.tagName ? e.tagName.toLowerCase() : ""),
            r = e.getAttribute("classid")  &&  "clsid:d27cdb6e-ae6d-11cf-96b8-444553540000"   == =  e.getAttribute("classid").toLowerCase()  ||  "application/x-shockwave-flash"   == =  e.getAttribute("type");
            t  &&  r  &&  (n = e.getAttribute("data")  ||  e.getAttribute("codebase")), n  ||  (n = e.outerHTML  ||  e.innerHTML)
        }
} catch (e) {

n = ""
}
return n
},
getXPath: function(e, n) {

    var t = e.id ? "#" + e.id : "",
    r = "string"  ==  typeof e.className ? "." + e.className.split(" ").join(".") : "",
    a = ("string"  ==  typeof e.tagName ? e.tagName.toLowerCase() : "") + t + r;
    return e.parentNode  &&  e.parentNode.tagName  &&  n - 1  !=  0 ? this.getXPath(e.parentNode, n - 1) + " > " + a : a
},
sendPerformance: function(e) {

    var n = this;
    n.onReady((function() {

        var t = i();
        t  &&  t.load  &&  t.load > 0  &&  (t.page = n.getPage(!0), e  &&  (t = a.ext(t, e)), t.autoSend = !0, n.performance(t))
    }))
},
sendResources: function(e) {

    var n = this;
    n.onReady((function() {

        var t = o();
        t  &&  t.load  &&  t.load > 0  &&  (t.load  &&  t.load  <=  2e3  ||  t.load  &&  t.load  <=  8e3  &&  Math.random() > .05  ||  (t.page = n.getPage(!0), t.dl = location.href, e  &&  (t = a.ext(t, e)), n._lg("res", t, n.getConfig("sample"))))
    }))
},
sendPV: function() {

    var e = this;
    e.onReady((function() {

        var t = function(e) {

            var t = h(e),
            a = n.devicePixelRatio  ||  1;
            return {

                uid: t,
                dt: r.title,
                dl: location.href,
                dr: r.referrer,
                dpr: a.toFixed(2),
                de: (r.characterSet  ||  r.defaultCharset  ||  "").toLowerCase(),
                ul: c.lang,
                begin: Date.now()
            }
    }(e);
t  &&  t.uid  &&  e._lg("pv", t, e.getConfig("pvSample"))
}))
},
commonInfo: function() {

    return f.uid = h(this), f.sid = function(e) {

        if (e.session) return e.session;
        var n;
        try {

            if ("object"  ==  typeof window  &&  "object"  ==  typeof sessionStorage  &&  "function"  ==  typeof sessionStorage.getItem) return "string"  ==  typeof(n = sessionStorage.getItem("_bl_sid")) ? (e.session = n, n) : (n = a.uu(), e.session = n, "function"  ==  typeof sessionStorage.setItem  &&  sessionStorage.setItem("_bl_sid", n), n)
        } catch (e) {

        a.warn("[ARMS] getSid error :", e)
    }
return e.session = n = a.uu(), n
}(this), f
},
handleUnload: function(e) {

    var n = Date.now();
    if (n - this._lastUnload < 200) return this;
    this._lastUnload = n, this.sendHealth(e), this.speedCache  &&  (this._lg("speed", this.speedCache), this.speedCache = null, clearTimeout(this.speedTimmer)), this.clear(!0)
},
bindHashChange: function(e) {

    var t = this;
    if (!e ^ t.hashChangeHandler) return t;
    e ? (t.hackHistoryState(), t.hashChangeHandler = function(e) {

        var n = t._conf.parseHash(location.hash);
        n  &&  t.setPage(n, !1  ! ==   e)
    }, t.stateChangeHandler = function(e) {

    var n = t._conf.parseHash(e.detail);
    n  &&  t.setPage(n)
}, a.on(n, "hashchange", t.hashChangeHandler), a.on(n, "historystatechange", t.stateChangeHandler), t.hashChangeHandler(!1)) : (a.off(n, "hashchange", t.hashChangeHandler), a.off(n, "historystatechange", t.stateChangeHandler), t.hashChangeHandler = null, t.stateChangeHandler = null)
},
initHandler: function() {

    var e = this;
    if (e.hasInitHandler) return e;
    var t = e._conf;
    return a.on(n, "beforeunload", (function() {

        e.handleUnload(0)
    })), e.bindHashChange(t.enableSPA), e.activeErrHandler(!1), e.hasInitHandler = !0, e
}
}),
a.on(n, "error", (function(e) {

    l  &&  l.errorHandler(e)
}), !1, !0).on(n, "unhandledrejection", (function(e) {

l  &&  l.errorHandler(e)
})),
e
}
}
