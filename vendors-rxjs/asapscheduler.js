/**
 * Module: AsapScheduler
 * Original ID: 119105
 * Exports: AsapScheduler
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return r = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }  ||  function(e, t) {

    for (var n in t) Object.prototype.hasOwnProperty.call(t, n)  &&  (e[n] = t[n])
}, r(e, t)
}, function(e, t) {

if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");

function n() {

    this.constructor = e
}
r(e, t), e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype, new n)
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.AsapScheduler = void 0;
var o = function(e) {

    function t() {

        return null  ! ==   e  &&  e.apply(this, arguments)  ||  this
    }
return i(t, e),
t.prototype.flush = function(e) {

    this._active = !0;
    var t = this._scheduled;
    this._scheduled = void 0;
    var n,
    r = this.actions;
    e = e  ||  r.shift();
    do {

        if (n = e.execute(e.state, e.delay)) break
    } while ((e = r[0])  &&  e.id   == =  t  &&  r.shift());
if (this._active = !1, n) {

    for (;
    (e = r[0])  &&  e.id   == =  t  &&  r.shift();) e.unsubscribe();
    throw n
}
},
t
}(n(843506).AsyncScheduler);
t.AsapScheduler = o
}
