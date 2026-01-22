/**
 * Module: SpinLine
 * Original ID: 179
 * Exports: SpinLine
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SpinLine = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(30);
a = h.CutLine,
i(c, a),
c.prototype.create = function() {

    var e = this._width / 2
    ,
    t = this._height / 2
    ,
    n = this.cpt;
    return this.slines.splice(0, this.slines.length),
    4   == =  this._side ? this._orien   == =  s.default.ORIENTATION.CCW ? (this.slines.push(s.default.line(n.translate(e, 0), s.default.vector(-1, 0))),
    this.slines.push(s.default.line(n.translate(0, t), s.default.vector(0, -1))),
    this.slines.push(s.default.line(n.translate(-e, 0), s.default.vector(1, 0))),
    this.slines.push(s.default.line(n.translate(0, -t), s.default.vector(0, 1)))) : (this.slines.push(s.default.line(n.translate(-e, 0), s.default.vector(-1, 0))),
    this.slines.push(s.default.line(n.translate(0, t), s.default.vector(0, 1))),
    this.slines.push(s.default.line(n.translate(e, 0), s.default.vector(1, 0))),
    this.slines.push(s.default.line(n.translate(0, -t), s.default.vector(0, -1)))) : this.slines = h.SpinLineCreator.Instance.create(this._side, this.orien, this._width, this.cpt),
    this
}
,
c.prototype.line = function(e) {

    return this.slines[e]
}
,
Object.defineProperty(c.prototype, "orien", {

    get: function() {

        return this._orien
    },
set: function(e) {

    this._orien  ! ==   e  &&  (this._orien = e,
    this.create())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "side", {

    get: function() {

        return this._side
    },
set: function(e) {

    this._side  ! ==   e  &&  (this._side = e,
    this.create())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "width", {

    get: function() {

        return this._width
    },
set: function(e) {

    var t = e - this._width;
    s.default.Utils.EQ_0(t)  ||  (this._width = e,
    0   == =  this.slines.length)  ||  (4   == =  this._side ? (t = this.orien   == =  s.default.ORIENTATION.CCW ? -t : t,
    e = this.slines[0],
    this.slines[0] = s.default.line(e.pt.translate(e.norm.multiply(t  /=  2)), e.norm),
    e = this.slines[2],
    this.slines[2] = s.default.line(e.pt.translate(e.norm.multiply(t)), e.norm)) : this.create())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "height", {

    get: function() {

        return this._height
    },
set: function(e) {

    var t = e - this._height;
    s.default.Utils.EQ_0(t)  ||  (this._height = e,
    4  ! ==   this._side  ||  0   == =  this.slines.length)  ||  (t = this.orien   == =  s.default.ORIENTATION.CCW ? -t : t,
    e = this.slines[1],
    this.slines[1] = s.default.line(e.pt.translate(e.norm.multiply(t  /=  2)), e.norm),
    e = this.slines[3],
    this.slines[3] = s.default.line(e.pt.translate(e.norm.multiply(t)), e.norm))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "start", {

    get: function() {

        return this.slines[0].pt
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "end", {

    get: function() {

        return this.slines[1].pt
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "pt", {

    get: function() {

        return this.cpt
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "mpt", {

    get: function() {

        return this.pt
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "constrolStart", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "constrolEnd", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "showArc", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
c.prototype.split = function(e, t) {

    return new h.SpinLineCut(e, this).split(t)
}
,
c.prototype.clone = function() {

    var e = new c(this.cpt, this._orien);
    return e._width = this._width,
    e._height = this._height,
    e._side = this._side,
    e.innerEdgeIdx = this.innerEdgeIdx,
    this.slines.forEach((function(t) {

        return e.slines.push(t.clone())
    }
)),
e
}
,
c.prototype.toJSON = function() {

    var e = [];
    return this.slines.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
{

    name: h.CutLineType.spinLine,
    cpt: this.cpt.toJSON(),
    orien: this._orien,
    width: this._width,
    height: this._height,
    side: this._side,
    innerEdgeIdx: this.innerEdgeIdx,
    slines: e
}
}
,
c.deserialize = function(e) {

    var t = [];
    e.slines.forEach((function(e) {

        return t.push(l.Utils.parseLine(e))
    }
));
var n = new c(s.default.point(e.cpt.x, e.cpt.y), e.orien);
return n.innerEdgeIdx = e.innerEdgeIdx,
n._width = e.width,
n._height = e.height,
n.side = e.side,
n.slines = t,
n
}
,
c.prototype.translate = function(e) {

    this.cpt = this.cpt.translate(e);
    for (var t = 0; t < this.slines.length; t++) {

        var n = this.slines[t];
        this.slines[t] = s.default.line(n.pt.translate(e), n.norm)
    }
return this
}
,
c.prototype.rotate = function(e, t) {

    for (var n = this.slines.length, r = 0; r < n; r++) {

        var i = this.slines[r];
        this.slines[r] = s.default.line(i.pt.rotate(e, t), i.norm.rotate(e))
    }
return this
}
,
c.prototype.inner = function(e) {

    var t = [];
    return e = this.orien   == =  s.default.ORIENTATION.CW ? -e : e,
    this.slines.forEach((function(n) {

        var r = n.norm.multiply(e);
        t.push(s.default.line(n.pt.translate(r), n.norm))
    }
)),
t
}
,
c.prototype.outter = function(e) {

    var t = [];
    return e = this.orien   == =  s.default.ORIENTATION.CCW ? -e : e,
    this.slines.forEach((function(n) {

        var r = n.norm.multiply(e);
        t.push(s.default.line(n.pt.translate(r), n.norm))
    }
)),
t
}
,
c.prototype.innerCrossPts = function(e, t) {

    for (var n = [], r = this.inner(t), i = 0; i < r.length; i++)
    !function(t) {

        var i = r[t]
        ,
        o = r[(t + r.length - 1) % r.length]
        ,
        a = (t = e.intersect(i),
        {

            poly: s.default.point(),
            line: i.intersect(o)[0]
        });
    if ((t = t.filter((function(e) {

        return s.default.line(a.line, e).norm.equalTo(i.norm)
    }
))).sort((function(e, t) {

    return a.line.distanceTo(e)[0] - a.line.distanceTo(t)[0]
}
)),
0   == =  t.length)
throw new Error("intersection points not found!");
a.poly = t[0],
n.push(a)
}(i);
return n
}
,
c.prototype.dragInnerEdge = function(e, t, n, r) {

    var i = this.slines[e];
    return i.pt = i.pt.translate(t),
    i = i.pt.distanceTo(this.line((e + 2) % 4))[0],
    0   == =  e  ||  2   == =  e ? this._width = i : this._height = i,
    e = this.slines[0].intersect(this.slines[1])[0],
    i = this.slines[2].intersect(this.slines[3])[0],
    this.cpt = s.default.point((e.x + i.x) / 2, (e.y + i.y) / 2),
    this
}
,
c.prototype.dragVertex = function(e, t, n) {
}
,
i = c;
function c(e, t) {

    void 0   == =  e  &&  (e = s.default.point()),
    void 0   == =  t  &&  (t = s.default.ORIENTATION.CCW);
    var n = a.call(this, h.CutLineType.spinLine)  ||  this;
    return n.cpt = e,
    n._orien = t,
    n.slines = [],
    n._width = 800,
    n._height = 800,
    n._side = 4,
    n
}
t.SpinLine = i
}
