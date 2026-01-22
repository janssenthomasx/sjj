/**
 * Module: ResourceManager
 * Original ID: 431038
 * Exports: ResourceManager
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.resourceManager = t.ResourceManager = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(938697),
l = a(696144),
c = a(264733),
s = a(931871),
u = a(410978),
d = a(569794),
p = a(249492),
f = {

    ja_JP: c,
    en_US: i,
    fr_FR: l,
    ru_RU: u,
    it_IT: d,
    es_ES: a(110600),
    pt_PT: p,
    zh_CN: s,
    id_ID: a(517218),
    de_DE: a(470022),
    zh_TW: a(687535),
    pl_PL: a(251460),
    ko_KR: a(562063),
    ar_SA: a(338289)
},
m = t.ResourceManager = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.globalResourceManager = void 0, this.resourceMap = void 0
    }), [{

        key: "init",
        value: function(e) {

            var t;
            if (this.globalResourceManager) return Promise.resolve();
            if (null  ! ==   (t = a.g)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t.window)  &&  void 0  ! ==   t  &&  t.ResourceManager) return this.globalResourceManager = window.ResourceManager, Promise.resolve();
            var n = e  ||  HSApp.App.getApp().appParams.locale;
            this.resourceMap = f[n] ? f[n] : f.en_US
        }
}, {

key: "getString",
value: function(e) {

    return this.globalResourceManager ? this.globalResourceManager.getString(e) : this.resourceMap ? this.resourceMap[e] : void 0
}
}])
}();
t.resourceManager = new m
}
