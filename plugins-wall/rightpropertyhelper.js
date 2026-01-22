/**
 * Module: RightPropertyHelper
 * Original ID: 440899
 * Exports: RightPropertyHelper
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RightPropertyHelper = void 0;
var a = i(n(420799)),
o = i(n(999944)),
r = i(n(684190)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = n(812739),
d = n(194696),
p = n(142235),
g = n(635589);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var m = function(e) {

    return e.Molding = "Molding",
    e.Face = "Face",
    e
}(m  ||  {
});
t.RightPropertyHelper = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = h(this, t)).handler = e,
        n.app = void 0,
        n._init = function() {

            n._getConfigs().forEach((function(e) {

                return n.addConfig(e)
            }))
    },
n._getConfigs = function() {

    return [{

            key: m.Molding,
            handler: function(e) {

                var t = n.handler.entity,
                i = t instanceof g.HSCore.Model.Cornice,
                o = t instanceof g.HSCore.Model.Baseboard,
                r = t instanceof g.HSCore.Model.Mitre;
                if (i  ||  o  ||  r) {

                    var l,
                    s = t.host;
                    return (l = e.data).push.apply(l, (0, a.default)((0, u.getMoldingItemsV2)(s, {

                        isBaseboard: o,
                        isCornice: i,
                        isMitre: r
                    }, n.handler))),
                !0
            }
        return !1
    }
},
{

    key: m.Face,
    handler: function(e) {

        var t = n.handler.entity,
        i = n.app.selectionManager.selected(!1);
        if (!n.app.is3DViewActive()  &&  0  ! ==   n.app.appSettings.svgColorModel) return !0;
        if (n.handler.contextualToolsPlugin.willShowPropertyBarItemsForWeb()) {

            var o = t instanceof g.HSCore.Model.Face;
            if (n.app.environmentManager.isWallCeilingPlatformEnv()) return !0;
            if (o  &&  !HSApp.Util.Face.isFaceGroup(t)) {

                var r,
                l = g.HSCore.Material.Util.getFaceType(t, i[0].extOption)  ||  n.handler.faceType,
                s = ResourceManager.getString("plugin_right_propertybar_wall"),
                c = (0, d.getFaceMaterialPropertyBarItemsV2)(t, l, n.handler);
                c = c.concat((0, d.getFaceMoldingItemsV2)(t, n.handler)),
                "top"   == =  l ? s = HSApp.Util.Room.getRoomTypeDisplayName(t) : "bottom"   == =  l  &&  (s = ResourceManager.getString("plugin_customizedModeling_type_ceiling")),
                e.data.push({

                    type: HSFPConstants.PropertyBarType.PropertyBar,
                    label: s,
                    enableDetailsInfo: !0
                }),
            (r = e.data).push.apply(r, (0, a.default)(c))
        } else if (o) {

        var u,
        p = (0, d.getWalldecorationAdvancedItemsV2)();
        (u = e.data).push.apply(u, (0, a.default)(p))
    }
return !0
}
return !1
}
}]
},
n.app = n.handler.app,
n._init(),
n
}
return (0, c.default)(t, e),
(0, o.default)(t)
}(p.BaseHelper)
}
