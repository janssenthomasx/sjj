/**
 * Module: OpeningCalculatedDimension
 * Original ID: 898270
 * Exports: OpeningCalculatedDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningCalculatedDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(635589),
d = n(518193),
p = n(514659),
h = n(478346);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function m(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var v = t.OpeningCalculatedDimension = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t, [e, n, i, void 0])).controller = new y(i, e, a),
        a
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "type",
        value: function() {

            return t.uniqueType()
        }
}, {

key: "onActivate",
value: function() {

    m(t, "onActivate", this, 3)([])
}
}, {

key: "onDeactivate",
value: function() {

    m(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    m(t, "onCleanup", this, 3)([])
}
}, {

key: "onValueChangeCommit",
value: function(e) {

    if (!u.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

        var t = [this.dimensionView2d[1], this.dimensionView2d[4]];
        null  !=  t  &&  t.includes(e.data.gizmo) ? this.controller.dispatch("openingLengthChanged", this.entity, e) : this.controller.dispatch("valueChanged", this.entity, e)
    }
}
}, {

key: "opening",
get: function() {

    return this.entity
}
}, {

key: "getWorkingEntityProfile",
value: function() {

    return this.opening.bottomProfile
}
}, {

key: "getEntityLength",
value: function() {

    return this.opening.XSize
}
}], [{

key: "uniqueType",
value: function() {

    return h.SVGDimensionType.OpeningCalculatedDimension
}
}])
}(p.OpeningCalculatedDimensionBase),
y = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t, [e, n])).gizmo = void 0,
        a.gizmo = i,
        a
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "dispatch",
        value: function(e, t, n) {

            var i, o, a, r = this;
            switch (e) {

                case "valueChanged":
                ! function() {

                    var e = n.data,
                    i = e.gizmo;
                    if (i) {

                        var o = r._cmdMgr.createCommand(HSFPConstants.CommandType.MoveOpening, [r.entity]);
                        if (o) {

                            r._cmdMgr.execute(o);
                            var a = e.value - i.getValue(),
                            s = i.direction.multiplied(a),
                            l = !1;
                            t instanceof u.HSCore.Model.DOpening  &&  (l = !0), r._cmdMgr.receive("moveto", {

                                position: {

                                    x: t.x + s.x,
                                    y: t.y + s.y
                                },
                            origin: v.uniqueType(),
                            snap: l
                        }), r._cmdMgr.complete()
                }
        }
}();
break;
case "openingLengthChanged":
i = t, o = n.data.value, (a = r._cmdMgr.createCommand(HSFPConstants.CommandType.MoveOpening, [i]))  &&  (r._cmdMgr.execute(a), i.metadata  &&  i.metadata.contentType  &&  i.metadata.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.AirConditionHoleOpening) ? r._cmdMgr.receive("resize", {

    x: o,
    z: o
}) : r._cmdMgr.receive("resize", {

x: o
}), r._cmdMgr.complete())
}
}
}])
}(d.HSApp.View.Base.DisplayController)
}
