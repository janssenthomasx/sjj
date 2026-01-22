/**
 * Module: DecorationBar
 * Original ID: 248
 * Exports: DecorationBar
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
t.DecorationBar = void 0;
var a = o(n(0))
,
s = n(2)
,
l = n(1)
,
h = n(31);
c.prototype._toJSON = function() {

    return {

        cps: this.components.map((function(e) {

            return e.toJSON()
        }
)),
tp: this._type
}
}
,
c.prototype._deserialize = function(e) {

    var t = this;
    e.cps.forEach((function(e) {

        e = h.DecorationComponentParser.parse(e),
        t.components.push(e)
    }
))
}
,
c.prototype.split = function() {

    var e = this
    ,
    t = [];
    return this.components.forEach((function(n) {

        var r = e.hostPoly.box;
        r = new l.WinPolygon(new a.default.Box(r.xmin, r.ymin, r.xmax, r.ymax));
        t.push.apply(t, i(n.createBarPolys(r)))
    }
)),
t.forEach((function(t) {

    return t.polyId = e.hostPoly.polyId.clone()
}
)),
t
}
,
c.prototype.translate = function(e) {

    this.hostPoly.translate(e)
}
,
n = c;
function c(e, t) {

    void 0   == =  t  &&  (t = h.DecorationBarType.decorationChinese),
    this.components = e,
    this._type = t,
    this.hostPoly = new l.WinPolygon,
    this.semiBarWidth = (new s.Param).get(l.ShapeType.DecorationBar) / 2
}
t.DecorationBar = n
}
