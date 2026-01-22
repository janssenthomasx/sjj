/**
 * Module: PinchZoomPan
 * Original ID: 30744
 * Exports: PinchZoomPan
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PinchZoomPan = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(797560)),
u = o(n(304883)),
d = n(285930),
p = n(278064),
g = n(83229);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function f(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? f(Object(n), !0).forEach((function(t) {

        (0, c.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var y = function(e, t, n) {

    return void 0  ! ==   n  &&  void 0  ! ==   t  &&  void 0  ! ==   e
},
b = (0, d.createSelector)((function(e) {

    return e.top
}), (function(e) {

return e.left
}), (function(e) {

return e.scale
}), (function(e) {

return e.dragging
}), (function(e, t, n, o) {

var a = {

    cursor: o ? "grabbing" : "grab",
    "object-fit": "contain"
};
return y(e, t, n) ? v(v({
}, a), {
}, {

transform: "translate3d(".concat(t, "px, ").concat(e, "px, 0) scale(").concat(n, ")"),
transformOrigin: "0 0"
}) : a
}));
t.PinchZoomPan = function(e) {

    function t(e) {

        var n,
        o;
        return (0, a.default)(this, t),
        (n = m(this, t, [e])).chromeVersion = (o = navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)) ? parseInt(o[2], 10) : -1,
        n.lastPanPointerPosition = void 0,
        n.animation = void 0,
        n.imageRef = void 0,
        n.isImageLoaded = void 0,
        n.handleMouseDown = function(e) {

            n.cancelAnimation(),
            n.pointerDown(e),
            n.setState({

                dragging: !0
            })
    },
n.handleMouseMove = function(e) {

    return e.buttons ? (n.pan(e), null) : null
},
n.handleMouseUp = function() {

    return n.setState({

        dragging: !1
    }),
null
},
n.handleMouseDoubleClick = function(e) {

    n.cancelAnimation();
    var t = (0, g.getRelativePosition)(e, n.imageRef.parentNode);
    n.doubleClick(t)
},
n.handleMouseWheel = function(e) {

    n.cancelAnimation();
    var t = (0, g.getRelativePosition)(e, n.imageRef.parentNode);
    if (e.deltaY > 0) {

        var o = (0, g.getMinScale)(n.state, n.props);
        n.state.scale > o  &&  (n.zoomOut(t), n.chromeVersion < 73  &&  (0, g.tryCancelEvent)(e))
    } else e.deltaY < 0  &&  n.state.scale < n.props.maxScale / n.state.scaleRadio  &&  (n.zoomIn(t), n.chromeVersion < 73  &&  (0, g.tryCancelEvent)(e))
},
n.handleImageLoad = function(e) {

    n.isImageLoaded = !0,
    n.setState({

        containerDimensions: void 0,
        imageDimensions: void 0,
        scale: void 0,
        top: void 0,
        left: void 0
    }, (function() {

    n.maybeHandleDimensionsChanged();
    var t = u.default.Children.only(n.props.children).onLoad;
    "function"  ==  typeof t  &&  t(e), n.updateScaleRadio()
}))
},
n.handleZoomInClick = function() {

    n.cancelAnimation(),
    n.zoomIn()
},
n.handleZoomOutClick = function() {

    n.cancelAnimation(),
    n.zoomOut()
},
n.handleZoomToOrigin = function() {

    n.cancelAnimation();
    var e = n.state.containerDimensions;
    if (n.isImageReady) {

        var t = n.imageRef.naturalWidth;
        n.handleZoomToScale(t / e.width)
    }
},
n.handleZoomToScale = function(e) {

    n.cancelAnimation(),
    n.zoom(e, {

        x: n.state.containerDimensions.width / 2,
        y: n.state.containerDimensions.height / 2
    }, 0)
},
n.handleWindowResize = function() {

    return n.maybeHandleDimensionsChanged()
},
n.handleRefImage = function(e) {

    n.imageRef  &&  n.cancelAnimation(),
    n.imageRef = e;
    var t = u.default.Children.only(n.props.children).ref;
    (0, g.setRef)(t, e)
},
n.state = {

    scaleRadio: 1,
    dragging: !1,
    imageUrl: n.props.imageUrl
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            window.addEventListener("resize", this.handleWindowResize), this.maybeHandleDimensionsChanged()
        }
}, {

key: "componentDidUpdate",
value: function(e, t) {

    this.maybeHandleDimensionsChanged(), t.scale - this.state.scale > .01  &&  this.updateScaleRadio()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.cancelAnimation(), window.removeEventListener("resize", this.handleWindowResize)
}
}, {

key: "getCorrectedTransform",
value: function(e, t) {

    var n = this.getConstrainedScale(e.scale, t),
    o = this.calculateNegativeSpace(n),
    a = {

        width: Math.max(0, (0, g.negate)(o.width)),
        height: Math.max(0, (0, g.negate)(o.height))
    },
i = this.props,
r = i.position,
l = i.initialTop,
s = i.initialLeft,
c = this.state,
u = c.imageDimensions,
d = c.containerDimensions,
p = 1 + t,
m = {

    top: a.height ? (0, g.constrain)((0, g.negate)(a.height) * p, a.height * p - a.height, e.top) : "center"   == =  r ? (d.height - u.height * n) / 2 : l  ||  0,
    left: a.width ? (0, g.constrain)((0, g.negate)(a.width) * p, a.width * p - a.width, e.left) : "center"   == =  r ? (d.width - u.width * n) / 2 : s  ||  0,
    scale: n
};
return (0, g.isEqualTransform)(m, e) ? null : m
}
}, {

key: "getConstrainedScale",
value: function(e, t) {

    var n = 1 - t,
    o = 1 + t;
    return (0, g.constrain)((0, g.getMinScale)(this.state, this.props) * n, this.props.maxScale * o / this.state.scaleRadio, e)
}
}, {

key: "isImageReady",
get: function() {

    return this.isImageLoaded  ||  this.imageRef  &&  "IMG"  ! ==   this.imageRef.tagName
}
}, {

key: "isTransformInitialized",
get: function() {

    return y(this.state.top, this.state.left, this.state.scale)
}
}, {

key: "constrainAndApplyTransform",
value: function(e, t, n, o) {

    var a = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : 0,
    i = {

        top: e,
        left: t,
        scale: n
    },
r = this.getCorrectedTransform(i, o)  ||  i;
return !(0, g.isEqualTransform)(r, this.state)  &&  (this.applyTransform(r, a), !0)
}
}, {

key: "applyTransform",
value: function(e, t) {

    var n = this,
    o = e.top,
    a = e.left,
    i = e.scale;
    if (t > 0) {

        var r = function() {

            var e = o - n.state.top,
            l = a - n.state.left,
            s = i - n.state.scale,
            c = {

                top: (0, g.snapToTarget)(n.state.top + t * e, o, 1),
                left: (0, g.snapToTarget)(n.state.left + t * l, a, 1),
                scale: (0, g.snapToTarget)(n.state.scale + t * s, i, .001)
            };
        (0, g.isEqualTransform)(c, n.state)  ||  n.setState(c, (function() {

            n.animation = requestAnimationFrame(r)
        }))
};
this.animation = requestAnimationFrame(r)
} else this.setState({

top: o,
left: a,
scale: i
})
}
}, {

key: "maybeAdjustCurrentTransform",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    t = this.getCorrectedTransform(this.state, 0);
    t  &&  this.applyTransform(t, e)
}
}, {

key: "applyInitialTransform",
value: function() {

    var e, t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    n = this.state,
    o = n.imageDimensions,
    a = n.containerDimensions,
    i = this.props,
    r = i.position,
    l = i.initialScale,
    s = i.maxScale,
    c = i.initialTop,
    u = i.initialLeft,
    d = "auto"   == =  String(l).toLowerCase() ? (0, g.getAutofitScale)(a, o) : l,
    p = (0, g.getMinScale)(this.state, this.props);
    p > s  ||  (d < p  ||  d > s  ||  (e = "center"   == =  r ? {

        top: (a.width - o.width * d) / 2,
        left: (a.height - o.height * d) / 2
    } : {

    top: c  ||  0,
    left: u  ||  0
}, this.constrainAndApplyTransform(e.top, e.left, d, 0, t)))
}
}, {

key: "maybeHandleDimensionsChanged",
value: function() {

    var e = this;
    if (this.isImageReady) {

        var t = (0, g.getContainerDimensions)(this.imageRef),
        n = (0, g.getDimensions)(this.imageRef);
        (0, g.isEqualDimensions)(t, (0, g.getDimensions)(this.state.containerDimensions))  &&  (0, g.isEqualDimensions)(n, (0, g.getDimensions)(this.state.imageDimensions))  ||  (this.cancelAnimation(), this.setState({

            containerDimensions: t,
            imageDimensions: n
        }, (function() {

        e.isTransformInitialized ? e.maybeAdjustCurrentTransform() : e.applyInitialTransform()
    })))
}
}
}, {

key: "zoomIn",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    n = e  ||  {

        x: this.state.containerDimensions.width / 2,
        y: this.state.containerDimensions.height / 2
    };
this.zoom(this.state.scale + .2, n, 0, t)
}
}, {

key: "zoomOut",
value: function(e) {

    var t = e  ||  {

        x: this.state.containerDimensions.width / 2,
        y: this.state.containerDimensions.height / 2
    };
this.zoom(this.state.scale - .2, t, 0)
}
}, {

key: "zoom",
value: function(e, t, n) {

    var o = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 0;
    if (this.isTransformInitialized) {

        var a = this.state,
        i = a.scale,
        r = a.top,
        l = a.left,
        s = t.y - r,
        c = t.x - l,
        u = this.getConstrainedScale(e, n),
        d = (u - i) / i,
        p = r - s * d,
        g = l - c * d;
        this.constrainAndApplyTransform(p, g, u, n, o)
    }
}
}, {

key: "pointerDown",
value: function(e) {

    this.lastPanPointerPosition = (0, g.getRelativePosition)(e, this.imageRef.parentNode)
}
}, {

key: "doubleClick",
value: function(e) {

    "zoom"   == =  String(this.props.doubleTapBehavior).toLowerCase()  &&  1.05 * this.state.scale < this.props.maxScale ? this.zoomIn(e, .1) : this.applyInitialTransform(.1)
}
}, {

key: "pan",
value: function(e) {

    if (!this.isTransformInitialized) return 0;
    if (!this.lastPanPointerPosition) return this.pointerDown(e), 0;
    var t = (0, g.getRelativePosition)(e, this.imageRef.parentNode),
    n = t.x - this.lastPanPointerPosition.x,
    o = t.y - this.lastPanPointerPosition.y;
    this.lastPanPointerPosition = t;
    var a = this.state.top + o,
    i = this.state.left + n;
    return this.constrainAndApplyTransform(a, i, this.state.scale, 0, 0), {

        up: o > 0 ? o : 0,
        down: o < 0 ? (0, g.negate)(o) : 0,
        right: n < 0 ? (0, g.negate)(n) : 0,
        left: n > 0 ? n : 0
    }
}
}, {

key: "calculateNegativeSpace",
value: function(e) {

    var t = this.state,
    n = t.containerDimensions,
    o = t.imageDimensions;
    return {

        width: n.width - e * o.width,
        height: n.height - e * o.height
    }
}
}, {

key: "updateScaleRadio",
value: function() {

    var e = this.state.scale;
    if (this.imageRef  &&  "IMG"   == =  this.imageRef.tagName) {

        var t = this.imageRef.getBoundingClientRect();
        this.setState({

            scaleRadio: t.width / this.imageRef.naturalWidth / (e  ||  1)
        })
}
}
}, {

key: "cancelAnimation",
value: function() {

    this.animation  &&  window.cancelAnimationFrame(this.animation)
}
}, {

key: "render",
value: function() {

    var e = u.default.Children.only(this.props.children),
    t = this.props,
    n = t.zoomButtons,
    o = t.maxScale,
    a = t.customClassName,
    i = this.state,
    r = i.scale,
    l = i.scaleRadio;
    return u.default.createElement("div", {

        className: "image-detail-zoom ".concat(a)
    }, n  &&  this.isImageReady  &&  this.isTransformInitialized  &&  u.default.createElement(p.ZoomButtons, {

    currentScale: r,
    scaleRadio: l,
    minScale: (0, g.getMinScale)(this.state, this.props),
    maxScale: o / l,
    onZoomOutClick: this.handleZoomOutClick,
    onZoomInClick: this.handleZoomInClick,
    onScaleTo: this.handleZoomToScale,
    onRestoreClick: this.handleZoomToOrigin
}), u.default.cloneElement(e, {

onMouseDown: this.handleMouseDown,
onMouseMove: this.handleMouseMove,
onMouseUp: this.handleMouseUp,
onDoubleClick: this.handleMouseDoubleClick,
onWheel: this.handleMouseWheel,
onDragStart: g.tryCancelEvent,
onLoad: this.handleImageLoad,
onContextMenu: g.tryCancelEvent,
ref: this.handleRefImage,
style: b(this.state)
}))
}
}])
}(u.default.Component)
}
