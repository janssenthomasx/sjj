/**
 * Module: PushSlideCCBar
 * Original ID: 278
 * Exports: PushSlideCCBar
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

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
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.PushSlideCCBar = void 0;
var i = n(13)
,
o = n(1)
,
a = n(81);
s.prototype.parseScreenSlide = function(e, t, n) {

    var s,
    l,
    h = e.sashManager.sashes.filter((function(e) {

        return e instanceof o.PushSash  &&  e.slide  ! ==   i.OpenDirection.None
    }
));
t.forEach((function(e) {

    e.isSlide = !1,
    e.isPushSlide = !1,
    e.isPushTrack = !1
}
));
try {

    for (var c = r(h), u = c.next(); !u.done; u = c.next())
    !function(r) {

        n.forEach((function(e) {

            var n;
            !a.EdgeFinder.Instance.isPolygonConnected(e.polygon, r.polygon)  ||  (n = t.find((function(t) {

                return t.shapeId   == =  e.id
            }
    )))  &&  (n.isSlide = !0)
}
));
var i,
o,
s = a.EdgeFinder.Instance.getOpenDirectionToDirection(r.slide),
l = a.EdgeFinder.Instance.findIndex(s, r.polygon),
h = r.polygon.edDock.docks[l].dockBar(e);
l = t.find((function(e) {

    return e.shapeId   == =  h.id
}
));
l  &&  (l.isPushSlide = !0),
s  ! ==   a.Direction.Right  &&  s  ! ==   a.Direction.Left  ||  (s = a.EdgeFinder.Instance.findIndex(a.Direction.Up, r.polygon),
i = r.polygon.edDock.docks[s].dockBar(e),
(s = t.find((function(e) {

    return e.shapeId   == =  i.id
}
)))  &&  (s.isPushTrack = !0),
s = a.EdgeFinder.Instance.findIndex(a.Direction.Down, r.polygon),
o = r.polygon.edDock.docks[s].dockBar(e),
(s = t.find((function(e) {

    return e.shapeId   == =  o.id
}
)))  &&  (s.isPushTrack = !0))
}(u.value)
} catch (e) {

s = {

    error: e
}
} finally {

try {

    u  &&  !u.done  &&  (l = c.return)  &&  l.call(c)
} finally {

if (s)
throw s.error
}
}
}
,
n = s;
function s(e) {

    this.frames = e
}
t.PushSlideCCBar = n
}
