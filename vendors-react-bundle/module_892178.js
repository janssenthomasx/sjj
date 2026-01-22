/**
 * Module: module_892178
 * Original ID: 892178
 * Dependencies: SCRIPT_RUN_ERROR::执行失败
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

    function r(e, t) {

        m[e]  ||  (m[e] = !0)
    }

function n() {

    var e = {
    },
t = new d((function(t, r) {

    e.resolve = t, e.reject = r
}));
return e.promise = t,
e
}

function i(e, t) {

    for (var r in t) void 0   == =  e[r]  &&  (e[r] = t[r]);
    return e
}

function o(e) {

    (document.getElementsByTagName("head")[0]  ||  document.getElementsByTagName("body")[0]  ||  document.firstElementChild  ||  document).appendChild(e)
}

function a() {

    if (window.etSign) window.__etReady = !0;
    else {

        window.etReady = function() {

            window.__etReady = !0
        };
    var e = document.createElement("script");
    e.src = "//g.alicdn.com/sd/baxia-entry/index.js",
    o(e)
}
}

function s(e) {

    var t = [];
    for (var r in e) e[r]  &&  t.push(r + "=" + encodeURIComponent(e[r]));
    return t.join("&")
}

function u(e) {

    return "[object Object]"  ==  {
    }.toString.call(e)
}

function c(e) {

    var t = new RegExp("(?:^|;
    \\s*)" + e + "\\=([^;
    ]+)(?:;
\\s*|$)").exec(document.cookie);
return t ? t[1] : void 0
}

function l(e, t, r) {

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

function p(e, t) {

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

function f(e) {

    this.id = "" + (new Date).getTime() + ++v,
    this.params = i(e  ||  {
    }, {

    v: "*",
    data: {
    },
type: "get",
dataType: "jsonp"
}),
this.params.type = this.params.type.toLowerCase(),
"object"  ==  typeof this.params.data  &&  (this.params.data = JSON.stringify(this.params.data)),
this.middlewares = g.slice(0)
}
var d = e.Promise,
h = (d  ||  {

    resolve: function() {
    }
}).resolve(),
m = {
},
_ = "DOWNGRADE_BY_WINDVANE",
y = "DOWNGRADE_BY_IFRAME";
String.prototype.trim  ||  (String.prototype.trim = function() {

    return this.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "")
});
var b = {

    useJsonpResultType: !1,
    safariGoLogin: !0,
    useAlipayJSBridge: !1
},
g = [],
T = {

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
"taobao.net"   == =  o  &&  "waptest"   == =  a  &&  (s = "acs"), b.mainDomain = o, b.subDomain = a, b.prefix = s
})(),
function() {

    var t = e.navigator.userAgent,
    r = t.match(/WindVane[\/\s]([\d\.\_]+)/);
    r  &&  (b.WindVaneVersion = r[1]);
    var n = t.match(/AliApp\(([^\/]+)\/([\d\.\_]+)\)/i);
    n  &&  (b.AliAppName = n[1], b.AliAppVersion = n[2]);
    var i = t.match(/AMapClient\/([\d\.\_]+)/i);
    i  &&  (b.AliAppName = "AMAP", b.AliAppVersion = i[1])
}();
var S = /[Android|Adr]/.test(e.navigator.userAgent),
R = "AP"   == =  b.AliAppName  &&  p(b.AliAppVersion, "10.1.2")  >=  0  ||  "KB"   == =  b.AliAppName  &&  p(b.AliAppVersion, "7.1.62")  >=  0  ||  S  &&  "AMAP"   == =  b.AliAppName  &&  p(b.AliAppVersion, "1.0.1")  >=  0,
v = 0;
f.prototype.use = function(e) {

    if (!e) throw new Error("middleware is undefined");
    return this.middlewares.push(e),
    this
},
f.prototype.__processRequestMethod = function(e) {

    var t = this.params,
    r = this.options;
    "get"   == =  t.type  &&  "jsonp"   == =  t.dataType ? r.getJSONP = !0 : "get"   == =  t.type  &&  "originaljsonp"   == =  t.dataType ? r.getOriginalJSONP = !0 : "get"   == =  t.type  &&  "json"   == =  t.dataType ? r.getJSON = !0 : "post"   == =  t.type  &&  (r.postJSON = !0),
    e()
},
f.prototype.__processRequestType = function(n) {

    var i = this,
    o = this.params,
    a = this.options;
    if (!0   == =  b.H5Request  &&  (a.H5Request = !0), !0   == =  b.WindVaneRequest  &&  (a.WindVaneRequest = !0), !1   == =  a.H5Request  &&  !0   == =  a.WindVaneRequest) {

        if (!R  &&  (!t.windvane  ||  parseFloat(a.WindVaneVersion) < 5.4)) throw new Error("WINDVANE_NOT_FOUND::缺少WindVane环境");
        if (R  &&  !e.AlipayJSBridge) throw new Error("ALIPAY_NOT_READY::支付宝通道未准备好，支付宝请见 https://lark.alipay.com/mtbsdkdocs/mtopjssdkdocs/pucq6z")
    } else if (!0   == =  a.H5Request) a.WindVaneRequest = !1;
else if (void 0   == =  a.WindVaneRequest  &&  void 0   == =  a.H5Request) {

    if (t.windvane  &&  parseFloat(a.WindVaneVersion)  >=  5.4 ? a.WindVaneRequest = !0 : (r(_), a.H5Request = !0), R) {

        if (a.WindVaneRequest = a.H5Request = void 0, e.AlipayJSBridge)
        if (u(o.data)) a.WindVaneRequest = !0;
        else try {

            u(JSON.parse(o.data)) ? a.WindVaneRequest = !0 : a.H5Request = !0
        } catch (e) {

        a.H5Request = !0
    } else a.H5Request = !0;
"AMAP"  ! ==   b.AliAppName  ||  o.useNebulaJSbridgeWithAMAP  ||  (a.WindVaneRequest = a.H5Request = void 0, a.H5Request = !0)
}
window.self  ! ==   window.top  &&  (r(y), a.H5Request = !0)
}
var s = e.navigator.userAgent.toLowerCase();
return s.indexOf("youku") > -1  &&  a.mainDomain.indexOf("youku.com") < 0  &&  (a.WindVaneRequest = !1, a.H5Request = !0),
a.mainDomain.indexOf("youku.com") > -1  &&  s.indexOf("youku") < 0  &&  (a.WindVaneRequest = !1, a.H5Request = !0),
n ? n().then((function() {

    var e = a.retJson.ret;
    if (e instanceof Array  &&  (e = e.join(", ")), !0   == =  a.WindVaneRequest  &&  R  &&  a.retJson.error  ||  !e  ||  e.indexOf("PARAM_PARSE_ERROR") > -1  ||  e.indexOf("HY_FAILED") > -1  ||  e.indexOf("HY_NO_HANDLER") > -1  ||  e.indexOf("HY_CLOSED") > -1  ||  e.indexOf("HY_EXCEPTION") > -1  ||  e.indexOf("HY_NO_PERMISSION") > -1) {

        if (!R  ||  !isNaN(a.retJson.error)  ||  -1  ! ==   a.retJson.error.indexOf("FAIL_SYS_ACCESS_DENIED")) return R  &&  u(o.data)  &&  (o.data = JSON.stringify(o.data)), b.H5Request = !0, i.__sequence([i.__processRequestType, i.__processToken, i.__processRequestUrl, i.middlewares, i.__processRequest]);
        void 0   == =  a.retJson.api  &&  void 0   == =  a.retJson.v  &&  (a.retJson.api = o.api, a.retJson.v = o.v, a.retJson.ret = [a.retJson.error + "::" + a.retJson.errorMessage], a.retJson.data = {
        })
}
})) : void 0
};
var w = "_m_h5_c",
I = "_m_h5_tk";
f.prototype.__getTokenFromAlipay = function() {

    var t = n(),
    r = this.options,
    i = (e.navigator.userAgent, !!location.protocol.match(/^https?\:$/));
    return !0   == =  r.useAlipayJSBridge  &&  !i  &&  R  &&  e.AlipayJSBridge  &&  e.AlipayJSBridge.call ? e.AlipayJSBridge.call("getMtopToken", (function(e) {

        e  &&  e.token  &&  (r.token = e.token), t.resolve()
    }), (function() {

    t.resolve()
})) : t.resolve(),
t.promise
},
f.prototype.__getTokenFromCookie = function() {

    var e = this.options;
    return e.CDR  &&  c(w) ? e.token = c(w).split(";
    ")[0] : e.token = e.token  ||  c(I),
    e.token  &&  (e.token = e.token.split("_")[0]),
    d.resolve()
},
f.prototype.__waitWKWebViewCookie = function(t) {

    var r = this.options;
    r.waitWKWebViewCookieFn  &&  r.H5Request  &&  e.webkit  &&  e.webkit.messageHandlers ? r.waitWKWebViewCookieFn(t) : t()
},
f.prototype.__processToken = function(e) {

    var t = this,
    r = this.options;
    return this.params,
    r.token  &&  delete r.token,
    !0  ! ==   r.WindVaneRequest ? h.then((function() {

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
r.maxRetryTimes > 0  &&  (l(w, r.pageDomain, "*"), l(I, r.mainDomain, r.subDomain), l("_m_h5_tk_enc", r.mainDomain, r.subDomain)), e.retType = T.TOKEN_EXPIRED
}
})) : void e()
},
f.prototype.__processRequestUrl = function(t) {

    var r = this.params,
    n = this.options;
    if (n.hostSetting  &&  n.hostSetting[e.location.hostname]) {

        var i = n.hostSetting[e.location.hostname];
        i.prefix  &&  (n.prefix = i.prefix),
        i.subDomain  &&  (n.subDomain = i.subDomain),
        i.mainDomain  &&  (n.mainDomain = i.mainDomain)
    }
if (!0   == =  n.H5Request) {

    var o = "//" + (n.prefix ? n.prefix + "." : "") + (n.subDomain ? n.subDomain + "." : "") + n.mainDomain + "/h5/" + r.api.toLowerCase() + "/" + r.v.toLowerCase() + "/",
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

    jsv: "2.7.5",
    appKey: s,
    t: u,
    sign: c
};
n.bxOption  &&  Object.keys(n.bxOption).forEach((function(e) {

    l["_" + e] = n.bxOption[e]
}));
var p = {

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
n.dangerouslySetProtocol  &&  (o = n.dangerouslySetProtocol + ":" + o),
"5.0"   == =  r.SV  &&  (o  +=  "5.0/", a()),
n.querystring = l,
n.postdata = p,
n.path = o
}
t()
},
f.prototype.__processUnitPrefix = function(e) {

    e()
};
var x = 0;
f.prototype.__requestJSONP = function(e) {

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
var r = n(),
i = this.params,
a = this.options,
u = i.timeout  ||  2e4,
c = "mtopjsonp" + (i.jsonpIncPrefix  ||  "") + ++x,
l = setTimeout((function() {

    e(a.timeoutErrMsg  ||  "TIMEOUT::接口超时"), t("TIMEOUT")
}), u);
a.querystring.callback = c;
var p = document.createElement("script"),
f = a.path + "?" + s(a.querystring) + "&" + s(a.postdata);
return "5.0"   == =  i.SV  &&  window.etSign  &&  (f  +=  "&bx_et=" + window.etSign(f)),
p.src = f,
p.async = !0,
p.onerror = function() {

    t("ABORT"),
    e(a.abortErrMsg  ||  "ABORT::接口异常退出")
},
window[c] = function() {

    a.results = Array.prototype.slice.call(arguments),
    t(),
    r.resolve()
},
o(p),
r.promise
},
f.prototype.__requestJSON = function(t) {

    function r(e) {

        p  &&  clearTimeout(p),
        "TIMEOUT"   == =  e  &&  u.abort()
    }
var i = n(),
o = this.params,
a = this.options,
u = new e.XMLHttpRequest,
l = o.timeout  ||  2e4,
p = setTimeout((function() {

    t(a.timeoutErrMsg  ||  "TIMEOUT::接口超时"), r("TIMEOUT")
}), l);
a.CDR  &&  c(w)  &&  (a.querystring.c = decodeURIComponent(c(w))),
u.onreadystatechange = function() {

    if (4  ==  u.readyState) {

        var e,
        n,
        o = u.status;
        if (o  >=  200  &&  300 > o  ||  304  ==  o) {

            r(),
            e = u.responseText,
            n = u.getAllResponseHeaders()  ||  "";
            try {

                (e = /^\s*$/.test(e) ? {
                } : JSON.parse(e)).responseHeaders = n,
            a.results = [e],
            i.resolve()
        } catch (e) {

        t("PARSE_JSON_ERROR::解析JSON失败")
    }
} else r("ABORT"),
t(a.abortErrMsg  ||  "ABORT::接口异常退出")
}
};
var f,
d,
h = a.path + "?" + s(a.querystring);
a.getJSON ? (f = "GET", h  +=  "&" + s(a.postdata)) : a.postJSON  &&  (f = "POST", d = s(a.postdata)),
"5.0"   == =  o.SV  &&  window.etSign  &&  (h  +=  "&bx_et=" + window.etSign(h)),
u.open(f, h, !0),
u.withCredentials = !0,
u.setRequestHeader("Accept", "application/json"),
u.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
var m = o.ext_headers  ||  o.headers;
if (m)
for (var _ in m) u.setRequestHeader(_, m[_]);
return u.send(d),
i.promise
},
f.prototype.__requestWindVane = function(e) {

    function r(e) {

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
var i = n(),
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
t.windvane.call(R, "send", S, r, r, f),
i.promise
},
f.prototype.__requestAlipay = function(t) {

    var r = n(),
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
u(i.data)  ||  (i.data = JSON.parse(i.data)),
a.data = i.data,
i.ttid  &&  !0   == =  o.dangerouslySetWVTtid  &&  (a.ttid = i.ttid),
(o.getJSON  ||  o.postJSON  ||  o.getOriginalJSONP)  &&  (a.type = "originaljson"),
void 0  ! ==   i.valueType  &&  ("original"   == =  i.valueType ? a.type = "originaljson" : "string"   == =  i.valueType  &&  delete a.type),
!0   == =  o.useJsonpResultType  &&  delete a.type,
Object.assign  &&  i.dangerouslySetAlipayParams  &&  Object.assign(a, i.dangerouslySetAlipayParams);
var s = "mtop";
return "string"  ==  typeof i.customAlipayJSBridgeApi  &&  (s = i.customAlipayJSBridgeApi),
e.AlipayJSBridge.call(s, a, (function(e) {

    o.results = [e], r.resolve()
})),
r.promise
},
f.prototype.__processRequest = function(e, t) {

    var r = this;
    return h.then((function() {

        var e = r.options;
        if (e.H5Request  &&  (e.getJSONP  ||  e.getOriginalJSONP)) return r.__requestJSONP(t);
        if (e.H5Request  &&  (e.getJSON  ||  e.postJSON)) return r.__requestJSON(t);
        if (e.WindVaneRequest) return R ? r.__requestAlipay(t) : r.__requestWindVane(t);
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
}(w, i, {

domain: e.pageDomain,
path: "/",
secure: e.secure,
sameSite: e.sameSite
}), n.indexOf("SUCCESS") > -1 ? t.retType = T.SUCCESS : t.retType = T.ERROR, e.retJson = t
}))
}, f.prototype.__sequence = function(e) {

var t = this,
r = [],
i = [];
e.forEach((function e(o) {

    if (o instanceof Array) o.forEach(e);
    else {

        var a, s = n(),
        u = n();
        r.push((function() {

            return s = n(), (a = o.call(t, (function(e) {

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
for (var o, a = h; o = r.shift();) a = a.then(o);
for (; o = i.pop();) a = a.then(o);
return a
};
var P = function(e) {

    if (b.EtRequest) {

        if (window.etSign) return window.__etReady = !0, void e();
        if (window.__etReady) e();
        else {

            a();
            var t, r, n = Number(b.EtLoadTimeout)  ||  5e3,
            i = !1;
            window.etReady = function() {

                window.__etReady = !0, i  ||  (i = !0, e())
            };
        var o = function() {

            t  &&  clearInterval(t), r  &&  clearTimeout(r), i  ||  (i = !0, e())
        };
    t = setInterval((function() {

        try {

            window.etSign  &&  (window.__etReady = !0, o()), window.etReady  &&  !window.__etReady  &&  (window.etReady = function() {

                window.__etReady = !0, o()
            })
    } catch (e) {

    o()
}
}), 100), r = setTimeout((function() {

o()
}), n)
}
} else e()
},
E = function(e) {

    e()
};
f.prototype.request = function(r) {

    var n = this;
    if (this.options = i(r  ||  {
    }, b), !d) {

    var o = "当前浏览器不支持Promise，请在windows对象上挂载Promise对象";
    throw t.mtop = {

        ERROR: o
    }, new Error(o)
}
var a = d.resolve([P, E]).then((function(e) {

    var t = e[0],
    r = e[1];
    return n.__sequence([t, n.__processRequestMethod, n.__processRequestType, n.__processToken, n.__processRequestUrl, n.middlewares, n.__processRequest, r])
})).then((function() {

var e = n.options.retJson;
return e.retType  ! ==   T.SUCCESS ? d.reject(e) : n.options.successCallback ? void n.options.successCallback(e) : d.resolve(e)
})).catch((function(e) {

var r;
return e instanceof Error ? (console.error(e.stack), r = {

    ret: [e.message],
    stack: [e.stack],
    retJson: T.ERROR
}) : r = "string"  ==  typeof e ? {

ret: [e],
retJson: T.ERROR
} : void 0  ! ==   e ? e : n.options.retJson, t.mtop.errorListener  &&  t.mtop.errorListener({

api: n.params.api,
data: n.params.data,
v: n.params.v,
retJson: r
}), n.options.failureCallback ? void n.options.failureCallback(r) : d.reject(r)
}));
return this.__processRequestType(), n.options.H5Request  &&  (n.constructor.__firstProcessor  ||  (n.constructor.__firstProcessor = a), P = function(e) {

    n.constructor.__firstProcessor.then(e).catch(e)
}), ("get"   == =  this.params.type  &&  "json"   == =  this.params.dataType  ||  "post"   == =  this.params.type)  &&  (r.pageDomain = r.pageDomain  ||  function(e) {

try {

    return ".com"  ! ==   e.substring(e.lastIndexOf(".")) ? (e.split(".")  ||  []).length  <=  3 ? e : e.split(".").slice(1).join(".") : e.substring(e.lastIndexOf(".", e.lastIndexOf(".") - 1) + 1)
} catch (t) {

return e.substring(e.lastIndexOf(".", e.lastIndexOf(".") - 1) + 1)
}
}(e.location.hostname), r.mainDomain  ! ==   r.pageDomain  &&  (r.maxRetryTimes = 4, r.CDR = !0)), this.__requestProcessor = a, a
}, t.mtop = function(e) {

return new f(e)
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
return new f(e).request(n)
}, t.mtop.H5Request = function(e, t, r) {

var n = {

    H5Request: !0,
    successCallback: t,
    failureCallback: r  ||  t
};
return new f(e).request(n)
}, t.mtop.middlewares = g, t.mtop.config = b, t.mtop.RESPONSE_TYPE = T, t.mtop.CLASS = f
}(window, window.lib  ||  (window.lib = {
})),
function(e, t) {

    function r(e) {

        return e.preventDefault(), !1
    }

function n(t, n, i) {

    var o = navigator.userAgent.match(/.*(iPhone|iPad|Android|ios|SymbianOS|Windows Phone).*/i),
    a = o  &&  n.h5url ? n.h5url : n.url,
    s = n.dialogSize;
    i = i  ||  n.attributes;
    var u = this,
    c = e.dpr  ||  1,
    l = document.createElement("div"),
    p = document.documentElement.getBoundingClientRect(),
    f = Math.max(p.width, window.innerWidth) / c,
    d = window.innerHeight / c;
    l.style.cssText = ["-webkit-transform:scale(" + c + ") translateZ(0)", "-ms-transform:scale(" + c + ") translateZ(0)", "transform:scale(" + c + ") translateZ(0)", "-webkit-transform-origin:0 0", "-ms-transform-origin:0 0", "transform-origin:0 0", "width:" + f + "px", "height:" + d + "px", "z-index:2147483647", "position: fixed", "left:0", "top:0px", "background:" + (f > 800 ? "rgba(0, 0, 0, .5)" : "#FFF"), "display:none"].join(";
    ");
    var h = document.createElement("div");
    h.style.cssText = ["width:100%", "height:52px", "background:transparent", "line-height:52px", "text-align:left", "box-sizing:border-box", "padding-left:20px", "position:absolute", "left:0", "top:0", "font-size:16px", "font-weight:bold", "color:#333"].join(";
    "), h.innerText = t;
    var m = document.createElement("img");
    m.style.cssText = ["display:block", "position:absolute", "margin-top:15px", "right:0", "top:0", "height:15px", "line-height:52px", "padding:0 20px", "color:#999"].join(";
    "), m.src = "https://gw.alicdn.com/tfs/TB1QZN.CYj1gK0jSZFuXXcrHpXa-200-200.png";
    var _ = document.createElement("iframe");
    if (_.style.cssText = ["width:100%", "height:100%", "border:0", "overflow:hidden"].join(";
    "), o) h.appendChild(m), l.appendChild(h);
    else {

        var y = s  &&  s.width  ||  "420px",
        b = s  &&  s.height  ||  "320px",
        g = 50,
        T = 50,
        S = 24,
        R = -39;
        b.indexOf("px") > -1 ? S  -=  Number(b.replace("px", "")) / 2 : b.indexOf("%") > -1  &&  (g  -=  Number(b.replace("%", "")) / 2), y.indexOf("px") > -1 ? R  +=  Number(y.replace("px", "")) / 2 : y.indexOf("%") > -1  &&  (T  +=  Number(y.replace("%", "")) / 2), m.style.cssText = ["position:absolute", "width:15px", "height:15px", "top:" + g + "%", "left:" + T + "%", "cursor: pointer", "border:0", "z-index:1", "overflow:hidden", "margin-top:" + S + "px", "margin-left:" + R + "px"].join(";
        "), l.appendChild(m), _.style.cssText = ["position:absolute", "top:0px", "left:0px", "bottom:0px", "right:0px", "margin:auto", "width:" + y, "height:" + b, "border:0", "background:#FFF", "overflow:hidden", "border-radius:18px"].join(";
        "), i  &&  i.style  &&  (_.style.cssText  +=  i.style, delete i.style)
    }
if (i) try {

    i.style  &&  delete i.style, Object.keys(i).forEach((function(e) {

        _.setAttribute(e, i[e])
    }))
} catch (e) {
}
l.appendChild(_), l.className = "J_MIDDLEWARE_FRAME_WIDGET", document.body.appendChild(l), _.src = a, m.addEventListener("click", (function() {

    u.hide();
    var e = document.createEvent("HTMLEvents");
    e.initEvent("close", !1, !1), l.dispatchEvent(e)
}), !1), this.addEventListener = function() {

l.addEventListener.apply(l, arguments)
}, this.removeEventListener = function() {

l.removeEventListener.apply(l, arguments)
}, this.show = function() {

document.addEventListener("touchmove", r, !1), l.style.display = "block", window.scrollTo(0, 0)
}, this.hide = function() {

document.removeEventListener("touchmove", r), window.scrollTo(0, -p.top), l.parentNode  &&  l.parentNode.removeChild(l)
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
            var l = {

                apiReferer: i.api + ":" + i.v
            };
        if (!0  ! ==   n.safariGoLogin  ||  !c  ||  "taobao.com"   == =  n.pageDomain) return t.login.goLoginAsync(l).then((function(e) {

            return r.__sequence([r.__processToken, r.__processRequestUrl, r.__processUnitPrefix, r.middlewares, r.__processRequest])
        })).catch((function(e) {

        throw "CANCEL"   == =  e ? new Error("LOGIN_CANCEL::用户取消登录") : new Error("LOGIN_FAILURE::用户登录失败")
    }));
t.login.goLogin(l)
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
if (a.indexOf("RGV587_RUN_SCRIPT::SM") > -1) return new i((function(e, n) {

    try {

        var i = r;
        i.resend = function() {

            r.__sequence([r.__processToken, r.__processRequestUrl, r.__processUnitPrefix, r.middlewares, r.__processRequest]).then(e)
        }, i.resolve = e, i.reject = n, i.timer = setTimeout((function() {

        clearTimeout(i.timer), i.timer = null, i.resend()
    }), 2e3);
var o = document.createElement("script");
o.src = t.data.url, o.crossOrigin = !0, o.async = !0, o.onerror = function() {

    i.resend()
};
var a = !1;
o.onload = o.onreadystatechange = function() {

    a  ||  o.readyState  &&  !/loaded|complete/.test(o.readyState)  ||  (o.onload = o.onreadystatechange = null, a = !0, window._bxPunishFun  &&  "function"  ==  typeof window._bxPunishFun  &&  window._bxPunishFun(i), t.data.async  ||  (clearTimeout(i.timer), i.timer = null, i.resend()))
}, (document.getElementsByTagName("head")[0]  ||  document.getElementsByTagName("body")[0]  ||  document.firstElementChild  ||  document).appendChild(o)
} catch (e) {

n("SCRIPT_RUN_ERROR::执行失败")
}
}));
if ((a.indexOf("RGV587_ERROR::SM") > -1  ||  a.indexOf("ASSIST_FLAG") > -1)  &&  t.data.url) {

    if ("object"  ==  typeof o.bxOption  &&  "new"   == =  o.bxOption["bx-" + t.action]) {

        var p = t.data.url + "&x5referer=" + encodeURIComponent(location.href);
        return location.href = p, new i((function() {
        }))
}
var f = "_m_h5_smt",
d = function(e) {

    var t = new RegExp("(?:^|;
    \\s*)" + e + "\\=([^;
    ]+)(?:;
\\s*|$)").exec(document.cookie);
return t ? t[1] : void 0
}(f),
h = !1;
if (!0   == =  o.saveAntiCreepToken  &&  d)
for (var m in d = JSON.parse(d)) s[m]  &&  (h = !0);
if (!0   == =  o.saveAntiCreepToken  &&  d  &&  !h) {

    for (var m in d) s[m] = d[m];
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

    var p;
    l.removeEventListener("close", u), e.removeEventListener("message", c), l.hide();
    try {

        for (var d in "string"  ==  typeof(p = JSON.parse(decodeURIComponent(n.content)))  &&  (p = JSON.parse(p)), p) s[d] = p[d];
        !0   == =  o.saveAntiCreepToken ? (document.cookie = f + "=" + JSON.stringify(p) + ";
        ", e.location.reload()) : r.__sequence([r.__processToken, r.__processRequestUrl, r.__processUnitPrefix, r.middlewares, r.__processRequest]).then(i)
    } catch (e) {

    a("USER_INPUT_FAILURE::用户输入失败")
}
}
}
var l = new n("", t.data, t.attributes);
l.addEventListener("close", u, !1), e.addEventListener("message", c, !1), t.data.dialogHide  ||  l.show()
}))
}
}))
}))
}(window, window.lib  ||  (window.lib = {
})), e.exports = window.lib.mtop
}
