/**
 * Module: DiffCWDisplay2D
 * Original ID: 219938
 * Exports: DiffCWDisplay2D
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCWDisplay2D = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(518193),
d = n(606331);

function u(e, t, n) {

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
t.DiffCWDisplay2D = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "init",
        value: function() {

            var e = this.entity;
            this._addDiffCWRoutes(e.diffRoutes)
        }
}, {

key: "_addDiffCWRoutes",
value: function(e) {

    var t = this;
    e.forEach((function(e) {

        var n = t.canvas.getDisplayObjectByID(e.id);
        n  ||  (n = new d.DiffCWRouteDisplay2D(t.context, t, t.group, e)).init(), n  &&  t.addChild(n)
    }))
}
}, {

key: "updateVisibleStatus",
value: function(e) {

    var t = this;
    this.entity.diffRoutes.forEach((function(n) {

        var a = t.canvas.getDisplayObjectByID(n.id);
        a  &&  a.updateVisibleStatus(e)
    }))
}
}])
}(c.HSApp.View.SVG.Base.Display2D)
}
