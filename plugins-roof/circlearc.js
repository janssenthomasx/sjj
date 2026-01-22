/**
 * Module: CircleArc
 * Original ID: 612060
 * Exports: CircleArc
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CircleArc = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(388344);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function g(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.CircleArc = function(e) {

    function t(e, n, a, o) {

        return (0, r.default)(this, t),
        p(this, t, [e, n, a, o, new h(o, e)])
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_updateStyle",
        value: function() {

            g(t, "_updateStyle", this, 3)([]), this.entity.srcModel.topos.includes("background")  &&  this.element[0].attr({

                "stroke-width": 2.4
            })
    }
}, {

key: "onFlagChanged",
value: function(e) {

    g(t, "onFlagChanged", this, 3)([e]);
    var n = this.entity;
    n.srcModel.topos.includes("background")  &&  d.EdgeUtil.syncPointsFlag(n, e)
}
}])
}(c.HSApp.View.SVG.ExtraordinarySketch2d.CircleArc2d);
var h = function(e) {

    function t() {

        return (0, r.default)(this, t),
        p(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_getMoveCmdType",
        value: function() {

            return HSFPConstants.CommandType.OutdoorDrawing.MoveCurve
        }
}])
}(c.HSApp.View.SVG.ExtraordinarySketch2d.CircleArc2dController)
}
