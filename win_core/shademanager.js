/**
 * Module: ShadeManager
 * Original ID: 461
 * Exports: ShadeManager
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
t.ShadeManager = void 0;
var a = o(n(0))
,
s = n(8)
,
l = n(10)
,
h = n(2)
,
c = n(1);
Object.defineProperty(u.prototype, "width", {

    get: function() {

        return this.profileSize
    },
set: function(e) {

    this.profileSize = e
},
enumerable: !1,
configurable: !0
}),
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
u.prototype.clear = function() {

    this.bars.forEach((function(e) {

        return e.remove()
    }
)),
this.splitter.clear()
}
,
u.prototype.translate = function(e) {

    this.splitter.translate(e),
    this.bars.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
u.prototype.updatePoly = function() {

    var e = this;
    this.host.polygon.isEmpty  ||  (this.clear(),
    this.makeSplittersForPolygon(this.host.polygon),
    this.splitter.updatePoly().forEach((function(t) {

        e.host.add(new c.Bar(t, e.where))
    }
)))
}
,
u.prototype.toJSON = function() {

    return {

        wd: this.width,
        gp: this.gap,
        pd: this.padding
    }
}
,
u.prototype.deserialize = function(e) {

    var t = this;
    this.clear(),
    e  &&  (e.wd  &&  (this.width = e.wd),
    e.gp  &&  (this.gap = e.gp),
    e.pd  &&  (this.padding = e.pd)),
    this.makeSplittersForPolygon(this.host.polygon),
    this.splitter.updatePoly().forEach((function(e) {

        t.host.add(new c.Bar(e, t.where))
    }
))
}
,
u.prototype.makeSplittersForPolygon = function(e) {

    var t = e.polyId
    ,
    n = this.computeSplitPoints(e).map((function(e, n) {

        var r = new h.SplitterObj;
        return r.polyId = 0   == =  n ? t.clone() : new h.PolyId(n - 1, 0),
        r.line = a.default.line(e, a.default.vector(0, 1)),
        r
    }
));
return (e = this.splitter.lines).push.apply(e, i(n)),
this.splitter.profileSize = this.gap < 0 ? this.profileSize + this.gap : this.profileSize,
n
}
,
u.prototype.computeSplitPoints = function(e) {

    var t = []
    ,
    n = this.profileSize
    ,
    r = this.gap
    ,
    i = this.beadSize()
    ,
    o = e.box
    ,
    l = (e = o.ymax - o.ymin - 2 * i - 2 * this.padding,
    s.DrawParams.Ins.roundUpShadeCounts ? Math.ceil((e - n) / (n + r)) + 1 : Math.floor((e - n) / (n + r)) + 1);
    this.computedGap = (e - l * n) / (l - 1);
    i = o.ymin + i + this.padding + n / 2;
    for (var h = this.computedGap + n, c = a.default.point(o.center.x, i), u = 0; u < l; u++) {

        var p = 0 < u ? c.translate(a.default.vector(0, 1).multiply(h * u)) : c;
        t.push(p)
    }
return t
}
,
u.prototype.beadSize = function() {

    return this.host.withBead ? this.host.topFrame.profileSizeManager.get(c.ShapeType.Bead) : 0
}
,
n = u;
function u(e) {

    this.host = e,
    this.gap = 0,
    this.padding = 0,
    this.computedGap = 0,
    this.where = c.ShapeType.Shade,
    this.splitter = new l.FillerSplitterAgent(this.host, this.where),
    this.profileSize = this.host.topFrame.profileSizeManager.get(this.where)
}
t.ShadeManager = n
}
