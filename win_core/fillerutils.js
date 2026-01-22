/**
 * Module: FillerUtils
 * Original ID: 292
 * Exports: FillerUtils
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
t.FillerUtils = void 0;
var i = n(2);
o.prototype.changeShadeCount = function(e, t, n) {

    var r = (new i.PolyId).deserialize(t);
    t = this.getHostFrame(e);
    t  &&  (!(e = t.mulManager.fillerManager.fillers.find((function(e) {

        return e.polygon.polyId.equalTo(r)
    }
)))  ||  (n = t.mulManager.fillerManager.changeShadeFillerCount(e.polygon, n))  &&  (n.updatePoly(),
n.draw(this.view),
this.view.refresh(),
this.view.mometoManager.checkPoint()))
}
,
o.prototype.getHostFrame = function(e) {

    var t,
    n,
    i,
    o,
    a = this.shapeManager.shapem.find((function(t) {

        return t.id   == =  e
    }
));
if (a)
return a;
try {

    for (var s = r(this.shapeManager.shapem), l = s.next(); !l.done; l = s.next()) {

        var h = l.value;
        try {

            for (var c = (i = void 0,
            r(h.sashManager.allSashes)), u = c.next(); !u.done; u = c.next()) {

                var p = u.value;
                if (p.id   == =  e)
                return p
            }
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    u  &&  !u.done  &&  (o = c.return)  &&  o.call(c)
} finally {

if (i)
throw i.error
}
}
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (n = s.return)  &&  n.call(s)
} finally {

if (t)
throw t.error
}
}
}
,
n = o;
function o(e, t) {

    this.shapeManager = e,
    this.view = t
}
t.FillerUtils = n
}
