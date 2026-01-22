/**
 * Module: TubeLinearDimension
 * Original ID: 112198
 * Exports: TubeLinearDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TubeLinearDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(518193);

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.TubeLinearDimension = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "_createLine",
        value: function(e, t, n) {

            var i = c.HSApp.View.T3d.Util.ModelSpaceToViewSpace(e),
            o = c.HSApp.View.T3d.Util.ModelSpaceToViewSpace(t);
            return T3Dx.Three2T3d.createMeshNode(c.HSApp.View.T3d.Util.createLineGeometry(i, o), n)
        }
}])
}(c.HSApp.View.T3d.LinearDimension)
}
