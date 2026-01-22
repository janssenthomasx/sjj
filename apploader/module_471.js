/**
 * Module: module_471
 * Original ID: 471
 */

function(e, n, t) {

    var o = this  &&  this.__assign  ||  function() {

        return o = Object.assign  ||  function(e) {

            for (var n, t = 1, o = arguments.length; t < o; t++)
            for (var i in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, i)  &&  (e[i] = n[i]);
            return e
        },
    o.apply(this, arguments)
};
Object.defineProperty(n, "__esModule", {

    value: !0
});
var i = t(734),
r = function() {

    function e(e) {

        this.biz = e.biz,
        this.userInfo = {
        },
    this.adskUser = {

        memberId: "",
        uid: ""
    }
}
return e.prototype.start = function() {

    var e = this;
    ! function(n) {

        var t = n.createElement("meta");
        t.name = "aplus-ifr-pv",
        t.content = "1",
        n.head.appendChild(t);
        var o = n.createElement("meta");
        o.name = "aplus-waiting",
        o.content = "MAN",
        n.head.appendChild(o);
        var i = n.createElement("meta");
        i.name = "spm-id",
        i.content = "a214ky.13184254";
        var r = n.createElement("script");
        r.type = "text/javascript",
        r.id = "beacon-aplus",
        r.src = "//g.alicdn.com/alilog/mlog/aplus_v2.js";
        var a = "ou";
        "global"   == =  e.biz  &&  (r.src = "//laz-g-cdn.alicdn.com/alilog/mlog/aplus_int.js", a = "int", i.content = "a1zmxy.20315410"),
        n.head.appendChild(i),
        r.setAttribute("exparams", "clog=".concat(a, "&aplus&sidx=aplusSidx&ckx=aplusCkx")),
        r.async = !0,
        r.defer = !0;
        var s = n.body.firstChild;
        n.body.insertBefore(r, s)
    }(document),
"global"   == =  this.biz  &&  (0, i.createHSInfo)()
},
e.prototype.sendPV = function() {

    this.getUserInfo(),
    (window.goldlog_queue  ||  (window.goldlog_queue = [])).push({

        action: "goldlog.sendPV",
        arguments: [{
            }, o(o({
        }, this.userInfo), {

        refer_from_url: window.document.referrer
    })]
})
},
e.prototype.setAdskUser = function(e) {

    this.adskUser = {

        memberId: e.memberId,
        uid: e.umsId
    },
this.getUserInfo()
},
e.prototype.getUserInfo = function() {

    var e = "Web",
    n = (0, i.getQueryStringsFromUrl)(location.search),
    t = n.webClient,
    r = n.clientVersion  ||  "";
    t  &&  (e = "win"   == =  t ? "WindowsClient" : "MacClient");
    var a = n.channelCode,
    s = n.env;
    if ("global"   == =  this.biz) {

        var l = (0, i.getHSInfo)();
        this.userInfo = o({

            memberId: this.adskUser.uid,
            uid: this.adskUser.uid,
            source: e,
            clientVersion: r,
            publishVersion: window.publishVersion,
            environment: "设计家"
        }, l)
} else this.userInfo = {

memberId: this.adskUser.memberId,
uid: this.adskUser.uid,
source: e,
clientVersion: r,
environment: "设计家",
envDomain: s  ||  "",
publishVersion: window.publishVersion
};
a  &&  Object.assign(this.userInfo, {

    channelCode: a
})
},
e.prototype.sendUV = function(e, n) {

    void 0   == =  n  &&  (n = {
    });
for (var t = Object.assign({
}, this.userInfo, n), o = [], i = 0, r = Object.entries(t); i < r.length; i++) {

var a = r[i],
s = a[0],
l = a[1];
o.push("".concat(s, "=").concat(l))
}
var c = o.join("&"),
d = window.goldlog_queue  ||  (window.goldlog_queue = []),
p = "/hs_domestic_web.3d.";
"global"   == =  this.biz  &&  (p = "/hs_global_web.3d."),
d.push({

    action: "goldlog.record",
    arguments: [p + e, "CLK", c, "GET"]
})
},
e
}();
n.default = r
}
