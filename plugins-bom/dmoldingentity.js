/**
 * Module: DMoldingEntity
 * Original ID: 229079
 * Exports: DMoldingEntity
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DMoldingEntity = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294)),
u = a(635589),
d = a(629716),
p = a(321465),
f = a(889726),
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
var v = t.DMoldingEntity = function(e) {

    function t() {

        return (0, r.default)(this, t),
        h(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getInstanceData",
        value: function(e) {

            var a, n, r, o, i, s = (a = t, n = "getInstanceData", r = this, o = 3, i = (0, c.default)((0, l.default)(1 & o ? a.prototype : a), n, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(r, e)
            } : i)([e]),
        d = 0,
        f = e.paths[0];
        if (f)
        for (var h = 0; h < f.length; h++) {

            var y = f[h],
            v = f[(h + 1) % f.length];
            d  +=  u.HSCore.Util.Math.getDistance3(y, v)
        } else d = 0;
    s.addParameter(new p.Parameter(m.CustomizationParamKey.Length, d, p.DataType.Number));
    var b, _ = Object.values(e.children)[0],
    C = e.YSize;
    return _ instanceof u.HSCore.Model.DContent ? C = _.YSize : _ instanceof u.HSCore.Model.DSweep  &&  _.metadata  &&  (C = _.metadata.profileSizeY), s.addParameter(new p.Parameter(m.CustomizationParamKey.Height, C, p.DataType.Number)), _ instanceof u.HSCore.Model.DContent ? b = _.getMaterial("") : _ instanceof u.HSCore.Model.DSweep  &&  (b = _.material), b  &&  b.metadata  &&  s.addParameter(new p.Parameter(m.CustomizationParamKey.Material, (0, g.genMaterialInfoFromMeta)(b.metadata), p.DataType.Object)), s
}
}])
}(d.CustomizationEntity);
f.CustomizationEntityFactory.registerEntityCreator(u.HSConstants.ModelClass.DMolding, v)
}
