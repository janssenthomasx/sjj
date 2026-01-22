/**
 * Module: FoldSash
 * Original ID: 395
 * Exports: FoldSash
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
t.FoldSash = void 0;
var o,
a = n(13),
s = n(8),
l = n(1);
o = l.Sash,
i(h, o),
h.prototype.box = function() {

    return this.hardwareManager.handle.dim.box.merge(o.prototype.box.call(this))
}
,
h.prototype.toJSON = function() {

    var e = o.prototype.toJSON.call(this);
    return e.isDoor = this.isDoor,
    e
}
,
h.prototype.deserialize = function(e) {

    return o.prototype.deserialize.call(this, e),
    this.isDoor = e.isDoor,
    this
}
,
i = h;
function h(e, t, n, r) {

    return void 0   == =  r  &&  (r = l.ShapeType.Sash),
    n = o.call(this, e, t, n, r)  ||  this,
    n.isDoor = s.DrawParams.Ins.sashAsDoor,
    n.hardwareManager = new a.FoldHardwareManager(n),
    r   == =  l.ShapeType.ShadePushSash  &&  (n.hardwareManager.handle.hidden = !0,
    n.hardwareManager.lock.hidden = !0,
    n.hardwareManager.handleForFold.hidden = !0),
    n.hardwareManager.create(),
    n
}
t.FoldSash = i
}
