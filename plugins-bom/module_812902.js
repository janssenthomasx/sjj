/**
 * Module: module_812902
 * Original ID: 812902
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(299690);
t.default = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this.storage = new HSApp.Util.Storage(HSFPConstants.PluginType.Analytics)
    }), [{

        key: "start",
        value: function() {

            var e = [
                ["api", "/index.html", !0, performance.now, "SUCCESS"],
                ["setConfig", {

                        ignore: {

                            ignoreApis: [function(e) {

                                    return !e  ||  !(e.indexOf("/action/")  >=  0  ||  e.indexOf("/network/")  >=  0)  &&  (0  ! ==   e.indexOf("mtop.")  &&  (!(e.indexOf("/fpmw/")  >=  0  ||  e.indexOf("/api/")  >=  0)  ||  !(e.indexOf("/ssologin")  >=  0  ||  e.indexOf("/design")  >=  0  ||  e.indexOf("/designs/")  >=  0  ||  e.indexOf("/productList")  >=  0  ||  e.indexOf("/miniproducts/search")  >=  0  ||  e.indexOf("/category")  >=  0  ||  e.indexOf("/product/")  >=  0  ||  e.indexOf("/render")  >=  0  ||  e.indexOf("/uploadUrls")  >=  0)))
                                }]
                    },
                ignoreApiPath: [{

                        rule: /(.*\.com\/)(.*)/g,
                        target: "/$2"
                    }, {

                    rule: /(.*)[a-f0-9]{
                        8
                    }(-[a-f0-9]{
                    4
                }){
                3
            }-[a-f0-9]{
            12
        }(.*)/gi,
    target: "$1**$3"
}, {

rule: /(.*)[a-f0-9]{
    8
}(%2D[a-f0-9]{
4
}){
3
}%2D[a-f0-9]{
12
}(.*)?/gi,
target: "$1**$3"
}, {

rule: /(.*\/)[0-9]{
    2,
}(.*)/g,
target: "$1**$2"
}]
}]
];
this._blInstance = i.singleton({

    pid: HSApp.Config.ARMS_PID
}, e), HSApp.Util.EventTrack.instance().signalAPITrack.listen(this.track, this)
}
}, {

key: "isDuplicatedMessage",
value: function(e, t) {

    var a = this.storage.get(e);
    if (!a) return !1;
    var n = a.hash,
    r = a.time;
    return !(!n  ||  !r)  &&  (n  ==  t  &&  Date.now() - r < 864e5)
}
}, {

key: "track",
value: function(e) {

    if ("api"   == =  e.data.group) {

        var t = e.data.param,
        a = t.url,
        n = t.success,
        r = t.time,
        o = t.code,
        i = t.message,
        l = t.unique,
        c = t.designId,
        s = t.migrateMsg,
        u = "";
        i ? u = i.stack ? i.stack : JSON.stringify(i) : s  &&  (u = JSON.stringify(s));
        var d = HSApp.App.getApp(),
        p = c  ||  d.appParams.assetId  ||  d.designMetadata.get("designId"),
        f = d.designMetadata.get("designVersion")  ||  "",
        m = adskUser.uid  ||  "",
        g = window.publishVersion,
        h = d.designMetadata.get("magic")  ||  "",
        y = JSON.stringify({

            designId: p,
            designVersion: f,
            publishVersion: g,
            magic: h,
            uid: m,
            message: u  ||  "",
            migrateMsg: s ? JSON.stringify(s) : ""
        }),
    v = CryptoJS.MD5(y).toString().substr(16),
    b = "arms" + a;
    l  &&  this.isDuplicatedMessage(b, v)  ||  (this._blInstance.api(a, n, r, o, y), this.storage.set(b, {

        time: Date.now(),
        hash: v
    }))
}
}
}])
}()
}
