/**
 * Module: Hinge
 * Original ID: 372
 * Exports: Hinge
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Hinge = void 0;
var o,
a = n(5),
s = n(1);
o = s.HardwareOnFrame,
i(l, o),
Object.defineProperty(l.prototype, "index", {

    get: function() {

        var e = this;
        return this.manager.hinges.findIndex((function(t) {

            return t   == =  e
        }
))
},
enumerable: !1,
configurable: !0
}),
l.prototype.cloneFrom = function(e) {

    return o.prototype.cloneFrom.call(this, e),
    this
}
,
l.prototype.recreate = function() {

    return new l(this.manager).cloneFrom(this)
}
,
l.prototype.fixData = function(e) {

    return void 0   == =  (e = o.prototype.fixData.call(this, e)).hardwareShape  &&  (e.hardwareShape = s.HardwareShape.Hinge),
    e
}
,
l.prototype.computeAutoOffset = function() {

    return this.defaultPercentOffsets()[this.index]
}
,
l.prototype.defaultPercentOffsets = function() {

    var e = this.manager.hingeEdgeIndex
    ,
    t = this.manager.hingeCount;
    if (1   == =  t)
    return [.5];
    if (-1  ! ==   e  &&  3   == =  t) {

        var n = this.sash.polygon.edges
        ,
        r = n[e]
        ,
        i = (e - 1 + n.length) % n.length;
        e = (e + 1 + n.length) % n.length,
        n = 64.5 + this.sash.frameManager.getEdgeWidth(i),
        i = 64.5 + this.sash.frameManager.getEdgeWidth(e),
        e = r.start.y > r.end.y,
        r = r.length;
        return [n / r,
            e ? .7 : .3,
            (r - i) / r]
    }
for (var o = [], a = [], s = Math.ceil(t / 2), l = 0; l < s; l++) {

    var h = .2 + .6 / (t - 1) * l;
    if (o.push(h),
    l   == =  s - 1  &&  t % 2  !=  0)
    break;
    a.push(1 - h)
}
return o.concat(a.reverse())
}
,
i = l;
function l(e) {

    var t = o.call(this, e, s.ShapeType.Hinge)  ||  this;
    return t.manager = e,
    t.editTool = a.ToolType.editHinge,
    t._dockSide = s.DockSide.Outside,
    t._ignoreArcEdge = !0,
    t.hardwareShape = s.HardwareShape.Hinge,
    t.dim.hidden = !0,
    t
}
t.Hinge = i
}
