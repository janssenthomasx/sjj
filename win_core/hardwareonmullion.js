/**
 * Module: HardwareOnMullion
 * Original ID: 370
 * Exports: HardwareOnMullion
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.HardwareOnMullion = void 0;
var a,
s = o(n(0)),
l = n(5);
a = n(1).HardwareOnEdge,
i(h, a),
Object.defineProperty(h.prototype, "bar", {

    get: function() {

        var e = this;
        if (-1  ! ==   this._edgeIndex)
        return this.sash.mulManager.bars.find((function(t) {

            return t.polyId.idx   == =  e._edgeIndex
        }
))  ||  void 0
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "edge", {

    get: function() {

        if (this.bar) {

            var e = this.bar.polygon.mulShape;
            return e instanceof s.default.Segment  ||  e instanceof s.default.Arc ? e : void 0
        }
},
enumerable: !1,
configurable: !0
}),
h.prototype.computeEdge = function() {

    this._edgeIndex = this.sash.mulManager.bars.findIndex((function(e) {

        return e.polygon.mulShape instanceof s.default.Segment
    }
))
}
,
i = h;
function h() {

    var e = null  ! ==   a  &&  a.apply(this, arguments)  ||  this;
    return e.editTool = l.ToolType.editHardwareOnMullion,
    e
}
t.HardwareOnMullion = i
}
