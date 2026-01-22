/**
 * Module: module_645412
 * Original ID: 645412
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(822736),
i = a(n(760779)),
r = n(724403),
l = a(n(444941)),
s = a(n(7810)),
c = (n(390905), n(403381)),
u = n(552169),
p = a(n(729864)),
d = a(n(67312));
(0, o.createAction)(i.default.CREATING_CAMERA),
t.default = function(e) {

    return function(t) {

        return HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").ensureSaved().then((function(n) {

            return n ? s.default.getState().isAnimation ? void 0 : (t((0, o.createAction)(i.default.START_ANIMATION)()), e  &&  function(e, t) {

                (0, c.getContextualToolsPlugin)();
                var n = (0, c.getApp)(),
                a = n.getActive3DView().context.clientRect,
                o = a.width,
                i = a.height,
                r = $("#render_tab .main").width() ? -$("#render_tab .main").width() / 2 + 9 : 0;
                n.saveDocument("thumbnail 3d", {

                    offsetWidth: r,
                    format: "image/png",
                    width: o,
                    height: i,
                    forground: !1
                }, (function(t) {

                ResourceManager.load(t, HSApp.Io.Load.LoadTypeEnum.PluginImage).then((function(t) {

                    t.xAppendDbgInfo("Screenshot.3DImg; ");
                    var n = (0, u.getClipBound)(o, i, !0),
                    a = (0, u.getClipData)(t, o, i, n[2], n[3], r);
                    e(a)
                }))
        }))
}(e), (0, r.CreateCamera)().then((function() {

t((0, d.default)(0)), t((0, o.createAction)(i.default.END_ANIMATION)()), t((0, l.default)()), t((0, p.default)(0))
}))) : Promise.reject("Need to save before render")
}))
}
}
}
