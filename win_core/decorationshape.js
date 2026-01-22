/**
 * Module: DecorationShape
 * Original ID: 263
 * Exports: DecorationShape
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
o = this  &&  this.__values  ||  function(e) {

    var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
    ,
    n = t  &&  e[t]
    ,
    r = 0;
    if (n)
    return n.call(e);
    if (e  &&  "number"  ==  typeof e.length)
    return {

        next: function() {

            return {

                value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                done: !e
            }
    }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DecorationShape = void 0;
var s,
l = a(n(0)),
h = (a = n(119),
n(2)),
c = n(1),
u = n(31);
s = a.Shape,
i(p, s),
p.prototype.draw = function(e) {

    var t = this;
    s.prototype.draw.call(this, e),
    this.gshape.moveToTop(),
    this.gshape.clipFunc((function(e) {

        var n, r, i = t.polygon.edges;
        if (0  ! ==   i.length) {

            e.beginPath();
            var a = i[0];
            e.moveTo(a.start.x, a.start.y);
            try {

                for (var s = o(i), h = s.next(); !h.done; h = s.next()) {

                    var c, u, p, d, f = h.value;
                    f instanceof l.default.Segment ? e.lineTo(f.pe.x, f.pe.y) : (c = f.center,
                    u = f.counterClockwise,
                    p = f.startAngle > Math.PI ? f.startAngle - 2 * Math.PI : f.startAngle,
                    d = f.endAngle > Math.PI ? f.endAngle - 2 * Math.PI : f.endAngle,
                    e.arc(c.x, c.y, f.r.valueOf(), p, d, !u))
                }
        } catch (e) {

        n = {

            error: e
        }
} finally {

try {

    h  &&  !h.done  &&  (r = s.return)  &&  r.call(s)
} finally {

if (n)
throw n.error
}
}
e.closePath()
}
}
))
}
,
p.prototype.updatePoly = function(e) {

    var t = this;
    this.clearBar(),
    e  &&  (this.polygon = e,
    this.decorationBar.hostPoly = e),
    this.decorationBar.split().forEach((function(e) {

        e = new c.Bar(e, c.ShapeType.DecorationBar),
        t.add(e)
    }
))
}
,
p.prototype.translate = function(e) {

    this.decorationBar.translate(e),
    this.bars.forEach((function(t) {

        t.translate(e)
    }
))
}
,
Object.defineProperty(p.prototype, "bars", {

    get: function() {

        var e = [];
        return this.children.forEach((function(t) {

            t instanceof c.Bar  &&  t.where   == =  c.ShapeType.DecorationBar  &&  e.push(t)
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
p.prototype.toJSON = function() {

    return {

        db: this.decorationBar.toJSON()
    }
}
,
p.prototype.deserialize = function(e) {

    e = void 0  ! ==   e.db ? e.db : e,
    this.decorationBar = u.DecorationBarParser.parse(e)
}
,
p.prototype.clearBar = function() {

    var e = this;
    this.bars.forEach((function(t) {

        return e.remove(t)
    }
))
}
,
Object.defineProperty(p.prototype, "isSelected", {

    get: function() {

        return 0  ! ==   this.children.length  &&  this.children[0].highlighted
    },
enumerable: !1,
configurable: !0
}),
p.prototype.delete = function(e) {

    this.isSelected  &&  (this.recycle(),
    e.removeBar(this.polygon.polyId, !0))
}
,
i = p;
function p(e, t) {

    return t = s.call(this, c.ShapeType.DecorationBar, t)  ||  this,
    t.decorationBar = e,
    t.tapIdx = h.ShapeIdx.idx(c.ShapeType.DecorationBar),
    t
}
t.DecorationShape = i
}
