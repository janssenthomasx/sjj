/**
 * Module: FillerSplitterAgent
 * Original ID: 197
 * Exports: FillerSplitterAgent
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
t.FillerSplitterAgent = void 0;
var a = o(n(0))
,
s = n(2);
l.prototype.clear = function() {

    this.subs = [],
    this.lines = []
}
,
l.prototype.updatePoly = function() {

    var e = this;
    this.subs = [this.host.polygon];
    for (var t = this, n = 0; n < this.lines.length; n++)
    !function(n) {

        var r = t.lines[n]
        ,
        o = [];
        t.subs.forEach((function(t) {

            var i, s, l;
            !t.IsMullion  &&  r.polyId.equalTo(t.polyId) ? (i = t.split(r.line, e.profileSize),
            r.line instanceof a.default.Arc  &&  (s = i.find((function(e) {

                return e.IsMullion
            }
    )))  &&  (r.line = s.mulShape.clone()),
    l = 0,
    i.forEach((function(e) {

        e.polyId.idx = n,
        e.IsMullion  &&  (e.polyId.pos = l++),
        o.push(e)
    }
))) : o.push(t)
}
)),
t.subs = i(o)
}(n);
var r = this.subs.filter((function(e) {

    return e.IsMullion
}
)).map((function(e) {

    return e.clone()
}
)).sort((function(e, t) {

    return e.polyId.idx - t.polyId.idx
}
));
return this.checkFrameDock(r),
this.checkMullionDock(r),
r
}
,
l.prototype.translate = function(e) {

    this.lines.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
l.prototype.checkFrameDock = function(e) {

    var t = this.host.polygon.edges
    ,
    n = this.host.polygon.edDock.docks;
    e.forEach((function(e) {

        function r(r) {

            var i = r ? e.mulShape.start : e.mulShape.end
            , o = t.findIndex((function(e) {

                return e.contains(i)
            }
    ));
    0  <=  o  &&  e.epDock.setDock(r, n[o])
}
r(!0),
r(!1)
}
))
}
,
l.prototype.checkMullionDock = function(e) {

    function t(t, n, r) {

        e.filter((function(e) {

            if (e   == =  t)
            return !1;
            var i = r ? e.mulShape.start : e.mulShape.end;
            return n.some((function(e) {

                return e.contains(i)
            }
    ))
}
)).forEach((function(e) {

    r ? e.mulShape.start : e.mulShape.end,
    e.epDock.setDock(r, s.Dock.Mullion(t.polyId))
}
))
}
e.forEach((function(e) {

    var n, r = (n = e.mulShape,
    e.edges.filter((function(e) {

        if (n instanceof a.default.Arc)
        return e instanceof a.default.Arc  &&  e.center.equalTo(n.center);
        var t = a.default.line(e.start, e.end)
        , r = a.default.line(n.start, n.end);
        return e instanceof a.default.Segment  &&  s.Utils.isZero(t.norm.cross(r.norm), 1e-4)
    }
)));
t(e, r, !0),
t(e, r, !1)
}
))
}
,
n = l;
function l(e, t) {

    this.host = e,
    this.where = t,
    this.subs = [],
    this.lines = [],
    this.profileSize = 0,
    this.subs = [e.polygon]
}
t.FillerSplitterAgent = n
}
