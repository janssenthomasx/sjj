/**
 * Module: module_132582
 * Original ID: 132582
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = function() {

    if ("undefined"  !=  typeof Map) return Map;

    function e(e, t) {

        var n = -1;
        return e.some((function(e, r) {

            return e[0]   == =  t  &&  (n = r, !0)
        })),
    n
}
return function() {

    function t() {

        this.__entries__ = []
    }
return Object.defineProperty(t.prototype, "size", {

    get: function() {

        return this.__entries__.length
    },
enumerable: !0,
configurable: !0
}),
t.prototype.get = function(t) {

    var n = e(this.__entries__, t),
    r = this.__entries__[n];
    return r  &&  r[1]
},
t.prototype.set = function(t, n) {

    var r = e(this.__entries__, t);
    ~r ? this.__entries__[r][1] = n : this.__entries__.push([t, n])
},
t.prototype.delete = function(t) {

    var n = this.__entries__,
    r = e(n, t);
    ~r  &&  n.splice(r, 1)
},
t.prototype.has = function(t) {

    return !!~e(this.__entries__, t)
},
t.prototype.clear = function() {

    this.__entries__.splice(0)
},
t.prototype.forEach = function(e, t) {

    void 0   == =  t  &&  (t = null);
    for (var n = 0, r = this.__entries__; n < r.length; n++) {

        var i = r[n];
        e.call(t, i[1], i[0])
    }
},
t
}()
}(),
i = "undefined"  !=  typeof window  &&  "undefined"  !=  typeof document  &&  window.document   == =  document,
o = void 0  ! ==   n.g  &&  n.g.Math   == =  Math ? n.g : "undefined"  !=  typeof self  &&  self.Math   == =  Math ? self : "undefined"  !=  typeof window  &&  window.Math   == =  Math ? window : Function("return this")(),
a = "function"  ==  typeof requestAnimationFrame ? requestAnimationFrame.bind(o) : function(e) {

    return setTimeout((function() {

        return e(Date.now())
    }), 1e3 / 60)
};
var u = ["top",
    "right",
    "bottom",
    "left",
    "width",
    "height",
    "size",
    "weight"],
s = "undefined"  !=  typeof MutationObserver,
l = function() {

    function e() {

        this.connected_ = !1,
        this.mutationEventsAdded_ = !1,
        this.mutationsObserver_ = null,
        this.observers_ = [],
        this.onTransitionEnd_ = this.onTransitionEnd_.bind(this),
        this.refresh = function(e, t) {

            var n = !1,
            r = !1,
            i = 0;

            function o() {

                n  &&  (n = !1, e()),
                r  &&  s()
            }

        function u() {

            a(o)
        }

    function s() {

        var e = Date.now();
        if (n) {

            if (e - i < 2) return;
            r = !0
        } else n = !0,
    r = !1,
    setTimeout(u, t);
    i = e
}
return s
}(this.refresh.bind(this), 20)
}
return e.prototype.addObserver = function(e) {

    ~this.observers_.indexOf(e)  ||  this.observers_.push(e),
    this.connected_  ||  this.connect_()
},
e.prototype.removeObserver = function(e) {

    var t = this.observers_,
    n = t.indexOf(e);
    ~n  &&  t.splice(n, 1),
    !t.length  &&  this.connected_  &&  this.disconnect_()
},
e.prototype.refresh = function() {

    this.updateObservers_()  &&  this.refresh()
},
e.prototype.updateObservers_ = function() {

    var e = this.observers_.filter((function(e) {

        return e.gatherActive(), e.hasActive()
    }));
return e.forEach((function(e) {

    return e.broadcastActive()
})),
e.length > 0
},
e.prototype.connect_ = function() {

    i  &&  !this.connected_  &&  (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), s ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {

        attributes: !0,
        childList: !0,
        characterData: !0,
        subtree: !0
    })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
},
e.prototype.disconnect_ = function() {

    i  &&  this.connected_  &&  (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_  &&  this.mutationsObserver_.disconnect(), this.mutationEventsAdded_  &&  document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1)
},
e.prototype.onTransitionEnd_ = function(e) {

    var t = e.propertyName,
    n = void 0   == =  t ? "" : t;
    u.some((function(e) {

        return !!~n.indexOf(e)
    }))  &&  this.refresh()
},
e.getInstance = function() {

    return this.instance_  ||  (this.instance_ = new e),
    this.instance_
},
e.instance_ = null,
e
}(),
c = function(e, t) {

    for (var n = 0, r = Object.keys(t); n < r.length; n++) {

        var i = r[n];
        Object.defineProperty(e, i, {

            value: t[i],
            enumerable: !1,
            writable: !1,
            configurable: !0
        })
}
return e
},
f = function(e) {

    return e  &&  e.ownerDocument  &&  e.ownerDocument.defaultView  ||  o
},
d = b(0, 0, 0, 0);

function p(e) {

    return parseFloat(e)  ||  0
}

function h(e) {

    for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
    return t.reduce((function(t, n) {

        return t + p(e["border-" + n + "-width"])
    }), 0)
}

function v(e) {

    var t = e.clientWidth,
    n = e.clientHeight;
    if (!t  &&  !n) return d;
    var r = f(e).getComputedStyle(e),
    i = function(e) {

        for (var t = {
        }, n = 0, r = ["top", "right", "bottom", "left"]; n < r.length; n++) {

        var i = r[n],
        o = e["padding-" + i];
        t[i] = p(o)
    }
return t
}(r),
o = i.left + i.right,
a = i.top + i.bottom,
u = p(r.width),
s = p(r.height);
if ("border-box"   == =  r.boxSizing  &&  (Math.round(u + o)  ! ==   t  &&  (u  -=  h(r, "left", "right") + o), Math.round(s + a)  ! ==   n  &&  (s  -=  h(r, "top", "bottom") + a)), ! function(e) {

    return e   == =  f(e).document.documentElement
}(e)) {

var l = Math.round(u + o) - t,
c = Math.round(s + a) - n;
1  ! ==   Math.abs(l)  &&  (u  -=  l),
1  ! ==   Math.abs(c)  &&  (s  -=  c)
}
return b(i.left, i.top, u, s)
}
var m = "undefined"  !=  typeof SVGGraphicsElement ? function(e) {

    return e instanceof f(e).SVGGraphicsElement
} : function(e) {

return e instanceof f(e).SVGElement  &&  "function"  ==  typeof e.getBBox
};

function g(e) {

    return i ? m(e) ? function(e) {

        var t = e.getBBox();
        return b(0, 0, t.width, t.height)
    }(e) : v(e) : d
}

function b(e, t, n, r) {

    return {

        x: e,
        y: t,
        width: n,
        height: r
    }
}
var y = function() {

    function e(e) {

        this.broadcastWidth = 0,
        this.broadcastHeight = 0,
        this.contentRect_ = b(0, 0, 0, 0),
        this.target = e
    }
return e.prototype.isActive = function() {

    var e = g(this.target);
    return this.contentRect_ = e,
    e.width  ! ==   this.broadcastWidth  ||  e.height  ! ==   this.broadcastHeight
},
e.prototype.broadcastRect = function() {

    var e = this.contentRect_;
    return this.broadcastWidth = e.width,
    this.broadcastHeight = e.height,
    e
},
e
}(),
A = function(e, t) {

    var n,
    r,
    i,
    o,
    a,
    u,
    s,
    l = (r = (n = t).x, i = n.y, o = n.width, a = n.height, u = "undefined"  !=  typeof DOMRectReadOnly ? DOMRectReadOnly : Object, s = Object.create(u.prototype), c(s, {

        x: r,
        y: i,
        width: o,
        height: a,
        top: i,
        right: r + o,
        bottom: a + i,
        left: r
    }), s);
c(this, {

    target: e,
    contentRect: l
})
},
_ = function() {

    function e(e, t, n) {

        if (this.activeObservations_ = [], this.observations_ = new r, "function"  !=  typeof e) throw new TypeError("The callback provided as parameter 1 is not a function.");
        this.callback_ = e,
        this.controller_ = t,
        this.callbackCtx_ = n
    }
return e.prototype.observe = function(e) {

    if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
    if ("undefined"  !=  typeof Element  &&  Element instanceof Object) {

        if (!(e instanceof f(e).Element)) throw new TypeError('parameter 1 is not of type "Element".');
        var t = this.observations_;
        t.has(e)  ||  (t.set(e, new y(e)), this.controller_.addObserver(this), this.controller_.refresh())
    }
},
e.prototype.unobserve = function(e) {

    if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
    if ("undefined"  !=  typeof Element  &&  Element instanceof Object) {

        if (!(e instanceof f(e).Element)) throw new TypeError('parameter 1 is not of type "Element".');
        var t = this.observations_;
        t.has(e)  &&  (t.delete(e), t.size  ||  this.controller_.removeObserver(this))
    }
},
e.prototype.disconnect = function() {

    this.clearActive(),
    this.observations_.clear(),
    this.controller_.removeObserver(this)
},
e.prototype.gatherActive = function() {

    var e = this;
    this.clearActive(),
    this.observations_.forEach((function(t) {

        t.isActive()  &&  e.activeObservations_.push(t)
    }))
},
e.prototype.broadcastActive = function() {

    if (this.hasActive()) {

        var e = this.callbackCtx_,
        t = this.activeObservations_.map((function(e) {

            return new A(e.target, e.broadcastRect())
        }));
    this.callback_.call(e, t, e),
    this.clearActive()
}
},
e.prototype.clearActive = function() {

    this.activeObservations_.splice(0)
},
e.prototype.hasActive = function() {

    return this.activeObservations_.length > 0
},
e
}(),
w = "undefined"  !=  typeof WeakMap ? new WeakMap : new r,
x = function e(t) {

    if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function.");
    if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
    var n = l.getInstance(),
    r = new _(t, n, this);
    w.set(this, r)
};
["observe",
    "unobserve",
    "disconnect"].forEach((function(e) {

    x.prototype[e] = function() {

        var t;
        return (t = w.get(this))[e].apply(t, arguments)
    }
}));
var E = void 0  ! ==   o.ResizeObserver ? o.ResizeObserver : x;
t.default = E
}
