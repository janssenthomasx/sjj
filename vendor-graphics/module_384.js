/**
 * Module: module_384
 * Original ID: 384
 */

(t, r, e) => {

    "use strict";
    var n = e(8983);
    Object.defineProperty(r, "__esModule", {

        value: !0
    }),
r.interactiveTarget = r.InteractionTrackingData = r.InteractionManager = r.InteractionEvent = r.InteractionData = void 0;
var i = n(e(426)),
o = e(2645),
a = e(4791),
s = e(1921),
u = e(4777),
l = function() {

    this.global = new o.Point,
    this.target = null,
    this.originalEvent = null,
    this.identifier = null,
    this.isPrimary = !1,
    this.button = 0,
    this.buttons = 0,
    this.width = 0,
    this.height = 0,
    this.tiltX = 0,
    this.tiltY = 0,
    this.pointerType = null,
    this.pressure = 0,
    this.rotationAngle = 0,
    this.twist = 0,
    this.tangentialPressure = 0
};
r.InteractionData = l;
var c = {

    pointerId: {

        configurable: !0
    }
};
c.pointerId.get = function() {

    return this.identifier
},
l.prototype.getLocalPosition = function(t, r, e) {

    return t.worldTransform.applyInverse(e  ||  this.global, r)
},
l.prototype.copyEvent = function(t) {

    t.isPrimary  &&  (this.isPrimary = !0),
    this.button = t.button,
    this.buttons = Number.isInteger(t.buttons) ? t.buttons : t.which,
    this.width = t.width,
    this.height = t.height,
    this.tiltX = t.tiltX,
    this.tiltY = t.tiltY,
    this.pointerType = t.pointerType,
    this.pressure = t.pressure,
    this.rotationAngle = t.rotationAngle,
    this.twist = t.twist  ||  0,
    this.tangentialPressure = t.tangentialPressure  ||  0
},
l.prototype.reset = function() {

    this.isPrimary = !1
},
Object.defineProperties(l.prototype, c);
// Class: h
var h = function() {

    this.stopped = !1,
    this.stopsPropagatingAt = null,
    this.stopPropagationHint = !1,
    this.target = null,
    this.currentTarget = null,
    this.type = null,
    this.data = null
};
r.InteractionEvent = h,
h.prototype.stopPropagation = function() {

    this.stopped = !0,
    this.stopPropagationHint = !0,
    this.stopsPropagatingAt = this.currentTarget
},
h.prototype.reset = function() {

    this.stopped = !1,
    this.stopsPropagatingAt = null,
    this.stopPropagationHint = !1,
    this.currentTarget = null,
    this.target = null
};
var d = function t(r) {

    this._pointerId = r,
    this._flags = t.FLAGS.NONE
};
r.InteractionTrackingData = d;
var v = {

    pointerId: {

        configurable: !0
    },
flags: {

    configurable: !0
},
none: {

    configurable: !0
},
over: {

    configurable: !0
},
rightDown: {

    configurable: !0
},
leftDown: {

    configurable: !0
}
};
d.prototype._doSet = function(t, r) {

    this._flags = r ? this._flags | t : this._flags & ~t
},
v.pointerId.get = function() {

    return this._pointerId
},
v.flags.get = function() {

    return this._flags
},
v.flags.set = function(t) {

    this._flags = t
},
v.none.get = function() {

    return this._flags   == =  this.constructor.FLAGS.NONE
},
v.over.get = function() {

    return 0  !=  (this._flags & this.constructor.FLAGS.OVER)
},
v.over.set = function(t) {

    this._doSet(this.constructor.FLAGS.OVER, t)
},
v.rightDown.get = function() {

    return 0  !=  (this._flags & this.constructor.FLAGS.RIGHT_DOWN)
},
v.rightDown.set = function(t) {

    this._doSet(this.constructor.FLAGS.RIGHT_DOWN, t)
},
v.leftDown.get = function() {

    return 0  !=  (this._flags & this.constructor.FLAGS.LEFT_DOWN)
},
v.leftDown.set = function(t) {

    this._doSet(this.constructor.FLAGS.LEFT_DOWN, t)
},
Object.defineProperties(d.prototype, v),
d.FLAGS = Object.freeze({

    NONE: 0,
    OVER: 1,
    LEFT_DOWN: 2,
    RIGHT_DOWN: 4
});
// Class: p
var p = function() {

    this._tempPoint = new o.Point
};
p.prototype.recursiveFindHit = function(t, r, e, n, i) {

    if (!r  ||  !r.visible) return !1;
    var o = t.data.global,
    a = !1,
    s = i = r.interactive  ||  i,
    u = !0;
    if (r.hitArea ? (n  &&  (r.worldTransform.applyInverse(o, this._tempPoint), r.hitArea.contains(this._tempPoint.x, this._tempPoint.y) ? a = !0 : (n = !1, u = !1)), s = !1) : r._mask  &&  n  &&  (r._mask.containsPoint  &&  r._mask.containsPoint(o)  ||  (n = !1)), u  &&  r.interactiveChildren  &&  r.children)
    for (var l = r.children, c = l.length - 1; c  >=  0; c--) {

        var h = l[c],
        d = this.recursiveFindHit(t, h, e, n, s);
        if (d) {

            if (!h.parent) continue;
            s = !1,
            d  &&  (t.target  &&  (n = !1), a = !0)
        }
}
return i  &&  (n  &&  !t.target  &&  !r.hitArea  &&  r.containsPoint  &&  r.containsPoint(o)  &&  (a = !0), r.interactive  &&  (a  &&  !t.target  &&  (t.target = r), e  &&  e(t, r, !!a))),
a
},
p.prototype.findHit = function(t, r, e, n) {

    this.recursiveFindHit(t, r, e, n, !1)
};
var f = {

    interactive: !1,
    interactiveChildren: !0,
    hitArea: null,
    get buttonMode() {

        return "pointer"   == =  this.cursor
    },
set buttonMode(t) {

    t ? this.cursor = "pointer" : "pointer"   == =  this.cursor  &&  (this.cursor = null)
},
cursor: null,
get trackedPointers() {

    return void 0   == =  this._trackedPointers  &&  (this._trackedPointers = {
    }),
this._trackedPointers
},
_trackedPointers: void 0
};
r.interactiveTarget = f,
s.DisplayObject.mixin(f);
var m = {

    target: null,
    data: {

        global: null
    }
},
g = function(t) {

    function r(r, e) {

        t.call(this),
        e = e  ||  {
        },
    this.renderer = r,
    this.autoPreventDefault = void 0   == =  e.autoPreventDefault  ||  e.autoPreventDefault,
    this.interactionFrequency = e.interactionFrequency  ||  10,
    this.mouse = new l,
    this.mouse.identifier = 1,
    this.mouse.global.set(-999999),
    this.activeInteractionData = {
    },
this.activeInteractionData[1] = this.mouse,
this.interactionDataPool = [],
this.eventData = new h,
this.interactionDOMElement = null,
this.moveWhenInside = !1,
this.eventsAdded = !1,
this.tickerAdded = !1,
this.mouseOverRenderer = !1,
this.supportsTouchEvents = "ontouchstart" in window,
this.supportsPointerEvents = !!window.PointerEvent,
this.onPointerUp = this.onPointerUp.bind(this),
this.processPointerUp = this.processPointerUp.bind(this),
this.onPointerCancel = this.onPointerCancel.bind(this),
this.processPointerCancel = this.processPointerCancel.bind(this),
this.onPointerDown = this.onPointerDown.bind(this),
this.processPointerDown = this.processPointerDown.bind(this),
this.onPointerMove = this.onPointerMove.bind(this),
this.processPointerMove = this.processPointerMove.bind(this),
this.onPointerOut = this.onPointerOut.bind(this),
this.processPointerOverOut = this.processPointerOverOut.bind(this),
this.onPointerOver = this.onPointerOver.bind(this),
this.cursorStyles = {

    default: "inherit",
    pointer: "pointer"
},
this.currentCursorMode = null,
this.cursor = null,
this.resolution = 1,
this.delayedEvents = [],
this.search = new p,
this._useSystemTicker = void 0   == =  e.useSystemTicker  ||  e.useSystemTicker,
this.setTargetElement(this.renderer.view, this.renderer.resolution)
}
t  &&  (r.__proto__ = t),
r.prototype = Object.create(t  &&  t.prototype),
r.prototype.constructor = r;
var e = {

    useSystemTicker: {

        configurable: !0
    }
};
return e.useSystemTicker.get = function() {

    return this._useSystemTicker
},
e.useSystemTicker.set = function(t) {

    this._useSystemTicker = t,
    t ? this.addTickerListener() : this.removeTickerListener()
},
r.prototype.hitTest = function(t, r) {

    return m.target = null,
    m.data.global = t,
    r  ||  (r = this.renderer._lastObjectRendered),
    this.processInteractive(m, r, null, !0),
    m.target
},
r.prototype.setTargetElement = function(t, r) {

    void 0   == =  r  &&  (r = 1),
    this.removeTickerListener(),
    this.removeEvents(),
    this.interactionDOMElement = t,
    this.resolution = r,
    this.addEvents(),
    this.addTickerListener()
},
r.prototype.addTickerListener = function() {

    !this.tickerAdded  &&  this.interactionDOMElement  &&  this._useSystemTicker  &&  (a.Ticker.system.add(this.tickerUpdate, this, a.UPDATE_PRIORITY.INTERACTION), this.tickerAdded = !0)
},
r.prototype.removeTickerListener = function() {

    this.tickerAdded  &&  (a.Ticker.system.remove(this.tickerUpdate, this), this.tickerAdded = !1)
},
r.prototype.addEvents = function() {

    !this.eventsAdded  &&  this.interactionDOMElement  &&  (window.navigator.msPointerEnabled ? (this.interactionDOMElement.style["-ms-content-zooming"] = "none", this.interactionDOMElement.style["-ms-touch-action"] = "none") : this.supportsPointerEvents  &&  (this.interactionDOMElement.style["touch-action"] = "none"), this.supportsPointerEvents ? (window.document.addEventListener("pointermove", this.onPointerMove, !0), this.interactionDOMElement.addEventListener("pointerdown", this.onPointerDown, !0), this.interactionDOMElement.addEventListener("pointerleave", this.onPointerOut, !0), this.interactionDOMElement.addEventListener("pointerover", this.onPointerOver, !0), window.addEventListener("pointercancel", this.onPointerCancel, !0), window.addEventListener("pointerup", this.onPointerUp, !0)) : (window.document.addEventListener("mousemove", this.onPointerMove, !0), this.interactionDOMElement.addEventListener("mousedown", this.onPointerDown, !0), this.interactionDOMElement.addEventListener("mouseout", this.onPointerOut, !0), this.interactionDOMElement.addEventListener("mouseover", this.onPointerOver, !0), window.addEventListener("mouseup", this.onPointerUp, !0)), this.supportsTouchEvents  &&  (this.interactionDOMElement.addEventListener("touchstart", this.onPointerDown, !0), this.interactionDOMElement.addEventListener("touchcancel", this.onPointerCancel, !0), this.interactionDOMElement.addEventListener("touchend", this.onPointerUp, !0), this.interactionDOMElement.addEventListener("touchmove", this.onPointerMove, !0)), this.eventsAdded = !0)
},
r.prototype.removeEvents = function() {

    this.eventsAdded  &&  this.interactionDOMElement  &&  (window.navigator.msPointerEnabled ? (this.interactionDOMElement.style["-ms-content-zooming"] = "", this.interactionDOMElement.style["-ms-touch-action"] = "") : this.supportsPointerEvents  &&  (this.interactionDOMElement.style["touch-action"] = ""), this.supportsPointerEvents ? (window.document.removeEventListener("pointermove", this.onPointerMove, !0), this.interactionDOMElement.removeEventListener("pointerdown", this.onPointerDown, !0), this.interactionDOMElement.removeEventListener("pointerleave", this.onPointerOut, !0), this.interactionDOMElement.removeEventListener("pointerover", this.onPointerOver, !0), window.removeEventListener("pointercancel", this.onPointerCancel, !0), window.removeEventListener("pointerup", this.onPointerUp, !0)) : (window.document.removeEventListener("mousemove", this.onPointerMove, !0), this.interactionDOMElement.removeEventListener("mousedown", this.onPointerDown, !0), this.interactionDOMElement.removeEventListener("mouseout", this.onPointerOut, !0), this.interactionDOMElement.removeEventListener("mouseover", this.onPointerOver, !0), window.removeEventListener("mouseup", this.onPointerUp, !0)), this.supportsTouchEvents  &&  (this.interactionDOMElement.removeEventListener("touchstart", this.onPointerDown, !0), this.interactionDOMElement.removeEventListener("touchcancel", this.onPointerCancel, !0), this.interactionDOMElement.removeEventListener("touchend", this.onPointerUp, !0), this.interactionDOMElement.removeEventListener("touchmove", this.onPointerMove, !0)), this.interactionDOMElement = null, this.eventsAdded = !1)
},
r.prototype.tickerUpdate = function(t) {

    this._deltaTime  +=  t,
    this._deltaTime < this.interactionFrequency  ||  (this._deltaTime = 0, this.update())
},
r.prototype.update = function() {

    if (this.interactionDOMElement)
    if (this.didMove) this.didMove = !1;
    else {

        for (var t in this.cursor = null, this.activeInteractionData)
        if (this.activeInteractionData.hasOwnProperty(t)) {

            var r = this.activeInteractionData[t];
            if (r.originalEvent  &&  "touch"  ! ==   r.pointerType) {

                var e = this.configureInteractionEventForDOMEvent(this.eventData, r.originalEvent, r);
                this.processInteractive(e, this.renderer._lastObjectRendered, this.processPointerOverOut, !0)
            }
    }
this.setCursorMode(this.cursor)
}
},
r.prototype.setCursorMode = function(t) {

    if (t = t  ||  "default", this.currentCursorMode  ! ==   t) {

        this.currentCursorMode = t;
        var r = this.cursorStyles[t];
        if (r) switch ((0, i.default)(r)) {

            case "string":
            this.interactionDOMElement.style.cursor = r;
            break;
            case "function":
            r(t);
            break;
            case "object":
            Object.assign(this.interactionDOMElement.style, r)
        } else "string"  !=  typeof t  ||  Object.prototype.hasOwnProperty.call(this.cursorStyles, t)  ||  (this.interactionDOMElement.style.cursor = t)
}
},
r.prototype.dispatchEvent = function(t, r, e) {

    e.stopPropagationHint  &&  t  ! ==   e.stopsPropagatingAt  ||  (e.currentTarget = t, e.type = r, t.emit(r, e), t[r]  &&  t[r](e))
},
r.prototype.delayDispatchEvent = function(t, r, e) {

    this.delayedEvents.push({

        displayObject: t,
        eventString: r,
        eventData: e
    })
},
r.prototype.mapPositionToPoint = function(t, r, e) {

    var n;
    n = this.interactionDOMElement.parentElement ? this.interactionDOMElement.getBoundingClientRect() : {

        x: 0,
        y: 0,
        width: 0,
        height: 0
    };
var i = 1 / this.resolution;
t.x = (r - n.left) * (this.interactionDOMElement.width / n.width) * i,
t.y = (e - n.top) * (this.interactionDOMElement.height / n.height) * i
},
r.prototype.processInteractive = function(t, r, e, n) {

    var i = this.search.findHit(t, r, e, n),
    o = this.delayedEvents;
    if (!o.length) return i;
    t.stopPropagationHint = !1;
    var a = o.length;
    this.delayedEvents = [];
    for (var s = 0; s < a; s++) {

        var u = o[s],
        l = u.displayObject,
        c = u.eventString,
        h = u.eventData;
        h.stopsPropagatingAt   == =  l  &&  (h.stopPropagationHint = !0),
        this.dispatchEvent(l, c, h)
    }
return i
},
r.prototype.onPointerDown = function(t) {

    if (!this.supportsTouchEvents  ||  "touch"  ! ==   t.pointerType) {

        var r = this.normalizeToPointerData(t);
        this.autoPreventDefault  &&  r[0].isNormalized  &&  (t.cancelable  ||  !("cancelable" in t))  &&  t.preventDefault();
        for (var e = r.length, n = 0; n < e; n++) {

            var i = r[n],
            o = this.getInteractionDataForPointerId(i),
            a = this.configureInteractionEventForDOMEvent(this.eventData, i, o);
            if (a.data.originalEvent = t, this.processInteractive(a, this.renderer._lastObjectRendered, this.processPointerDown, !0), this.emit("pointerdown", a), "touch"   == =  i.pointerType) this.emit("touchstart", a);
            else if ("mouse"   == =  i.pointerType  ||  "pen"   == =  i.pointerType) {

                var s = 2   == =  i.button;
                this.emit(s ? "rightdown" : "mousedown", this.eventData)
            }
    }
}
},
r.prototype.processPointerDown = function(t, r, e) {

    var n = t.data,
    i = t.data.identifier;
    if (e)
    if (r.trackedPointers[i]  ||  (r.trackedPointers[i] = new d(i)), this.dispatchEvent(r, "pointerdown", t), "touch"   == =  n.pointerType) this.dispatchEvent(r, "touchstart", t);
    else if ("mouse"   == =  n.pointerType  ||  "pen"   == =  n.pointerType) {

        var o = 2   == =  n.button;
        o ? r.trackedPointers[i].rightDown = !0 : r.trackedPointers[i].leftDown = !0,
        this.dispatchEvent(r, o ? "rightdown" : "mousedown", t)
    }
},
r.prototype.onPointerComplete = function(t, r, e) {

    for (var n = this.normalizeToPointerData(t), i = n.length, o = t.target  ! ==   this.interactionDOMElement ? "outside" : "", a = 0; a < i; a++) {

        var s = n[a],
        u = this.getInteractionDataForPointerId(s),
        l = this.configureInteractionEventForDOMEvent(this.eventData, s, u);
        if (l.data.originalEvent = t, this.processInteractive(l, this.renderer._lastObjectRendered, e, r  ||  !o), this.emit(r ? "pointercancel" : "pointerup" + o, l), "mouse"   == =  s.pointerType  ||  "pen"   == =  s.pointerType) {

            var c = 2   == =  s.button;
            this.emit(c ? "rightup" + o : "mouseup" + o, l)
        } else "touch"   == =  s.pointerType  &&  (this.emit(r ? "touchcancel" : "touchend" + o, l), this.releaseInteractionDataForPointerId(s.pointerId, u))
}
},
r.prototype.onPointerCancel = function(t) {

    this.supportsTouchEvents  &&  "touch"   == =  t.pointerType  ||  this.onPointerComplete(t, !0, this.processPointerCancel)
},
r.prototype.processPointerCancel = function(t, r) {

    var e = t.data,
    n = t.data.identifier;
    void 0  ! ==   r.trackedPointers[n]  &&  (delete r.trackedPointers[n], this.dispatchEvent(r, "pointercancel", t), "touch"   == =  e.pointerType  &&  this.dispatchEvent(r, "touchcancel", t))
},
r.prototype.onPointerUp = function(t) {

    this.supportsTouchEvents  &&  "touch"   == =  t.pointerType  ||  this.onPointerComplete(t, !1, this.processPointerUp)
},
r.prototype.processPointerUp = function(t, r, e) {

    var n = t.data,
    i = t.data.identifier,
    o = r.trackedPointers[i],
    a = "touch"   == =  n.pointerType,
    s = "mouse"   == =  n.pointerType  ||  "pen"   == =  n.pointerType,
    u = !1;
    if (s) {

        var l = 2   == =  n.button,
        c = d.FLAGS,
        h = l ? c.RIGHT_DOWN : c.LEFT_DOWN,
        v = void 0  ! ==   o  &&  o.flags & h;
        e ? (this.dispatchEvent(r, l ? "rightup" : "mouseup", t), v  &&  (this.dispatchEvent(r, l ? "rightclick" : "click", t), u = !0)) : v  &&  this.dispatchEvent(r, l ? "rightupoutside" : "mouseupoutside", t),
        o  &&  (l ? o.rightDown = !1 : o.leftDown = !1)
    }
e ? (this.dispatchEvent(r, "pointerup", t), a  &&  this.dispatchEvent(r, "touchend", t), o  &&  (s  &&  !u  ||  this.dispatchEvent(r, "pointertap", t), a  &&  (this.dispatchEvent(r, "tap", t), o.over = !1))) : o  &&  (this.dispatchEvent(r, "pointerupoutside", t), a  &&  this.dispatchEvent(r, "touchendoutside", t)),
o  &&  o.none  &&  delete r.trackedPointers[i]
},
r.prototype.onPointerMove = function(t) {

    if (!this.supportsTouchEvents  ||  "touch"  ! ==   t.pointerType) {

        var r = this.normalizeToPointerData(t);
        "mouse"  ! ==   r[0].pointerType  &&  "pen"  ! ==   r[0].pointerType  ||  (this.didMove = !0, this.cursor = null);
        for (var e = r.length, n = 0; n < e; n++) {

            var i = r[n],
            o = this.getInteractionDataForPointerId(i),
            a = this.configureInteractionEventForDOMEvent(this.eventData, i, o);
            a.data.originalEvent = t,
            this.processInteractive(a, this.renderer._lastObjectRendered, this.processPointerMove, !0),
            this.emit("pointermove", a),
            "touch"   == =  i.pointerType  &&  this.emit("touchmove", a),
            "mouse"  ! ==   i.pointerType  &&  "pen"  ! ==   i.pointerType  ||  this.emit("mousemove", a)
        }
    "mouse"   == =  r[0].pointerType  &&  this.setCursorMode(this.cursor)
}
},
r.prototype.processPointerMove = function(t, r, e) {

    var n = t.data,
    i = "touch"   == =  n.pointerType,
    o = "mouse"   == =  n.pointerType  ||  "pen"   == =  n.pointerType;
    o  &&  this.processPointerOverOut(t, r, e),
    this.moveWhenInside  &&  !e  ||  (this.dispatchEvent(r, "pointermove", t), i  &&  this.dispatchEvent(r, "touchmove", t), o  &&  this.dispatchEvent(r, "mousemove", t))
},
r.prototype.onPointerOut = function(t) {

    if (!this.supportsTouchEvents  ||  "touch"  ! ==   t.pointerType) {

        var r = this.normalizeToPointerData(t)[0];
        "mouse"   == =  r.pointerType  &&  (this.mouseOverRenderer = !1, this.setCursorMode(null));
        var e = this.getInteractionDataForPointerId(r),
        n = this.configureInteractionEventForDOMEvent(this.eventData, r, e);
        n.data.originalEvent = r,
        this.processInteractive(n, this.renderer._lastObjectRendered, this.processPointerOverOut, !1),
        this.emit("pointerout", n),
        "mouse"   == =  r.pointerType  ||  "pen"   == =  r.pointerType ? this.emit("mouseout", n) : this.releaseInteractionDataForPointerId(e.identifier)
    }
},
r.prototype.processPointerOverOut = function(t, r, e) {

    var n = t.data,
    i = t.data.identifier,
    o = "mouse"   == =  n.pointerType  ||  "pen"   == =  n.pointerType,
    a = r.trackedPointers[i];
    e  &&  !a  &&  (a = r.trackedPointers[i] = new d(i)),
    void 0  ! ==   a  &&  (e  &&  this.mouseOverRenderer ? (a.over  ||  (a.over = !0, this.delayDispatchEvent(r, "pointerover", t), o  &&  this.delayDispatchEvent(r, "mouseover", t)), o  &&  null   == =  this.cursor  &&  (this.cursor = r.cursor)) : a.over  &&  (a.over = !1, this.dispatchEvent(r, "pointerout", this.eventData), o  &&  this.dispatchEvent(r, "mouseout", t), a.none  &&  delete r.trackedPointers[i]))
},
r.prototype.onPointerOver = function(t) {

    var r = this.normalizeToPointerData(t)[0],
    e = this.getInteractionDataForPointerId(r),
    n = this.configureInteractionEventForDOMEvent(this.eventData, r, e);
    n.data.originalEvent = r,
    "mouse"   == =  r.pointerType  &&  (this.mouseOverRenderer = !0),
    this.emit("pointerover", n),
    "mouse"  ! ==   r.pointerType  &&  "pen"  ! ==   r.pointerType  ||  this.emit("mouseover", n)
},
r.prototype.getInteractionDataForPointerId = function(t) {

    var r,
    e = t.pointerId;
    return 1   == =  e  ||  "mouse"   == =  t.pointerType ? r = this.mouse : this.activeInteractionData[e] ? r = this.activeInteractionData[e] : ((r = this.interactionDataPool.pop()  ||  new l).identifier = e, this.activeInteractionData[e] = r),
    r.copyEvent(t),
    r
},
r.prototype.releaseInteractionDataForPointerId = function(t) {

    var r = this.activeInteractionData[t];
    r  &&  (delete this.activeInteractionData[t], r.reset(), this.interactionDataPool.push(r))
},
r.prototype.configureInteractionEventForDOMEvent = function(t, r, e) {

    return t.data = e,
    this.mapPositionToPoint(e.global, r.clientX, r.clientY),
    "touch"   == =  r.pointerType  &&  (r.globalX = e.global.x, r.globalY = e.global.y),
    e.originalEvent = r,
    t.reset(),
    t
},
r.prototype.normalizeToPointerData = function(t) {

    var r = [];
    if (this.supportsTouchEvents  &&  t instanceof TouchEvent)
    for (var e = 0, n = t.changedTouches.length; e < n; e++) {

        var i = t.changedTouches[e];
        void 0   == =  i.button  &&  (i.button = t.touches.length ? 1 : 0),
        void 0   == =  i.buttons  &&  (i.buttons = t.touches.length ? 1 : 0),
        void 0   == =  i.isPrimary  &&  (i.isPrimary = 1   == =  t.touches.length  &&  "touchstart"   == =  t.type),
        void 0   == =  i.width  &&  (i.width = i.radiusX  ||  1),
        void 0   == =  i.height  &&  (i.height = i.radiusY  ||  1),
        void 0   == =  i.tiltX  &&  (i.tiltX = 0),
        void 0   == =  i.tiltY  &&  (i.tiltY = 0),
        void 0   == =  i.pointerType  &&  (i.pointerType = "touch"),
        void 0   == =  i.pointerId  &&  (i.pointerId = i.identifier  ||  0),
        void 0   == =  i.pressure  &&  (i.pressure = i.force  ||  .5),
        void 0   == =  i.twist  &&  (i.twist = 0),
        void 0   == =  i.tangentialPressure  &&  (i.tangentialPressure = 0),
        void 0   == =  i.layerX  &&  (i.layerX = i.offsetX = i.clientX),
        void 0   == =  i.layerY  &&  (i.layerY = i.offsetY = i.clientY),
        i.isNormalized = !0,
        r.push(i)
    } else !(t instanceof MouseEvent)  ||  this.supportsPointerEvents  &&  t instanceof window.PointerEvent  ||  (void 0   == =  t.isPrimary  &&  (t.isPrimary = !0), void 0   == =  t.width  &&  (t.width = 1), void 0   == =  t.height  &&  (t.height = 1), void 0   == =  t.tiltX  &&  (t.tiltX = 0), void 0   == =  t.tiltY  &&  (t.tiltY = 0), void 0   == =  t.pointerType  &&  (t.pointerType = "mouse"), void 0   == =  t.pointerId  &&  (t.pointerId = 1), void 0   == =  t.pressure  &&  (t.pressure = .5), void 0   == =  t.twist  &&  (t.twist = 0), void 0   == =  t.tangentialPressure  &&  (t.tangentialPressure = 0), t.isNormalized = !0),
r.push(t);
return r
},
r.prototype.destroy = function() {

    this.removeEvents(),
    this.removeTickerListener(),
    this.removeAllListeners(),
    this.renderer = null,
    this.mouse = null,
    this.eventData = null,
    this.interactionDOMElement = null,
    this.onPointerDown = null,
    this.processPointerDown = null,
    this.onPointerUp = null,
    this.processPointerUp = null,
    this.onPointerCancel = null,
    this.processPointerCancel = null,
    this.onPointerMove = null,
    this.processPointerMove = null,
    this.onPointerOut = null,
    this.processPointerOverOut = null,
    this.onPointerOver = null,
    this.search = null
},
Object.defineProperties(r.prototype, e),
r
}(u.EventEmitter);
r.InteractionManager = g
}
