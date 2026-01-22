/**
 * Module: module_564
 * Original ID: 564
 */

function(e, n, t) {

    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(n, "__esModule", {

    value: !0
}),
n.loginMessageListener = void 0;
var i = o(t(234));
t(132);
var r = o(t(900)),
a = o(t(653)),
s = o(t(166)),
l = o(t(952)),
c = t(734);
n.loginMessageListener = function(e) {

    return function(n) {

        var t = "ea"   == =  e ? Object.keys(s.default.PLATFORM_LOGIN_URL) : [];
        if (n.action  &&  ("hasLoginResult"  ==  n.action  ||  "loginResult"  ==  n.action)  ||  "ea"   == =  e  &&  n.data  &&  t.includes(n.data.type)  &&  "loginSuccess"   == =  n.data.status  ||  "global"   == =  e  &&  n.data  &&  "logInSuccess"   == =  n.data.eType) {

            var o = document.querySelector("#login-root-dom");
            o  &&  document.body.removeChild(o),
            window.self   == =  window.top ? window.location.reload() : window.parent.location.reload()
        }
}
},
n.default = function(e, t) {

    document.querySelector(".loadingsvg").hidden = !0;
    var o = document.createElement("div");
    if (o.id = "login-root-dom", document.body.append(o), "global"   == =  e) {

        var d = (0, c.getQueryStringsFromUrl)(location.search),
        p = d.webClient ? i.default.escapeHtml(d.webClient) : "",
        u = "".concat(s.default.PASSPORT_SERVER, "login.html?noNeedTryLogin=true");
        p  &&  (u  +=  "&webClient=".concat(p)),
        (0, a.default)(o, u)
    } else if ("ea"   == =  e) {

    var g = s.default.PLATFORM_LOGIN_URL[t];
    (0, r.default)(o, g)
} else(0, l.default)(o);
var m = (0, n.loginMessageListener)(e);
if ("homestyler"   == =  e) {

    u = "".concat(s.default.IPASSPORT_SERVER, "mini_login.htm");
    var f = "".concat(s.default.PASSPORT_SERVER, "register"),
    h = "".concat(encodeURIComponent(location.href)),
    v = (0, c.addParams)(f, {

        platform: "web",
        redirect_uri: h,
        app: "web-3d"
    }),
b = encodeURIComponent("".concat(s.default.PASSPORT_SERVER, "member/register?tg=").concat(encodeURIComponent(v))),
y = {

    targetId: "alibaba-login-iframe",
    iframeUrl: u,
    lang: "zh_cn",
    appName: "shejijia",
    appEntrance: "shejijia",
    notLoadSsoView: "true",
    notKeepLogin: !1,
    isMobile: !1,
    iframeWidth: "350",
    showSnsLogin: !1,
    queryStr: "&regUrl=".concat(b, "&returnUrl=").concat(encodeURIComponent(h))
},
_ = new window.MiniLoginEmbedder;
_.init(y),
_.addEvent("onMessage", function(e) {

    m(e)
})
} else {

var x = window.addEventListener ? "addEventListener" : "attachEvent";
(0, window[x])("attachEvent"   == =  x ? "onmessage" : "message", m, !1)
}
}
}
