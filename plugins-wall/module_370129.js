/**
 * Module: module_370129
 * Original ID: 370129
 */

function(e, t, n) {

    var i = n(684190),
    a = n(999944),
    o = n(126007),
    r = n(474653),
    l = n(690294),
    s = this;

    function c(e, t, n) {

        return t = r(t),
        o(e, u() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var d = "hsw.plugin.webglvalidation",
p = HSApp.Util.Core.define(d),
g = function(e) {

    "use strict";

    function t() {

        return i(this, t),
        c(this, t, [{

                name: "webgl validation plugin",
                description: "detect whether browser support webgl."
            }])
}
return l(t, e),
a(t, [{

        key: "onActive",
        value: function() {

            var e = HSApp.App.getApp();
            HSApp.View.T3d.WebGLDetect.isWebGLSupported()  ||  p.Handler.showUI(), e.signalViewActivating.listen(p.Handler.onViewChanged, p.Handler)
        }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
p.Handler = {

    showLiveHint: function(e) {

        var t = ResourceManager.getString("plugin_webgl_validation_livehint"),
        n = {

            status: LiveHint.statusEnum.warning
        };
    e  &&  (n = {

        status: LiveHint.statusEnum.warning,
        effect: e
    }),
LiveHint.show(t, void 0, void 0, n)
},
showUI: function() {

    var e = s;
    setTimeout((function() {

        e.showLiveHint()
    }), 800)
},
onViewChanged: function(e) {

    "webgl3d"  ! ==   e.data.newView.name  ||  HSApp.View.T3d.WebGLDetect.isWebGLSupported()  ||  s.showLiveHint("shake")
}
},
HSApp.Plugin.registerPlugin("".concat(d, ".Plugin"), g)
}
