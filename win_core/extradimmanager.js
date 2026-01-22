/**
 * Module: ExtraDimManager
 * Original ID: 459
 * Exports: ExtraDimManager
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
,
i = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ExtraDimManager = void 0;
var o = i(n(0))
,
a = n(1);
s.prototype.addExtraDim = function(e) {

    this.extraDims.add(e),
    this.host.add(e)
}
,
s.prototype.toJSON = function() {

    var e,
    t,
    n = [];
    try {

        for (var i = r(this.extraDims.values()), o = i.next(); !o.done; o = i.next()) {

            var a = o.value;
            n.push(a.toJSON())
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    o  &&  !o.done  &&  (t = i.return)  &&  t.call(i)
} finally {

if (e)
throw e.error
}
}
return n
}
,
s.prototype.updatePoly = function(e) {

    var t = this;
    this.extraDims.forEach((function(n) {

        t.addExtraDim(n),
        n.updatePoly(e)
    }
))
}
,
s.prototype.translate = function(e) {

    this.extraDims.forEach((function(t) {

        t.translate(e),
        t.updatePoly()
    }
))
}
,
s.prototype.clear = function() {

    this.extraDims.clear()
}
,
s.prototype.draw = function(e) {

    this.extraDims.forEach((function(t) {

        return t.draw(e)
    }
))
}
,
s.prototype.deserialize = function(e) {

    var t = this;
    e  &&  (this.clear(),
    e.forEach((function(e) {

        var n, r, i = e.dt;
        i   == =  a.ExtraDimTypeEnum.Arbitrary ? n = new a.ExtraDimArbitrary(o.default.point(e.st.x, e.st.y), o.default.point(e.et.x, e.et.y), t.host, o.default.vector(e.ov.x, e.ov.y)) : i   == =  a.ExtraDimTypeEnum.Horizontal ? n = new a.ExtraDimHorizontal(o.default.point(e.st.x, e.st.y), o.default.point(e.et.x, e.et.y), t.host, o.default.vector(e.ov.x, e.ov.y)) : i   == =  a.ExtraDimTypeEnum.Vertical ? n = new a.ExtraDimVertical(o.default.point(e.st.x, e.st.y), o.default.point(e.et.x, e.et.y), t.host, o.default.vector(e.ov.x, e.ov.y)) : i   == =  a.ExtraDimTypeEnum.Radius ? n = new a.ExtraDimRadius(e.txt, o.default.point(e.st.x, e.st.y), t.host, o.default.vector(e.ov.x, e.ov.y)) : i   == =  a.ExtraDimTypeEnum.Angle  &&  (n = new a.ExtraDimAngle(o.default.point(e.st.x, e.st.y), t.host)),
        n  &&  (r = [],
        t.host.addExtraDim(n),
        e.name  &&  (n.name = e.name),
        e.fr.forEach((function(e) {

            return r.push(new a.FrameRelationData(0, 0).deserialize(e))
        }
)),
n.createFrameRelation(r))
}
)))
}
,
n = s;
function s(e) {

    this.host = e,
    this.extraDims = new Set
}
t.ExtraDimManager = n
}
