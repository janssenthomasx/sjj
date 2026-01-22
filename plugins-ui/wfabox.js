/**
 * Module: WFABox
 * Original ID: 243342
 * Exports: WFABox
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFABox = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(367441),
d = n(918038),
p = n(122206);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.WFABox = function(e) {

    function t(e, n, i, a, r) {

        var s;
        return (0, o.default)(this, t),
        (s = h(this, t, [e, n, i, "", a, r]))._boxGizmo = void 0,
        s._boxGizmo = new d.BoxGizmo,
        s.init(),
        s
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "init",
        value: function() {

            this._boxGizmo.initialize(), this._boxGizmo.color = this._boxGizmo.cssColorToNumber("rgb(50, 125, 255)"), this._boxGizmo.opacity = 1;
            var e = this._boxGizmo.getGraphicsNode();
            this.node = new u.Node, this.node.addChild(e), this.layer.addChild(this)
        }
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, a;
    this._boxGizmo.onCleanup(), this._boxGizmo = void 0, (e = t, n = "onCleanup", i = this, o = 3, a = (0, l.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}, {

key: "_updateNodeTransform",
value: function() {

    var e = this._getGizmoScale(),
    t = this.getBottomCenterPos(),
    n = this._getGizmoRotation();
    this.node.setTranslation(new u.Vector3(t.x, t.z, -t.y)), this.node.setScale(new u.Vector3(e.x, e.z, e.y)), this.node.setRotation(new u.Quaternion(n.x, n.z, -n.y, n.w)), this._checkRangeAndCollision(this._boxGizmo)
}
}, {

key: "_getGizmoScale",
value: function() {

    return this._getSize()
}
}, {

key: "_getGizmoRotation",
value: function() {

    return this._getRotation()
}
}])
}(p.WFABase)
}
