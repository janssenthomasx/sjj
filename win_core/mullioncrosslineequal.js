/**
 * Module: MullionCrossLineEqual
 * Original ID: 146
 * Exports: MullionCrossLineEqual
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
t.MullionCrossLineEqual = void 0;
var l,
h = s(n(0)),
c = n(2),
u = (s = n(5),
n(1));
l = s.MullionCrossLine,
i(p, l),
p.prototype.finishDrag = function(e) {

    var t = this
    ,
    n = !1
    ,
    r = e.edge(0)
    ,
    i = [];
    this.view.shapeManager.shapem.forEach((function(e) {

        var o = []
        , s = e.usedPoly;
        e.avaiablePoly.forEach((function(e) {

            s.some((function(t) {

                return e.polyId.equalTo(t)
            }
    ))  ||  o.push(e)
}
));
var l = [];
e.sashManager.allSashes.forEach((function(e) {

    return l.push.apply(l, a(e.avaiablePoly))
}
)),
a(o, l).forEach((function(e) {

    var o, s = e.intersect(r);
    1   == =  s.length ? (o = h.default.segment(r.start, s[0]).middle(),
    e.contains(o)  ||  (o = h.default.segment(s[0], r.end).middle())) : 2  <=  s.length ? o = h.default.segment(s[0], s[1]).middle() : e.contains(r)  &&  (o = r.middle()),
    o  &&  (n = !0,
    i.push.apply(i, a(t.addEqual(r, e))))
}
))
}
)),
i.forEach((function(e) {

    e.topFrame.updateFrame(!0),
    e.topFrame.draw(t.view)
}
)),
n ? u.Glass.calcSerial(this.view.shapeManager.shapem) : this.view.toolManager.releaseTool()
}
,
p.prototype.addEqual = function(e, t) {

    var n = h.default.vector(0, 1)
    ,
    r = !1;
    e = h.default.vector(e.start, e.end);
    Math.abs(e.y) > Math.abs(e.x)  &&  (n = h.default.vector(1, 0),
    r = !0);
    var i = t.partition(this.equalNum, r)
    ,
    a = new Map;
    this.view.shapeManager.shapem.forEach((function(e) {

        a.set(e.id, [e, e.mulManager.splitter.lines.length]),
        e.sashManager.allSashes.forEach((function(e) {

            a.set(e.id, [e, e.mulManager.splitter.lines.length])
        }
))
}
));
for (var s = 0; s < this.equalNum - 1; s++)
this.view.shapeManager.addMullion(h.default.line(i[s].box.center, n));
var l = new Map;
this.view.shapeManager.shapem.forEach((function(e) {

    l.set(e.id, [e, e.mulManager.splitter.lines.length]),
    e.sashManager.allSashes.forEach((function(e) {

        l.set(e.id, [e, e.mulManager.splitter.lines.length])
    }
))
}
));
var u = [];
return l.forEach((function(e, t) {

    e = o(e, 2);
    var n, r = e[0], i = e[1];
    t = a.get(t);
    void 0  ! ==   t  &&  (n = t[1],
    i  <=  n  ||  r.mulManager.splitter.lines.forEach((function(e, t) {

        t < n  ||  i  <=  t  ||  (e.equalSplit = c.EqualSplitType.Outter,
        u.push(r))
    }
)))
}
)),
u
}
,
i = p;
function p(e, t) {

    if (e = l.call(this, e)  ||  this,
    (e.equalNum = t) < 2)
    throw new Error("equalNum too small");
    return e
}
t.MullionCrossLineEqual = i
}
