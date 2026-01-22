/**
 * Module: CircleArc
 * Original ID: 786391
 * Exports: CircleArc
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CircleArc = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(518193),
d = n(948827);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.CircleArc = function(e) {

    function t(e, n, i, r) {

        return (0, a.default)(this, t),
        p(this, t, [e, n, i, r, new g(r, e)])
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_updateStyle",
        value: function() {

            h(t, "_updateStyle", this, 3)([]), this.entity.srcModel.topos.includes("background")  &&  this.element[0].attr({

                "stroke-width": 2.4
            })
    }
}, {

key: "onFlagChanged",
value: function(e) {

    h(t, "onFlagChanged", this, 3)([e]);
    var n = this.entity;
    n.srcModel.topos.includes("background")  &&  d.EdgeUtil.syncPointsFlag(n, e)
}
}])
}(c.HSApp.View.SVG.ExtraordinarySketch2d.CircleArc2d);
var g = function(e) {

    function t() {

        return (0, a.default)(this, t),
        p(this, t, arguments)
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_getMoveCmdType",
        value: function() {

            return HSFPConstants.CommandType.SlabEdit.MoveCurve
        }
}])
}(c.HSApp.View.SVG.ExtraordinarySketch2d.CircleArc2dController)
}
