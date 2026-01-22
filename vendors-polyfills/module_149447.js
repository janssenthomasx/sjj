/**
 * Module: module_149447
 * Original ID: 149447
 */

(e, n, t) => {

    e.exports = function(e, n) {

        var r = t(595956),
        a = null,
        o = r.getCurDomain(),
        i = function(e, n, t, a, i, l, c, s, u, d, f, p, m) {

            var h = r.J(i)  ||  null,
            b = r.safetyCall(n, [h, a], null);
            if (!b) return !1;
            var g = b.code  ||  l,
            v = !("success" in b)  ||  b.success;
            e.api(t, v, c, g, b.msg, s, u, d, f, o, p, m)
        },
    l = "fetch",
    c = "__oFetch_",
    s = "__oXMLHttpRequest_",
    u = "XMLHttpRequest";
    return r.ext(e.prototype, {

        removeHook: function(e, t) {

            return a  &&  (t  ||  this   == =  a) ? (n[c]  &&  (n[l] = n[c], delete n[c]), n[s]  &&  (n[u] = n[s], delete n[s]), a = null, this) : this
        },
    addHook: function(e) {

        return !e  &&  a  ||  (a  ||  (function() {

            if ("function"  ==  typeof n[l]) {

                var e = n[l];
                n[c] = e, n[l] = function(t, l) {

                    var c = 1   == =  arguments.length ? [arguments[0]] : Array.apply(null, arguments),
                    s = a;
                    if (!s  ||  !s.api) return e.apply(n, c);
                    if (l  &&  ("HEAD"   == =  l.method  ||  "no-cors"   == =  l.mode)) return e.apply(n, c);
                    var u = Date.now(),
                    d = s._conf,
                    f = (t  &&  "string"  !=  typeof t ? t.url : t)  ||  "",
                    p = f;
                    f = r.cutUrlSearch(f);
                    var m = (d.ignore  ||  {
                    }).ignoreApis;
                if (!r.checkAPI(f, !0)  ||  r.ignoreByRule(f, m)) return e.apply(n, c);
                f = r.filterByRule(f, d.ignoreApiPath ? d.ignoreApiPath : d.apiHelper);
                var h = d.enableLinkTrace,
                b = "",
                g = "",
                v = s.getConfig("pid"),
                y = null,
                w = s.getConfig("sample"),
                x = s.getConfig("linkType"),
                k = 1;
                if (w  &&  !s.sampling(w)  &&  (k = 0), h) {

                    var O = "";
                    try {

                        O = location.origin ? location.origin : location.protocol + "//" + location.hostname + (location.port ? ":" + location.port : "")
                    } catch (e) {

                    O = ""
                }
            var E = r.checkSameOrigin(p, O);
            if (s.getConfig("enableApiCors")  ||  E) {

                if (t  &&  "string"  !=  typeof t) try {

                    if (c[0].headers  &&  "function"  ==  typeof c[0].headers.get  &&  "function"  ==  typeof c[0].headers.append)
                    if ("tracing"   == =  x) {

                        var C = c[0].headers.get("uber-trace-id");
                        C ? b = C.split(":")[0] : (C = s.getUberTraceId(k), c[0].headers.append("uber-trace-id", C["uber-trace-id"]), b = C.traceId), g = s.pageview
                    } else {

                    var P = c[0].headers.get("EagleEye-TraceID"),
                    _ = c[0].headers.get("EagleEye-SessionID"),
                    M = c[0].headers.get("EagleEye-pAppName");
                    P ? b = P : (b = s.getTraceId()["EagleEye-TraceID"], c[0].headers.append("EagleEye-TraceID", b)), _ ? g = _ : (g = s.getPageviewId()["EagleEye-SessionID"], c[0].headers.append("EagleEye-SessionID", g)), M  ||  c[0].headers.append("EagleEye-pAppName", v)
                }
        } catch (e) {

        r.warn("[retcode] fetch failed to set header, exception is :\n" + e)
    }
if (l)
if ("tracing"   == =  (l.headers = l.headers ? l.headers : {
}, x)) {

if (l.headers["uber-trace-id"]) b = l.headers["uber-trace-id"].split(":")[0];
else {

    var j = s.getUberTraceId(k);
    l.headers["uber-trace-id"] = j["uber-trace-id"], b = j.traceId
}
g = s.getPageviewId()["EagleEye-SessionID"]
} else l.headers["EagleEye-TraceID"] ? b = l.headers["EagleEye-TraceID"] : (b = s.getTraceId()["EagleEye-TraceID"], l.headers["EagleEye-TraceID"] = b), l.headers["EagleEye-SessionID"] ? g = l.headers["EagleEye-SessionID"] : (g = s.getPageviewId()["EagleEye-SessionID"], l.headers["EagleEye-SessionID"] = g), l.headers["EagleEye-pAppName"]  ||  (l.headers["EagleEye-pAppName"] = v)
}
}
return e.apply(n, c).then((function(e) {

    if (!s  ||  !s.api) return e;
    try {

        if (!e  ||  "function"  !=  typeof e.clone) return e;
        var n = e.clone(),
        t = n.headers;
        if (t  &&  "function"  ==  typeof t.get) {

            var a = t.get("content-type");
            if (a  &&  !/(text)|(json)/.test(a)) return e;
            if (!b) {

                var l = r.parseFetchHeaders(t);
                "object"  ==  typeof l  &&  l["eagleeye-traceid"]  &&  (b = l["eagleeye-traceid"], y = "response")
            }
    }
var m = Date.now() - u;
return n.text().then((function(e) {

    var a = r.getFetchSnapshot(c, e, t);
    n.ok ? i(s, d.parseResponse, f, p, e, n.status  ||  200, m, u, b, g, a, y, k) : s.api(f, !1, m, n.status  ||  404, n.statusText, u, b, g, a, o, y, k)
})), e
} catch (n) {

return r.warn("[ARMS] fetch response error :", n), e
}
})).catch((function(e) {

if (!s  ||  !s.api) throw e;
var n = Date.now() - u;
throw s.api(f, !1, n, e.name  ||  "Error", e.message, u, b, g, {
}, o), e
}))
}, n[l].toString = r.createFakeToString(l)
}
}(), function() {

if ("function"  ==  typeof n[u]) {

    var e, t = n[u];
    n[s] = t;
    var l = function(n) {

        var l = new t(n),
        c = a;
        if (!c  ||  !c.api  ||  !l.addEventListener) return l;
        var s, u, d, f = l.send,
        p = l.open,
        m = l.setRequestHeader,
        h = c._conf,
        b = (h.ignore  ||  {
        }).ignoreApis,
    g = c.getConfig("enableLinkTrace"),
    v = "",
    y = "",
    w = "",
    x = null,
    k = c.getConfig("sample"),
    O = c.getConfig("linkType"),
    E = 1;
    return k  &&  !c.sampling(k)  &&  (E = 0), l.open = function(n, t) {

        e = n;
        var a = 1   == =  arguments.length ? [arguments[0]] : Array.apply(null, arguments);
        p.apply(l, a), d = t  ||  "", u = r.cutUrlSearch(d);
        var o = !r.checkAPI(u, !0)  ||  r.ignoreByRule(u, b);
        if (u = u ? r.filterByRule(u, h.ignoreApiPath ? h.ignoreApiPath : h.apiHelper) : "", !o  &&  g) {

            var i = "";
            try {

                i = location.origin ? location.origin : location.protocol + "//" + location.hostname + (location.port ? ":" + location.port : "")
            } catch (e) {

            i = ""
        }
    var s = r.checkSameOrigin(d, i);
    if ((c.getConfig("enableApiCors")  ||  s)  &&  m  &&  "function"  ==  typeof m)
    if ("tracing"   == =  O) {

        var f = c.getUberTraceId(E);
        m.apply(l, ["uber-trace-id", f["uber-trace-id"]]), v = f.traceId, y = c.getPageviewId()["EagleEye-SessionID"]
    } else v = c.getTraceId()["EagleEye-TraceID"], m.apply(l, ["EagleEye-TraceID", v]), y = c.getPageviewId()["EagleEye-SessionID"], m.apply(l, ["EagleEye-SessionID", y]), w = c.getConfig("pid"), m.apply(l, ["EagleEye-pAppName", w])
}
}, l.send = function() {

s = Date.now();
var e = 1   == =  arguments.length ? [arguments[0]] : Array.apply(null, arguments);
f.apply(l, e)
}, r.on(l, "readystatechange", (function() {

if (u  &&  4   == =  l.readyState) {

    var n = Date.now() - s,
    t = r.getXhrSnapshot(d, e, l);
    if (!v) {

        var a = r.parseXhrHeaders("function"  ==  typeof l.getAllResponseHeaders  &&  l.getAllResponseHeaders()  ||  "");
        "object"  ==  typeof a  &&  a["eagleeye-traceid"]  &&  (v = a["eagleeye-traceid"], x = "response")
    }
if (l.status  >=  200  &&  l.status  <=  299) {

    var f = l.status  ||  200;
    if ("function"  ==  typeof l.getResponseHeader) {

        var p = l.getResponseHeader("Content-Type");
        if (p  &&  !/(text)|(json)/.test(p)) return
    }
l.responseType  &&  "text"  ! ==   l.responseType ? c.api(u, !0, n, f, "", s, v, y, {
}, o, x, E) : i(c, h.parseResponse, u, d, l.responseText, f, n, s, v, y, t, x, E)
} else c.api(u, !1, n, l.status  ||  "FAILED", l.statusText, s, v, y, t, o, x, E)
}
})), l
};
l.prototype = t.prototype, n[u] = l, n[u].toString = r.createFakeToString(u)
}
}()), a = this), this
},
initHook: function() {

    return this.hasInitHook  ||  (this.getConfig("disableHook")  ||  this.addHook(), this.hasInitHook = !0), this
}
}),
e
}
}
