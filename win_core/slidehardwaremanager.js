/**
 * Module: SlideHardwareManager
 * Original ID: 453
 * Exports: SlideHardwareManager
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
t.SlideHardwareManager = void 0;
var s,
l = n(13),
h = n(1);
s = l.HardwareManager,
i(c, s),
Object.defineProperty(c.prototype, "hardwares", {

    get: function() {

        return a(this.locks, [this.handleForSlide], this.lock2s)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "handleType", {

    get: function() {

        return this.handleForSlide.hardwareShape
    },
set: function(e) {

    this.sash.remove(this.handleForSlide),
    e   == =  h.HardwareShape.HandleForSlide2 ? this.handleForSlide = h.Handle.forSlide2(this) : this.handleForSlide = h.Handle.forSlide(this)
},
enumerable: !1,
configurable: !0
}),
c.prototype.recreate = function() {

    var e = this;
    this.locks.forEach((function(t, n) {

        e.locks[n] = h.Handle.lock(e).cloneFrom(t).create()
    }
)),
this.lock2s.forEach((function(t, n) {

    e.lock2s[n] = h.Handle.lock2(e).cloneFrom(t).create()
}
)),
this.handleForSlide = h.Handle.forSlide(this).cloneFrom(this.handleForSlide).create(),
this.indicatorForSlide = new h.IndicatorForSlide(this).create()
}
,
c.prototype.updatePoly = function() {

    this.locks.forEach((function(e) {

        return e.updatePoly()
    }
)),
this.lock2s.forEach((function(e) {

    return e.updatePoly()
}
)),
this.handleForSlide.updatePoly(),
this.indicatorForSlide.updatePoly()
}
,
c.prototype.translate = function(e) {

    this.locks.forEach((function(t) {

        return t.translate(e)
    }
)),
this.lock2s.forEach((function(t) {

    return t.translate(e)
}
)),
this.handleForSlide.translate(e),
this.indicatorForSlide.translate(e)
}
,
c.prototype.toJSON = function() {

    var e = s.prototype.toJSON.call(this);
    return e.lock = this.locks.map((function(e) {

        return e.toJSON()
    }
)),
e.lock2s = this.lock2s.map((function(e) {

    return e.toJSON()
}
)),
e.handleForSlide = this.handleForSlide.toJSON(),
e.pullupEnabled = this.pullupEnabled,
e
}
,
c.prototype.deserialize = function(e) {

    var t = this;
    return s.prototype.deserialize.call(this, e),
    this.locks = e.lock.map((function(e) {

        var n = h.Handle.lock(t);
        return n.deserialize(e),
        n
    }
)),
this.lock2s = e.lock2s.map((function(e) {

    var n = h.Handle.lock2(t);
    return n.deserialize(e),
    n
}
)),
this.handleType = e.handleForSlide.hardwareShape,
this.handleForSlide.deserialize(e.handleForSlide),
this.pullupEnabled = !!e.pullupEnabled,
this
}
,
c.prototype.draw = function(e) {

    s.prototype.draw.call(this, e),
    this.indicatorForSlide.draw(e)
}
,
c.prototype.fixData = function(e) {

    return void 0   == =  (e = s.prototype.fixData.call(this, e)).lock.hardwareShape  &&  (e.lock.hardwareShape = h.HardwareShape.Lock),
    void 0   == =  e.handleForSlide.hardwareShape  &&  (e.handleForSlide.hardwareShape = h.HardwareShape.HandleForSlide),
    Array.isArray(e.lock)  ||  (e.lock = [e.lock]),
    void 0   == =  e.lock2s  &&  (e.lock2s = []),
    e
}
,
i = c;
function c() {

    var e = null  ! ==   s  &&  s.apply(this, arguments)  ||  this;
    return e.locks = [],
    e.lock2s = [],
    e.handleForSlide = h.Handle.forSlide(e),
    e.indicatorForSlide = new h.IndicatorForSlide(e),
    e.pullupEnabled = !1,
    e
}
t.SlideHardwareManager = i
}
