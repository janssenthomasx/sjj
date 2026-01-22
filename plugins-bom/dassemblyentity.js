/**
 * Module: DAssemblyEntity
 * Original ID: 698785
 * Exports: DAssemblyEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DAssemblyEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(635589),
d = a(321465),
p = a(889726),
f = a(629716),
m = a(796005),
g = a(116057);

function h(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, y() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var v = t.DAssemblyEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        h(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getInstanceData",
        value: function(e) {

            var a = [e.XSize, e.YSize, e.ZSize];
            if (e.isCountertop) {

                var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
                if (null  !=  n  &&  n.getCounterTopInfo) {

                    var r = n.getCounterTopInfo(e);
                    r  &&  (a = [r.width, r.depth, e.ZSize])
                }
        }
    var o, i, s, u, p, f = (o = t, i = "getInstanceData", s = this, u = 3, p = (0, c.default)((0, l.default)(1 & u ? o.prototype : o), i, s), 2 & u  &&  "function"  ==  typeof p ? function(e) {

        return p.apply(s, e)
    } : p)([e]);
f.addParameter(new d.Parameter(m.CustomizationParamKey.Size, a, d.DataType.ArrayPoint3D));
var h = e.materialId;
if ("string"  ==  typeof h) {

    var y = HSApp.App.getApp().catalogManager.getProductBySeekIdSync(h);
    y  &&  f.addParameter(new d.Parameter(m.CustomizationParamKey.Material, (0, g.genMaterialInfoFromMeta)(y), d.DataType.Object))
}
var v = e.fixK,
b = e.fixS;
return "number"  ==  typeof v  &&  "number"  ==  typeof b  &&  f.addParameter(new d.Parameter(m.CustomizationParamKey.CornerSize, [v / 1e3, b / 1e3], d.DataType.ArrayPoint2D)), f
}
}])
}(f.CustomizationEntity);
p.CustomizationEntityFactory.registerEntityCreator(u.HSConstants.ModelClass.DAssembly, v)
}
