/**
 * Module: BarUID
 * Original ID: 301
 * Exports: BarUIDType, BarUID
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BarUIDType = t.BarUID = void 0;
var r,
i = n(1);
Object.defineProperty(o, "Ins", {

    get: function() {

        return o.instance = o.instance ? o.instance : new o
    },
enumerable: !1,
configurable: !0
}),
o.prototype.resetCounter = function() {

    this.counter = new Map([[r.frame, 0], [r.mullion, 0], [r.fixedBead, 0], [r.sashFrame, 0], [r.sashMullion, 0], [r.sashBead, 0], [r.subFrame, 0]])
}
,
o.prototype.frame = function(e, t) {

    var n = r.frame;
    return t instanceof i.Sash ? n = r.sashFrame : t instanceof i.Bead  &&  (n = t.parent instanceof i.Sash ? r.sashBead : r.fixedBead),
    this.countMulti(e, n)
}
,
o.prototype.mullion = function(e, t) {

    var n = r.mullion;
    return t instanceof i.Sash  &&  (n = r.sashMullion),
    this.countMulti(e, n)
}
,
o.prototype.count = function(e) {

    var t = this.counter.get(e)
    ,
    n = this.prefix.get(e);
    return this.counter.set(e, t + 1),
    n + (t + 1).toString()
}
,
o.prototype.countMulti = function(e, t) {

    var n = this.counter.get(t)
    ,
    r = this.prefix.get(t)
    ,
    i = Array(e).fill("");
    return i.forEach((function(e, t) {

        i[t] = r + (n + t + 1).toString()
    }
)),
this.counter.set(t, n + e),
i
}
,
o.prototype.generate = function(e, t) {

    var n = this;
    this.resetCounter(),
    t.forEach((function(e) {

        e.parts.forEach((function(e) {

            e.frameManager.bars.forEach((function(e) {

                return e.serial = n.count(r.subFrame)
            }
    ))
}
))
}
)),
e.forEach((function(e) {

    e.frameManager.bars.forEach((function(e) {

        return e.serial = n.count(r.frame)
    }
)),
e.mulManager.bars.forEach((function(e) {

    return e.serial = n.count(r.mullion)
}
)),
e.sashManager.allSashes.forEach((function(e) {

    e.frameManager.bars.forEach((function(e) {

        return e.serial = n.count(r.sashFrame)
    }
)),
e.mulManager.bars.forEach((function(e) {

    return e.serial = n.count(r.sashMullion)
}
))
}
))
}
))
}
,
n = o;
function o() {

    this.counter = new Map,
    this.prefix = new Map([[r.frame, "bk"], [r.mullion, "zt"], [r.fixedBead, "yx"], [r.sashFrame, "sbk"], [r.sashMullion, "szt"], [r.sashBead, "syx"], [r.subFrame, "fk"]]),
    this.resetCounter()
}
t.BarUID = n,
(t = r = t.BarUIDType  ||  (t.BarUIDType = {
}))[t.frame = 0] = "frame",
t[t.mullion = 1] = "mullion",
t[t.fixedBead = 2] = "fixedBead",
t[t.sashFrame = 3] = "sashFrame",
t[t.sashMullion = 4] = "sashMullion",
t[t.sashBead = 5] = "sashBead",
t[t.subFrame = 6] = "subFrame"
}
