/**
 * Module: module_795858
 * Original ID: 795858
 */

(e, t) => {

    "use strict";
    /*!
    * perfect-scrollbar v1.5.6
    * Copyright 2024 Hyunje Jun,
    MDBootstrap and Contributors
    * Licensed under MIT
    */
    function n(e) {

        return getComputedStyle(e)
    }

function r(e, t) {

    for (var n in t) {

        var r = t[n];
        "number"  ==  typeof r  &&  (r  +=  "px"),
        e.style[n] = r
    }
return e
}

function a(e) {

    var t = document.createElement("div");
    return t.className = e,
    t
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.default = void 0;
var i = "undefined"  !=  typeof Element  &&  (Element.prototype.matches  ||  Element.prototype.webkitMatchesSelector  ||  Element.prototype.mozMatchesSelector  ||  Element.prototype.msMatchesSelector);

function s(e, t) {

    if (!i) throw new Error("No element matching method supported");
    return i.call(e, t)
}

function o(e) {

    e.remove ? e.remove() : e.parentNode  &&  e.parentNode.removeChild(e)
}

function d(e, t) {

    return Array.prototype.filter.call(e.children, (function(e) {

        return s(e, t)
    }))
}
var l = {

    main: "ps",
    rtl: "ps__rtl",
    element: {

        thumb: function(e) {

            return "ps__thumb-" + e
        },
    rail: function(e) {

        return "ps__rail-" + e
    },
consuming: "ps__child--consume"
},
state: {

    focus: "ps--focus",
    clicking: "ps--clicking",
    active: function(e) {

        return "ps--active-" + e
    },
scrolling: function(e) {

    return "ps--scrolling-" + e
}
}
},
u = {

    x: null,
    y: null
};

function _(e, t) {

    var n = e.element.classList,
    r = l.state.scrolling(t);
    n.contains(r) ? clearTimeout(u[t]) : n.add(r)
}

function c(e, t) {

    u[t] = setTimeout((function() {

        return e.isAlive  &&  e.element.classList.remove(l.state.scrolling(t))
    }), e.settings.scrollingThreshold)
}
// Class: m
var m = function(e) {

    this.element = e,
    this.handlers = {
    }
},
h = {

    isEmpty: {

        configurable: !0
    }
};
m.prototype.bind = function(e, t) {

    void 0   == =  this.handlers[e]  &&  (this.handlers[e] = []),
    this.handlers[e].push(t),
    this.element.addEventListener(e, t, !1)
},
m.prototype.unbind = function(e, t) {

    var n = this;
    this.handlers[e] = this.handlers[e].filter((function(r) {

        return !(!t  ||  r   == =  t)  ||  (n.element.removeEventListener(e, r, !1), !1)
    }))
},
m.prototype.unbindAll = function() {

    for (var e in this.handlers) this.unbind(e)
},
h.isEmpty.get = function() {

    var e = this;
    return Object.keys(this.handlers).every((function(t) {

        return 0   == =  e.handlers[t].length
    }))
},
Object.defineProperties(m.prototype, h);
// Class: f
var f = function() {

    this.eventElements = []
};

function p(e) {

    if ("function"  ==  typeof window.CustomEvent) return new CustomEvent(e);
    var t = document.createEvent("CustomEvent");
    return t.initCustomEvent(e, !1, !1, void 0),
    t
}

function y(e, t, n, r, a) {

    var i;
    if (void 0   == =  r  &&  (r = !0), void 0   == =  a  &&  (a = !1), "top"   == =  t) i = ["contentHeight",
        "containerHeight",
        "scrollTop",
        "y",
        "up",
        "down"];
    else {

        if ("left"  ! ==   t) throw new Error("A proper axis should be provided");
        i = ["contentWidth",
            "containerWidth",
            "scrollLeft",
            "x",
            "left",
            "right"]
    }! function(e, t, n, r, a) {

    var i = n[0],
    s = n[1],
    o = n[2],
    d = n[3],
    l = n[4],
    u = n[5];
    void 0   == =  r  &&  (r = !0);
    void 0   == =  a  &&  (a = !1);
    var m = e.element;
    e.reach[d] = null,
    m[o] < 1  &&  (e.reach[d] = "start");
    m[o] > e[i] - e[s] - 1  &&  (e.reach[d] = "end");
    t  &&  (m.dispatchEvent(p("ps-scroll-" + d)), t < 0 ? m.dispatchEvent(p("ps-scroll-" + l)) : t > 0  &&  m.dispatchEvent(p("ps-scroll-" + u)), r  &&  function(e, t) {

        _(e, t), c(e, t)
    }(e, d));
e.reach[d]  &&  (t  ||  a)  &&  m.dispatchEvent(p("ps-" + d + "-reach-" + e.reach[d]))
}(e, n, i, r, a)
}

function M(e) {

    return parseInt(e, 10)  ||  0
}
f.prototype.eventElement = function(e) {

    var t = this.eventElements.filter((function(t) {

        return t.element   == =  e
    }))[0];
return t  ||  (t = new m(e), this.eventElements.push(t)),
t
},
f.prototype.bind = function(e, t, n) {

    this.eventElement(e).bind(t, n)
},
f.prototype.unbind = function(e, t, n) {

    var r = this.eventElement(e);
    r.unbind(t, n),
    r.isEmpty  &&  this.eventElements.splice(this.eventElements.indexOf(r), 1)
},
f.prototype.unbindAll = function() {

    this.eventElements.forEach((function(e) {

        return e.unbindAll()
    })),
this.eventElements = []
},
f.prototype.once = function(e, t, n) {

    var r = this.eventElement(e),
    a = function(e) {

        r.unbind(t, a),
        n(e)
    };
r.bind(t, a)
};
var L = {

    isWebKit: "undefined"  !=  typeof document  &&  "WebkitAppearance" in document.documentElement.style,
    supportsTouch: "undefined"  !=  typeof window  &&  ("ontouchstart" in window  ||  "maxTouchPoints" in window.navigator  &&  window.navigator.maxTouchPoints > 0  ||  window.DocumentTouch  &&  document instanceof window.DocumentTouch),
    supportsIePointer: "undefined"  !=  typeof navigator  &&  navigator.msMaxTouchPoints,
    isChrome: "undefined"  !=  typeof navigator  &&  /Chrome/i.test(navigator  &&  navigator.userAgent)
};

function g(e) {

    var t = e.element,
    n = Math.floor(t.scrollTop),
    a = t.getBoundingClientRect();
    e.containerWidth = Math.floor(a.width),
    e.containerHeight = Math.floor(a.height),
    e.contentWidth = t.scrollWidth,
    e.contentHeight = t.scrollHeight,
    t.contains(e.scrollbarXRail)  ||  (d(t, l.element.rail("x")).forEach((function(e) {

        return o(e)
    })), t.appendChild(e.scrollbarXRail)),
t.contains(e.scrollbarYRail)  ||  (d(t, l.element.rail("y")).forEach((function(e) {

    return o(e)
})), t.appendChild(e.scrollbarYRail)),
!e.settings.suppressScrollX  &&  e.containerWidth + e.settings.scrollXMarginOffset < e.contentWidth ? (e.scrollbarXActive = !0, e.railXWidth = e.containerWidth - e.railXMarginWidth, e.railXRatio = e.containerWidth / e.railXWidth, e.scrollbarXWidth = Y(e, M(e.railXWidth * e.containerWidth / e.contentWidth)), e.scrollbarXLeft = M((e.negativeScrollAdjustment + t.scrollLeft) * (e.railXWidth - e.scrollbarXWidth) / (e.contentWidth - e.containerWidth))) : e.scrollbarXActive = !1,
!e.settings.suppressScrollY  &&  e.containerHeight + e.settings.scrollYMarginOffset < e.contentHeight ? (e.scrollbarYActive = !0, e.railYHeight = e.containerHeight - e.railYMarginHeight, e.railYRatio = e.containerHeight / e.railYHeight, e.scrollbarYHeight = Y(e, M(e.railYHeight * e.containerHeight / e.contentHeight)), e.scrollbarYTop = M(n * (e.railYHeight - e.scrollbarYHeight) / (e.contentHeight - e.containerHeight))) : e.scrollbarYActive = !1,
e.scrollbarXLeft  >=  e.railXWidth - e.scrollbarXWidth  &&  (e.scrollbarXLeft = e.railXWidth - e.scrollbarXWidth),
e.scrollbarYTop  >=  e.railYHeight - e.scrollbarYHeight  &&  (e.scrollbarYTop = e.railYHeight - e.scrollbarYHeight),
function(e, t) {

    var n = {

        width: t.railXWidth
    },
a = Math.floor(e.scrollTop);
t.isRtl ? n.left = t.negativeScrollAdjustment + e.scrollLeft + t.containerWidth - t.contentWidth : n.left = e.scrollLeft;
t.isScrollbarXUsingBottom ? n.bottom = t.scrollbarXBottom - a : n.top = t.scrollbarXTop + a;
r(t.scrollbarXRail, n);
var i = {

    top: a,
    height: t.railYHeight
};
t.isScrollbarYUsingRight ? t.isRtl ? i.right = t.contentWidth - (t.negativeScrollAdjustment + e.scrollLeft) - t.scrollbarYRight - t.scrollbarYOuterWidth - 9 : i.right = t.scrollbarYRight - e.scrollLeft : t.isRtl ? i.left = t.negativeScrollAdjustment + e.scrollLeft + 2 * t.containerWidth - t.contentWidth - t.scrollbarYLeft - t.scrollbarYOuterWidth : i.left = t.scrollbarYLeft + e.scrollLeft;
r(t.scrollbarYRail, i),
r(t.scrollbarX, {

    left: t.scrollbarXLeft,
    width: t.scrollbarXWidth - t.railBorderXWidth
}),
r(t.scrollbarY, {

    top: t.scrollbarYTop,
    height: t.scrollbarYHeight - t.railBorderYWidth
})
}(t, e),
e.scrollbarXActive ? t.classList.add(l.state.active("x")) : (t.classList.remove(l.state.active("x")), e.scrollbarXWidth = 0, e.scrollbarXLeft = 0, t.scrollLeft = !0   == =  e.isRtl ? e.contentWidth : 0),
e.scrollbarYActive ? t.classList.add(l.state.active("y")) : (t.classList.remove(l.state.active("y")), e.scrollbarYHeight = 0, e.scrollbarYTop = 0, t.scrollTop = 0)
}

function Y(e, t) {

    return e.settings.minScrollbarLength  &&  (t = Math.max(t, e.settings.minScrollbarLength)),
    e.settings.maxScrollbarLength  &&  (t = Math.min(t, e.settings.maxScrollbarLength)),
    t
}
var v = null;

function b(e, t) {

    var n = t[0],
    r = t[1],
    a = t[2],
    i = t[3],
    s = t[4],
    o = t[5],
    d = t[6],
    u = t[7],
    m = t[8],
    h = e.element,
    f = null,
    p = null,
    y = null;

    function M(t) {

        t.touches  &&  t.touches[0]  &&  (t[a] = t.touches[0]["page" + u.toUpperCase()]),
        v   == =  s  &&  (h[d] = f + y * (t[a] - p), _(e, u), g(e), t.stopPropagation(), t.preventDefault())
    }

function L() {

    c(e, u),
    e[m].classList.remove(l.state.clicking),
    document.removeEventListener("mousemove", M),
    document.removeEventListener("mouseup", L),
    document.removeEventListener("touchmove", M),
    document.removeEventListener("touchend", L),
    v = null
}

function Y(t) {

    null   == =  v  &&  (v = s, f = h[d], t.touches  &&  (t[a] = t.touches[0]["page" + u.toUpperCase()]), p = t[a], y = (e[r] - e[n]) / (e[i] - e[o]), t.touches ? (document.addEventListener("touchmove", M, {

        passive: !1
    }), document.addEventListener("touchend", L)) : (document.addEventListener("mousemove", M), document.addEventListener("mouseup", L)), e[m].classList.add(l.state.clicking)),
t.stopPropagation(),
t.cancelable  &&  t.preventDefault()
}
e[s].addEventListener("mousedown", Y),
e[s].addEventListener("touchstart", Y)
}
var w = {

    "click-rail": function(e) {

        e.event.bind(e.scrollbarY, "mousedown", (function(e) {

            return e.stopPropagation()
        })),
    e.event.bind(e.scrollbarYRail, "mousedown", (function(t) {

        var n = t.pageY - window.pageYOffset - e.scrollbarYRail.getBoundingClientRect().top > e.scrollbarYTop ? 1 : -1;
        e.element.scrollTop  +=  n * e.containerHeight, g(e), t.stopPropagation()
    })),
e.event.bind(e.scrollbarX, "mousedown", (function(e) {

    return e.stopPropagation()
})),
e.event.bind(e.scrollbarXRail, "mousedown", (function(t) {

    var n = t.pageX - window.pageXOffset - e.scrollbarXRail.getBoundingClientRect().left > e.scrollbarXLeft ? 1 : -1;
    e.element.scrollLeft  +=  n * e.containerWidth, g(e), t.stopPropagation()
}))
},
"drag-thumb": function(e) {

    b(e, ["containerHeight", "contentHeight", "pageY", "railYHeight", "scrollbarY", "scrollbarYHeight", "scrollTop", "y", "scrollbarYRail"]),
    b(e, ["containerWidth", "contentWidth", "pageX", "railXWidth", "scrollbarX", "scrollbarXWidth", "scrollLeft", "x", "scrollbarXRail"])
},
keyboard: function(e) {

    var t = e.element;
    e.event.bind(e.ownerDocument, "keydown", (function(n) {

        if (!(n.isDefaultPrevented  &&  n.isDefaultPrevented()  ||  n.defaultPrevented)  &&  (s(t, ":hover")  ||  s(e.scrollbarX, ":focus")  ||  s(e.scrollbarY, ":focus"))) {

            var r, a = document.activeElement ? document.activeElement : e.ownerDocument.activeElement;
            if (a) {

                if ("IFRAME"   == =  a.tagName) a = a.contentDocument.activeElement;
                else
                for (; a.shadowRoot;) a = a.shadowRoot.activeElement;
                if (s(r = a, "input, [contenteditable]")  ||  s(r, "select, [contenteditable]")  ||  s(r, "textarea, [contenteditable]")  ||  s(r, "button, [contenteditable]")) return
            }
        var i = 0,
        o = 0;
        switch (n.which) {

            case 37:
            i = n.metaKey ? -e.contentWidth : n.altKey ? -e.containerWidth : -30;
            break;
            case 38:
            o = n.metaKey ? e.contentHeight : n.altKey ? e.containerHeight : 30;
            break;
            case 39:
            i = n.metaKey ? e.contentWidth : n.altKey ? e.containerWidth : 30;
            break;
            case 40:
            o = n.metaKey ? -e.contentHeight : n.altKey ? -e.containerHeight : -30;
            break;
            case 32:
            o = n.shiftKey ? e.containerHeight : -e.containerHeight;
            break;
            case 33:
            o = e.containerHeight;
            break;
            case 34:
            o = -e.containerHeight;
            break;
            case 36:
            o = e.contentHeight;
            break;
            case 35:
            o = -e.contentHeight;
            break;
            default:
            return
        }
    e.settings.suppressScrollX  &&  0  ! ==   i  ||  e.settings.suppressScrollY  &&  0  ! ==   o  ||  (t.scrollTop  -=  o, t.scrollLeft  +=  i, g(e), function(n, r) {

        var a = Math.floor(t.scrollTop);
        if (0   == =  n) {

            if (!e.scrollbarYActive) return !1;
            if (0   == =  a  &&  r > 0  ||  a  >=  e.contentHeight - e.containerHeight  &&  r < 0) return !e.settings.wheelPropagation
        }
    var i = t.scrollLeft;
    if (0   == =  r) {

        if (!e.scrollbarXActive) return !1;
        if (0   == =  i  &&  n < 0  ||  i  >=  e.contentWidth - e.containerWidth  &&  n > 0) return !e.settings.wheelPropagation
    }
return !0
}(i, o)  &&  n.preventDefault())
}
}))
},
wheel: function(e) {

    var t = e.element;

    function r(r) {

        var a = function(e) {

            var t = e.deltaX,
            n = -1 * e.deltaY;
            return void 0  ! ==   t  &&  void 0  ! ==   n  ||  (t = -1 * e.wheelDeltaX / 6, n = e.wheelDeltaY / 6),
            e.deltaMode  &&  1   == =  e.deltaMode  &&  (t  *=  10, n  *=  10),
            t  !=  t  &&  n  !=  n  &&  (t = 0, n = e.wheelDelta),
            e.shiftKey ? [-n,
                -t] : [t,
                n]
        }(r),
    i = a[0],
    s = a[1];
    if (! function(e, r, a) {

        if (!L.isWebKit  &&  t.querySelector("select:focus")) return !0;
        if (!t.contains(e)) return !1;
        for (var i = e; i  &&  i  ! ==   t;) {

            if (i.classList.contains(l.element.consuming)) return !0;
            var s = n(i);
            if (a  &&  s.overflowY.match(/(scroll|auto)/)) {

                var o = i.scrollHeight - i.clientHeight;
                if (o > 0  &&  (i.scrollTop > 0  &&  a < 0  ||  i.scrollTop < o  &&  a > 0)) return !0
            }
        if (r  &&  s.overflowX.match(/(scroll|auto)/)) {

            var d = i.scrollWidth - i.clientWidth;
            if (d > 0  &&  (i.scrollLeft > 0  &&  r < 0  ||  i.scrollLeft < d  &&  r > 0)) return !0
        }
    i = i.parentNode
}
return !1
}(r.target, i, s)) {

var o = !1;
e.settings.useBothWheelAxes ? e.scrollbarYActive  &&  !e.scrollbarXActive ? (s ? t.scrollTop  -=  s * e.settings.wheelSpeed : t.scrollTop  +=  i * e.settings.wheelSpeed, o = !0) : e.scrollbarXActive  &&  !e.scrollbarYActive  &&  (i ? t.scrollLeft  +=  i * e.settings.wheelSpeed : t.scrollLeft  -=  s * e.settings.wheelSpeed, o = !0) : (t.scrollTop  -=  s * e.settings.wheelSpeed, t.scrollLeft  +=  i * e.settings.wheelSpeed),
g(e),
o = o  ||  function(n, r) {

    var a = Math.floor(t.scrollTop),
    i = 0   == =  t.scrollTop,
    s = a + t.offsetHeight   == =  t.scrollHeight,
    o = 0   == =  t.scrollLeft,
    d = t.scrollLeft + t.offsetWidth   == =  t.scrollWidth;
    return !(Math.abs(r) > Math.abs(n) ? i  ||  s : o  ||  d)  ||  !e.settings.wheelPropagation
}(i, s),
o  &&  !r.ctrlKey  &&  (r.stopPropagation(), r.preventDefault())
}
}
void 0  ! ==   window.onwheel ? e.event.bind(t, "wheel", r) : void 0  ! ==   window.onmousewheel  &&  e.event.bind(t, "mousewheel", r)
},
touch: function(e) {

    if (L.supportsTouch  ||  L.supportsIePointer) {

        var t = e.element,
        r = {

            startOffset: {
            },
        startTime: 0,
        speed: {
        },
    easingLoop: null
};
L.supportsTouch ? (e.event.bind(t, "touchstart", o), e.event.bind(t, "touchmove", d), e.event.bind(t, "touchend", u)) : L.supportsIePointer  &&  (window.PointerEvent ? (e.event.bind(t, "pointerdown", o), e.event.bind(t, "pointermove", d), e.event.bind(t, "pointerup", u)) : window.MSPointerEvent  &&  (e.event.bind(t, "MSPointerDown", o), e.event.bind(t, "MSPointerMove", d), e.event.bind(t, "MSPointerUp", u)))
}

function a(n, r) {

    t.scrollTop  -=  r,
    t.scrollLeft  -=  n,
    g(e)
}

function i(e) {

    return e.targetTouches ? e.targetTouches[0] : e
}

function s(t) {

    return t.target  ! ==   e.scrollbarX  &&  t.target  ! ==   e.scrollbarY  &&  ((!t.pointerType  ||  "pen"  ! ==   t.pointerType  ||  0  ! ==   t.buttons)  &&  (!(!t.targetTouches  ||  1  ! ==   t.targetTouches.length)  ||  !(!t.pointerType  ||  "mouse"   == =  t.pointerType  ||  t.pointerType   == =  t.MSPOINTER_TYPE_MOUSE)))
}

function o(e) {

    if (s(e)) {

        var t = i(e);
        r.startOffset.pageX = t.pageX,
        r.startOffset.pageY = t.pageY,
        r.startTime = (new Date).getTime(),
        null  ! ==   r.easingLoop  &&  clearInterval(r.easingLoop)
    }
}

function d(o) {

    if (s(o)) {

        var d = i(o),
        u = {

            pageX: d.pageX,
            pageY: d.pageY
        },
    _ = u.pageX - r.startOffset.pageX,
    c = u.pageY - r.startOffset.pageY;
    if (function(e, r, a) {

        if (!t.contains(e)) return !1;
        for (var i = e; i  &&  i  ! ==   t;) {

            if (i.classList.contains(l.element.consuming)) return !0;
            var s = n(i);
            if (a  &&  s.overflowY.match(/(scroll|auto)/)) {

                var o = i.scrollHeight - i.clientHeight;
                if (o > 0  &&  (i.scrollTop > 0  &&  a < 0  ||  i.scrollTop < o  &&  a > 0)) return !0
            }
        if (r  &&  s.overflowX.match(/(scroll|auto)/)) {

            var d = i.scrollWidth - i.clientWidth;
            if (d > 0  &&  (i.scrollLeft > 0  &&  r < 0  ||  i.scrollLeft < d  &&  r > 0)) return !0
        }
    i = i.parentNode
}
return !1
}(o.target, _, c)) return;
a(_, c),
r.startOffset = u;
var m = (new Date).getTime(),
h = m - r.startTime;
h > 0  &&  (r.speed.x = _ / h, r.speed.y = c / h, r.startTime = m),
function(n, r) {

    var a = Math.floor(t.scrollTop),
    i = t.scrollLeft,
    s = Math.abs(n),
    o = Math.abs(r);
    if (o > s) {

        if (r < 0  &&  a   == =  e.contentHeight - e.containerHeight  ||  r > 0  &&  0   == =  a) return 0   == =  window.scrollY  &&  r > 0  &&  L.isChrome
    } else if (s > o  &&  (n < 0  &&  i   == =  e.contentWidth - e.containerWidth  ||  n > 0  &&  0   == =  i)) return !0;
return !0
}(_, c)  &&  o.cancelable  &&  o.preventDefault()
}
}

function u() {

    e.settings.swipeEasing  &&  (clearInterval(r.easingLoop), r.easingLoop = setInterval((function() {

        e.isInitialized ? clearInterval(r.easingLoop) : r.speed.x  ||  r.speed.y ? Math.abs(r.speed.x) < .01  &&  Math.abs(r.speed.y) < .01 ? clearInterval(r.easingLoop) : (a(30 * r.speed.x, 30 * r.speed.y), r.speed.x  *=  .8, r.speed.y  *=  .8) : clearInterval(r.easingLoop)
    }), 10))
}
}
},
k = function(e, t) {

    var i = this;
    if (void 0   == =  t  &&  (t = {
    }), "string"  ==  typeof e  &&  (e = document.querySelector(e)), !e  ||  !e.nodeName) throw new Error("no element is specified to initialize PerfectScrollbar");
for (var s in this.element = e, e.classList.add(l.main), this.settings = {

    handlers: ["click-rail", "drag-thumb", "keyboard", "wheel", "touch"],
    maxScrollbarLength: null,
    minScrollbarLength: null,
    scrollingThreshold: 1e3,
    scrollXMarginOffset: 0,
    scrollYMarginOffset: 0,
    suppressScrollX: !1,
    suppressScrollY: !1,
    swipeEasing: !0,
    useBothWheelAxes: !1,
    wheelPropagation: !0,
    wheelSpeed: 1
}, t) this.settings[s] = t[s];
this.containerWidth = null,
this.containerHeight = null,
this.contentWidth = null,
this.contentHeight = null;
var o,
d,
u = function() {

    return e.classList.add(l.state.focus)
},
_ = function() {

    return e.classList.remove(l.state.focus)
};
this.isRtl = "rtl"   == =  n(e).direction,
!0   == =  this.isRtl  &&  e.classList.add(l.rtl),
this.isNegativeScroll = (d = e.scrollLeft, e.scrollLeft = -1, o = e.scrollLeft < 0, e.scrollLeft = d, o),
this.negativeScrollAdjustment = this.isNegativeScroll ? e.scrollWidth - e.clientWidth : 0,
this.event = new f,
this.ownerDocument = e.ownerDocument  ||  document,
this.scrollbarXRail = a(l.element.rail("x")),
e.appendChild(this.scrollbarXRail),
this.scrollbarX = a(l.element.thumb("x")),
this.scrollbarXRail.appendChild(this.scrollbarX),
this.scrollbarX.setAttribute("tabindex", 0),
this.event.bind(this.scrollbarX, "focus", u),
this.event.bind(this.scrollbarX, "blur", _),
this.scrollbarXActive = null,
this.scrollbarXWidth = null,
this.scrollbarXLeft = null;
var c = n(this.scrollbarXRail);
this.scrollbarXBottom = parseInt(c.bottom, 10),
isNaN(this.scrollbarXBottom) ? (this.isScrollbarXUsingBottom = !1, this.scrollbarXTop = M(c.top)) : this.isScrollbarXUsingBottom = !0,
this.railBorderXWidth = M(c.borderLeftWidth) + M(c.borderRightWidth),
r(this.scrollbarXRail, {

    display: "block"
}),
this.railXMarginWidth = M(c.marginLeft) + M(c.marginRight),
r(this.scrollbarXRail, {

    display: ""
}),
this.railXWidth = null,
this.railXRatio = null,
this.scrollbarYRail = a(l.element.rail("y")),
e.appendChild(this.scrollbarYRail),
this.scrollbarY = a(l.element.thumb("y")),
this.scrollbarYRail.appendChild(this.scrollbarY),
this.scrollbarY.setAttribute("tabindex", 0),
this.event.bind(this.scrollbarY, "focus", u),
this.event.bind(this.scrollbarY, "blur", _),
this.scrollbarYActive = null,
this.scrollbarYHeight = null,
this.scrollbarYTop = null;
var m = n(this.scrollbarYRail);
this.scrollbarYRight = parseInt(m.right, 10),
isNaN(this.scrollbarYRight) ? (this.isScrollbarYUsingRight = !1, this.scrollbarYLeft = M(m.left)) : this.isScrollbarYUsingRight = !0,
this.scrollbarYOuterWidth = this.isRtl ? function(e) {

    var t = n(e);
    return M(t.width) + M(t.paddingLeft) + M(t.paddingRight) + M(t.borderLeftWidth) + M(t.borderRightWidth)
}(this.scrollbarY) : null,
this.railBorderYWidth = M(m.borderTopWidth) + M(m.borderBottomWidth),
r(this.scrollbarYRail, {

    display: "block"
}),
this.railYMarginHeight = M(m.marginTop) + M(m.marginBottom),
r(this.scrollbarYRail, {

    display: ""
}),
this.railYHeight = null,
this.railYRatio = null,
this.reach = {

    x: e.scrollLeft  <=  0 ? "start" : e.scrollLeft  >=  this.contentWidth - this.containerWidth ? "end" : null,
    y: e.scrollTop  <=  0 ? "start" : e.scrollTop  >=  this.contentHeight - this.containerHeight ? "end" : null
},
this.isAlive = !0,
this.settings.handlers.forEach((function(e) {

    return w[e](i)
})),
this.lastScrollTop = Math.floor(e.scrollTop),
this.lastScrollLeft = e.scrollLeft,
this.event.bind(this.element, "scroll", (function(e) {

    return i.onScroll(e)
})),
g(this)
};
k.prototype.update = function() {

    this.isAlive  &&  (this.negativeScrollAdjustment = this.isNegativeScroll ? this.element.scrollWidth - this.element.clientWidth : 0, r(this.scrollbarXRail, {

        display: "block"
    }), r(this.scrollbarYRail, {

    display: "block"
}), this.railXMarginWidth = M(n(this.scrollbarXRail).marginLeft) + M(n(this.scrollbarXRail).marginRight), this.railYMarginHeight = M(n(this.scrollbarYRail).marginTop) + M(n(this.scrollbarYRail).marginBottom), r(this.scrollbarXRail, {

display: "none"
}), r(this.scrollbarYRail, {

display: "none"
}), g(this), y(this, "top", 0, !1, !0), y(this, "left", 0, !1, !0), r(this.scrollbarXRail, {

display: ""
}), r(this.scrollbarYRail, {

display: ""
}))
},
k.prototype.onScroll = function(e) {

    this.isAlive  &&  (g(this), y(this, "top", this.element.scrollTop - this.lastScrollTop), y(this, "left", this.element.scrollLeft - this.lastScrollLeft), this.lastScrollTop = Math.floor(this.element.scrollTop), this.lastScrollLeft = this.element.scrollLeft)
},
k.prototype.destroy = function() {

    this.isAlive  &&  (this.event.unbindAll(), o(this.scrollbarX), o(this.scrollbarY), o(this.scrollbarXRail), o(this.scrollbarYRail), this.removePsClasses(), this.element = null, this.scrollbarX = null, this.scrollbarY = null, this.scrollbarXRail = null, this.scrollbarYRail = null, this.isAlive = !1)
},
k.prototype.removePsClasses = function() {

    this.element.className = this.element.className.split(" ").filter((function(e) {

        return !e.match(/^ps([-_].+|)$/)
    })).join(" ")
};
t.default = k
}
