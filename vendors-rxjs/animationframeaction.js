/**
 * Module: AnimationFrameAction
 * Original ID: 613542
 * Exports: AnimationFrameAction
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
t.AnimationFrameAction = void 0;
var o = n(961409),
a = n(759569),
u = function(e) {

    function t(t, n) {

        var r = e.call(this, t, n)  ||  this;
        return r.scheduler = t,
        r.work = n,
        r
    }
return i(t, e),
t.prototype.requestAsyncId = function(t, n, r) {

    return void 0   == =  r  &&  (r = 0),
    null  ! ==   r  &&  r > 0 ? e.prototype.requestAsyncId.call(this, t, n, r) : (t.actions.push(this), t._scheduled  ||  (t._scheduled = a.animationFrameProvider.requestAnimationFrame((function() {

        return t.flush(void 0)
    }))))
},
t.prototype.recycleAsyncId = function(t, n, r) {

    var i;
    if (void 0   == =  r  &&  (r = 0), null  !=  r ? r > 0 : this.delay > 0) return e.prototype.recycleAsyncId.call(this, t, n, r);
    var o = t.actions;
    null  !=  n  &&  n   == =  t._scheduled  &&  (null   == =  (i = o[o.length - 1])  ||  void 0   == =  i ? void 0 : i.id)  ! ==   n  &&  (a.animationFrameProvider.cancelAnimationFrame(n), t._scheduled = void 0)
},
t
}(o.AsyncAction);
t.AnimationFrameAction = u
}
