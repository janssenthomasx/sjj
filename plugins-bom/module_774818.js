/**
 * Module: module_774818
 * Original ID: 774818
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(416996)),
o = n(a(797560)),
i = n(a(684190)),
l = n(a(999944)),
c = a(509890),
s = a(518193);

function u(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(a), !0).forEach((function(t) {

        (0, o.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : u(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}
t.default = function() {

    return (0, l.default)((function e() {

        (0, i.default)(this, e), this.userInfo = {
        }, this._graphicsCard = null
}), [{

    key: "start",
    value: function() {

        ! function(e) {

            if (!window.goldlog  ||  !window.goldlog.sendPV) {

                var t = e.createElement("meta");
                t.name = "aplus-ifr-pv", t.content = "1", e.head.appendChild(t);
                var a = e.createElement("meta");
                a.name = "aplus-waiting", a.content = "MAN", e.head.appendChild(a);
                var n = e.createElement("meta");
                n.name = "spm-id", n.content = "a214ky.13184254";
                var r = e.createElement("script");
                r.type = "text/javascript", r.id = "beacon-aplus", r.src = "//g.alicdn.com/alilog/mlog/aplus_v2.js";
                var o = "ou";
                "fp"   == =  s.HSApp.Config.TENANT  &&  (r.src = "//laz-g-cdn.alicdn.com/alilog/mlog/aplus_int.js", o = "int", n.content = "a1zmxy.20315410"), e.head.appendChild(n), r.setAttribute("exparams", "clog=".concat(o, "&aplus&sidx=aplusSidx&ckx=aplusCkx")), r.async = !0, r.defer = !0;
                var i = e.body.firstChild;
                e.body.insertBefore(r, i)
            }
    }(document);
var e = s.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.signin.Plugin");
e  &&  e.signals.signalSigninSucceeded.listen(this.sendPV, this), s.HSApp.Util.EventTrack.instance().signalEventTrack.listen(this.track, this)
}
}, {

key: "sendPV",
value: function() {

    this.getUserInfo(), (window.goldlog_queue  ||  (window.goldlog_queue = [])).push({

        action: "goldlog.sendPV",
        arguments: [{
            }, d(d({
        }, this.userInfo), {
    }, {

    refer_from_url: window.document.referrer
})]
})
}
}, {

key: "getHSInfo",
value: function() {

    var e = $.cookie("adid"),
    t = $.cookie("hsi"),
    a = $.cookie("hsb"),
    n = "";
    try {

        a = JSON.parse(a), a = Object.keys(a).map((function(e) {

            return n = "".concat(n, "&").concat(e, "=").concat(a[e]), "".concat(e, "_").concat(a[e])
        })).join("-")
} catch (e) {

a = ""
}
return {

    adid: e,
    hsi: t,
    hsb: "".concat(a).concat(n)
}
}
}, {

key: "getUserInfo",
value: function() {

    var e = s.HSApp.App.getApp(),
    t = "Web",
    n = e.appParams._queryStrings,
    r = n.webClient,
    o = n.clientVersion  ||  "";
    r  &&  (t = "win"   == =  r ? "WindowsClient" : "MacClient");
    try {

        if (null   == =  this._graphicsCard) {

            var i = e.getWebglInfo()  ||  {
            };
        this._graphicsCard = i.graphicsCard, this.webglVersion = i.webglVersion
    }
} catch (e) {
}
var l = s.HSApp.Util.Url.getQueryStrings(),
c = l.channelCode,
u = l.env,
p = document.getElementsByTagName("meta"),
f = p  &&  p.deployCountry;
if ("fp"   == =  s.HSApp.Config.TENANT) {

    var m = s.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.signin.Plugin").getStorage()  ||  {

        uid: ""
    },
g = this.getHSInfo();
this.userInfo = d({

    memberId: adskUser.memberId  ||  m.uid,
    uid: adskUser.uid  ||  m.uid,
    source: t,
    clientVersion: o,
    publishVersion: window.publishVersion,
    publishVersionByType: window.publishVersionByType,
    graphicsCard: this._graphicsCard,
    webglVersion: this.webglVersion,
    environment: "设计家",
    hslang: l.lang  ||  "",
    browserLang: navigator.language,
    deployCountry: f  &&  f.content  ||  "us"
}, g)
} else this.userInfo = {

memberId: adskUser.memberId,
uid: adskUser.uid,
source: t,
clientVersion: o,
graphicsCard: this._graphicsCard,
webglVersion: this.webglVersion,
environment: "设计家",
envDomain: u  ||  "",
hslang: l.lang  ||  "",
browserLang: navigator.language,
publishVersion: a.g  &&  a.g.publishVersion,
publishVersionByType: a.g  &&  a.g.publishVersionByType,
deployCountry: f  &&  f.content  ||  "zh"
};
c  &&  Object.assign(this.userInfo, {

    channelCode: c
})
}
}, {

key: "sendUV",
value: function(e, t) {

    for (var a = Object.assign({
    }, this.userInfo, t), n = [], o = 0, i = Object.entries(a); o < i.length; o++) {

    var l = (0, r.default)(i[o], 2),
    c = l[0],
    u = l[1];
    n.push("".concat(c, "=").concat(u))
}
var d = n.join("&"),
p = window.goldlog_queue  ||  (window.goldlog_queue = []),
f = "/hs_domestic_web.3d.";
"fp"   == =  s.HSApp.Config.TENANT  &&  (f = "/hs_global_web.3d."), p.push({

    action: "goldlog.record",
    arguments: [f + e.id, "CLK", d, "GET"]
})
}
}, {

key: "track",
value: function(e) {

    var t = e.data;
    if (t.group  &&  t.action) {

        var a = c.AplusMapping["".concat(t.group, "_").concat(t.action)];
        if (a)
        if (a.params  &&  Array.isArray(a.params)  &&  a.params.length  &&  t.param) {

            var n = {
            };
        a.params.forEach((function(e) {

            var a = t.param[e];
            n[e] = a
        })), this.sendUV(a, n)
} else this.sendUV(a)
}
}
}])
}()
}
