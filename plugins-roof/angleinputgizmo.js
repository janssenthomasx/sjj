/**
 * Module: AngleInputGizmo
 * Original ID: 224380
 * Exports: AngleInputGizmo
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AngleInputGizmo = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(815362),
p = n(518193);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.AngleInputGizmo = function(e) {

    function t(e, n, a) {

        var o;
        return (0, r.default)(this, t),
        (o = f(this, t, [e, n, a])).inputElements = void 0,
        o.oldValue = void 0,
        o.oldValue = {
        },
    o.signalHook.listen(e.hscanvas.signalViewBoxChanged, o.onViewBoxChanged),
    o
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "roof",
        get: function() {

            return this.entity.roof
        }
}, {

key: "candidateNames",
get: function() {

    return ["angleA", "angleB"]
}
}, {

key: "onViewBoxChanged",
value: function(e) {

    var t = this;
    (!e  ||  e.data.scaleChanged  ||  e.data.positionChanged)  &&  this.inputElements  &&  this.candidateNames.forEach((function(e) {

        if (t.inputElements[e]) {

            var n = t.getPosition(e);
            t.inputElements[e].updateData({

                position: n
            })
    }
}))
}
}, {

key: "onDraw",
value: function() {

    var e = this;
    if (h(t, "onDraw", this, 3)([]), !this.inputElements) {

        var n = this;
        this.inputElements = {
        }, c.HSCore.Util.Roof.getRoofParamNodes(n.roof).forEach((function(t) {

        var a = e.candidateNames.find((function(e) {

            return t.name   == =  e
        }));
    if (a) {

        var r = n.getPosition(a),
        o = new p.HSApp.View.SVG.SketchDimension.InputBoxComp(n.context, {

            type: p.HSApp.View.SVG.SketchDimension.InputBoxType.Angle,
            onEnter: function(n) {

                e.onInputEnter(t.name, n)
            },
        onTab: function(e) {

            n.onTab(o)
        }
});
o.updateData({

    position: r,
    value: t.value,
    focus: !1,
    config: {

        min: 5,
        max: 85,
        unit: "°"
    }
}), e.oldValue[t.name] = t.value, e.inputElements[t.name] = o
}
}))
}
}
}, {

key: "onInputEnter",
value: function(e, t) {

    var n = p.HSApp.App.getApp().cmdManager,
    a = n.createCommand(HSFPConstants.CommandType.ChangeRoofParam, [this.roof, [{

                name: e,
                value: t,
                oldValue: this.oldValue[e]  ||  0
            }]]);
n.execute(a), this.oldValue[e] = t
}
}, {

key: "onTab",
value: function(e) {

    var t = this,
    n = -1;
    if (this.candidateNames.forEach((function(a, r) {

        t.inputElements[a]  &&  (t.inputElements[a].updateData({

            focus: !1
        }), t.inputElements[a]   == =  e  &&  (n = r))
})), -1  ! ==   n) {

var a = n + 1 > this.candidateNames.length - 1 ? this.candidateNames[0] : this.candidateNames[n + 1];
this.inputElements[a].updateData({

    focus: !0
})
}
}
}, {

key: "onCleanup",
value: function() {

    this.inputElements  &&  Object.values(this.inputElements).forEach((function(e) {

        e.dispose()
    })), this.inputElements = {
}, h(t, "onCleanup", this, 3)([])
}
}, {

key: "getLineIndex",
value: function(e) {

    return "angleA"   == =  e ? 3 : "angleB"   == =  e ? 1 : void 0
}
}, {

key: "getPosition",
value: function(e) {

    var t = this.roof,
    n = t.parameters.roomLoop.clone().scale(.001).getAllCurves()[this.getLineIndex(e)];
    if (n  &&  n.isLine2d()) {

        var a = .001 * (c.HSCore.Util.Roof.getRoofParamNodes(t).find((function(e) {

            return "offset"   == =  e.name
        })).value  ||  0),
    r = n.getDirection(),
    o = n.getMidPt();
    return new d.Vector2(r.y, -r.x).multiply(a).add(o)
}
return d.Vector2.readonlyO()
}
}])
}(p.HSApp.View.SVG.Gizmo)
}
