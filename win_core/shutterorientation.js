/**
 * Module: ShutterOrientation
 * Original ID: 455
 * Exports: ShutterManager, ShutterOrientation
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
t.ShutterManager = t.ShutterOrientation = void 0;
var a,
s = o(n(0)),
l = n(10),
h = n(2),
c = n(1);
function u(e, t, n) {

    var r = this;
    this.host = e,
    this.polyId = t,
    this.findHandle = n,
    this.orientation = a.horizon,
    this.verticalRotateAngle = Math.PI / 2,
    this.where = c.ShapeType.AntiTheftMullion,
    this.findPoly = function(e) {

        return r.splitter.findPoly(e)
    }
,
n = this.host.topFrame.profileSizeManager,
this.gap = n.get(c.ShapeType.AntiTheftGap),
this.handleW = n.get(c.ShapeType.AntiTheftHandleW),
this.splitter = new l.SplitterAgent(this.host, this.where),
this.updatePoly()
}
(n = a = t.ShutterOrientation  ||  (t.ShutterOrientation = {
})).horizon = "horizon",
n.vertical = "vertical",
Object.defineProperty(u.prototype, "allProfileSize", {

    set: function(e) {

        this.splitter.allProfileSize = e
    },
enumerable: !1,
configurable: !0
}),
u.prototype.create = function() {

    var e = this;
    this.splitter.subs = [],
    this.splitter.lines = [],
    this.splitter.dockMgr.clear();
    var t = this.findHandle(this.polyId)
    ,
    n = this.calcShutterPts(t, this.orientation);
    if (0  ! ==   n.length) {

        var r = n.pop()
        ,
        i = s.default.point()
        ,
        o = s.default.vector()
        ,
        l = this.host.offvec.clone();
        t  &&  (i = t.hardwareManager.handle.position.clone(),
        o = t.offvec.clone(),
        this.orientation   == =  a.vertical  &&  (l = s.default.vector(),
        i = i.rotate(this.verticalRotateAngle, this.host.innerPoly[0].clone().translate(l.invert()).box.center),
        o = o.rotate90CW()));
        for (var c = 0, u = 0; u < n.length; u++) {

            var p,
            d = n[u],
            f = !1;
            t  &&  r.equalTo(s.default.point(d.x, d.y))  &&  (d = n[u + 1],
            f = !0),
            void 0  ! ==   d  &&  ((p = new h.SplitterObj).polyId.idx = c - 1,
            p.polyId.pos = 0   == =  u ? -1 : 0,
            p.line = s.default.line(d.translate(l), s.default.vector(0, 1)),
            this.splitter.lines.push(p),
            f  &&  this.host.showHandleBars ? (d = n[u],
            (p = new h.SplitterObj).polyId.idx = c,
            p.polyId.pos = 1,
            f = t.hardwareManager.isLeftOpen  ||  t.hardwareManager.isDownOpen ? -this.handleW : this.handleW,
            f = i.x - o.x + f,
            p.line = s.default.line(s.default.point(f, d.y).translate(l), s.default.vector(-1, 0)),
            this.splitter.lines.push(p),
            (p = new h.SplitterObj).polyId.idx = c + 1,
            p.polyId.pos = t.hardwareManager.isLeftOpen  ||  t.hardwareManager.isDownOpen ? 0 : 1,
            p.line = s.default.line(d.translate(l), s.default.vector(0, 1)),
            this.splitter.lines.push(p),
            u++) : c = this.splitter.lines.length - 1,
            c++)
        }
    this.orientation   == =  a.vertical  &&  this.splitter.lines.forEach((function(t, n, r) {

        r[n].line = s.default.line(t.line.pt.rotate(-e.verticalRotateAngle, e.host.innerPoly[0].clone().translate(l.invert()).box.center).translate(e.host.offvec), t.line.norm.rotate(-e.verticalRotateAngle))
    }
))
}
}
,
u.prototype.getBoxPts = function(e, t, n, r, i, o) {

    void 0   == =  i  &&  (i = !0),
    void 0   == =  o  &&  (o = 0);
    var a = s.default.point(r, e)
    ,
    l = [];
    if (i)
    for (a.y = e; a.y + o < t; )
    l.push(a.clone()),
    a.y = a.y + n;
    else
    for (a.y = t; a.y - o > e; )
    l.push(a.clone()),
    a.y = a.y - n;
    return [l,
        a]
}
,
u.prototype.calcShutterPts = function(e, t) {

    void 0   == =  t  &&  (t = a.horizon);
    var n = this.host.innerPoly[0].clone().translate(this.host.offvec.clone().invert()).box;
    t   == =  a.vertical  &&  (n = this.host.innerPoly[0].clone().translate(this.host.offvec.clone().invert()).rotate(this.verticalRotateAngle, n.center).box);
    var o,
    l,
    h,
    c = this.host.topFrame.profileSizeManager,
    u = c.get(this.where),
    p = s.default.point(),
    d = [];
    return e ? (l = !1,
    h = e.hardwareManager.handle.position.clone(),
    o = e.offvec.clone(),
    t   == =  a.horizon ? l = !0 : t   == =  a.vertical  &&  (l = !0,
    h = h.rotate(this.verticalRotateAngle, n.center),
    o = o.rotate90CW()),
    l  &&  (t = h.y - o.y,
    l = Math.abs(c.get(e.type) - c.get(this.host.type)),
    e = t - (h = this.host.holeHeight) / 2 - u / 2,
    h = t + h / 2 + u / 2,
    u = s.default.point(n.center.x, t),
    t = s.default.Utils.EQ_0(l) ? c.antiTheftMullion / 2 : 0,
    e = (c = r(this.getBoxPts(n.ymin + l, e, this.gap, n.center.x, !1, t), 2))[0],
    p = c[1],
    t = (l = r(this.getBoxPts(h, n.ymax - l, this.gap, n.center.x, !0, t), 2))[0],
    p = l[1],
    d = i(e, [u], t),
    p = u.clone(),
    d.forEach((function(e) {

        return e.y  +=  o.y
    }
)),
d.sort((function(e, t) {

    return e.y - t.y
}
)))) : (d = (n = r(this.getBoxPts(n.ymin + this.gap, n.ymax, this.gap, n.center.x), 2))[0],
p = n[1]),
d.push(p),
d
}
,
u.prototype.clear = function() {

    var e = this;
    this.bars.forEach((function(t) {

        return e.host.remove(t)
    }
))
}
,
u.prototype.hitTest = function(e) {

    return this.splitter.hitTest(e)
}
,
u.prototype.updatePoly = function() {

    var e = this;
    this.clear(),
    this.host.polygon.isEmpty  ||  (this.create(),
    this.splitter.updatePoly().forEach((function(t) {

        t = new c.Bar(t, e.where),
        e.host.add(t)
    }
)))
}
,
Object.defineProperty(u.prototype, "bars", {

    get: function() {

        var e = this
        , t = [];
        return this.host.children.forEach((function(n) {

            n instanceof c.Bar  &&  n.where   == =  e.where  &&  t.push(n)
        }
)),
t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "selected", {

    get: function() {

        return this.bars.some((function(e) {

            return e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
u.prototype.draw = function(e) {

    this.bars.forEach((function(t) {

        return t.draw(e)
    }
))
}
,
u.prototype.translate = function(e) {

    this.bars.forEach((function(t) {

        return t.translate(e)
    }
)),
this.splitter.translate(e)
}
,
u.prototype.hitBar = function(e, t) {

    var n = h.HitResult.None;
    return this.bars.forEach((function(t) {

        var r = t.hitTest(e);
        t.highlight(r),
        r  &&  (n = h.HitResult.Bar)
    }
)),
n
}
,
n = u,
t.ShutterManager = n
}
