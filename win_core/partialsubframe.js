/**
 * Module: PartialSubFrame
 * Original ID: 428
 * Exports: PartialSubFrame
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
t.PartialSubFrame = void 0;
var o,
a = n(17),
s = n(13),
l = n(1);
o = l.Shape,
i(h, o),
Object.defineProperty(h.prototype, "bars", {

    get: function() {

        return this.frameManager.bars
    },
enumerable: !1,
configurable: !0
}),
i = h;
function h(e) {

    var t = o.call(this, l.ShapeType.PartialSubFrame, new a.WinPolygon)  ||  this;
    return t.subFrame = e,
    t.frameManager = new s.SubFrameManager(t),
    t
}
t.PartialSubFrame = i
}
