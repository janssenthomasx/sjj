/**
 * Module: FoldCCBar
 * Original ID: 277
 * Exports: FoldCCBar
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
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FoldCCBar = void 0;
var o = n(1)
,
a = n(11);
s.prototype.markProfiles = function(e) {

    e.forEach((function(e) {

        var t = i(e.frameManager.bars, e.mulManager.bars);
        e.sashManager.folds.forEach((function(e) {

            e.polygon.edges.map((function(n, r) {

                var i = a.EdgeFinder.Instance.findDirection(e.polygon, r);
                n = a.EdgeFinder.Instance.findConnectedEdge(n, t).bar;
                n  &&  ([a.Direction.Left, a.Direction.Right].some((function(e) {

                    return e   == =  i
                }
        )) ? n.type = o.ShapeType.SideTrack : i   == =  a.Direction.Down ? n.type = "FrameMullion"   == =  n.where ? o.ShapeType.FixedUpTrack : o.ShapeType.UpTrack : i   == =  a.Direction.Up  &&  (n.type = "FrameMullion"   == =  n.where ? o.ShapeType.FixedDownTrack : o.ShapeType.DownTrack))
    }
))
}
))
}
))
}
,
n = s;
function s(e) {

    this.frames = e,
    this.markProfiles(this.frames)
}
t.FoldCCBar = n
}
