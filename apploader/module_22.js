/**
 * Module: module_22
 * Original ID: 22
 */

function(e, n, t) {

    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(n, "__esModule", {

    value: !0
});
var i = o(t(166)),
r = o(t(471)),
a = o(t(564)),
s = o(t(316)),
l = t(734),
c = o(t(496)),
d = o(t(329)),
p = t(404),
u = o(t(901)),
g = o(t(728)),
m = function(e, n) {

    e  &&  n  ||  alert("未获取到对应的配置信息，请联系客服解决！");
    var t = "string"  ==  typeof n  &&  n.includes("prod");
    try {

        if (n.includes("tpzz")  ||  "global"   == =  S)(0, p.loadTitle)(i.default.DEFAULT_TITLE),
        (0, p.loadFavIcon)(i.default.DEFAULT_FAV_ICON);
        else {

            var o = (0, l.isNewFpTool)(e, S, n),
            r = "true"   == =  v.hxrr;
            r  ||  !o ? (0, p.LoadingImage)(o, t, r) : (0, p.loadIndexByUser)(S, I)
        }
} catch (e) {
}
var a = t ? "https://g.alicdn.com/tpsjj/homestyler-webapp-config/".concat(e, "/webapp.config-").concat(n, ".json") : "https://dev.g.alicdn.com/tpsjj/homestyler-webapp-config/".concat(e, "/webapp.config-").concat(n, ".json");
fetch(a).then(function(e) {

    return e.json()
}).then(function(n) {

window.AppVersionConfig = n, window.publishVersion = e, n.versionType  &&  (window.publishVersionByType = "".concat(n.versionType, "_").concat(e)), n.webConfigVersion.paths.forEach(function(e) {

    var n = document.createElement("script");
    n.src = "".concat(e), n.async = !1, document.getElementsByTagName("body")[0].append(n)
})
}).catch(function(e) {

alert("未获取到对应的配置信息，请联系客服解决！")
})
},
f = function(e) {

    var n = e.version,
    t = e.appconfig,
    o = e.biz,
    i = function(e, n) {

        var t = e  &&  e.data  &&  e.data.result,
        i = "";
        return e  &&  e.ret  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.toolVersion ? i = t.toolVersion : F  &&  ["global"].includes(o)  &&  !(0, l.isZhiZao)()  &&  ("new"   == =  F  &&  y  &&  y.content ? i = y.content : "old"   == =  F  &&  b  &&  b.content  &&  (i = b.content)),
        i
    };
"string"  ==  typeof t  &&  (0, l.isZhiZao)() ? (0, l.getAPIPromise)("getTpzzEnv", o, e.env, {

    packageId: e.packageId
}).then(function(i) {

var r, a, s = t.includes("tpzz") ? "tpzz" : "public",
c = v.serviceType,
d = v.caseId;
(0, l.getAPIPromise)("getUserGrayVersion", o, e.env, {

    tpzzEnvInfo: {

        storeId: null   == =  (r = null  ==  i ? void 0 : i.data)  ||  void 0   == =  r ? void 0 : r.storeId,
        libraryId: null   == =  (a = null  ==  i ? void 0 : i.data)  ||  void 0   == =  a ? void 0 : a.libraryId,
        publishEnv: s,
        serviceType: c,
        caseId: d
    }
}).then(function(e) {

var o, i = e.data  &&  e.data.result;
e  &&  e.ret[0].includes("SUCCESS")  &&  i  &&  i.toolVersion ? (n = i.toolVersion, m(n, t)) : (0, l.hintOnNullVersion)(v, "Error: after request getUserGrayVersion", g.default.getUserGrayVersion, null   == =  (o = null  ==  e ? void 0 : e.ret)  ||  void 0   == =  o ? void 0 : o[0])
}, function(e) {

var n;
(0, l.hintOnNullVersion)(v, "Error: while request getUserGrayVersion", g.default.getUserGrayVersion, null   == =  (n = null  ==  e ? void 0 : e.ret)  ||  void 0   == =  n ? void 0 : n[0])
})
}, function(e) {

var n;
(0, l.hintOnNullVersion)(v, "Error: while request getTpzzEnv", g.default.getTpzzEnv, null   == =  (n = null  ==  e ? void 0 : e.ret)  ||  void 0   == =  n ? void 0 : n[0])
}) : (0, l.getAPIPromise)("getUserGrayVersion", o, e.env).then(function(e) {

n = i(e)  ||  n, m(n, t)
}, function() {

n = i(void 0)  ||  n, m(n, t)
})
},
h = void 0,
v = (0, l.getQueryStringsFromUrl)(location.search),
b = document.getElementsByTagName("meta").version,
y = document.getElementsByTagName("meta").newFpVersion,
_ = document.getElementsByTagName("meta").tpzzVersion,
x = document.getElementsByTagName("meta").appconfig,
w = x ? x.content : void 0,
I = v.env,
k = v.packageId,
T = (0, l.getEnvByAppconfig)(w, I),
E = T.configEnv,
S = T.biz,
A = v.preciseFP,
L = "true"   == =  v.hxrr,
U = localStorage.getItem("_vtool_user_version_");
if (U) {

    var j = JSON.parse(U),
    O = j.expirTime,
    C = j.version;
    if (Date.now()  <=  O  &&  C) {

        var P = w;
        if ((0, l.isZhiZao)()  &&  (0, l.isEarlierThan)(C, "0.0.1000")) {

            var N = w.split("-");
            N[N.length - 1] = "tpzz",
            P = N.join("-")
        }
    m(h = C, P)
} else localStorage.removeItem("_vtool_user_version_")
}
try {

    var z = new u.default.NetworkDetect(S),
    M = [(0, l.check32BitBrowser)(),
        z.detectOpenToolNetwork(i.default.NETWORK_CHECK_IMG)],
    R = !(0, l.isZhiZao)()  &&  "true"   == =  v.enableInternalNet;
    R  &&  M.push(z.detectinternalNetwork()),
    Promise.allSettled(M).then(function(e) {

        if (e  &&  e[0]  &&  e[0].value) {

            var n = "global"   == =  S ? "It is detected that your browser version is 32-bit. Please upgrade your browser version for better experience." : "检测到您的浏览器版本为32bit，建议升级您的浏览器版本";
            (0, c.default)(n)
        }
    if (R) {

        var t = e  &&  e[2]  &&  e[2].value;
        t  &&  t.length > 0  &&  ((0, d.default)(t[0], !0), setTimeout(function() {

            (0, d.default)(t[1], !1)
        }, 5e3))
}
})
} catch (e) {
}
var D = new r.default({

    biz: S
});
D.start();
var F = localStorage.getItem("".concat(window.location.hostname, "/3d.tool.fp.version::user-choose-fp-version"));
if (!h  &&  v.version) h = v.version,
m(h, w);
else if (!h  &&  ["homestyler", "ea"].includes(S)  &&  !(0, l.isZhiZao)()  &&  "true"   == =  A  &&  y  &&  y.content) h = y.content,
m(h, w);
else if (!h  &&  ["homestyler", "ea"].includes(S)  &&  !(0, l.isZhiZao)()  &&  "false"   == =  A  &&  b  &&  b.content) h = b.content,
m(h, w);
else if (!h  &&  (_  ||  b  ||  y)) {

    h = b.content,
    y  &&  !(0, l.isZhiZao)()  &&  "global"  ! ==   S ? h = y.content : _  &&  (0, l.isZhiZao)()  &&  (h = _.content);
    var V = function(e, n) {

        D.sendPV(),
        (0, l.isZhiZao)() ? (0, l.hintOnLoginError)(v, "Error: after request checkUserLoginStatus", e, n) : w.includes("homestyler") ? m(h, w) : (0, a.default)(S, I)
    };
(0, l.getAPIPromise)("checkUserLoginStatus", S, I).then(function(e) {

    if (e  &&  e.ret  &&  e.ret[0].includes("SUCCESS")  &&  e.data  ||  e  &&  e.status  &&  0   == =  e.status.code) {

        if ("ea"   == =  S  ||  "homestyler"   == =  S  &&  L) {

            var n = "homestyler"   == =  S  &&  L ? i.default.HAI_XUN_TOOL_LICENSE_FAILURE : i.default.TOOL_LICENSE_FAILURE;
            (0, l.getAPIPromise)("checkUserLicenceStatus", S, I).then(function(e) {

                e  &&  e.ret  &&  e.ret[0].includes("SUCCESS")  &&  e.data  &&  e.data.result ? f({

                    version: h,
                    configEnv: E,
                    biz: S,
                    env: I,
                    appconfig: w,
                    packageId: k
                }) : (0, l.jumpToTargetUrl)(n)
        }).catch(function() {

        (0, l.jumpToTargetUrl)(n)
    })
} else f({

version: h,
configEnv: E,
biz: S,
env: I,
appconfig: w
}), window.globalClientUser  &&  (window.globalClientUser = null);
D.setAdskUser(e.data), D.sendUV("eLoading")
} else V(g.default.checkUserLoginStatus, null  ==  e ? void 0 : e.ret[0])
}).catch(function(e) {

V(g.default.checkUserLoginStatus, null  ==  e ? void 0 : e.ret[0])
})
}["homestyler",
"global"].includes(S)  &&  (0, s.default)(S, I, D.sendUV.bind(D))
}
