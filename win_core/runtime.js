/**
 * Module: Runtime
 * Original ID: 123
 * Exports: Runtime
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
t.Runtime = void 0;
var o;
o = n(110).View,
i(a, o),
a.prototype.setCanvasScale = function(e, t, n, r) {

    void 0   == =  n  &&  (n = 0),
    void 0   == =  r  &&  (r = 0);
    var i = this.canvas;
    i.scale({

        x: e = void 0   == =  e ? 1 : e,
        y: t = void 0   == =  t ? 1 : t
    }),
i.position({

    x: n,
    y: r
}),
i.batchDraw()
}
,
i = a;
function a() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.Runtime = i;
var s = n(60);
Object.defineProperty(t, "ToolType", {

    enumerable: !0,
    get: function() {

        return s.ToolType
    }
});
var l = n(7);
Object.defineProperty(t, "EventType", {

    enumerable: !0,
    get: function() {

        return l.EventType
    }
});
var h = n(114);
Object.defineProperty(t, "ShortkeyHelper", {

    enumerable: !0,
    get: function() {

        return h.ShortkeyHelper
    }
})
}
