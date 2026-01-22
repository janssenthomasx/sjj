/**
 * Module: TextDim
 * Original ID: 425
 * Exports: TextDim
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
),
o = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
,
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.TextDim = void 0;
var l,
h = s(n(0)),
c = n(17),
u = n(1),
p = n(2),
d = n(8);
l = u.Shape,
i(f, l),
f.prototype.draw = function(e) {

    var t = this;
    this.vshapes.splice(this.shapes.length).forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
)),
this.shapes.forEach((function(n, r) {

    var i = r  >=  t.vshapes.length ? d.Artisan.recycleShape(n, e) : t.vshapes[r];
    i.setAttr("robot", t),
    i.setAttr("data", {

        segs: n,
        displayText: t.value,
        stroke: p.ShapeColor.darkMode ? "yellow" : "blue",
        drag: !0,
        dimInfo: t
    }),
i.moveToTop(),
t.vshapes[r] = i,
t.addToGroup([i])
}
))
}
,
Object.defineProperty(f.prototype, "obj", {

    get: function() {

        return this
    },
enumerable: !1,
configurable: !0
}),
f.prototype.applyDiff = function(e) {
}
,
f.prototype.create = function() {

    var e,
    t,
    n;
    this.shapes = [],
    this.dimShow  &&  !d.DrawParams.Ins.withoutDims  &&  (this.sPt.equalTo(this.ePt)  ||  (n = h.default.vector(this.sPt, this.ePt).normalize().rotate90CW().multiply(40),
    e = p.Utils.vecDirPt(n, 40, this.sPt),
    n = p.Utils.vecDirPt(n, 40, this.ePt),
    e = h.default.segment(e, n),
    t = h.default.vector(this.sPt, this.ePt).rotate90CW(),
    n = [e.start, e.end].map((function(e) {

        return h.default.segment(p.Utils.vecDirPt(t, 40, e), p.Utils.vecDirPt(t.multiply(-1), 40, e))
    }
)),
this.shapes = [a(n, [e])]))
}
,
f.prototype.updatePoly = function(e) {

    this.create()
}
,
f.prototype.recycle = function(e) {

    l.prototype.recycle.call(this, e = void 0  ! ==   e  &&  e),
    0  ! ==   this.vshapes.length  &&  (this.vshapes.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshapes),
this.vshapes = [])
}
,
f.prototype.translate = function(e) {

    this.sPt = this.sPt.translate(e),
    this.ePt = this.ePt.translate(e),
    this.vshapes.forEach((function(t) {

        t.getAttr("data").segs = t.getAttr("data").segs.map((function(t) {

            return t.translate(e)
        }
))
}
))
}
,
f.prototype.toJSON = function() {

    return {

        st: this.sPt.toJSON(),
        et: this.ePt.toJSON(),
        dv: this.value
    }
}
,
f.prototype.deserialize = function(e) {

    this.sPt = e.st,
    this.ePt = e.et,
    this.value = e.dv
}
,
f.prototype.remove = function(e) {

    l.prototype.remove.call(this, e),
    this.recycle(!0)
}
,
f.prototype.delete = function(e) {

    return this.remove(),
    !0
}
,
i = f;
function f(e, t, n) {

    var r = l.call(this, u.ShapeType.TextDim, new c.WinPolygon)  ||  this;
    return r.sPt = e,
    r.ePt = t,
    r.host = n,
    r.dimShow = !0,
    r.name = "",
    r.value = 100,
    r.shapes = [],
    r.vshapes = [],
    r.host.add(r),
    r.create(),
    r
}
t.TextDim = i
}
