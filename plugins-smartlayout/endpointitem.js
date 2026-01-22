/**
 * Module: EndPointItem
 * Original ID: 946268
 * Exports: EndPointType, EndPointItem
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EndPointType = t.EndPointItem = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(815362),
u = n(756288),
d = n(209922);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var m = t.EndPointType = function(e) {

    return e.Static = "static",
    e.Active = "active",
    e.Snap = "snap",
    e.Error = "error",
    e
}({
});
t.EndPointItem = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = p(this, t, [e]))._context = e,
        o._defaultAttr = n,
        o._type = m.Static,
        o.attr(o._defaultAttr  ||  u.StaticEndPointAttr),
        o
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "updateData",
        value: function(e) {

            var t = e.type,
            n = e.hoverOn,
            o = e.position;
            if (t  &&  this.setType(t), o) {

                var a = 4;
                n  &&  (a = 6);
                var i = a / HSApp.View.SVG.Util.ModelToScreenFactor(this._context),
                r = c.Arc2d.makeArcByStartEndAngles(o, i, 0, c.CONST.PI2, !0);
                this.path = r
            }
    }
}, {

key: "type",
get: function() {

    return this._type
}
}, {

key: "setType",
value: function(e) {

    switch (this._type = e, this._type) {

        case m.Snap:
        this.attr(u.SnapEndPointAttr);
        break;
        case m.Active:
        this.attr(u.ActiveEndPointAttr);
        break;
        case m.Error:
        this.attr(u.ErrorEndPointAttr);
        break;
        case m.Static:
        default:
        this.attr(this._defaultAttr  ||  u.StaticEndPointAttr)
    }
}
}])
}(d.PathItem)
}
