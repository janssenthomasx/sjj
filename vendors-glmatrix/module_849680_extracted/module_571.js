/**
 * Module: module_571
 * Original ID: 571
 * Dependencies: TIMEOUT, ABORT
 */

(A, t, e) => {

    function g(A) {

        return g = "function"  ==  typeof Symbol  &&  "symbol"  ==  typeof Symbol.iterator ? function(A) {

            return typeof A
        } : function(A) {

        return A  &&  "function"  ==  typeof Symbol  &&  A.constructor   == =  Symbol  &&  A  ! ==   Symbol.prototype ? "symbol" : typeof A
    },
g(A)
}! function(A, t) {

var I = A.Promise,
i = (I  ||  {

    resolve: function() {
    }
}).resolve();

function o() {

    var A = {
    },
t = new I((function(t, e) {

    A.resolve = t, A.reject = e
}));
return A.promise = t,
A
}

function r(A, t) {

    for (var e in t) void 0   == =  A[e]  &&  (A[e] = t[e]);
    return A
}

function C(A) {

    var t = [];
    for (var e in A) A[e]  &&  t.push(e + "=" + encodeURIComponent(A[e]));
    return t.join("&")
}

function n(A) {

    return "[object Object]"  ==  {
    }.toString.call(A)
}

function s(A) {

    var t = new RegExp("(?:^|;
    \\s*)" + A + "\\=([^;
    ]+)(?:;
\\s*|$)").exec(document.cookie);
if (t) return t[1]
}

function a(A, t, e) {

    var g = new Date;
    g.setTime(g.getTime() - 864e5),
    document.cookie = A + "=;
    path=/;
    domain=." + t + ";
    expires=" + g.toGMTString(),
    document.cookie = A + "=;
    path=/;
    domain=." + e + "." + t + ";
    expires=" + g.toGMTString()
}

function B(A, t) {

    for (var e = A.split("."), g = t.split("."), I = 0; I < 3; I++) {

        var i = Number(e[I]),
        o = Number(g[I]);
        if (i > o) return 1;
        if (o > i) return -1;
        if (!isNaN(i)  &&  isNaN(o)) return 1;
        if (isNaN(i)  &&  !isNaN(o)) return -1
    }
return 0
}
String.prototype.trim  ||  (String.prototype.trim = function() {

    return this.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "")
});
var E = {

    useJsonpResultType: !1,
    safariGoLogin: !0,
    useAlipayJSBridge: !1
},
Q = [],
c = {

    ERROR: -1,
    SUCCESS: 0,
    TOKEN_EXPIRED: 1,
    SESSION_EXPIRED: 2
};
! function() {

    var t = A.location.hostname;
    if (!t) {

        var e = A.parent.location.hostname;
        e  &&  ~e.indexOf("zebra.alibaba-inc.com")  &&  (t = e)
    }
var g = new RegExp("([^.]*?)\\.?((?:" + ["taobao.net", "taobao.com", "tmall.com", "tmall.hk", "alibaba-inc.com"].join(")|(?:").replace(/\./g, "\\.") + "))", "i"),
I = t.match(g)  ||  [],
i = I[2]  ||  "taobao.com",
o = I[1]  ||  "m";
"taobao.net"  ! ==   i  ||  "x"  ! ==   o  &&  "waptest"  ! ==   o  &&  "daily"  ! ==   o ? "taobao.net"   == =  i  &&  "demo"   == =  o ? o = "demo" : "alibaba-inc.com"   == =  i  &&  "zebra"   == =  o ? o = "zebra" : "waptest"  ! ==   o  &&  "wapa"  ! ==   o  &&  "m"  ! ==   o  &&  (o = "m") : o = "waptest";
var r = "h5api";
"taobao.net"   == =  i  &&  "waptest"   == =  o  &&  (r = "acs"),
E.mainDomain = i,
E.subDomain = o,
E.prefix = r
}(),
function() {

    var t = A.navigator.userAgent,
    e = t.match(/WindVane[\/\s]([\d\.\_]+)/);
    e  &&  (E.WindVaneVersion = e[1]);
    var g = t.match(/AliApp\(([^\/]+)\/([\d\.\_]+)\)/i);
    g  &&  (E.AliAppName = g[1], E.AliAppVersion = g[2]);
    var I = t.match(/AMapClient\/([\d\.\_]+)/i);
    I  &&  (E.AliAppName = "AMAP", E.AliAppVersion = I[1])
}();
var h = /[Android|Adr]/.test(A.navigator.userAgent),
l = "AP"   == =  E.AliAppName  &&  B(E.AliAppVersion, "10.1.2")  >=  0  ||  "KB"   == =  E.AliAppName  &&  B(E.AliAppVersion, "7.1.62")  >=  0  ||  h  &&  "AMAP"   == =  E.AliAppName  &&  B(E.AliAppVersion, "1.0.1")  >=  0,
u = 0;

function D(A) {

    this.id = "" + (new Date).getTime() + ++u,
    this.params = r(A  ||  {
    }, {

    v: "*",
    data: {
    },
type: "get",
dataType: "jsonp"
}),
this.params.type = this.params.type.toLowerCase(),
"object"   == =  g(this.params.data)  &&  (this.params.data = JSON.stringify(this.params.data)),
this.middlewares = Q.slice(0)
}
D.prototype.use = function(A) {

    if (!A) throw new Error("middleware is undefined");
    return this.middlewares.push(A),
    this
},
D.prototype.__processRequestMethod = function(A) {

    var t = this.params,
    e = this.options;
    "get"   == =  t.type  &&  "jsonp"   == =  t.dataType ? e.getJSONP = !0 : "get"   == =  t.type  &&  "originaljsonp"   == =  t.dataType ? e.getOriginalJSONP = !0 : "get"   == =  t.type  &&  "json"   == =  t.dataType ? e.getJSON = !0 : "post"   == =  t.type  &&  (e.postJSON = !0),
    A()
},
D.prototype.__processRequestType = function(e) {

    var g = this,
    I = this.params,
    i = this.options;
    if (!0   == =  E.H5Request  &&  (i.H5Request = !0), !0   == =  E.WindVaneRequest  &&  (i.WindVaneRequest = !0), !1   == =  i.H5Request  &&  !0   == =  i.WindVaneRequest) {

        if (!l  &&  (!t.windvane  ||  parseFloat(i.WindVaneVersion) < 5.4)) throw new Error("WINDVANE_NOT_FOUND::缺少WindVane环境");
        if (l  &&  !A.AlipayJSBridge) throw new Error("ALIPAY_NOT_READY::支付宝通道未准备好，支付宝请见 https://lark.alipay.com/mtbsdkdocs/mtopjssdkdocs/pucq6z")
    } else if (!0   == =  i.H5Request) i.WindVaneRequest = !1;
else if (void 0   == =  i.WindVaneRequest  &&  void 0   == =  i.H5Request) {

    if (t.windvane  &&  parseFloat(i.WindVaneVersion)  >=  5.4 ? i.WindVaneRequest = !0 : i.H5Request = !0, l) {

        if (i.WindVaneRequest = i.H5Request = void 0, A.AlipayJSBridge)
        if (n(I.data)) i.WindVaneRequest = !0;
        else try {

            n(JSON.parse(I.data)) ? i.WindVaneRequest = !0 : i.H5Request = !0
        } catch (A) {

        i.H5Request = !0
    } else i.H5Request = !0;
"AMAP"  ! ==   E.AliAppName  ||  I.useNebulaJSbridgeWithAMAP  ||  (i.WindVaneRequest = i.H5Request = void 0, i.H5Request = !0)
}
window.self  ! ==   window.top  &&  (i.H5Request = !0)
}
var o = A.navigator.userAgent.toLowerCase();
if (o.indexOf("youku") > -1  &&  i.mainDomain.indexOf("youku.com") < 0  &&  (i.WindVaneRequest = !1, i.H5Request = !0), i.mainDomain.indexOf("youku.com") > -1  &&  o.indexOf("youku") < 0  &&  (i.WindVaneRequest = !1, i.H5Request = !0), e) return e().then((function() {

    var A = i.retJson.ret;
    if (A instanceof Array  &&  (A = A.join(", ")), !0   == =  i.WindVaneRequest  &&  l  &&  i.retJson.error  ||  !A  ||  A.indexOf("PARAM_PARSE_ERROR") > -1  ||  A.indexOf("HY_FAILED") > -1  ||  A.indexOf("HY_NO_HANDLER") > -1  ||  A.indexOf("HY_CLOSED") > -1  ||  A.indexOf("HY_EXCEPTION") > -1  ||  A.indexOf("HY_NO_PERMISSION") > -1) {

        if (!l  ||  !isNaN(i.retJson.error)  ||  -1  ! ==   i.retJson.error.indexOf("FAIL_SYS_ACCESS_DENIED")) return l  &&  n(I.data)  &&  (I.data = JSON.stringify(I.data)), E.H5Request = !0, g.__sequence([g.__processRequestType, g.__processToken, g.__processRequestUrl, g.middlewares, g.__processRequest]);
        void 0   == =  i.retJson.api  &&  void 0   == =  i.retJson.v  &&  (i.retJson.api = I.api, i.retJson.v = I.v, i.retJson.ret = [i.retJson.error + "::" + i.retJson.errorMessage], i.retJson.data = {
        })
}
}))
};
var d = "_m_h5_c",
f = "_m_h5_tk";
D.prototype.__getTokenFromAlipay = function() {

    var t = o(),
    e = this.options,
    g = (A.navigator.userAgent, !!location.protocol.match(/^https?\:$/));
    return !0   == =  e.useAlipayJSBridge  &&  !g  &&  l  &&  A.AlipayJSBridge  &&  A.AlipayJSBridge.call ? A.AlipayJSBridge.call("getMtopToken", (function(A) {

        A  &&  A.token  &&  (e.token = A.token), t.resolve()
    }), (function() {

    t.resolve()
})) : t.resolve(),
t.promise
},
D.prototype.__getTokenFromCookie = function() {

    var A = this.options;
    return A.CDR  &&  s(d) ? A.token = s(d).split(";
    ")[0] : A.token = A.token  ||  s(f),
    A.token  &&  (A.token = A.token.split("_")[0]),
    I.resolve()
},
D.prototype.__waitWKWebViewCookie = function(t) {

    var e = this.options;
    e.waitWKWebViewCookieFn  &&  e.H5Request  &&  A.webkit  &&  A.webkit.messageHandlers ? e.waitWKWebViewCookieFn(t) : t()
},
D.prototype.__processToken = function(A) {

    var t = this,
    e = this.options;
    if (this.params, e.token  &&  delete e.token, !0  ! ==   e.WindVaneRequest) return i.then((function() {

        return t.__getTokenFromAlipay()
    })).then((function() {

    return t.__getTokenFromCookie()
})).then(A).then((function() {

var A = e.retJson,
g = A.ret;
if (g instanceof Array  &&  (g = g.join(", ")), g.indexOf("TOKEN_EMPTY") > -1  ||  (!0   == =  e.CDR  ||  !0   == =  e.syncCookieMode)  &&  g.indexOf("ILLEGAL_ACCESS") > -1  ||  g.indexOf("TOKEN_EXOIRED") > -1) {

    if (e.maxRetryTimes = e.maxRetryTimes  ||  5, e.failTimes = e.failTimes  ||  0, e.H5Request  &&  ++e.failTimes < e.maxRetryTimes) {

        var I = [t.__waitWKWebViewCookie, t.__processToken, t.__processRequestUrl, t.middlewares, t.__processRequest];
        return !0   == =  e.syncCookieMode  &&  t.constructor.__cookieProcessorId  ! ==   t.id  &&  (t.constructor.__cookieProcessor ? I = [function(A) {

                var e = function() {

                    t.constructor.__cookieProcessor = null, t.constructor.__cookieProcessorId = null, A()
                };
            t.constructor.__cookieProcessor ? t.constructor.__cookieProcessor.then(e).catch(e) : A()
        }, t.__waitWKWebViewCookie, t.__processToken, t.__processRequestUrl, t.middlewares, t.__processRequest] : (t.constructor.__cookieProcessor = t.__requestProcessor, t.constructor.__cookieProcessorId = t.id)), t.__sequence(I)
}
e.maxRetryTimes > 0  &&  (a(d, e.pageDomain, "*"), a(f, e.mainDomain, e.subDomain), a("_m_h5_tk_enc", e.mainDomain, e.subDomain)), A.retType = c.TOKEN_EXPIRED
}
}));
A()
},
D.prototype.__processRequestUrl = function(t) {

    var g = this.params,
    I = this.options;
    if (I.hostSetting  &&  I.hostSetting[A.location.hostname]) {

        var i = I.hostSetting[A.location.hostname];
        i.prefix  &&  (I.prefix = i.prefix),
        i.subDomain  &&  (I.subDomain = i.subDomain),
        i.mainDomain  &&  (I.mainDomain = i.mainDomain)
    }
if (!0   == =  I.H5Request) {

    var o = "//" + (I.prefix ? I.prefix + "." : "") + (I.subDomain ? I.subDomain + "." : "") + I.mainDomain + "/top/" + g.api.toLowerCase() + "/" + g.v.toLowerCase() + "/",
    r = g.appKey  ||  ("waptest"   == =  I.subDomain ? "4272" : "12574478"),
    C = (new Date).getTime(),
    n = {

        jsv: "2.7.4",
        appKey: r,
        t: C,
        sign: e(386)(I.token + "&" + C + "&" + r + "&" + g.data)
    };
I.bxOption  &&  Object.keys(I.bxOption).forEach((function(A) {

    n["_" + A] = I.bxOption[A]
}));
var s = {

    data: g.data,
    ua: g.ua
};
Object.keys(g).forEach((function(A) {

    void 0   == =  n[A]  &&  void 0   == =  s[A]  &&  "headers"  ! ==   A  &&  "ext_headers"  ! ==   A  &&  "ext_querys"  ! ==   A  &&  (n[A] = g[A])
})),
g.ext_querys  &&  Object.keys(g.ext_querys).forEach((function(A) {

    n[A] = g.ext_querys[A]
})),
I.getJSONP ? n.type = "jsonp" : I.getOriginalJSONP ? n.type = "originaljsonp" : (I.getJSON  ||  I.postJSON)  &&  (n.type = "originaljson"),
void 0  ! ==   g.valueType  &&  ("original"   == =  g.valueType ? I.getJSONP  ||  I.getOriginalJSONP ? n.type = "originaljsonp" : (I.getJSON  ||  I.postJSON)  &&  (n.type = "originaljson") : "string"   == =  g.valueType  &&  (I.getJSONP  ||  I.getOriginalJSONP ? n.type = "jsonp" : (I.getJSON  ||  I.postJSON)  &&  (n.type = "json"))),
!0   == =  I.useJsonpResultType  &&  "originaljson"   == =  n.type  &&  delete n.type,
I.dangerouslySetProtocol  &&  (o = I.dangerouslySetProtocol + ":" + o),
"5.0"   == =  g.SV  &&  (o  +=  "5.0/"),
I.querystring = n,
I.postdata = s,
I.path = o
}
t()
},
D.prototype.__processUnitPrefix = function(A) {

    A()
};
var p = 0;
D.prototype.__requestJSONP = function(A) {

    var t = o(),
    e = this.params,
    g = this.options;

    function I(A) {

        if (n  &&  clearTimeout(n), s.parentNode  &&  s.parentNode.removeChild(s), "TIMEOUT"   == =  A) window[r] = function() {

            window[r] = void 0;
            try {

                delete window[r]
            } catch (A) {
        }
};
else {

    window[r] = void 0;
    try {

        delete window[r]
    } catch (A) {
}
}
}
var i = e.timeout  ||  2e4,
r = "mtopjsonp" + (e.jsonpIncPrefix  ||  "") + ++p,
n = setTimeout((function() {

    A(g.timeoutErrMsg  ||  "TIMEOUT::接口超时"), I("TIMEOUT")
}), i);
g.querystring.callback = r;
var s = document.createElement("script"),
a = g.path + "?" + C(g.querystring) + "&" + C(g.postdata);
return "5.0"   == =  e.SV  &&  window.etSign  &&  (a  +=  "&bx_et=" + window.etSign(a)),
s.src = a,
s.async = !0,
s.onerror = function() {

    I("ABORT"),
    A(g.abortErrMsg  ||  "ABORT::接口异常退出")
},
window[r] = function() {

    g.results = Array.prototype.slice.call(arguments),
    I(),
    t.resolve()
},
function(A) {

    (document.getElementsByTagName("head")[0]  ||  document.getElementsByTagName("body")[0]  ||  document.firstElementChild  ||  document).appendChild(A)
}(s),
t.promise
},
D.prototype.__requestJSON = function(t) {

    var g = o(),
    I = this.params,
    i = this.options,
    r = new A.XMLHttpRequest;

    function n(A) {

        B  &&  clearTimeout(B),
        "TIMEOUT"   == =  A  &&  r.abort()
    }
var a = I.timeout  ||  2e4,
B = setTimeout((function() {

    t(i.timeoutErrMsg  ||  "TIMEOUT::接口超时"), n("TIMEOUT")
}), a);
i.CDR  &&  s(d)  &&  (i.querystring.c = decodeURIComponent(s(d))),
r.onreadystatechange = function() {

    if (4  ==  r.readyState) {

        var A,
        e,
        I = r.status;
        if (I  >=  200  &&  I < 300  ||  304  ==  I) {

            n(),
            A = r.responseText,
            e = r.getAllResponseHeaders()  ||  "";
            try {

                (A = /^\s*$/.test(A) ? {
                } : JSON.parse(A)).responseHeaders = e,
            i.results = [A],
            g.resolve()
        } catch (A) {

        t("PARSE_JSON_ERROR::解析JSON失败")
    }
} else n("ABORT"),
t(i.abortErrMsg  ||  "ABORT::接口异常退出")
}
};
var E,
Q,
c = i.path + "?" + C(i.querystring);
i.getJSON ? (E = "GET", c  +=  "&" + C(i.postdata)) : i.postJSON  &&  (E = "POST", Q = C(i.postdata)),
"5.0"   == =  I.SV  &&  window.etSign  &&  (c  +=  "&bx_et=" + window.etSign(c)),
r.open(E, c, !0),
r.withCredentials = !0,
r.setRequestHeader("Accept", "application/json"),
r.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
var h = (new Date).getTime();
r.setRequestHeader("t", h);
var l = "DbnZPK4U00RqD8at&" + I.api.toLowerCase() + "&" + h + "&" + I.data,
u = e(386)(l);
r.setRequestHeader("sign", u),
r.setRequestHeader("p", "h5");
var D = I.ext_headers  ||  I.headers;
if (D)
for (var f in D) r.setRequestHeader(f, D[f]);
return r.send(Q),
g.promise
},
D.prototype.__requestWindVane = function(A) {

    var e = o(),
    g = this.params,
    I = this.options,
    i = g.data,
    r = g.api,
    C = g.v,
    n = I.postJSON ? 1 : 0,
    s = I.getJSON  ||  I.postJSON  ||  I.getOriginalJSONP ? "originaljson" : "";
    void 0  ! ==   g.valueType  &&  ("original"   == =  g.valueType ? s = "originaljson" : "string"   == =  g.valueType  &&  (s = "")),
    !0   == =  I.useJsonpResultType  &&  (s = "");
    var a,
    B,
    E = "https"   == =  location.protocol ? 1 : 0,
    Q = g.isSec  ||  0,
    c = g.sessionOption  ||  "AutoLoginOnly",
    h = g.ecode  ||  0,
    l = g.ext_headers  ||  {
    },
u = g.ext_querys  ||  {
};
a = 2 * (B = void 0  ! ==   g.timer ? parseInt(g.timer) : void 0  ! ==   g.timeout ? parseInt(g.timeout) : 2e4);
var D = Date.now();

function d(A) {

    if (I.results = [A], A  &&  A.stat  &&  A.stat.falcoId) {

        // Class: g
var g = function() {
        },
    i = {

        mtopStart: D,
        mtopEnd: Date.now(),
        falcoId: A.stat.falcoId
    };
t.windvane.call(p, "falcoExtend", i, g, g)
}
e.resolve()
}!0   == =  g.needLogin  &&  void 0   == =  g.sessionOption  &&  (c = "AutoLoginAndManualLogin"),
void 0  ! ==   g.secType  &&  void 0   == =  g.isSec  &&  (Q = g.secType);
var f = {

    api: r,
    v: C,
    post: String(n),
    type: s,
    isHttps: String(E),
    ecode: String(h),
    isSec: String(Q),
    param: JSON.parse(i),
    timer: B,
    needLogin: !!g.needLogin,
    sessionOption: c,
    ext_headers: l,
    ext_querys: u
};
g.ttid  &&  !0   == =  I.dangerouslySetWVTtid  &&  (f.ttid = g.ttid),
Object.assign  &&  g.dangerouslySetWindvaneParams  &&  Object.assign(f, g.dangerouslySetWindvaneParams);
var p = "MtopWVPlugin";
return "string"  ==  typeof g.customWindVaneClassName  &&  (p = g.customWindVaneClassName),
t.windvane.call(p, "send", f, d, d, a),
e.promise
},
D.prototype.__requestAlipay = function(t) {

    var e = o(),
    g = this.params,
    I = this.options,
    i = {

        apiName: g.api,
        apiVersion: g.v,
        needEcodeSign: "1"   == =  String(g.ecode),
        headers: g.ext_headers  ||  {
        },
    usePost: !!I.postJSON
};
n(g.data)  ||  (g.data = JSON.parse(g.data)),
i.data = g.data,
g.ttid  &&  !0   == =  I.dangerouslySetWVTtid  &&  (i.ttid = g.ttid),
(I.getJSON  ||  I.postJSON  ||  I.getOriginalJSONP)  &&  (i.type = "originaljson"),
void 0  ! ==   g.valueType  &&  ("original"   == =  g.valueType ? i.type = "originaljson" : "string"   == =  g.valueType  &&  delete i.type),
!0   == =  I.useJsonpResultType  &&  delete i.type,
Object.assign  &&  g.dangerouslySetAlipayParams  &&  Object.assign(i, g.dangerouslySetAlipayParams);
var r = "mtop";
return "string"  ==  typeof g.customAlipayJSBridgeApi  &&  (r = g.customAlipayJSBridgeApi),
A.AlipayJSBridge.call(r, i, (function(A) {

    I.results = [A], e.resolve()
})),
e.promise
},
D.prototype.__processRequest = function(A, t) {

    var e = this;
    return i.then((function() {

        var A = e.options;
        if (A.H5Request  &&  (A.getJSONP  ||  A.getOriginalJSONP)) return e.__requestJSONP(t);
        if (A.H5Request  &&  (A.getJSON  ||  A.postJSON)) return e.__requestJSON(t);
        if (A.WindVaneRequest) return l ? e.__requestAlipay(t) : e.__requestWindVane(t);
        throw new Error("UNEXCEPT_REQUEST::错误的请求类型")
    })).then(A).then((function() {

    var A = e.options,
    t = (e.params, A.results[0]),
    g = t  &&  t.ret  ||  [];
    t.ret = g, g instanceof Array  &&  (g = g.join(", "));
    var I = t.c;
    A.CDR  &&  I  &&  function(A, t, e) {

        var g = e  ||  {
        };
    document.cookie = A.replace(/[^+#$&^`|]/g, encodeURIComponent).replace("(", "%28").replace(")", "%29") + "=" + t.replace(/[^+#$&/:<-\[\]-
    }]/g, encodeURIComponent) + (g.domain ? ";
domain=" + g.domain : "") + (g.path ? ";
path=" + g.path : "") + (g.secure ? ";
secure" : "") + (g.httponly ? ";
HttpOnly" : "") + (g.sameSite ? ";
Samesite=" + g.sameSite : "")
}(d, I, {

domain: A.pageDomain,
path: "/",
secure: A.secure,
sameSite: A.sameSite
}), g.indexOf("SUCCESS") > -1 ? t.retType = c.SUCCESS : t.retType = c.ERROR, A.retJson = t
}))
}, D.prototype.__sequence = function(A) {

var t = this,
e = [],
g = [];
A.forEach((function A(I) {

    if (I instanceof Array) I.forEach(A);
    else {

        var i, r = o(),
        C = o();
        e.push((function() {

            return r = o(), (i = I.call(t, (function(A) {

                return r.resolve(A), C.promise
            }), (function(A) {

            return r.reject(A), C.promise
        })))  &&  (i = i.catch((function(A) {

        r.reject(A)
    }))), r.promise
})), g.push((function(A) {

return C.resolve(A), i
}))
}
}));
for (var I, r = i; I = e.shift();) r = r.then(I);
for (; I = g.pop();) r = r.then(I);
return r
};
var w = function(A) {

    if (E.EtRequest  &&  !window.__etReady) {

        var t, e, g = Number(E.EtLoadTimeout)  ||  5e3,
        I = !1;
        window.etReady = function() {

            window.__etReady = !0, I  ||  (I = !0, A())
        };
    var i = function() {

        t  &&  clearInterval(t), e  &&  clearTimeout(e), I  ||  (I = !0, A())
    };
t = setInterval((function() {

    try {

        window.etSign  &&  (window.__etReady = !0, i()), window.etReady  &&  !window.__etReady  &&  (window.etReady = function() {

            window.__etReady = !0, i()
        })
} catch (A) {

i()
}
}), 100), e = setTimeout((function() {

i()
}), g)
} else A()
},
M = function(A) {

    A()
};
D.prototype.request = function(e) {

    var g = this;
    if (this.options = r(e  ||  {
    }, E), !I) {

    var i = "当前浏览器不支持Promise，请在windows对象上挂载Promise对象";
    throw t.mtop = {

        ERROR: i
    }, new Error(i)
}
var o = I.resolve([w, M]).then((function(A) {

    var t = A[0],
    e = A[1];
    return g.__sequence([t, g.__processRequestMethod, g.__processRequestType, g.__processToken, g.__processRequestUrl, g.middlewares, g.__processRequest, e])
})).then((function() {

var A = g.options.retJson;
return A.retType  ! ==   c.SUCCESS ? I.reject(A) : g.options.successCallback ? void g.options.successCallback(A) : I.resolve(A)
})).catch((function(A) {

var e;
if (A instanceof Error ? (console.error(A.stack), e = {

    ret: [A.message],
    stack: [A.stack],
    retJson: c.ERROR
}) : e = "string"  ==  typeof A ? {

ret: [A],
retJson: c.ERROR
} : void 0  ! ==   A ? A : g.options.retJson, t.mtop.errorListener  &&  t.mtop.errorListener({

api: g.params.api,
data: g.params.data,
v: g.params.v,
retJson: e
}), !g.options.failureCallback) return I.reject(e);
g.options.failureCallback(e)
}));
return this.__processRequestType(), g.options.H5Request  &&  (g.constructor.__firstProcessor  ||  (g.constructor.__firstProcessor = o), w = function(A) {

    g.constructor.__firstProcessor.then(A).catch(A)
}), ("get"   == =  this.params.type  &&  "json"   == =  this.params.dataType  ||  "post"   == =  this.params.type)  &&  (e.pageDomain = e.pageDomain  ||  function(A) {

try {

    return ".com"  ! ==   A.substring(A.lastIndexOf(".")) ? (A.split(".")  ||  []).length  <=  3 ? A : A.split(".").slice(1).join(".") : A.substring(A.lastIndexOf(".", A.lastIndexOf(".") - 1) + 1)
} catch (t) {

return A.substring(A.lastIndexOf(".", A.lastIndexOf(".") - 1) + 1)
}
}(A.location.hostname), e.mainDomain  ! ==   e.pageDomain  &&  (e.maxRetryTimes = 4, e.CDR = !0)), this.__requestProcessor = o, o
}, t.mtop = function(A) {

return new D(A)
}, t.mtop.request = function(A, t, e) {

var g = {

    H5Request: A.H5Request,
    WindVaneRequest: A.WindVaneRequest,
    LoginRequest: A.LoginRequest,
    AntiCreep: A.AntiCreep,
    AntiFlood: A.AntiFlood,
    successCallback: t,
    failureCallback: e  ||  t
};
return new D(A).request(g)
}, t.mtop.H5Request = function(A, t, e) {

var g = {

    H5Request: !0,
    successCallback: t,
    failureCallback: e  ||  t
};
return new D(A).request(g)
}, t.mtop.middlewares = Q, t.mtop.config = E, t.mtop.RESPONSE_TYPE = c, t.mtop.CLASS = D, t.mtop
}(window, window.lib  ||  (window.lib = {
})), A.exports = lib.mtop
}
