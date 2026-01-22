/**
 * Module: CirclePushSashHardwareManager
 * Original ID: 452
 * Exports: CirclePushSashHardwareManager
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
t.CirclePushSashHardwareManager = void 0;
var s,
l = n(13),
h = n(1);
s = l.PushableHardwareManager,
i(c, s),
Object.defineProperty(c.prototype, "hardwares", {

    get: function() {

        return a(this.hinges, [this.handle])
    },
enumerable: !1,
configurable: !0
}),
c.prototype.create = function() {

    for (var e = 0; e < 2; e++)
    this.hinges[e] = new h.HingeOnCircle(this);
    return this.hinges.forEach((function(e) {

        return e.create()
    }
)),
this.handle.create(),
this
}
,
c.prototype.recreate = function() {

    var e = this;
    this.hinges.forEach((function(t, n) {

        e.hinges[n] = new h.HingeOnCircle(e).cloneFrom(t)
    }
)),
this.hinges.forEach((function(e) {

    return e.create()
}
)),
this.handle = new h.HandleOnCircle(this).cloneFrom(this.handle).updatePoly()
}
,
c.prototype.updatePoly = function() {

    this.hinges.forEach((function(e) {

        return e.updatePoly()
    }
)),
this.handle.updatePoly()
}
,
c.prototype.translate = function(e) {

    this.hinges.forEach((function(t) {

        return t.translate(e)
    }
)),
this.handle.translate(e)
}
,
c.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.handle = this.handle.toJSON(),
    e.hinges = this.hinges.map((function(e) {

        return e.toJSON()
    }
)),
e
}
,
c.prototype.deserialize = function(e) {

    var t = this;
    return s.prototype.deserialize.call(this, e),
    this.handle.deserialize(e.handle),
    this.hinges = e.hinges.map((function(e) {

        var n = new h.HingeOnCircle(t);
        return n.deserialize(e),
        n
    }
)),
this
}
,
c.prototype.fixData = function(e) {

    return void 0   == =  (e = s.prototype.fixData.call(this, e)).handle.hardwareShape  &&  (e.handle.hardwareShape = h.HardwareShape.Handle),
    void 0   == =  e.hinges  &&  (e.hinges = [{
        }, {
    }]),
e
}
,
i = c;
function c() {

    var e = null  ! ==   s  &&  s.apply(this, arguments)  ||  this;
    return e._openDirection = l.OpenDirection.Up,
    e.hinges = [],
    e.handle = new h.HandleOnCircle(e),
    e
}
t.CirclePushSashHardwareManager = i
}
