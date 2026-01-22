/**
 * Module: module_950173
 * Original ID: 950173
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(713688)),
    c = a(n(690294)),
    d = a(n(298128)),
    u = n(399082),
    p = n(518193),
    g = n(591804),
    f = n(325192);

    function h(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var y = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = h(this, t, [{

                name: "DiffTool Plugin",
                description: "Diff Tool mode",
                dependencies: [HSFPConstants.PluginType.SpaceRebuild]
            }]))._diffCWViewController = void 0,
    e._diffCWViewController = new u.DiffCWViewController,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "createDiffToolHighLightGizmo",
        value: function(e, t, n, a) {

            return f.DiffToolGizmoUtil.getDiffToolHighLightGizmo(e, t, n, a)
        }
}, {

key: "createExposedCornerGizmo",
value: function(e, t, n, a, o) {

    return new d.default(e, t, n, a, o)
}
}, {

key: "createDiffCWView",
value: function(e) {

    this._diffCWViewController.init(this.diffTool, e)
}
}, {

key: "setDiffCWViewVisibility",
value: function(e, t) {

    t = null  !=  t ? t : p.HSApp.App.getApp().floorplan.scene.activeLayer, this._diffCWViewController.setVisibility(t, e)
}
}, {

key: "destroyDiffCW",
value: function(e) {

    var n, a, o, i, r;
    (n = t, a = "destroyDiffCW", o = this, i = 3, r = (0, s.default)((0, l.default)(1 & i ? n.prototype : n), a, o), 2 & i  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(o, e)
    } : r)([e]), this._diffCWViewController.cleanUp()
}
}])
}(g.BaseDiffToolPlugin);
p.HSApp.Plugin.registerPlugin("hsw.plugin.difftool.Plugin", y)
}
