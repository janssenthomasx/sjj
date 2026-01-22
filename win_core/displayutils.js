/**
 * Module: DisplayUtils
 * Original ID: 432
 * Exports: DisplayUtils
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
t.DisplayUtils = void 0;
var o = n(2)
,
a = n(8)
,
s = n(13)
,
l = n(1);
h.highlight = function(e, t, n) {

    void 0   == =  n  &&  (n = o.ShapeColor.barHighlight),
    void 0  ! ==   t  &&  (t = t.getAttr("data"),
    e ? Object.defineProperty(t, "highlight", {

        value: n,
        configurable: !0
    }) : t.hasOwnProperty("highlight")  &&  delete t.highlight)
}
,
h.isHighlight = function(e) {

    return void 0  ! ==   e  &&  e.getAttr("data").hasOwnProperty("highlight")
}
,
h.sortTheftZIndexes = function(e) {

    var t = e.topFrame
    ,
    n = e.polygon.polyId
    ,
    r = t.sashManager.thefts.find((function(e) {

        return e.polyId.equalTo(n)
    }
));
e = t.mulManager.glasses.find((function(e) {

    return e.polygon.polyId.equalTo(n)
}
)),
t = t.sashManager.slides.find((function(e) {

    return e.polygon.polyId.equalTo(n)
}
));
return r  &&  r.gshape  &&  t  &&  t.gshape ? r.gshape.moveToBottom() : r  &&  e  &&  (2  ! ==   [r, e].filter((function(e) {

    return e.obj.gshape
}
)).length  ||  r.gshape.moveToTop()),
-1
}
,
h.sortSashZIndexes = function(e) {

    if (e instanceof l.PushSash  &&  !e.isStandalone)
    return -1;
    var t = e.topFrame
    ,
    n = e.polyId
    ,
    r = t.sashManager.fenesByPolyId(n).map((function(e) {

        return e.obj
    }
))
,
o = t.sashManager.fenesByPolyId(n).filter((function(e) {

    return e.obj.gshape
}
)).map((function(e) {

    return e.obj.gshape
}
));
if (r.length  ! ==   o.length)
return -1;
t = r.filter((function(e) {

    return e instanceof l.PushSash  ||  e instanceof l.DoubleSash
}
)),
n = a.DrawParams.Ins.reverseInnerOuter;
var h = n ? s.OpenToward.Inward : s.OpenToward.Outward
,
c = n ? s.OpenToward.Outward : s.OpenToward.Inward;
o = t.find((function(e) {

    return e.openToward   == =  h
}
)),
n = t.find((function(e) {

    return e.openToward   == =  c
}
));
return o  &&  o.gshape.moveToBottom(),
n  &&  n.gshape.moveToTop(),
r = r.find((function(e) {

    return e instanceof l.GuardSash
}
)),
r  &&  r.gshape.moveToBottom(),
1   == =  t.length  &&  !1   == =  t[0].opened  &&  t[0].gshape.moveToTop(),
[o,
    n].forEach((function(e) {

    e  &&  (e instanceof l.DoubleSash ? e.sashes.map((function(e) {

        return e.hardwareManager.handle
    }
)) : [e.hardwareManager.handle]).forEach((function(e) {

    return i(e.dim.vshapes, e.dimToSash.vshapes).forEach((function(e) {

        return e.moveToTop()
    }
))
}
))
}
)),
(e instanceof l.PushSash  ||  e instanceof l.DoubleSash)  &&  e.label.vshapes.forEach((function(e) {

    return e.moveToTop()
}
)),
-1
}
,
h.parentUtilsFrameOrSash = function(e) {

    for (var t = e.parent; !(t instanceof l.Frame  ||  t instanceof l.Sash)  &&  t; )
    t = t.parent;
    return t
}
,
n = h;
function h() {
}
t.DisplayUtils = n
}
