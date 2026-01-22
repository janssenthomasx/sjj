/**
 * Module: SubFrameManager
 * Original ID: 445
 * Exports: SubFrameManager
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
t.SubFrameManager = void 0;
var i = n(1);
Object.defineProperty(o.prototype, "profileSize", {

    get: function() {

        return this.host.subFrame.profileSize
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "edgeJointWay", {

    get: function() {

        return this.host.subFrame.edgeJointWay
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "allBars", {

    get: function() {

        return this.host.children.filter((function(e) {

            return e instanceof i.Bar
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "bars", {

    get: function() {

        return this.allBars.filter((function(e) {

            return !e.virtual
        }
))
},
enumerable: !1,
configurable: !0
}),
o.prototype.create = function() {

    var e,
    t,
    n = this.host.polygon,
    o = Array(n.edges.length).fill(this.profileSize),
    a = Array(n.edges.length).fill(this.edgeJointWay);
    a = n.frametify(o, a);
    try {

        for (var s = r(a.barPolys), l = s.next(); !l.done; l = s.next()) {

            var h = l.value
            ,
            c = new i.Bar(h, i.ShapeType.SubFrame);
            this.host.add(c)
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    l  &&  !l.done  &&  (t = s.return)  &&  t.call(s)
} finally {

if (e)
throw e.error
}
}
}
,
o.prototype.recreated = function() {

    this.host.clearChildren(),
    this.create()
}
,
o.prototype.recreateBars = function() {

    this.allBars.forEach((function(e) {

        return e.remove()
    }
)),
this.create()
}
,
o.prototype.translate = function(e) {

    this.allBars.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
o.prototype.highlight = function(e) {

    this.bars.forEach((function(t) {

        return t.highlight(e)
    }
))
}
,
n = o;
function o(e) {

    this.host = e
}
t.SubFrameManager = n
}
