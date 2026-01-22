/**
 * Module: module_644005
 * Original ID: 644005
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(999944)),
a = i(n(684190)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(921071)),
u = n(962481);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        (o = d(this, t, [e, n, i])).addChildGizmo(new c.default(e, n, i));
        var r = new u.ScaleContext;
        return [u.ScaleDirectionType.left,
            u.ScaleDirectionType.right,
            u.ScaleDirectionType.top].forEach((function(e) {

            o.addChildGizmo(new u.WallBoardScale(o.context, n, i, e, r))
        })),
    o
}
return (0, l.default)(t, e),
(0, o.default)(t)
}(HSApp.View.Base.Gizmo)
}
