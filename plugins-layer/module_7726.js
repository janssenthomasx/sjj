/**
 * Module: module_7726
 * Original ID: 7726
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    u = i(n(690294)),
    c = n(518193);

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var f = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "LightMix Plugin",
                description: "WebT3D Post Processing for Light mix",
                dependencies: []
            }]))._postprocessing = new c.HSApp.View.T3d.Render.PostProcessing,
    e
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, r, o, u;
            (i = t, a = "onActive", r = this, o = 3, u = (0, l.default)((0, s.default)(1 & o ? i.prototype : i), a, r), 2 & o  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(r, e)
            } : u)([e, n])
    }
}, {

key: "start",
value: function(e, t, n) {

    this._postprocessing.start(e, t, n)
}
}, {

key: "finish",
value: function() {

    this._postprocessing.finish()
}
}, {

key: "update",
value: function(e) {

    this._postprocessing.update(e)
}
}, {

key: "resize",
value: function(e, t) {

    this._postprocessing.resize(e, t)
}
}, {

key: "loadLightTexture",
value: function(e, t, n, i) {

    return this._postprocessing.loadLightTexture(e, t, n, i)
}
}, {

key: "setLightExposure",
value: function(e, t) {

    this._postprocessing.setLightExposure(e, t)
}
}, {

key: "setLightOriginColorTemperature",
value: function(e, t) {

    this._postprocessing.setLightOriginColorTemperature(e, t)
}
}, {

key: "setLightTargetColorTemperature",
value: function(e, t) {

    this._postprocessing.setLightTargetColorTemperature(e, t)
}
}, {

key: "setHighlightBurnIntensity",
value: function(e) {

    this._postprocessing.setHighlightBurnIntensity(e)
}
}, {

key: "loadBaseColorTexture",
value: function(e) {

    return this._postprocessing.loadBaseColorTexture(e)
}
}, {

key: "loadFilmicTexture",
value: function(e) {

    return this._postprocessing.loadFilmicTexture(e)
}
}, {

key: "loadColorCurveTexture",
value: function(e) {

    return this._postprocessing.loadColorCurveTexture(e)
}
}, {

key: "setCVarName",
value: function(e) {

    this._postprocessing.setCVarName(e)
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.LightMix, f)
}
