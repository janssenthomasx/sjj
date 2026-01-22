/**
 * Module: module_701874
 * Original ID: 701874
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(713688)),
    c = o(n(690294)),
    u = o(n(167602));

    function d(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
n(137107);
var g = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, [{

                name: "switchlanguage plugin",
                description: "provide switchlanguage component",
                dependencies: []
            }])
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            var n, o, a, i, r;
            this.signalRegionLanguageChanged = new HSCore.Util.Signal, m.init(e.app.appParams, this), (n = t, o = "onActive", a = this, i = 3, r = (0, s.default)((0, l.default)(1 & i ? n.prototype : n), o, a), 2 & i  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(a, e)
            } : r)([])
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "render",
value: function(e, t) {

    ReactDOM.render(React.createElement(u.default, {

        options: t,
        current: m.current,
        onSelectedChange: this.switchLanguage,
        regions: m.allRegions
    }), e)
}
}, {

key: "getRenderItem",
value: function(e) {

    if ("ezhome"  ! ==   HSApp.App.getApp().appParams.tenant) return React.createElement(u.default, {

        options: e,
        current: m.current,
        onSelectedChange: this.switchLanguage,
        regions: m.allRegions
    })
}
}, {

key: "switchLanguage",
value: function(e, t) {

    m.navigate(e, t)
}
}])
}(HSApp.Plugin.IPlugin),
m = {

    init: function(e, t) {

        this.plugin = t,
        this.path = window.location.pathname,
        this.appParam = e,
        this.allRegions = _.cloneDeep(this.appParam.allRegions),
        this.allRegions.forEach((function(t) {

            t.displayName = t.displayName[e.locale]  ||  t.displayName.default  ||  t.displayName
        }));
    var n = this.allRegions.find((function(t) {

        return t.code   == =  e.region.code
    })),
o = n.langs.find((function(t) {

    return t.code   == =  e.locale
}));
this.current = {

    regioncode: n.code,
    langcode: e.locale,
    displayName: this.appParam.allRegions.length > 1 ? n.displayName + " - " + o.displayName : o.displayName
}
},
navigate: function(e, t) {

    if (this.current.regioncode  ! ==   e  ||  this.current.langcode  ! ==   t) {

        if (!e  ||  !t) return;
        var n = _.cloneDeep(HSApp.Util.Url.getQueryStrings());
        "global"  ! ==   e  &&  (n.region = e),
        n.lang = t;
        var o = {

            url: HSApp.Util.Url.addParams(this.path, n),
            data: this,
            regioncode: e,
            langcode: t
        };
    this.plugin.signalRegionLanguageChanged.dispatch(o),
    o.url  &&  (window.location.href = o.url)
}
}
};
HSApp.Plugin.registerPlugin("hsw.plugin.switchlanguage.Plugin", g)
}
