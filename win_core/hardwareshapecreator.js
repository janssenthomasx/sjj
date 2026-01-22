/**
 * Module: HardwareShapeCreator
 * Original ID: 366
 * Exports: HardwareShape, HardwareShapeCreator, HingeOnCircle, HingePro, EndpointHinge, Handle, Handle2, Handle3, Handle4, Handle5, CommercialHandle, CommercialHandle2, CommercialHandle3, CommercialHandle4, CommercialHandle5, CommercialHandle6, CommercialHandle7, CommercialHandle8, CommercialHandle9, CommercialHandle10, CommercialHandle11, CommercialHandle12, CommercialHandle13, CommercialHandle14, HandleForFold, HandleForSlide, HandleForSlide2, KfcHandle, CrossHandle, Lock, Lock2
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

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
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.HardwareShape = t.HardwareShapeCreator = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(8),
c = n(1);
u.prototype.get = function(e) {

    return this.shapeMap.get(e)
}
,
Object.defineProperty(u.prototype, "windowHandles", {

    get: function() {

        return [a.Handle]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "doorHandles", {

    get: function() {

        return [a.Handle2, a.Handle3, a.Handle4, a.Handle5, a.CommercialHandle, a.CommercialHandle2, a.CommercialHandle3, a.CommercialHandle4, a.CommercialHandle5, a.CommercialHandle6, a.CommercialHandle7, a.CommercialHandle8, a.CommercialHandle9, a.CommercialHandle10, a.CommercialHandle11, a.CommercialHandle12, a.CommercialHandle13, a.CommercialHandle14, a.CrossHandle]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u, "Ins", {

    get: function() {

        return u.instance = u.instance ? u.instance : new u
    },
enumerable: !1,
configurable: !0
}),
u.prototype.hinge = function(e, t) {

    return [this._hingePart1(e, t)]
}
,
u.prototype.hingePro = function(e, t) {

    var n = .8 * 12 * h.DrawParams.Ins.hingeRatio
    ,
    r = 6 * n;
    r = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, r), [s.default.vector(n, 0), -n / 4], s.default.vector(0, -r), [s.default.vector(-n, 0), -n / 4], s.default.vector(0, r / 3 * 2), s.default.vector(n, 0), s.default.vector(0, -r / 3), s.default.vector(-n, 0)], s.default.point().translate(s.default.vector(-n / 2, -r / 2)), !1);
    return r.translate(s.default.vector(e.x, e.y)),
    r.rotate(t.rotate90CCW().slope, e),
    [r]
}
,
u.prototype.endpointHinge = function(e, t) {

    var n = t.slope   == =  Math.PI / 4 * 5  ||  t.slope   == =  Math.PI / 4 * 7
    ,
    r = t.slope   == =  Math.PI / 4 * 3  ||  t.slope   == =  Math.PI / 4 * 5
    ,
    i = this._rect(40, 20).translate(s.default.vector(20, 10));
    t = [this._rect(40, 50).translate(s.default.vector(20, -25))];
    return n  ||  t.push(i),
    t.forEach((function(t) {

        var i = new s.default.Matrix;
        n  ||  (i = i.scale(1, -1)),
        r  &&  (i = i.scale(-1, 1)),
        t.transform(i),
        t.translate(s.default.vector(s.default.point(), e))
    }
)),
t
}
,
u.prototype.hingeOnCircle = function(e, t) {

    var n = .8 * 12 * h.DrawParams.Ins.hingeRatio
    ,
    r = t.rotate90CW().normalize()
    ,
    i = r.rotate90CCW()
    ,
    o = new c.WinPolygon
    ,
    a = e.translate(r.multiply(1.75 * n)).translate(i.multiply(n));
    t = a.translate(i.invert().multiply(2 * n));
    return o.add(s.default.segment(a, t)),
    a = t.translate(r.invert().multiply(n)),
    o.add(s.default.segment(t, a)),
    n = a.translate(i.multiply(2 * n)),
    o.add(s.default.segment(a, n)),
    o.doneSmart(),
    n = o.clone(),
    n.rotate(Math.PI, e),
    [o,
        n,
        this._hingePart1(e, r, !0)]
}
,
u.prototype.handle = function(e, t) {

    return [this._handlePart1(e, t),
        this._handlePart2(e, t)]
}
,
u.prototype.handle2 = function(e, t, n, r) {

    s.default.ORIENTATION.CCW;
    var i = !1
    ,
    o = !1;
    s.default.Utils.EQ_0(Math.PI / 2 - t.slope) ? i = !0 : s.default.Utils.EQ_0(1.5 * Math.PI - t.slope)  ||  (s.default.Utils.EQ_0(t.slope) ? o = !0 : i = o = !0);
    var a = this._roundRect(40, 150);
    o  &&  a.rotate(Math.PI / 2, s.default.point()),
    a.translate(s.default.vector(s.default.point(), e));
    var l = this._rectWithRadius(30, 130);
    return l.rotate(t.slope, s.default.point()),
    i = o ? s.default.vector(i ? 20 : -20, i ? 55 : -55) : s.default.vector(i ? 55 : -55, -20),
    l.translate(i),
    l.translate(s.default.vector(s.default.point(), e)),
    [a,
        l]
}
,
u.prototype.handle3 = function(e, t) {

    return i([this._handlePart1(e, t)], this._handlePart3(e, t))
}
,
u.prototype.commercialHandle = function(e, t, n) {

    var r = n = void 0   == =  n ? -1 : n
    ,
    i = r / 6
    ,
    o = [];
    n = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, r), [s.default.vector(45, 0), -10], s.default.vector(0, -r), [s.default.vector(-45, 0), -10], [s.default.vector(45, 0), -10]], s.default.point(-22.5, -r / 2), !1);
    return 0 < t.y  &&  n.rotate(Math.PI, s.default.point()),
    n.translate(s.default.vector(-92.5, 0)),
    o.push(n),
    n = c.PolygonCreator.Ins.joinRelativePro([[s.default.vector(0, 45), 10], s.default.vector(-70, 0), s.default.vector(0, -45)], s.default.point(0, -22.5)),
    n.translate(s.default.vector(0, -(r / 2 - i))),
    o.push(n),
    n = n.clone(),
    n.translate(s.default.vector(0, r - 2 * i)),
    o.push(n),
    o.forEach((function(n) {

        n.rotate(t.rotate90CCW().slope, s.default.point()),
        n.translate(s.default.vector(s.default.point(), e))
    }
)),
o
}
,
u.prototype.commercialHandle2 = function(e, t, n) {

    var r = n = void 0   == =  n ? -1 : n
    ,
    i = .8 * r
    ,
    o = (r - i) / 2
    ,
    a = o - 25;
    n = [],
    r = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(-90, 0), s.default.vector(0, o), s.default.vector(40, 0), s.default.vector(0, -a), s.default.vector(50, 0)], s.default.point(0, -r / 2));
    return n.push(r),
    i = this._rect(40, i),
    i.translate(s.default.vector(-70, 0)),
    n.push(i),
    r = this._mirror(r),
    n.push(r),
    n.forEach((function(n) {

        n.rotate(t.rotate90CCW().slope, s.default.point()),
        n.translate(s.default.vector(s.default.point(), e))
    }
)),
n
}
,
u.prototype.commercialHandle3 = function(e, t, n) {

    void 0   == =  n  &&  (n = -1);
    var r = Math.PI / 180 * 45
    ,
    i = 24 * Math.cos(r)
    ,
    o = 24 * Math.sin(r)
    ,
    a = n
    ,
    l = .7 * a
    ,
    h = (a - l) / 2 - 50
    ,
    u = (a - l) / 2 - 2 * o - 40;
    r = 50 + i - (40 - i),
    n = [],
    a = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(-50, 50), s.default.vector(0, h), s.default.vector(r, 0), s.default.vector(0, -u), s.default.vector(40, -40), [s.default.vector(2 * -i, 2 * -o), -24]], s.default.point(-i, -a / 2), !1);
    return n.push(a),
    l = this._rect(r, l),
    l.translate(s.default.vector(-40 - r / 2 + i, 0)),
    n.push(l),
    a = this._mirror(a),
    n.push(a),
    n.forEach((function(n) {

        n.rotate(t.rotate90CCW().slope, s.default.point()),
        n.translate(s.default.vector(s.default.point(), e))
    }
)),
n
}
,
u.prototype.commercialHandle4 = function(e, t, n) {

    var r = (n = void 0   == =  n ? -1 : n) + 500
    ,
    i = r / 6
    ,
    o = [];
    n = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, r), s.default.vector(45, 0), s.default.vector(0, -r), s.default.vector(-45, 0), s.default.vector(45, 0)], s.default.point(-22.5, -r / 2), !1);
    return n.translate(s.default.vector(-57.5, 0)),
    o.push(n),
    n = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 70), s.default.vector(-35, 0), s.default.vector(0, -70)], s.default.point(0, -35)),
    n.translate(s.default.vector(0, -(r / 2 - i))),
    o.push(n),
    n = n.clone(),
    n.translate(s.default.vector(0, r - 2 * i)),
    o.push(n),
    o.forEach((function(n) {

        n.rotate(t.rotate90CCW().slope, s.default.point()),
        n.translate(s.default.vector(s.default.point(), e))
    }
)),
o
}
,
u.prototype.commercialHandle5 = function(e, t, n) {

    return n = void 0   == =  n ? -1 : n,
    n = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(-100, 0), s.default.vector(0, n), s.default.vector(100, 0), s.default.vector(0, -30), s.default.vector(-70, 0), s.default.vector(0, -(n - 60)), s.default.vector(70, 0)], s.default.point(0, -n / 2)),
    n.rotate(t.rotate90CCW().slope, s.default.point()),
    n.translate(s.default.vector(s.default.point(), e)),
    [n]
}
,
u.prototype.commercialHandle6 = function(e, t, n) {

    void 0   == =  n  &&  (n = -1);
    var r = 48 * Math.sin(Math.PI / 180 * 45);
    n = 226 - r,
    r = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(-226, 226), [s.default.vector(0, 48), -12], s.default.vector(226, 226), [s.default.vector(r, -r), -24], s.default.vector(-n, -n), [s.default.vector(0, -48), 12], s.default.vector(n, -n), [s.default.vector(-r, -r), -24]], s.default.point(-r / 2, -250), !1);
    return r.rotate(t.rotate90CCW().slope, s.default.point()),
    r.translate(s.default.vector(s.default.point(), e)),
    [r]
}
,
u.prototype.commercialHandle7 = function(e, t, n) {

    void 0   == =  n  &&  (n = -1);
    var r = Math.PI / 180 * 30;
    n = 40 * Math.sin(r),
    r = 40 * Math.cos(r),
    r = c.PolygonCreator.Ins.joinRelativePro([[s.default.vector(0, 500), -78], [s.default.vector(r, -n), -20], [s.default.vector(0, -(500 - 2 * n)), 73], [s.default.vector(-r, -n), -20]], s.default.point(-r, -250));
    return r.rotate(t.rotate90CCW().slope, s.default.point()),
    r.translate(s.default.vector(s.default.point(), e)),
    [r]
}
,
u.prototype.commercialHandle8 = function(e, t, n) {

    return void 0   == =  n  &&  (n = -1),
    n = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(-70, 0), [s.default.vector(-30, 30), -7.5], s.default.vector(0, 240), [s.default.vector(30, 30), -7.5], s.default.vector(70, 0), [s.default.vector(0, -30), -15], s.default.vector(-60, 0), [s.default.vector(-10, -10), 2.5], s.default.vector(0, -220), [s.default.vector(10, -10), 2.5], s.default.vector(60, 0), [s.default.vector(0, -30), -15]], s.default.point(0, -150)),
    n.rotate(t.rotate90CCW().slope, s.default.point()),
    n.translate(s.default.vector(s.default.point(), e)),
    [n]
}
,
u.prototype._mirror = function(e) {

    var t = e.clone();
    e = (e = new s.default.Matrix).scale(1, -1);
    return t.transform(e),
    t = t.edges.map((function(e) {

        return e instanceof s.default.Segment ? e : s.default.arc(e.center, e.r.valueOf(), e.startAngle, e.endAngle, e.counterClockwise)
    }
)),
new c.WinPolygon(t)
}
,
u.prototype.crossHandle = function(e, t, n) {

    return n = (n = void 0   == =  n ? -1 : n) + 40,
    n = c.PolygonCreator.Ins.joinRelativePro([[s.default.vector(60, 80), -20], s.default.vector(n - 120, 0), [s.default.vector(60, -80), -20], [s.default.vector(-40, 0), -10], [s.default.vector(-40, 50), 12], s.default.vector(-(n - 160), 0), [s.default.vector(-40, -50), 12], [s.default.vector(-40, 0), -10]], s.default.point(-n / 2, 0), !1),
    n = this._repeat(n),
    n.reverse().forEach((function(n) {

        n.rotate(t.slope, s.default.point()),
        n.translate(s.default.vector(s.default.point(), e))
    }
)),
n
}
,
u.prototype.commercialHandle9 = function(e, t, n) {

    return n = (n = void 0   == =  n ? -1 : n) + 10,
    n = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(n, 0), s.default.vector(0, 38), s.default.vector(-n, 0)], s.default.point(-n / 2, -19)),
    n.rotate(t.slope, s.default.point()),
    n.translate(s.default.vector(s.default.point(), e)),
    [n]
}
,
u.prototype.commercialHandle10 = function(e, t, n) {

    return n = this._stick((n = void 0   == =  n ? -1 : n) + -20, 38),
    n.rotate(t.slope, s.default.point()),
    n.translate(s.default.vector(s.default.point(), e)),
    [n]
}
,
u.prototype.commercialHandle11 = function(e, t, n) {

    return n = this._stick((n = void 0   == =  n ? -1 : n) + -20),
    n = this._repeat(n, 2, 100),
    n.reverse().forEach((function(n) {

        n.rotate(t.slope, s.default.point()),
        n.translate(s.default.vector(s.default.point(), e))
    }
)),
n
}
,
u.prototype.commercialHandle12 = function(e, t, n) {

    var r = (n = void 0   == =  n ? -1 : n) + -28
    ,
    i = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 200), s.default.vector(26, 0), s.default.vector(0, -200)], s.default.point(-(26 + r / 2), -100));
    n = i.clone();
    return n.translate(s.default.vector(26 + r, 0)),
    r = [i,
        n,
        c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 160), s.default.vector(r, 0), s.default.vector(0, -160)], s.default.point(-r / 2, -80))],
    r.reverse().forEach((function(n) {

        n.rotate(t.slope, s.default.point()),
        n.translate(s.default.vector(s.default.point(), e))
    }
)),
r
}
,
u.prototype.commercialHandle13 = function(e, t) {

    var n = s.default.vector(200, 0)
    ,
    r = this._stick(300, 50).rotate(Math.PI / 2, s.default.point()).translate(n);
    r.rotate(t.rotate90CW().slope, s.default.point()),
    r.translate(s.default.vector(s.default.point(), e));
    var o = [s.default.point(0, 150),
        s.default.point(0, -150)].map((function(r) {

        r = r.translate(n).rotate(t.rotate90CW().slope, s.default.point());
        var i = new c.WinPolygon;
        return i.addCircle(r, 45),
        i.translate(s.default.vector(s.default.point(), e)),
        i
    }
));
return i(o, [r])
}
,
u.prototype.commercialHandle14 = function(e, t, n) {

    void 0   == =  n  &&  (n = -1);
    var r = s.default.vector(150, 0);
    r = this._rect(n, 50).rotate(Math.PI / 2, s.default.point()).translate(r);
    return r.rotate(t.rotate90CW().slope, s.default.point()),
    r.translate(s.default.vector(s.default.point(), e)),
    [r]
}
,
u.prototype.handle4 = function(e, t, n) {

    void 0   == =  n  &&  (n = -1);
    n = s.default.vector(200, 0);
    var r = s.default.point().translate(n).rotate(t.rotate90CW().slope, s.default.point());
    t = [50,
        40].map((function(t) {

        var n = new c.WinPolygon;
        return n.addCircle(r, t),
        n.translate(s.default.vector(s.default.point(), e)),
        n
    }
));
return i(t)
}
,
u.prototype.handle5 = function(e, t, n) {

    void 0   == =  n  &&  (n = -1);
    var r = s.default.vector(90, 0)
    ,
    i = this._rectWithRadius(120, 90);
    return i.translate(r),
    i.rotate(t.rotate90CW().slope, s.default.point()),
    i.translate(s.default.vector(s.default.point(), e)),
    n = s.default.vector(150, 0),
    r = this._rectWithRadius(180, 30, 5, .5),
    r.translate(n),
    r.rotate(t.rotate90CW().slope, s.default.point()),
    r.translate(s.default.vector(s.default.point(), e)),
    [i,
        r]
}
,
u.prototype.handleForFold = function(e, t) {

    var n = []
    ,
    r = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 10), [s.default.vector(5, 5), -1], s.default.vector(30, 0), [s.default.vector(5, 5), 1], s.default.vector(0, 90), [s.default.vector(-5, 5), 1], s.default.vector(-30, 0), [s.default.vector(-5, 5), -1], s.default.vector(0, 10), [s.default.vector(5, 5), -1], s.default.vector(45, 0), [s.default.vector(10, -10), -2], s.default.vector(0, -120), [s.default.vector(-10, -10), -2], s.default.vector(-45, 0), [s.default.vector(-5, 5), -1]], e.translate(s.default.vector(0, -65)), !1);
    return r.rotate(t.rotate90CW().slope, e),
    n.push(r),
    (r = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 100), s.default.vector(10, 0), s.default.vector(0, -100)], e.translate(s.default.vector(5, -50)))).rotate(t.rotate90CW().slope, e),
    n.push(r),
    n
}
,
u.prototype.handleForSlide = function(e, t) {

    var n = c.PolygonCreator.Ins.joinRelativePro([[s.default.vector(50, -40), -15], s.default.vector(0, -320), [s.default.vector(-50, -40), -15], s.default.vector(0, 40), [s.default.vector(30, 30), 10], s.default.vector(0, 260), [s.default.vector(-30, 30), 10]], e.translate(s.default.vector(0, 200)));
    return n.rotate(t.rotate90CW().slope, e),
    [n]
}
,
u.prototype.kfcHandle = function(e, t, n) {

    return n = this._rect(150, n = void 0   == =  n ? 200 : n),
    n.translate(s.default.vector(s.default.point(), e)),
    [n]
}
,
u.prototype.lock = function(e, t) {

    return [this._lockPart1(e, t),
        this._lockPart2(e, t)]
}
,
u.prototype.lock2 = function(e, t) {

    var n = this._lock2Part1(e, t)
    ,
    r = n.box
    ,
    i = r.xmax - r.xmin
    ,
    o = this._lock2Part2(e, t);
    return o.translate(s.default.vector(i, 0)),
    r = this._lock2Part1(e, t, 15, 80, 10, 3),
    r.translate(s.default.vector(i, 0)),
    r = [n,
        o,
        r],
    r.forEach((function(n) {

        n.rotate(t.rotate90CCW().slope, e)
    }
)),
r
}
,
u.prototype.handleForSlide2 = function(e, t) {

    return this.commercialHandle5(e, t, 250)
}
,
u.prototype._lock2Part1 = function(e, t, n, r, i, o) {

    return void 0   == =  n  &&  (n = 25),
    void 0   == =  i  &&  (i = 15),
    void 0   == =  o  &&  (o = 5),
    o = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, r = void 0   == =  r ? 160 : r), s.default.vector(n - i, 0), [s.default.vector(i, -i), -o], s.default.vector(0, -(r - 2 * i)), [s.default.vector(-i, -i), -o]]),
    o.translate(s.default.vector(e.x, e.y)).translate(s.default.vector(0, -r / 2)),
    o
}
,
u.prototype._lock2Part2 = function(e, t) {

    return t = 0 < t.y ? -1 : 1,
    t = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, 30 * t), [s.default.vector(25, 25 * t), 8 * t], s.default.vector(0, 95 * t), [s.default.vector(25, -30 * t), -8 * t], s.default.vector(0, -95 * t), [s.default.vector(-25, -25 * t), -8 * t]], s.default.point(0, -15 * t)),
    t.translate(s.default.vector(e.x, e.y)),
    t
}
,
u.prototype._hingePart1 = function(e, t, n) {

    var r = .8 * 12 * h.DrawParams.Ins.hingeRatio;
    n = r * ((n = void 0  ! ==   n  &&  n) ? 1.5 : 2),
    r = c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, n), [s.default.vector(r, 0), -r / 4], s.default.vector(0, -n), [s.default.vector(-r, 0)], s.default.vector(0, -n), [s.default.vector(r, 0), r / 4], s.default.vector(0, n)], s.default.point().translate(s.default.vector(-r / 2, 0)), !1);
    return r.translate(s.default.vector(e.x, e.y)),
    r.rotate(t.rotate90CCW().slope, e),
    r
}
,
u.prototype._handlePart1 = function(e, t) {

    var n = 14.4 * h.DrawParams.Ins.handleRatio
    ,
    r = 21.6 * h.DrawParams.Ins.handleRatio
    ,
    i = new c.WinPolygon
    ,
    o = e.translate(s.default.vector(-n / 2, -r / 2));
    o = s.default.segment(o, o.translate(s.default.vector(0, r)));
    return i.add(o),
    n = s.default.segment(o.end, o.end.translate(s.default.vector(n, 0))),
    i.add(n),
    r = s.default.segment(n.end, n.end.translate(s.default.vector(0, -r))),
    i.add(r),
    i.doneSmart(),
    i.round(6),
    i.rotate(t.rotate90CW().slope, e),
    i
}
,
u.prototype._handlePart2 = function(e, t) {

    var n = 9 * h.DrawParams.Ins.handleRatio
    ,
    r = 45 * h.DrawParams.Ins.handleRatio
    ,
    i = new c.WinPolygon
    ,
    o = e.translate(s.default.vector(-n / 2, -5.8))
    ,
    a = s.default.segment(o, o.translate(s.default.vector(0, r)));
    o = s.default.segment(a.end, a.end.translate(s.default.vector(n, 0))),
    r = s.default.segment(o.end, o.end.translate(s.default.vector(0, -r)));
    return l.Utils.smoothingEdges([a, o, r], 5).forEach((function(e) {

        return i.add(e)
    }
)),
a = Math.PI / 180 * 90,
Math.tan(a),
o = n / 2 / Math.sin(a),
n = r.pe.translate(s.default.vector(-n / 2, 0)),
a = s.default.arc(n, o, Math.PI / 2 * 3 + a, Math.PI / 2 * 3 - a, !1),
i.add(a),
i.doneSmart(),
i.rotate(t.rotate90CW().slope, e),
i
}
,
u.prototype._handlePart3 = function(e, t) {

    var n = 8 * h.DrawParams.Ins.handleRatio
    ,
    r = s.default.Utils.EQ_0(Math.PI / 2 - t.slope) ? 1 : 0
    ,
    i = this._roundRect(n, 120);
    return i.translate(s.default.vector(0, 60)),
    i.translate(s.default.vector(e.x, e.y)),
    i.rotate(t.rotate(Math.PI / 4 * 3 + Math.PI / 2 * r).slope, e),
    n = this._roundRect(n, 50),
    n.translate(s.default.vector(0, 25)),
    n.translate(s.default.vector(e.x, e.y)),
    n.rotate(t.rotate(Math.PI / 4 - Math.PI / 2 * r).slope, e),
    r = new c.WinPolygon,
    r.add(s.default.arc(e, 16, 0, Math.PI)),
    r.add(s.default.arc(e, 16, Math.PI, 2 * Math.PI)),
    r.done(),
    [i,
        n,
        r]
}
,
u.prototype._lockPart1 = function(e, t) {

    var n = new c.WinPolygon
    ,
    r = e.translate(s.default.vector(-21.6, -97.5))
    ,
    i = s.default.segment(r, r.translate(s.default.vector(0, 195)));
    n.add(i);
    var o = Math.PI / 180 * 60
    ,
    a = 21.6 / Math.tan(o)
    ,
    l = 21.6 / Math.sin(o);
    r = i.pe.translate(s.default.vector(21.6, -(l - a))),
    i = s.default.arc(r, l, Math.PI / 2 + o, Math.PI / 2 - o, !1);
    return n.add(i),
    i = s.default.segment(i.end, i.end.translate(s.default.vector(0, -195))),
    n.add(i),
    r = i.pe.translate(s.default.vector(-21.6, l - a)),
    o = s.default.arc(r, l, Math.PI / 2 * 3 + o, Math.PI / 2 * 3 - o, !1),
    n.add(o),
    n.doneSmart(),
    n.rotate(t.rotate90CW().slope, e),
    n
}
,
u.prototype._lockPart2 = function(e, t) {

    var n = new c.WinPolygon
    ,
    r = e.translate(s.default.vector(-13.5, -60))
    ,
    i = s.default.segment(r, r.translate(s.default.vector(0, 120)));
    n.add(i);
    var o = Math.PI / 180 * 60
    ,
    a = 13.5 / Math.tan(o)
    ,
    l = 13.5 / Math.sin(o);
    r = i.pe.translate(s.default.vector(13.5, -(l - a))),
    i = s.default.arc(r, l, Math.PI / 2 + o, Math.PI / 2 - o, !1);
    return n.add(i),
    i = s.default.segment(i.end, i.end.translate(s.default.vector(0, -120))),
    n.add(i),
    r = i.pe.translate(s.default.vector(-13.5, l - a)),
    o = s.default.arc(r, l, Math.PI / 2 * 3 + o, Math.PI / 2 * 3 - o, !1),
    n.add(o),
    n.doneSmart(),
    n.rotate(t.rotate90CW().slope, e),
    n
}
,
u.prototype._rect = function(e, t) {

    return void 0   == =  e  &&  (e = 50),
    c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, t = void 0   == =  t ? 100 : t), s.default.vector(e, 0), s.default.vector(0, -t)], s.default.point(-e / 2, -t / 2))
}
,
u.prototype._roundRect = function(e, t, n) {

    return void 0   == =  e  &&  (e = 50),
    c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, (t = void 0   == =  t ? 100 : t) - 2 * (n = n  ||  e / 2)), [s.default.vector(e, 0), -n], s.default.vector(0, 2 * n - t), [s.default.vector(-e, 0), -n]], s.default.point(-e / 2, -t / 2 + n), !1)
}
,
u.prototype._stick = function(e, t, n) {

    return void 0   == =  n  &&  (n = 20),
    c.PolygonCreator.Ins.joinRelativePro([[s.default.vector(0, t = void 0   == =  t ? 38 : t), -n], s.default.vector(e, 0), [s.default.vector(0, -t), -n]], s.default.point(-e / 2, -t / 2))
}
,
u.prototype._repeat = function(e, t, n) {

    for (var r = [], i = -(n = void 0   == =  n ? 50 : n) * ((t = void 0   == =  t ? 2 : t) - 1) / 2, o = 0; o < t; o++) {

        var a = e.clone();
        a.translate(s.default.vector(0, n * o)),
        a.translate(s.default.vector(0, i)),
        r.push(a)
    }
return r
}
,
u.prototype._rectWithRadius = function(e, t, n, r) {

    return void 0   == =  e  &&  (e = 50),
    void 0   == =  r  &&  (r = 2),
    c.PolygonCreator.Ins.joinRelativePro([s.default.vector(0, (t = void 0   == =  t ? 100 : t) - 2 * (n = void 0   == =  n ? 10 : n)), [s.default.vector(n, n), -r], s.default.vector(e - 2 * n, 0), [s.default.vector(n, -n), -r], s.default.vector(0, 2 * n - t), [s.default.vector(-n, -n), -r], s.default.vector(2 * n - e, 0), [s.default.vector(-n, n), -r]], s.default.point(-e / 2, -t / 2 + n), !1)
}
,
n = u;
function u() {

    this.shapeMap = new Map([[a.Hinge, this.hinge.bind(this)], [a.HingePro, this.hingePro.bind(this)], [a.HingeOnCircle, this.hingeOnCircle.bind(this)], [a.EndpointHinge, this.endpointHinge.bind(this)], [a.Handle, this.handle.bind(this)], [a.Handle2, this.handle2.bind(this)], [a.Handle3, this.handle3.bind(this)], [a.Handle4, this.handle4.bind(this)], [a.Handle5, this.handle5.bind(this)], [a.CommercialHandle, this.commercialHandle.bind(this)], [a.CommercialHandle2, this.commercialHandle2.bind(this)], [a.CommercialHandle3, this.commercialHandle3.bind(this)], [a.CommercialHandle4, this.commercialHandle4.bind(this)], [a.CommercialHandle5, this.commercialHandle5.bind(this)], [a.CommercialHandle6, this.commercialHandle6.bind(this)], [a.CommercialHandle7, this.commercialHandle7.bind(this)], [a.CommercialHandle8, this.commercialHandle8.bind(this)], [a.CommercialHandle9, this.commercialHandle9.bind(this)], [a.CommercialHandle10, this.commercialHandle10.bind(this)], [a.CommercialHandle11, this.commercialHandle11.bind(this)], [a.CommercialHandle12, this.commercialHandle12.bind(this)], [a.CommercialHandle13, this.commercialHandle13.bind(this)], [a.CommercialHandle14, this.commercialHandle14.bind(this)], [a.HandleForFold, this.handleForFold.bind(this)], [a.HandleForSlide, this.handleForSlide.bind(this)], [a.HandleForSlide2, this.handleForSlide2.bind(this)], [a.KfcHandle, this.kfcHandle.bind(this)], [a.CrossHandle, this.crossHandle.bind(this)], [a.Lock, this.lock.bind(this)], [a.Lock2, this.lock2.bind(this)]])
}
t.HardwareShapeCreator = n,
(t = a = t.HardwareShape  ||  (t.HardwareShape = {
})).Hinge = "Hinge",
t.HingeOnCircle = "HingeOnCircle",
t.HingePro = "HingePro",
t.EndpointHinge = "EndpointHinge",
t.Handle = "Handle",
t.Handle2 = "Handle2",
t.Handle3 = "Handle3",
t.Handle4 = "Handle4",
t.Handle5 = "Handle5",
t.CommercialHandle = "CommercialHandle",
t.CommercialHandle2 = "CommercialHandle2",
t.CommercialHandle3 = "CommercialHandle3",
t.CommercialHandle4 = "CommercialHandle4",
t.CommercialHandle5 = "CommercialHandle5",
t.CommercialHandle6 = "CommercialHandle6",
t.CommercialHandle7 = "CommercialHandle7",
t.CommercialHandle8 = "CommercialHandle8",
t.CommercialHandle9 = "CommercialHandle9",
t.CommercialHandle10 = "CommercialHandle10",
t.CommercialHandle11 = "CommercialHandle11",
t.CommercialHandle12 = "CommercialHandle12",
t.CommercialHandle13 = "CommercialHandle13",
t.CommercialHandle14 = "CommercialHandle14",
t.HandleForFold = "HandleForFold",
t.HandleForSlide = "HandleForSlide",
t.HandleForSlide2 = "HandleForSlide2",
t.KfcHandle = "KfcHandle",
t.CrossHandle = "CrossHandle",
t.Lock = "Lock",
t.Lock2 = "Lock2"
}
