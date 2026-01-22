/**
 * Module: module_734
 * Original ID: 734
 */

function(e, n, t) {

    var o = this  &&  this.__assign  ||  function() {

        return o = Object.assign  ||  function(e) {

            for (var n, t = 1, o = arguments.length; t < o; t++)
            for (var i in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, i)  &&  (e[i] = n[i]);
            return e
        },
    o.apply(this, arguments)
},
i = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
};
Object.defineProperty(n, "__esModule", {

    value: !0
}),
n.isEarlierThan = n.isZhiZao = n.jumpToTargetUrl = n.isNewFpTool = n.hintOnNullVersion = n.hintOnLoginError = n.sendLog = n.postAPI = n.check32BitBrowser = n.getUUID = n.getHSInfo = n.createHSInfo = n.setCookie = n.getCookies = n.getDateString = n.addParams = n.getAPIPromise = n.getEnvByAppconfig = n.getQueryStringsFromUrl = void 0;
var r = i(t(166)),
a = i(t(728)),
s = i(t(801));
n.getQueryStringsFromUrl = function(e) {

    var n = {
    };
return e.replace("?", "").split("&").forEach(function(e) {

    var t = e.split("=");
    2   == =  t.length  &&  (n[t[0]] = decodeURIComponent(t[1].replace(/\+/g, "%20")))
}),
n
},
n.getEnvByAppconfig = function(e, t) {

    var o = "prod",
    i = "homestyler";
    return e ? (e.includes("alpha") ? o = "alpha" : e.includes("daily") ? o = "daily" : e.includes("pre")  &&  (o = "pre"), (0, n.isZhiZao)()  ||  t  &&  !["shejishi", "icbu"].includes(t) ? i = "ea" : e.includes("global")  &&  (i = "global"), {

        configEnv: o,
        biz: i
    }) : {

    biz: i,
    configEnv: o
}
},
n.getAPIPromise = function(e, n, t, i, l) {

    void 0   == =  i  &&  (i = {
    });
var c = "";
if ("global"   == =  n) {

    if (c = s.default[e].url, s.default[e].baseApi) return function(e) {

        return fetch("".concat(r.default.PASSPORT_SERVER).concat(e), {

            credentials: "include"
        }).then(function(e) {

        return e.json()
    })
}(c)
} else c = a.default[e].url,
"ea"  ! ==   n  ||  a.default[e].isTpzz  ||  !0   == =  a.default[e].removeEaSuffix  ||  (c = "".concat(c, ".ea"));
return function(e, n, t) {

    var i = lib.mtop,
    a = r.default[n];
    return i.config.prefix = a.MTOPPREFIX,
    i.config.subDomain = a.MTOPSUBDOMAIN,
    i.config.mainDomain = a.MTOPMAINDOMIAN,
    i.config.pageDomain = a.PAGEDOMAIN,
    i.config.secure = !0,
    i.config.sameSite = "None",
    i.config.syncCookieMode = !0,
    function(r, a) {

        var s = void 0   == =  r ? {
        } : r,
    l = s.data,
    c = void 0   == =  l ? {
    } : l,
d = s.options,
p = void 0   == =  d ? {
} : d;
return new Promise(function(r, s) {

    var l = function(e) {

        return !(!e  ||  "object"  !=  typeof e)
    };
if (c  &&  0  ! ==   Object.keys(c).length)
for (var d = 0, u = Object.entries(c); d < u.length; d++) {

    var g = u[d],
    m = g[0],
    f = g[1];
    l(f)  &&  (c[m] = JSON.stringify(f))
}
var h = o({

    api: e,
    v: "1.0",
    data: c,
    ecode: 0,
    type: "post",
    dataType: "json",
    headers: {

        "platform-env": t  ||  ("fp"   == =  n ? "global" : "sjj"),
        "env-domain": t  &&  !["shejishi", "icbu"].includes(t) ? t : "sjj"
    }
}, p);
(null  ==  a ? void 0 : a.headers)  &&  (h.headers = o(o({
}, h.headers), a.headers)), i.request(h, function(e) {

r(e)
}, function(e) {

s(e)
})
})
}
}(c, n, t)({

data: i
}, l)
};
var l = function(e, n, t) {

    var o = e;
    return e.includes("?") ? o  +=  "&" : o  +=  "?",
    o + "".concat(n, "=").concat(t)
};
n.addParams = function(e, n) {

    for (var t = e, o = 0, i = Object.entries(n); o < i.length; o++) {

        var r = i[o],
        a = r[0],
        s = r[1];
        t = l(t, a, s)
    }
return t
},
n.getDateString = function() {

    return (new Date).toISOString().split("T")[0].replace(/-/g, "")
},
n.getCookies = function() {

    var e;
    try {

        e = document.cookie
    } catch (e) {

    return "undefined"  !=  typeof console  &&  "function"  ==  typeof console.error  &&  console.error(e.stack  ||  e),
    {
    }
}
return function(e) {

    var n,
    t = {
    },
o = e.split(/ *;
*/);
if (""  ==  o[0]) return t;
for (var i = 0; i < o.length; ++i) n = o[i].split("="),
t[decodeURIComponent(n[0])] = decodeURIComponent(n[1]);
return t
}(e)
},
n.setCookie = function(e, n, t) {

    void 0   == =  t  &&  (t = {
    });
var o = "".concat(encodeURIComponent(e), "=").concat(encodeURIComponent(n));
null  ==  n  &&  (t.maxage = -1),
t.maxage  &&  (t.expires = new Date(+new Date + t.maxage)),
t.path  &&  (o  +=  ";
path=".concat(t.path)),
t.domain  &&  (o  +=  ";
domain=".concat(t.domain)),
t.expires  &&  (o  +=  ";
expires=".concat(t.expires.toUTCString())),
t.secure  &&  (o  +=  ";
secure"),
document.cookie = o
},
n.createHSInfo = function() {

    var e = (0, n.getQueryStringsFromUrl)(location.search).adid,
    t = 94608e7,
    o = ".homestyler.com";
    if (!(0, n.getCookies)().hsi) {

        var i = "".concat((0, n.getDateString)(), "-").concat((0, n.getUUID)());
        (0, n.setCookie)("hsi", i, {

            maxage: t,
            domain: o
        })
}
e  &&  (0, n.setCookie)("adid", e, {

    maxage: t,
    domain: o
})
},
n.getHSInfo = function() {

    var e = (0, n.getCookies)(),
    t = e.adid,
    o = e.hsi,
    i = e.hsb,
    r = "";
    try {

        i = JSON.parse(i),
        i = Object.keys(i).map(function(e) {

            return r = "".concat(r, "&").concat(e, "=").concat(i[e]), "".concat(e, "_").concat(i[e])
        }).join("-")
} catch (e) {

i = ""
}
return {

    adid: t,
    hsi: o,
    hsb: "".concat(i).concat(r)
}
},
n.getUUID = function() {

    function e() {

        return (65536 * (1 + Math.random()) | 0).toString(16).substring(1)
    }
return e() + e() + "-" + e() + "-" + e() + "-" + e() + "-" + e() + e() + e()
},
n.check32BitBrowser = function() {

    return "undefined"  ==  typeof globalThis ? (window.location.href = "".concat(r.default.HOST, "browsercheck.html"), Promise.reject()) : Promise.resolve(!(!(null  ==  (e = globalThis.navigator) ? void 0 : e.userAgent.match(/(Windows)/i))  ||  (null  ==  e ? void 0 : e.userAgent.match(/(x64)/i))));
    var e
};
n.postAPI = function(e, n, t) {

    return function(e, n) {

        return fetch(e, n).then(function(e) {

            return e.json()
        })
}(e, Object.assign(function(e, n, t) {

e  ||  (e = {
});
var i = o({

    contentType: "application/json"
}, e),
r = {

    headers: o({

        Accept: "application/json",
        "Content-Type": i.contentType
    }, i.headers),
compress: !0
};
return t  ||  (r.mode = "cors", r.credentials = "include"), n  &&  (r.body = function(e, n) {

    var t = n.contentType;
    return !1   == =  t  ||  t  &&  !t.includes("application/json")  ||  "string"  ==  typeof e ? e : JSON.stringify(e)
}(n, i)), r
}(t, n, e), {

method: "POST"
}))
},
n.sendLog = function(e) {

    (0, n.postAPI)(r.default.LOG_SERVICE_API_SERVER, {

        data: {

            items: [e],
            type: "api"
        }
}, {

headers: {

    "Access-Control-Allow-Credentials": !0
}
})
},
n.hintOnLoginError = function(e, t, o, i) {

    var a = {

        actionType: "".concat(r.default.HINT_ON_LOGIN_ERROR),
        currentTime: Date.now(),
        logName: "userTrackLogger",
        traceId: (0, n.getUUID)(),
        customizedInfo: {

            caseId: e.caseId,
            designId: e.assetId,
            packageId: e.packageId,
            description: "登录状态异常",
            group: "tool",
            groupName: "灰度版本处理",
            apiInfo: o,
            state: t,
            errInfo: i
        },
    userInfo: {

        userId: e.userId,
        biz: e.biz,
        domain: e.env
    }
};
(0, n.sendLog)(a),
alert("登陆状态异常，请重新登录。".concat(i.split("::")[1]  ||  ""))
},
n.hintOnNullVersion = function(e, t, o, i) {

    var a = {

        actionType: "".concat(r.default.HINT_ON_NULL_VERSION),
        currentTime: Date.now(),
        logName: "userTrackLogger",
        traceId: (0, n.getUUID)(),
        customizedInfo: {

            caseId: e.caseId,
            designId: e.assetId,
            packageId: e.packageId,
            description: "通过后端接口获取版本失败报错",
            group: "tool",
            groupName: "灰度版本处理",
            apiInfo: o,
            state: t,
            errInfo: i
        },
    userInfo: {

        userId: e.userId,
        biz: e.biz,
        domain: e.env
    }
};
(0, n.sendLog)(a),
alert("未获取到软件版本，请刷新后重试。错误信息：".concat(i.split("::")[1]  ||  "未知错误"))
},
n.isNewFpTool = function(e, n, t) {

    return !(!["homestyler", "ea"].includes(n)  ||  t.includes("tpzz"))  &&  parseInt(e.split(".")[0]) > 0
},
n.jumpToTargetUrl = function(e) {

    window.self   == =  window.top ? window.location.href = e : window.parent.location.href = e
},
n.isZhiZao = function() {

    var e = (0, n.getQueryStringsFromUrl)(location.search);
    return "tpzz"   == =  (null  ==  e ? void 0 : e.biz)
},
n.isEarlierThan = function(e, n) {

    return !!e  &&  function(e, n) {

        var t = 0;
        if ("string"  ==  typeof e  &&  "string"  ==  typeof n) {

            var o = e.split("."),
            i = n.split(".");
            if (3   == =  o.length  &&  3   == =  i.length) {

                var r,
                a = void 0,
                s = void 0,
                l = void 0;
                for (a = 0, r = o.length; a < r  &&  (s = parseInt(o[a], 10), l = parseInt(i[a], 10), !isNaN(s)  &&  !isNaN(l)); a++)
                if (s  ! ==   l) {

                    t = s - l > 0 ? 1 : -1;
                    break
                }
        }
}
return t
}(e, n) < 0
}
}
