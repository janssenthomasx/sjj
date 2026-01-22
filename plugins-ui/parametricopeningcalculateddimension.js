/**
 * Module: ParametricOpeningCalculatedDimension
 * Original ID: 437148
 * Exports: ParametricOpeningCalculatedDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricOpeningCalculatedDimension = void 0;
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
var v = HSConstants.ParametricDoorWindowSystemVariablesName.OrdinaryWindowWidth,
y = t.ParametricOpeningCalculatedDimension = function(e) {

    function t(e, n, i) {

        var a,
        r = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
        return (0, o.default)(this, t),
        (a = f(this, t, [e, n, i, void 0]))._isShowSelf = !0,
        a.controller = new b(i, e, a),
        a._isShowSelf = r,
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
        null  !=  t  &&  t.includes(e.data.gizmo) ? this.controller.dispatch("openingLengthChanged", this.entity, {

            event: e,
            flag: v
        }) : this.controller.dispatch("valueChanged", this.entity, {

        event: e
    })
}
}
}, {

key: "parametricOpening",
get: function() {

    return this.entity
}
}, {

key: "getWorkingEntityProfile",
value: function() {

    var e = (new HSMath.Matrix3).fromArray(this.parametricOpening.get2DMatrix().toArray());
    return this.parametricOpening.getHole2D()[0].transformed(e).getAllCurves()
}
}, {

key: "getEntityLength",
value: function() {

    return this.parametricOpening.getPropertiesNode(v).value / 1e3
}
}, {

key: "updateChildGizmo",
value: function() {

    m(t, "updateChildGizmo", this, 3)([])
}
}, {

key: "formatDimensionView",
value: function(e, n) {

    m(t, "formatDimensionView", this, 3)([e, n, this._isShowSelf])
}
}], [{

key: "uniqueType",
value: function() {

    return h.SVGDimensionType.ParametricopeningCalculatedDimension
}
}])
}(p.OpeningCalculatedDimensionBase),
b = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t, [e, n]))._cmd = void 0,
        a.gizmo = void 0,
        a.gizmo = i,
        a
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "dispatch",
        value: function(e, t, n) {

            var i, o = this,
            a = n.event,
            r = n.flag;
            switch (e) {

                case "valueChanged":
                ! function() {

                    var e = a.data,
                    n = e.gizmo;
                    if (n) {

                        o.entity.isFlagOn(u.HSCore.Model.EntityFlagEnum.freezed)  &&  LiveHint.show(ResourceManager.getString("livehint_cannot_move_content"), 5e3, null, {

                            canclose: !0
                        });
                    var i = o._cmdMgr.createCommand(HSFPConstants.CommandType.MoveOpening, [o.entity]);
                    if (i) {

                        o._cmdMgr.execute(i);
                        var r = e.value - n.getValue(),
                        s = n.direction.multiplied(r);
                        o._cmdMgr.receive("moveto", {

                            position: {

                                x: t.x + s.x,
                                y: t.y + s.y
                            },
                        origin: y.uniqueType()
                    }), o._cmdMgr.complete()
            }
    }
}();
break;
case "openingLengthChanged":
i = t.getPropertiesNode(r), o._cmd  ||  (o._cmd = o._cmdMgr.createCommand(HSFPConstants.CommandType.EditParametricOpening, [o.entity])), o._cmd  &&  o._cmd.receive("changeend", {

    node: i,
    newValue: 1e3 * a.data.value
}), o._cmdMgr.complete(), o._cmd = void 0
}
}
}])
}(d.HSApp.View.Base.DisplayController)
}
