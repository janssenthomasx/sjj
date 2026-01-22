/**
 * Module: RoofsDrawing
 * Original ID: 603766
 * Exports: RoofsDrawing
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofsDrawing = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(758132),
p = n(465825);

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
t.RoofsDrawing = function(e) {

    function t(e, n, a, o) {

        var i;
        return (0, r.default)(this, t),
        (i = f(this, t, [e, n, a, o]))._svgGroups = void 0,
        i
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function() {

            var e = this,
            t = this.context;
            this.node = t.group(), n.g.DEBUG  &&  this.node.attr("name", "RoofsDrawing"), this.group.appendChild(this.node), this._initGroups(), this._initBkgSketch(), this.entity.drawingRegions.forEach((function(t) {

                e._addChildRegion(t)
            }))
    }
}, {

key: "onCleanup",
value: function() {

    var e, n, a, r, o;
    (e = t, n = "onCleanup", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([]), this._svgGroups = void 0
}
}, {

key: "_initGroups",
value: function() {

    var e = this,
    t = this.context,
    a = {
    };
["face", "edge", "point", "dimension"].forEach((function(r) {

    var o = t.group();
    n.g.DEBUG  &&  o.attr("name", r), e.node.appendChild(o), a[r] = o
})), this._svgGroups = a
}
}, {

key: "_initBkgSketch",
value: function() {

    var e = this.entity,
    t = new c.HSApp.ExtraordinarySketch2d.InteractiveSketch(e.getSketch(), e.getBuilder()),
    n = new d.RoofsDrawingBkgSketch(this.context, this, this.group, t);
    n.init(e, this._svgGroups), this.addChild(n), n.dirtyGraph()
}
}, {

key: "onChildAdded",
value: function(e) {

    var t = e.data.entity;
    this._addChildRegion(t)
}
}, {

key: "_addChildRegion",
value: function(e) {

    var t = new p.RoofDrawingRegion(this.context, this, this.group, e);
    t.init(this._svgGroups), this.addChild(t)
}
}])
}(c.HSApp.View.SVG.Base.Display2D)
}
