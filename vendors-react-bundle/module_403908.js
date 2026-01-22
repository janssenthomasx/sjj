/**
 * Module: module_403908
 * Original ID: 403908
 * Dependencies: TIMEOUT, ABORT
 */

e => {

    "undefined"  ==  typeof window  &&  (window = {

        ctrl: {
        },
    lib: {
    }
}),
!window.ctrl  &&  (window.ctrl = {
}),
!window.lib  &&  (window.lib = {
}),
function(e, t) {

    function r() {

        var e = {
        },
    t = new f((function(t, r) {

        e.resolve = t, e.reject = r
    }));
return e.promise = t,
e
}

function n(e, t) {

    for (var r in t) void 0   == =  e[r]  &&  (e[r] = t[r]);
    return e
}

function i(e) {

    (document.getElementsByTagName("head")[0]  ||  document.getElementsByTagName("body")[0]  ||  document.firstElementChild  ||  document).appendChild(e)
}

function o() {

    if (window.etSign) window.__etReady = !0;
    else {

        window.etReady = function() {

            window.__etReady = !0
        };
    var e = document.createElement("script");
    e.id = "aplus-sufei",
    e.src = "//g.alicdn.com/secdev/entry/index.js",
    i(e)
}
}

function a(e) {

    var t = [];
    for (var r in e) e[r]  &&  t.push(r + "=" + encodeURIComponent(e[r]));
    return t.join("&")
}

function s(e) {

    return "[object Object]"  ==  {
    }.toString.call(e)
}

function u(e) {

    var t = new RegExp("(?:^|;
    \\s*)" + e + "\\=([^;
    ]+)(?:;
\\s*|$)").exec(document.cookie);
return t ? t[1] : void 0
}

function c(e, t, r) {

    var n = new Date;
    n.setTime(n.getTime() - 864e5);
    document.cookie = e + "=;
    path=/;
    domain=." + t + ";
    expires=" + n.toGMTString(),
    document.cookie = e + "=;
    path=/;
    domain=." + r + "." + t + ";
    expires=" + n.toGMTString()
}

function l(e, t) {

    for (var r = e.split("."), n = t.split("."), i = 0; 3 > i; i++) {

        var o = Number(r[i]),
        a = Number(n[i]);
        if (o > a) return 1;
        if (a > o) return -1;
        if (!isNaN(o)  &&  isNaN(a)) return 1;
        if (isNaN(o)  &&  !isNaN(a)) return -1
    }
return 0
}

function p(e) {

    this.id = "" + (new Date).getTime() + ++g,
    this.params = n(e  ||  {
    }, {

    v: "*",
    data: {
    },
type: "get",
dataType: "jsonp"
}),
this.params.type = this.params.type.toLowerCase(),
"object"  ==  typeof this.params.data  &&  (this.params.data = JSON.stringify(this.params.data)),
this.middlewares = m.slice(0)
}
var f = e.Promise,
d = (f  ||  {

    resolve: function() {
    }
}).resolve();
String.prototype.trim  ||  (String.prototype.trim = function() {

    return this.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "")
});
var h = {

    useJsonpResultType: !1,
    safariGoLogin: !0,
    useAlipayJSBridge: !1
},
m = [],
_ = {

    ERROR: -1,
    SUCCESS: 0,
    TOKEN_EXPIRED: 1,
    SESSION_EXPIRED: 2
};
(function() {

    var t = e.location.hostname;
    if (!t) {

        var r = e.parent.location.hostname;
        r  &&  ~r.indexOf("zebra.alibaba-inc.com")  &&  (t = r)
    }
var n = new RegExp("([^.]*?)\\.?((?:" + ["taobao.net", "taobao.com", "tmall.com", "tmall.hk", "alibaba-inc.com"].join(")|(?:").replace(/\./g, "\\.") + "))", "i"),
i = t.match(n)  ||  [],
o = i[2]  ||  "taobao.com",
a = i[1]  ||  "m";
"taobao.net"  ! ==   o  ||  "x"  ! ==   a  &&  "waptest"  ! ==   a  &&  "daily"  ! ==   a ? "taobao.net"   == =  o  &&  "demo"   == =  a ? a = "demo" : "alibaba-inc.com"   == =  o  &&  "zebra"   == =  a ? a = "zebra" : "waptest"  ! ==   a  &&  "wapa"  ! ==   a  &&  "m"  ! ==   a  &&  (a = "m") : a = "waptest";
var s = "h5api";
"taobao.net"   == =  o  &&  "waptest"   == =  a  &&  (s = "acs"), h.mainDomain = o, h.subDomain = a, h.prefix = s
})(),
function() {

    var t = e.navigator.userAgent,
    r = t.match(/WindVane[\/\s]([\d\.\_]+)/);
    r  &&  (h.WindVaneVersion = r[1]);
    var n = t.match(/AliApp\(([^\/]+)\/([\d\.\_]+)\)/i);
    n  &&  (h.AliAppName = n[1], h.AliAppVersion = n[2]);
    var i = t.match(/AMapClient\/([\d\.\_]+)/i);
    i  &&  (h.AliAppName = "AMAP", h.AliAppVersion = i[1])
}();
var y = /[Android|Adr]/.test(e.navigator.userAgent),
b = "AP"   == =  h.AliAppName  &&  l(h.AliAppVersion, "10.1.2")  >=  0  ||  "KB"   == =  h.AliAppName  &&  l(h.AliAppVersion, "7.1.62")  >=  0  ||  y  &&  "AMAP"   == =  h.AliAppName  &&  l(h.AliAppVersion, "1.0.1")  >=  0,
g = 0;
p.prototype.use = function(e) {

    if (!e) throw new Error("middleware is undefined");
    return this.middlewares.push(e),
    this
},
p.prototype.__processRequestMethod = function(e) {

    var t = this.params,
    r = this.options;
    "get"   == =  t.type  &&  "jsonp"   == =  t.dataType ? r.getJSONP = !0 : "get"   == =  t.type  &&  "originaljsonp"   == =  t.dataType ? r.getOriginalJSONP = !0 : "get"   == =  t.type  &&  "json"   == =  t.dataType ? r.getJSON = !0 : "post"   == =  t.type  &&  (r.postJSON = !0),
    e()
},
p.prototype.__processRequestType = function(r) {

    var n = this,
    i = this.params,
    o = this.options;
    if (!0   == =  h.H5Request  &&  (o.H5Request = !0), !0   == =  h.WindVaneRequest  &&  (o.WindVaneRequest = !0), !1   == =  o.H5Request  &&  !0   == =  o.WindVaneRequest) {

        if (!b  &&  (!t.windvane  ||  parseFloat(o.WindVaneVersion) < 5.4)) throw new Error("WINDVANE_NOT_FOUND::缺少WindVane环境");
        if (b  &&  !e.AlipayJSBridge) throw new Error("ALIPAY_NOT_READY::支付宝通道未准备好，支付宝请见 https://lark.alipay.com/mtbsdkdocs/mtopjssdkdocs/pucq6z")
    } else if (!0   == =  o.H5Request) o.WindVaneRequest = !1;
else if (void 0   == =  o.WindVaneRequest  &&  void 0   == =  o.H5Request) {

    if (t.windvane  &&  parseFloat(o.WindVaneVersion)  >=  5.4 ? o.WindVaneRequest = !0 : o.H5Request = !0, b) {

        if (o.WindVaneRequest = o.H5Request = void 0, e.AlipayJSBridge)
        if (s(i.data)) o.WindVaneRequest = !0;
        else try {

            s(JSON.parse(i.data)) ? o.WindVaneRequest = !0 : o.H5Request = !0
        } catch (e) {

        o.H5Request = !0
    } else o.H5Request = !0;
"AMAP"  ! ==   h.AliAppName  ||  i.useNebulaJSbridgeWithAMAP  ||  (o.WindVaneRequest = o.H5Request = void 0, o.H5Request = !0)
}
window.self  ! ==   window.top  &&  (o.H5Request = !0)
}
var a = e.navigator.userAgent.toLowerCase();
return a.indexOf("youku") > -1  &&  o.mainDomain.indexOf("youku.com") < 0  &&  (o.WindVaneRequest = !1, o.H5Request = !0),
o.mainDomain.indexOf("youku.com") > -1  &&  a.indexOf("youku") < 0  &&  (o.WindVaneRequest = !1, o.H5Request = !0),
r ? r().then((function() {

    var e = o.retJson.ret;
    if (e instanceof Array  &&  (e = e.join(", ")), !0   == =  o.WindVaneRequest  &&  b  &&  o.retJson.error  ||  !e  ||  e.indexOf("PARAM_PARSE_ERROR") > -1  ||  e.indexOf("HY_FAILED") > -1  ||  e.indexOf("HY_NO_HANDLER") > -1  ||  e.indexOf("HY_CLOSED") > -1  ||  e.indexOf("HY_EXCEPTION") > -1  ||  e.indexOf("HY_NO_PERMISSION") > -1) {

        if (!b  ||  !isNaN(o.retJson.error)  ||  -1  ! ==   o.retJson.error.indexOf("FAIL_SYS_ACCESS_DENIED")) return b  &&  s(i.data)  &&  (i.data = JSON.stringify(i.data)), h.H5Request = !0, n.__sequence([n.__processRequestType, n.__processToken, n.__processRequestUrl, n.middlewares, n.__processRequest]);
        void 0   == =  o.retJson.api  &&  void 0   == =  o.retJson.v  &&  (o.retJson.api = i.api, o.retJson.v = i.v, o.retJson.ret = [o.retJson.error + "::" + o.retJson.errorMessage], o.retJson.data = {
        })
}
})) : void 0
};
var T = "_m_h5_c",
S = "_m_h5_tk";
p.prototype.__getTokenFromAlipay = function() {

    var t = r(),
    n = this.options,
    i = (e.navigator.userAgent, !!location.protocol.match(/^https?\:$/));
    return !0   == =  n.useAlipayJSBridge  &&  !i  &&  b  &&  e.AlipayJSBridge  &&  e.AlipayJSBridge.call ? e.AlipayJSBridge.call("getMtopToken", (function(e) {

        e  &&  e.token  &&  (n.token = e.token), t.resolve()
    }), (function() {

    t.resolve()
})) : t.resolve(),
t.promise
},
p.prototype.__getTokenFromCookie = function() {

    var e = this.options;
    return e.CDR  &&  u(T) ? e.token = u(T).split(";
    ")[0] : e.token = e.token  ||  u(S),
    e.token  &&  (e.token = e.token.split("_")[0]),
    f.resolve()
},
p.prototype.__waitWKWebViewCookie = function(t) {

    var r = this.options;
    r.waitWKWebViewCookieFn  &&  r.H5Request  &&  e.webkit  &&  e.webkit.messageHandlers ? r.waitWKWebViewCookieFn(t) : t()
},
p.prototype.__processToken = function(e) {

    var t = this,
    r = this.options;
    return this.params,
    r.token  &&  delete r.token,
    !0  ! ==   r.WindVaneRequest ? d.then((function() {

        return t.__getTokenFromAlipay()
    })).then((function() {

    return t.__getTokenFromCookie()
})).then(e).then((function() {

var e = r.retJson,
n = e.ret;
if (n instanceof Array  &&  (n = n.join(", ")), n.indexOf("TOKEN_EMPTY") > -1  ||  (!0   == =  r.CDR  ||  !0   == =  r.syncCookieMode)  &&  n.indexOf("ILLEGAL_ACCESS") > -1  ||  n.indexOf("TOKEN_EXOIRED") > -1) {

    if (r.maxRetryTimes = r.maxRetryTimes  ||  5, r.failTimes = r.failTimes  ||  0, r.H5Request  &&  ++r.failTimes < r.maxRetryTimes) {

        var i = [t.__waitWKWebViewCookie, t.__processToken, t.__processRequestUrl, t.middlewares, t.__processRequest];
        if (!0   == =  r.syncCookieMode  &&  t.constructor.__cookieProcessorId  ! ==   t.id)
        if (t.constructor.__cookieProcessor) {

            i = [function(e) {

                    var r = function() {

                        t.constructor.__cookieProcessor = null, t.constructor.__cookieProcessorId = null, e()
                    };
                t.constructor.__cookieProcessor ? t.constructor.__cookieProcessor.then(r).catch(r) : e()
            }, t.__waitWKWebViewCookie, t.__processToken, t.__processRequestUrl, t.middlewares, t.__processRequest]
} else t.constructor.__cookieProcessor = t.__requestProcessor, t.constructor.__cookieProcessorId = t.id;
return t.__sequence(i)
}
r.maxRetryTimes > 0  &&  (c(T, r.pageDomain, "*"), c(S, r.mainDomain, r.subDomain), c("_m_h5_tk_enc", r.mainDomain, r.subDomain)), e.retType = _.TOKEN_EXPIRED
}
})) : void e()
},
p.prototype.__processRequestUrl = function(t) {

    var r = this.params,
    n = this.options;
    if (n.hostSetting  &&  n.hostSetting[e.location.hostname]) {

        var i = n.hostSetting[e.location.hostname];
        i.prefix  &&  (n.prefix = i.prefix),
        i.subDomain  &&  (n.subDomain = i.subDomain),
        i.mainDomain  &&  (n.mainDomain = i.mainDomain)
    }
if (!0   == =  n.H5Request) {

    var a = "//" + (n.prefix ? n.prefix + "." : "") + (n.subDomain ? n.subDomain + "." : "") + n.mainDomain + "/h5/" + r.api.toLowerCase() + "/" + r.v.toLowerCase() + "/",
    s = r.appKey  ||  ("waptest"   == =  n.subDomain ? "4272" : "12574478"),
    u = (new Date).getTime(),
    c = function(e) {

        function t(e, t) {

            return e << t | e >>> 32 - t
        }

    function r(e, t) {

        var r,
        n,
        i,
        o,
        a;
        return i = 2147483648 & e,
        o = 2147483648 & t,
        a = (1073741823 & e) + (1073741823 & t),
        (r = 1073741824 & e) & (n = 1073741824 & t) ? 2147483648 ^ a ^ i ^ o : r | n ? 1073741824 & a ? 3221225472 ^ a ^ i ^ o : 1073741824 ^ a ^ i ^ o : a ^ i ^ o
    }

function n(e, n, i, o, a, s, u) {

    return e = r(e, r(r(function(e, t, r) {

        return e & t | ~e & r
    }(n, i, o), a), u)),
r(t(e, s), n)
}

function i(e, n, i, o, a, s, u) {

    return e = r(e, r(r(function(e, t, r) {

        return e & r | t & ~r
    }(n, i, o), a), u)),
r(t(e, s), n)
}

function o(e, n, i, o, a, s, u) {

    return e = r(e, r(r(function(e, t, r) {

        return e ^ t ^ r
    }(n, i, o), a), u)),
r(t(e, s), n)
}

function a(e, n, i, o, a, s, u) {

    return e = r(e, r(r(function(e, t, r) {

        return t ^ (e | ~r)
    }(n, i, o), a), u)),
r(t(e, s), n)
}

function s(e) {

    var t,
    r = "",
    n = "";
    for (t = 0; 3  >=  t; t++) r  +=  (n = "0" + (e >>> 8 * t & 255).toString(16)).substr(n.length - 2, 2);
    return r
}
var u,
c,
l,
p,
f,
d,
h,
m,
_,
y;
for (e = function(e) {

    e = e.replace(/\r\n/g, "\n");
    for (var t = "", r = 0; r < e.length; r++) {

        var n = e.charCodeAt(r);
        128 > n ? t  +=  String.fromCharCode(n) : n > 127  &&  2048 > n ? (t  +=  String.fromCharCode(n >> 6 | 192), t  +=  String.fromCharCode(63 & n | 128)) : (t  +=  String.fromCharCode(n >> 12 | 224), t  +=  String.fromCharCode(n >> 6 & 63 | 128), t  +=  String.fromCharCode(63 & n | 128))
    }
return t
}(e), y = function(e) {

for (var t, r = e.length, n = r + 8, i = 16 * ((n - n % 64) / 64 + 1), o = new Array(i - 1), a = 0, s = 0; r > s;) a = s % 4 * 8, o[t = (s - s % 4) / 4] = o[t] | e.charCodeAt(s) << a, s++;
return a = s % 4 * 8, o[t = (s - s % 4) / 4] = o[t] | 128 << a, o[i - 2] = r << 3, o[i - 1] = r >>> 29, o
}(e), d = 1732584193, h = 4023233417, m = 2562383102, _ = 271733878, u = 0; u < y.length; u  +=  16) c = d,
l = h,
p = m,
f = _,
d = n(d, h, m, _, y[u + 0], 7, 3614090360),
_ = n(_, d, h, m, y[u + 1], 12, 3905402710),
m = n(m, _, d, h, y[u + 2], 17, 606105819),
h = n(h, m, _, d, y[u + 3], 22, 3250441966),
d = n(d, h, m, _, y[u + 4], 7, 4118548399),
_ = n(_, d, h, m, y[u + 5], 12, 1200080426),
m = n(m, _, d, h, y[u + 6], 17, 2821735955),
h = n(h, m, _, d, y[u + 7], 22, 4249261313),
d = n(d, h, m, _, y[u + 8], 7, 1770035416),
_ = n(_, d, h, m, y[u + 9], 12, 2336552879),
m = n(m, _, d, h, y[u + 10], 17, 4294925233),
h = n(h, m, _, d, y[u + 11], 22, 2304563134),
d = n(d, h, m, _, y[u + 12], 7, 1804603682),
_ = n(_, d, h, m, y[u + 13], 12, 4254626195),
m = n(m, _, d, h, y[u + 14], 17, 2792965006),
d = i(d, h = n(h, m, _, d, y[u + 15], 22, 1236535329), m, _, y[u + 1], 5, 4129170786),
_ = i(_, d, h, m, y[u + 6], 9, 3225465664),
m = i(m, _, d, h, y[u + 11], 14, 643717713),
h = i(h, m, _, d, y[u + 0], 20, 3921069994),
d = i(d, h, m, _, y[u + 5], 5, 3593408605),
_ = i(_, d, h, m, y[u + 10], 9, 38016083),
m = i(m, _, d, h, y[u + 15], 14, 3634488961),
h = i(h, m, _, d, y[u + 4], 20, 3889429448),
d = i(d, h, m, _, y[u + 9], 5, 568446438),
_ = i(_, d, h, m, y[u + 14], 9, 3275163606),
m = i(m, _, d, h, y[u + 3], 14, 4107603335),
h = i(h, m, _, d, y[u + 8], 20, 1163531501),
d = i(d, h, m, _, y[u + 13], 5, 2850285829),
_ = i(_, d, h, m, y[u + 2], 9, 4243563512),
m = i(m, _, d, h, y[u + 7], 14, 1735328473),
d = o(d, h = i(h, m, _, d, y[u + 12], 20, 2368359562), m, _, y[u + 5], 4, 4294588738),
_ = o(_, d, h, m, y[u + 8], 11, 2272392833),
m = o(m, _, d, h, y[u + 11], 16, 1839030562),
h = o(h, m, _, d, y[u + 14], 23, 4259657740),
d = o(d, h, m, _, y[u + 1], 4, 2763975236),
_ = o(_, d, h, m, y[u + 4], 11, 1272893353),
m = o(m, _, d, h, y[u + 7], 16, 4139469664),
h = o(h, m, _, d, y[u + 10], 23, 3200236656),
d = o(d, h, m, _, y[u + 13], 4, 681279174),
_ = o(_, d, h, m, y[u + 0], 11, 3936430074),
m = o(m, _, d, h, y[u + 3], 16, 3572445317),
h = o(h, m, _, d, y[u + 6], 23, 76029189),
d = o(d, h, m, _, y[u + 9], 4, 3654602809),
_ = o(_, d, h, m, y[u + 12], 11, 3873151461),
m = o(m, _, d, h, y[u + 15], 16, 530742520),
d = a(d, h = o(h, m, _, d, y[u + 2], 23, 3299628645), m, _, y[u + 0], 6, 4096336452),
_ = a(_, d, h, m, y[u + 7], 10, 1126891415),
m = a(m, _, d, h, y[u + 14], 15, 2878612391),
h = a(h, m, _, d, y[u + 5], 21, 4237533241),
d = a(d, h, m, _, y[u + 12], 6, 1700485571),
_ = a(_, d, h, m, y[u + 3], 10, 2399980690),
m = a(m, _, d, h, y[u + 10], 15, 4293915773),
h = a(h, m, _, d, y[u + 1], 21, 2240044497),
d = a(d, h, m, _, y[u + 8], 6, 1873313359),
_ = a(_, d, h, m, y[u + 15], 10, 4264355552),
m = a(m, _, d, h, y[u + 6], 15, 2734768916),
h = a(h, m, _, d, y[u + 13], 21, 1309151649),
d = a(d, h, m, _, y[u + 4], 6, 4149444226),
_ = a(_, d, h, m, y[u + 11], 10, 3174756917),
m = a(m, _, d, h, y[u + 2], 15, 718787259),
h = a(h, m, _, d, y[u + 9], 21, 3951481745),
d = r(d, c),
h = r(h, l),
m = r(m, p),
_ = r(_, f);
return (s(d) + s(h) + s(m) + s(_)).toLowerCase()
}(n.token + "&" + u + "&" + s + "&" + r.data),
l = {

    jsv: "2.7.2",
    appKey: s,
    t: u,
    sign: c
},
p = {

    data: r.data,
    ua: r.ua
};
Object.keys(r).forEach((function(e) {

    void 0   == =  l[e]  &&  void 0   == =  p[e]  &&  "headers"  ! ==   e  &&  "ext_headers"  ! ==   e  &&  "ext_querys"  ! ==   e  &&  (l[e] = r[e])
})),
r.ext_querys  &&  Object.keys(r.ext_querys).forEach((function(e) {

    l[e] = r.ext_querys[e]
})),
n.getJSONP ? l.type = "jsonp" : n.getOriginalJSONP ? l.type = "originaljsonp" : (n.getJSON  ||  n.postJSON)  &&  (l.type = "originaljson"),
void 0  ! ==   r.valueType  &&  ("original"   == =  r.valueType ? n.getJSONP  ||  n.getOriginalJSONP ? l.type = "originaljsonp" : (n.getJSON  ||  n.postJSON)  &&  (l.type = "originaljson") : "string"   == =  r.valueType  &&  (n.getJSONP  ||  n.getOriginalJSONP ? l.type = "jsonp" : (n.getJSON  ||  n.postJSON)  &&  (l.type = "json"))),
!0   == =  n.useJsonpResultType  &&  "originaljson"   == =  l.type  &&  delete l.type,
n.dangerouslySetProtocol  &&  (a = n.dangerouslySetProtocol + ":" + a),
"5.0"   == =  r.SV  &&  (a  +=  "5.0/", o()),
n.querystring = l,
n.postdata = p,
n.path = a
}
t()
},
p.prototype.__processUnitPrefix = function(e) {

    e()
};
var R = 0;
p.prototype.__requestJSONP = function(e) {

    function t(e) {

        if (l  &&  clearTimeout(l), p.parentNode  &&  p.parentNode.removeChild(p), "TIMEOUT"   == =  e) window[c] = function() {

            window[c] = void 0;
            try {

                delete window[c]
            } catch (e) {
        }
};
else {

    window[c] = void 0;
    try {

        delete window[c]
    } catch (e) {
}
}
}
var n = r(),
o = this.params,
s = this.options,
u = o.timeout  ||  2e4,
c = "mtopjsonp" + (o.jsonpIncPrefix  ||  "") + ++R,
l = setTimeout((function() {

    e(s.timeoutErrMsg  ||  "TIMEOUT::接口超时"), t("TIMEOUT")
}), u);
s.querystring.callback = c;
var p = document.createElement("script"),
f = s.path + "?" + a(s.querystring) + "&" + a(s.postdata);
return "5.0"   == =  o.SV  &&  window.etSign  &&  (f  +=  "&bx_et=" + window.etSign(f)),
p.src = f,
p.async = !0,
p.onerror = function() {

    t("ABORT"),
    e(s.abortErrMsg  ||  "ABORT::接口异常退出")
},
window[c] = function() {

    s.results = Array.prototype.slice.call(arguments),
    t(),
    n.resolve()
},
i(p),
n.promise
},
p.prototype.__requestJSON = function(t) {

    function n(e) {

        p  &&  clearTimeout(p),
        "TIMEOUT"   == =  e  &&  c.abort()
    }
var i = r(),
o = this.params,
s = this.options,
c = new e.XMLHttpRequest,
l = o.timeout  ||  2e4,
p = setTimeout((function() {

    t(s.timeoutErrMsg  ||  "TIMEOUT::接口超时"), n("TIMEOUT")
}), l);
s.CDR  &&  u(T)  &&  (s.querystring.c = decodeURIComponent(u(T))),
c.onreadystatechange = function() {

    if (4  ==  c.readyState) {

        var e,
        r,
        o = c.status;
        if (o  >=  200  &&  300 > o  ||  304  ==  o) {

            n(),
            e = c.responseText,
            r = c.getAllResponseHeaders()  ||  "";
            try {

                (e = /^\s*$/.test(e) ? {
                } : JSON.parse(e)).responseHeaders = r,
            s.results = [e],
            i.resolve()
        } catch (e) {

        t("PARSE_JSON_ERROR::解析JSON失败")
    }
} else n("ABORT"),
t(s.abortErrMsg  ||  "ABORT::接口异常退出")
}
};
var f,
d,
h = s.path + "?" + a(s.querystring);
s.getJSON ? (f = "GET", h  +=  "&" + a(s.postdata)) : s.postJSON  &&  (f = "POST", d = a(s.postdata)),
"5.0"   == =  o.SV  &&  window.etSign  &&  (h  +=  "&bx_et=" + window.etSign(h)),
c.open(f, h, !0),
c.withCredentials = !0,
c.setRequestHeader("Accept", "application/json"),
c.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
var m = o.ext_headers  ||  o.headers;
if (m)
for (var _ in m) c.setRequestHeader(_, m[_]);
return c.send(d),
i.promise
},
p.prototype.__requestWindVane = function(e) {

    function n(e) {

        if (a.results = [e], e  &&  e.stat  &&  e.stat.falcoId) {

            var r = function() {
            },
        n = {

            mtopStart: T,
            mtopEnd: Date.now(),
            falcoId: e.stat.falcoId
        };
    t.windvane.call(R, "falcoExtend", n, r, r)
}
i.resolve()
}
var i = r(),
o = this.params,
a = this.options,
s = o.data,
u = o.api,
c = o.v,
l = a.postJSON ? 1 : 0,
p = a.getJSON  ||  a.postJSON  ||  a.getOriginalJSONP ? "originaljson" : "";
void 0  ! ==   o.valueType  &&  ("original"   == =  o.valueType ? p = "originaljson" : "string"   == =  o.valueType  &&  (p = "")),
!0   == =  a.useJsonpResultType  &&  (p = "");
var f,
d,
h = "https"   == =  location.protocol ? 1 : 0,
m = o.isSec  ||  0,
_ = o.sessionOption  ||  "AutoLoginOnly",
y = o.ecode  ||  0,
b = o.ext_headers  ||  {
},
g = o.ext_querys  ||  {
};
f = 2 * (d = void 0  ! ==   o.timer ? parseInt(o.timer) : void 0  ! ==   o.timeout ? parseInt(o.timeout) : 2e4);
var T = Date.now();
!0   == =  o.needLogin  &&  void 0   == =  o.sessionOption  &&  (_ = "AutoLoginAndManualLogin"),
void 0  ! ==   o.secType  &&  void 0   == =  o.isSec  &&  (m = o.secType);
var S = {

    api: u,
    v: c,
    post: String(l),
    type: p,
    isHttps: String(h),
    ecode: String(y),
    isSec: String(m),
    param: JSON.parse(s),
    timer: d,
    needLogin: !!o.needLogin,
    sessionOption: _,
    ext_headers: b,
    ext_querys: g
};
o.ttid  &&  !0   == =  a.dangerouslySetWVTtid  &&  (S.ttid = o.ttid),
Object.assign  &&  o.dangerouslySetWindvaneParams  &&  Object.assign(S, o.dangerouslySetWindvaneParams);
var R = "MtopWVPlugin";
return "string"  ==  typeof o.customWindVaneClassName  &&  (R = o.customWindVaneClassName),
t.windvane.call(R, "send", S, n, n, f),
i.promise
},
p.prototype.__requestAlipay = function(t) {

    var n = r(),
    i = this.params,
    o = this.options,
    a = {

        apiName: i.api,
        apiVersion: i.v,
        needEcodeSign: "1"   == =  String(i.ecode),
        headers: i.ext_headers  ||  {
        },
    usePost: !!o.postJSON
};
s(i.data)  ||  (i.data = JSON.parse(i.data)),
a.data = i.data,
i.ttid  &&  !0   == =  o.dangerouslySetWVTtid  &&  (a.ttid = i.ttid),
(o.getJSON  ||  o.postJSON  ||  o.getOriginalJSONP)  &&  (a.type = "originaljson"),
void 0  ! ==   i.valueType  &&  ("original"   == =  i.valueType ? a.type = "originaljson" : "string"   == =  i.valueType  &&  delete a.type),
!0   == =  o.useJsonpResultType  &&  delete a.type,
Object.assign  &&  i.dangerouslySetAlipayParams  &&  Object.assign(a, i.dangerouslySetAlipayParams);
var u = "mtop";
return "string"  ==  typeof i.customAlipayJSBridgeApi  &&  (u = i.customAlipayJSBridgeApi),
e.AlipayJSBridge.call(u, a, (function(e) {

    o.results = [e], n.resolve()
})),
n.promise
},
p.prototype.__processRequest = function(e, t) {

    var r = this;
    return d.then((function() {

        var e = r.options;
        if (e.H5Request  &&  (e.getJSONP  ||  e.getOriginalJSONP)) return r.__requestJSONP(t);
        if (e.H5Request  &&  (e.getJSON  ||  e.postJSON)) return r.__requestJSON(t);
        if (e.WindVaneRequest) return b ? r.__requestAlipay(t) : r.__requestWindVane(t);
        throw new Error("UNEXCEPT_REQUEST::错误的请求类型")
    })).then(e).then((function() {

    var e = r.options,
    t = (r.params, e.results[0]),
    n = t  &&  t.ret  ||  [];
    t.ret = n, n instanceof Array  &&  (n = n.join(", "));
    var i = t.c;
    e.CDR  &&  i  &&  function(e, t, r) {

        var n = r  ||  {
        };
    document.cookie = e.replace(/[^+#$&^`|]/g, encodeURIComponent).replace("(", "%28").replace(")", "%29") + "=" + t.replace(/[^+#$&/:<-\[\]-
    }]/g, encodeURIComponent) + (n.domain ? ";
domain=" + n.domain : "") + (n.path ? ";
path=" + n.path : "") + (n.secure ? ";
secure" : "") + (n.httponly ? ";
HttpOnly" : "") + (n.sameSite ? ";
Samesite=" + n.sameSite : "")
}(T, i, {

domain: e.pageDomain,
path: "/",
secure: e.secure,
sameSite: e.sameSite
}), n.indexOf("SUCCESS") > -1 ? t.retType = _.SUCCESS : t.retType = _.ERROR, e.retJson = t
}))
}, p.prototype.__sequence = function(e) {

var t = this,
n = [],
i = [];
e.forEach((function e(o) {

    if (o instanceof Array) o.forEach(e);
    else {

        var a, s = r(),
        u = r();
        n.push((function() {

            return s = r(), (a = o.call(t, (function(e) {

                return s.resolve(e), u.promise
            }), (function(e) {

            return s.reject(e), u.promise
        })))  &&  (a = a.catch((function(e) {

        s.reject(e)
    }))), s.promise
})), i.push((function(e) {

return u.resolve(e), a
}))
}
}));
for (var o, a = d; o = n.shift();) a = a.then(o);
for (; o = i.pop();) a = a.then(o);
return a
};
var v = function(e) {

    if (h.EtRequest  &&  !window.__etReady) {

        o();
        var t, r, n = Number(h.EtLoadTimeout)  ||  5e3,
        i = !1;
        window.etReady = function() {

            window.__etReady = !0, i  ||  (i = !0, e())
        };
    var a = function() {

        t  &&  clearInterval(t), r  &&  clearTimeout(r), i  ||  (i = !0, e())
    };
t = setInterval((function() {

    try {

        window.etSign  &&  (window.__etReady = !0, a()), window.etReady  &&  !window.__etReady  &&  (window.etReady = function() {

            window.__etReady = !0, a()
        })
} catch (e) {

a()
}
}), 100), r = setTimeout((function() {

a()
}), n)
} else e()
},
w = function(e) {

    e()
};
p.prototype.request = function(r) {

    var i = this;
    if (this.options = n(r  ||  {
    }, h), !f) {

    var o = "当前浏览器不支持Promise，请在windows对象上挂载Promise对象";
    throw t.mtop = {

        ERROR: o
    }, new Error(o)
}
var a = f.resolve([v, w]).then((function(e) {

    var t = e[0],
    r = e[1];
    return i.__sequence([t, i.__processRequestMethod, i.__processRequestType, i.__processToken, i.__processRequestUrl, i.middlewares, i.__processRequest, r])
})).then((function() {

var e = i.options.retJson;
return e.retType  ! ==   _.SUCCESS ? f.reject(e) : i.options.successCallback ? void i.options.successCallback(e) : f.resolve(e)
})).catch((function(e) {

var r;
return e instanceof Error ? (console.error(e.stack), r = {

    ret: [e.message],
    stack: [e.stack],
    retJson: _.ERROR
}) : r = "string"  ==  typeof e ? {

ret: [e],
retJson: _.ERROR
} : void 0  ! ==   e ? e : i.options.retJson, t.mtop.errorListener  &&  t.mtop.errorListener({

api: i.params.api,
data: i.params.data,
v: i.params.v,
retJson: r
}), i.options.failureCallback ? void i.options.failureCallback(r) : f.reject(r)
}));
return this.__processRequestType(), i.options.H5Request  &&  (i.constructor.__firstProcessor  ||  (i.constructor.__firstProcessor = a), v = function(e) {

    i.constructor.__firstProcessor.then(e).catch(e)
}), ("get"   == =  this.params.type  &&  "json"   == =  this.params.dataType  ||  "post"   == =  this.params.type)  &&  (r.pageDomain = r.pageDomain  ||  function(e) {

try {

    return ".com"  ! ==   e.substring(e.lastIndexOf(".")) ? (e.split(".")  ||  []).length  <=  3 ? e : e.split(".").slice(1).join(".") : e.substring(e.lastIndexOf(".", e.lastIndexOf(".") - 1) + 1)
} catch (t) {

return e.substring(e.lastIndexOf(".", e.lastIndexOf(".") - 1) + 1)
}
}(e.location.hostname), r.mainDomain  ! ==   r.pageDomain  &&  (r.maxRetryTimes = 4, r.CDR = !0)), this.__requestProcessor = a, a
}, t.mtop = function(e) {

return new p(e)
}, t.mtop.request = function(e, t, r) {

var n = {

    H5Request: e.H5Request,
    WindVaneRequest: e.WindVaneRequest,
    LoginRequest: e.LoginRequest,
    AntiCreep: e.AntiCreep,
    AntiFlood: e.AntiFlood,
    successCallback: t,
    failureCallback: r  ||  t
};
return new p(e).request(n)
}, t.mtop.H5Request = function(e, t, r) {

var n = {

    H5Request: !0,
    successCallback: t,
    failureCallback: r  ||  t
};
return new p(e).request(n)
}, t.mtop.middlewares = m, t.mtop.config = h, t.mtop.RESPONSE_TYPE = _, t.mtop.CLASS = p
}(window, window.lib  ||  (window.lib = {
})),
function(e, t) {

    function r(e) {

        return e.preventDefault(), !1
    }

function n(t, n) {

    var i = navigator.userAgent.match(/.*(iPhone|iPad|Android|ios|SymbianOS|Windows Phone).*/i),
    o = i  &&  n.h5url ? n.h5url : n.url,
    a = n.dialogSize,
    s = this,
    u = e.dpr  ||  1,
    c = document.createElement("div"),
    l = document.documentElement.getBoundingClientRect(),
    p = Math.max(l.width, window.innerWidth) / u,
    f = window.innerHeight / u;
    c.style.cssText = ["-webkit-transform:scale(" + u + ") translateZ(0)", "-ms-transform:scale(" + u + ") translateZ(0)", "transform:scale(" + u + ") translateZ(0)", "-webkit-transform-origin:0 0", "-ms-transform-origin:0 0", "transform-origin:0 0", "width:" + p + "px", "height:" + f + "px", "z-index:2147483647", "position: fixed", "left:0", "top:0px", "background:" + (p > 800 ? "rgba(0, 0, 0, .5)" : "#FFF"), "display:none"].join(";
    ");
    var d = document.createElement("div");
    d.style.cssText = ["width:100%", "height:52px", "background:transparent", "line-height:52px", "text-align:left", "box-sizing:border-box", "padding-left:20px", "position:absolute", "left:0", "top:0", "font-size:16px", "font-weight:bold", "color:#333"].join(";
    "), d.innerText = t;
    var h = document.createElement("img");
    h.style.cssText = ["display:block", "position:absolute", "margin-top:15px", "right:0", "top:0", "height:15px", "line-height:52px", "padding:0 20px", "color:#999"].join(";
    "), h.src = "https://gw.alicdn.com/tfs/TB1QZN.CYj1gK0jSZFuXXcrHpXa-200-200.png";
    var m = document.createElement("iframe");
    if (m.style.cssText = ["width:100%", "height:100%", "border:0", "overflow:hidden"].join(";
    "), i) d.appendChild(h), c.appendChild(d);
    else {

        var _ = a  &&  a.width  ||  "420px",
        y = a  &&  a.height  ||  "320px",
        b = 50,
        g = 50,
        T = 24,
        S = -39;
        y.indexOf("px") > -1 ? T  -=  Number(y.replace("px", "")) / 2 : y.indexOf("%") > -1  &&  (b  -=  Number(y.replace("%", "")) / 2), _.indexOf("px") > -1 ? S  +=  Number(_.replace("px", "")) / 2 : _.indexOf("%") > -1  &&  (g  +=  Number(_.replace("%", "")) / 2), h.style.cssText = ["position:absolute", "width:15px", "height:15px", "top:" + b + "%", "left:" + g + "%", "cursor: pointer", "border:0", "z-index:1", "overflow:hidden", "margin-top:" + T + "px", "margin-left:" + S + "px"].join(";
        "), c.appendChild(h), m.style.cssText = ["position:absolute", "top:0px", "left:0px", "bottom:0px", "right:0px", "margin:auto", "width:" + _, "height:" + y, "border:0", "background:#FFF", "overflow:hidden", "border-radius:18px"].join(";
        ")
    }
c.appendChild(m), c.className = "J_MIDDLEWARE_FRAME_WIDGET", document.body.appendChild(c), m.src = o, h.addEventListener("click", (function() {

    s.hide();
    var e = document.createEvent("HTMLEvents");
    e.initEvent("close", !1, !1), c.dispatchEvent(e)
}), !1), this.addEventListener = function() {

c.addEventListener.apply(c, arguments)
}, this.removeEventListener = function() {

c.removeEventListener.apply(c, arguments)
}, this.show = function() {

document.addEventListener("touchmove", r, !1), c.style.display = "block", window.scrollTo(0, 0)
}, this.hide = function() {

document.removeEventListener("touchmove", r), window.scrollTo(0, -l.top), c.parentNode  &&  c.parentNode.removeChild(c)
}
}
if (!t  ||  !t.mtop  ||  t.mtop.ERROR) throw new Error("Mtop 初始化失败！");
var i = e.Promise,
o = t.mtop.CLASS,
a = t.mtop.config,
s = t.mtop.RESPONSE_TYPE;
t.mtop.middlewares.push((function(e) {

    var r = this,
    n = this.options,
    i = this.params;
    return e().then((function() {

        var e = n.retJson,
        o = e.ret,
        u = navigator.userAgent.toLowerCase(),
        c = u.indexOf("safari") > -1  &&  u.indexOf("chrome") < 0  &&  u.indexOf("qqbrowser") < 0;
        if (o instanceof Array  &&  (o = o.join(", ")), (o.indexOf("SESSION_EXPIRED") > -1  ||  o.indexOf("SID_INVALID") > -1  ||  o.indexOf("AUTH_REJECT") > -1  ||  o.indexOf("NEED_LOGIN") > -1)  &&  (e.retType = s.SESSION_EXPIRED, !n.WindVaneRequest  &&  (!0   == =  a.LoginRequest  ||  !0   == =  n.LoginRequest  ||  !0   == =  i.needLogin))) {

            if (!t.login) throw new Error("LOGIN_NOT_FOUND::缺少lib.login");
            if (!0  ! ==   n.safariGoLogin  ||  !c  ||  "taobao.com"   == =  n.pageDomain) return t.login.goLoginAsync().then((function(e) {

                return r.__sequence([r.__processToken, r.__processRequestUrl, r.__processUnitPrefix, r.middlewares, r.__processRequest])
            })).catch((function(e) {

            throw "CANCEL"   == =  e ? new Error("LOGIN_CANCEL::用户取消登录") : new Error("LOGIN_FAILURE::用户登录失败")
        }));
    t.login.goLogin()
}
}))
})), t.mtop.loginRequest = function(e, t, r) {

var n = {

    LoginRequest: !0,
    H5Request: !0,
    successCallback: t,
    failureCallback: r  ||  t
};
return new o(e).request(n)
}, t.mtop.antiFloodRequest = function(e, t, r) {

var n = {

    AntiFlood: !0,
    successCallback: t,
    failureCallback: r  ||  t
};
return new o(e).request(n)
}, t.mtop.middlewares.push((function(e) {

var t = this.options;
return this.params, !0  ! ==   t.H5Request  ||  !0  ! ==   a.AntiFlood  &&  !0  ! ==   t.AntiFlood ? void e() : e().then((function() {

    var e = t.retJson,
    r = e.ret;
    r instanceof Array  &&  (r = r.join(", ")), r.indexOf("FAIL_SYS_USER_VALIDATE") > -1  &&  e.data.url  &&  (t.AntiFloodReferer ? location.href = e.data.url.replace(/(http_referer=).+/, "$1" + t.AntiFloodReferer) : location.href = e.data.url)
}))
})), t.mtop.antiCreepRequest = function(e, t, r) {

var n = {

    AntiCreep: !0,
    successCallback: t,
    failureCallback: r  ||  t
};
return new o(e).request(n)
}, t.mtop.middlewares.push((function(t) {

var r = this,
o = this.options,
s = this.params;
return !1  ! ==   o.AntiCreep  &&  (o.AntiCreep = !0), !0  ! ==   s.forceAntiCreep  &&  !0  ! ==   o.H5Request  ||  !0  ! ==   a.AntiCreep  &&  !0  ! ==   o.AntiCreep ? void t() : t().then((function() {

    var t = o.retJson,
    a = t.ret;
    if (a instanceof Array  &&  (a = a.join(", ")), a.indexOf("CHECKJS_FLAG") > -1  &&  t.uuid  &&  t.serid) {

        try {

            var u = !!window.document._sufei_data2,
            c = new Image,
            l = "https://fourier.taobao.com/ts?ext=200&uuid=" + t.uuid + "&serid=" + t.serid + "&sufei=" + u;
            window.location  &&  location.href  &&  (l  +=  "&href == " + location.href.substr(0, 128)), window.__fyModule  &&  (l  +=  "&fyModuleLoad=" + window.__fyModule.load + "&fyModuleInit=" + window.__fyModule.init), window.__umModule  &&  (l  +=  "&umModuleLoad=" + window.__umModule.load + "&umModuleInit=" + window.__umModule.init), window.__uabModule  &&  (l  +=  "&uabModuleLoad=" + window.__uabModule.load + "&uabModuleInit=" + window.__uabModule.init), window.__ncModule  &&  (l  +=  "&ncModuleLoad=" + window.__ncModule.load + "&ncModuleInit=" + window.__ncModule.init), window.__nsModule  &&  (l  +=  "&nsModuleLoad=" + window.__nsModule.load + "&nsModuleInit=" + window.__nsModule.init), window.__etModule  &&  (l  +=  "&etModuleLoad=" + window.__etModule.load + "&etModuleInit=" + window.__etModule.init), c.src = l, document.body.appendChild(c)
        } catch (e) {
    }
return r.__sequence([r.__processToken, r.__processRequestUrl, r.__processUnitPrefix, r.middlewares, r.__processRequest])
}
if ((a.indexOf("RGV587_ERROR::SM") > -1  ||  a.indexOf("ASSIST_FLAG") > -1)  &&  t.data.url) {

    var p = "_m_h5_smt",
    f = function(e) {

        var t = new RegExp("(?:^|;
        \\s*)" + e + "\\=([^;
        ]+)(?:;
    \\s*|$)").exec(document.cookie);
    return t ? t[1] : void 0
}(p),
d = !1;
if (!0   == =  o.saveAntiCreepToken  &&  f)
for (var h in f = JSON.parse(f)) s[h]  &&  (d = !0);
if (!0   == =  o.saveAntiCreepToken  &&  f  &&  !d) {

    for (var h in f) s[h] = f[h];
    return r.__sequence([r.__processToken, r.__processRequestUrl, r.__processUnitPrefix, r.middlewares, r.__processRequest])
}
return new i((function(i, a) {

    function u() {

        l.removeEventListener("close", u), e.removeEventListener("message", c), a("USER_INPUT_CANCEL::用户取消输入")
    }

function c(t) {

    var n;
    try {

        n = JSON.parse(t.data)  ||  {
        }
} catch (e) {
}
if (n  &&  "child"   == =  n.type) {

    var f;
    l.removeEventListener("close", u), e.removeEventListener("message", c), l.hide();
    try {

        for (var d in "string"  ==  typeof(f = JSON.parse(decodeURIComponent(n.content)))  &&  (f = JSON.parse(f)), f) s[d] = f[d];
        !0   == =  o.saveAntiCreepToken ? (document.cookie = p + "=" + JSON.stringify(f) + ";
        ", e.location.reload()) : r.__sequence([r.__processToken, r.__processRequestUrl, r.__processUnitPrefix, r.middlewares, r.__processRequest]).then(i)
    } catch (e) {

    a("USER_INPUT_FAILURE::用户输入失败")
}
}
}
var l = new n("", t.data);
l.addEventListener("close", u, !1), e.addEventListener("message", c, !1), l.show()
}))
}
}))
}))
}(window, window.lib  ||  (window.lib = {
})), e.exports = window.lib.mtop
}
