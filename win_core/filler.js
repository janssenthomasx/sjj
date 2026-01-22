/**
 * Module: Filler
 * Original ID: 355
 * Exports: Filler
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Filler = void 0;
var o,
a = n(2);
o = n(1).Shape,
i(s, o),
s.prototype.hitTest = function(e) {

    var t = a.Utils.applyMatrixMultiply(this.topFrame.getParentMatrices());
    return this.polygon.clone().transform(t).contains(e)
}
,
s.prototype.recycle = function(e) {

    void 0   == =  e  &&  (e = !1),
    o.prototype.recycle.call(this, !0),
    0  ! ==   this.vshape.length  &&  (this.vshape.forEach((function(e) {

        e.hide(),
        e.moveTo(e.getLayer())
    }
)),
this.recycleFromGroup(this.vshape),
this.vshape = [])
}
,
i = s;
function s(e, t, n, r) {

    return t = o.call(this, n, t)  ||  this,
    t.where = r,
    t.vshape = [],
    e.add(t),
    t
}
t.Filler = i
}
