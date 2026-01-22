/**
 * Module: KfcSashHardwareManager
 * Original ID: 451
 * Exports: KfcSashHardwareManager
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
t.KfcSashHardwareManager = void 0;
var a,
s = o(n(0)),
l = (o = n(13),
n(1));
a = o.PushSashHardwareManager,
i(h, a),
h.prototype.createHandle = function(e) {

    return this.generateMullionByType(e),
    e   == =  l.HardwareShape.KfcHandle  &&  (this.hingeType = l.HardwareShape.EndpointHinge),
    e   == =  l.HardwareShape.KfcHandle ? new l.KfcHandle(this) : a.prototype.createHandle.call(this, e)
}
,
h.prototype.generateMullionByType = function(e) {

    var t = this.sash.mulManager;
    e   == =  l.HardwareShape.KfcHandle  &&  0   == =  t.splitter.lines.length ? this.sash.addMullion(s.default.line(this.sash.polygon.box.center, s.default.vector(0, 1))) : e  ! ==   l.HardwareShape.KfcHandle  &&  (t.splitter.lines = [],
    t.updatePoly())
}
,
i = h;
function h() {

    return null  ! ==   a  &&  a.apply(this, arguments)  ||  this
}
t.KfcSashHardwareManager = i
}
