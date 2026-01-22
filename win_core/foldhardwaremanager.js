/**
 * Module: FoldHardwareManager
 * Original ID: 454
 * Exports: FoldHardwareManager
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
o = this  &&  this.__read  ||  function(e, t) {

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
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FoldHardwareManager = void 0;
var s,
l = n(13),
h = n(1);
s = l.PushSashHardwareManager,
i(c, s),
Object.defineProperty(c.prototype, "hardwares", {

    get: function() {

        return a(this.hinges, [this.handle, this.handleForFold, this.lock])
    },
enumerable: !1,
configurable: !0
}),
c.prototype.create = function() {

    return s.prototype.create.call(this),
    this.handleForFold.create(),
    this.lock.create(),
    this
}
,
c.prototype.recreate = function() {

    s.prototype.recreate.call(this),
    this.handleForFold = h.Handle.forFold(this).cloneFrom(this.handleForFold).create(),
    this.lock = h.Handle.lock(this).cloneFrom(this.lock).create()
}
,
c.prototype.updatePoly = function() {

    s.prototype.updatePoly.call(this),
    this.handleForFold.updatePoly(),
    this.lock.updatePoly()
}
,
c.prototype.translate = function(e) {

    s.prototype.translate.call(this, e),
    this.handleForFold.translate(e),
    this.lock.translate(e)
}
,
c.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.handleForFold = this.handleForFold.toJSON(),
    e.lock = this.lock.toJSON(),
    e
}
,
c.prototype.deserialize = function(e) {

    return s.prototype.deserialize.call(this, e),
    this.handleForFold.deserialize(e.handleForFold),
    e.lock  &&  this.lock.deserialize(e.lock),
    this
}
,
c.prototype.fixData = function(e) {

    return void 0   == =  (e = s.prototype.fixData.call(this, e)).handleForFold.hardwareShape  &&  (e.handleForFold.hardwareShape = h.HardwareShape.HandleForFold),
    e
}
,
c.prototype.syncHandlesForFold = function(e, t, n) {

    var r = e.tangentInStart()
    ,
    i = this.handleForFold;
    i.edge  &&  (e = i.edge.tangentInStart(),
    e = this.isVertical ? r.x * e.x < 0 : r.y * e.y < 0,
    i.percentOffset = e ? 1 - t : t,
    i.updatePoly(),
    i.draw(n))
}
,
i = c;
function c() {

    var e = null  ! ==   s  &&  s.apply(this, arguments)  ||  this;
    return e.handleForFold = h.Handle.forFold(e),
    e.lock = h.Handle.lock(e),
    e
}
t.FoldHardwareManager = i
}
