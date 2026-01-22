/**
 * Module: PushableHardwareManager
 * Original ID: 449
 * Exports: OpenToward, PushableHardwareManager, Outward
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
o = this  &&  this.__values  ||  function(e) {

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
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.OpenToward = t.PushableHardwareManager = void 0;
var s,
l,
h = a(n(0)),
c = n(11),
u = n(1),
p = n(13);
l = p.HardwareManager,
i(d, l),
Object.defineProperty(d.prototype, "openToward", {

    get: function() {

        return this._openToward
    },
set: function(e) {

    this._openToward = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "hingeEdge", {

    get: function() {

        if (-1  ! ==   this.hingeEdgeIndex)
        return this.sash.polygon.edge(this.hingeEdgeIndex)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "handleEdge", {

    get: function() {

        if (-1  ! ==   this.handleEdgeIndex)
        return this.sash.polygon.edge(this.handleEdgeIndex)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "hingeEdgeIndex", {

    get: function() {

        return -1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "handleEdgeIndex", {

    get: function() {

        return -1
    },
enumerable: !1,
configurable: !0
}),
d.prototype.edgeRotateBasedByOpenDirection = function() {

    var e = c.EdgeFinder.Instance.findIndex(u.HardwareOnFrame.directionByOpenDirection(this.openDirection), this.sash.polygon);
    return this.sash.polygon.edges[e]
}
,
d.prototype.properHingeIndexByHandle = function(e) {

    if (this.handleEdge) {

        var t = this.sash.polygon.edges
        ,
        n = Math.floor((e + t.length / 2) % t.length);
        if (!(t[n]instanceof h.default.Arc))
        return n;
        for (var r = t.filter((function(e) {

            return e instanceof h.default.Segment
        }
)), i = 0; i < r.length; i++)
if (i  ! ==   e)
return i
}
}
,
d.prototype.properHandleIndexByHinge = function(e) {

    if (this.hingeEdge) {

        var t = this.sash.polygon.edges;
        t = Math.floor((e + t.length / 2) % t.length);
        return t  ! ==   e ? t : void 0
    }
}
,
d.prototype.matchOpenDirection = function() {

    var e,
    t,
    n,
    r = this,
    i = [];
    try {

        for (var a = o(this.sash.polygon.edges), l = a.next(); !l.done; l = a.next()) {

            var d = l.value;
            d instanceof h.default.Segment  &&  i.push(d)
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    l  &&  !l.done  &&  (t = a.return)  &&  t.call(a)
} finally {

if (e)
throw e.error
}
}
this.hingeEdge ? n = [p.OpenDirection.Left,
    p.OpenDirection.Right,
    p.OpenDirection.Up,
    p.OpenDirection.Down].find((function(e) {

    return c.EdgeFinder.Instance.findIndex(u.HardwareOnFrame.directionByOpenDirection(e), r.sash.polygon)   == =  r.hingeEdgeIndex
}
)) : this.handleEdge  &&  (n = [p.OpenDirection.Left, p.OpenDirection.Right, p.OpenDirection.Up, p.OpenDirection.Down].find((function(e) {

    return c.EdgeFinder.Instance.findIndex(u.HardwareOnFrame.directionByOpenDirection(e, !0), r.sash.polygon)   == =  r.handleEdgeIndex
}
))),
this._openDirection = n  ||  p.OpenDirection.Custom,
this.isUpOpen  &&  (this._openToward = s.Outward),
this.isDownOpen  &&  (this._openToward = s.Inward)
}
,
d.prototype.toJSON = function() {

    var e = l.prototype.toJSON.call(this);
    return e.openToward = this._openToward,
    e
}
,
d.prototype.deserialize = function(e) {

    return l.prototype.deserialize.call(this, e),
    this._openToward = e.openToward,
    this
}
,
i = d;
function d() {

    var e = null  ! ==   l  &&  l.apply(this, arguments)  ||  this;
    return e._openToward = s.Outward,
    e
}
t.PushableHardwareManager = i,
(t = s = t.OpenToward  ||  (t.OpenToward = {
})).Inward = "inward",
t.Outward = "outward"
}
