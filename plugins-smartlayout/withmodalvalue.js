/**
 * Module: WithModalValue
 * Original ID: 226813
 * Exports: WithModalValue
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WithModalValue = function(e) {

    return function(t) {

        return d.default.createElement(m.modalContext.Consumer, null, (function(n) {

            return n  &&  d.default.createElement(e, (0, u.default)({
            }, n, t))
    }))
}
},
t.default = void 0;
var a = o(n(797560)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(332541)),
d = o(n(304883)),
p = n(500992),
g = o(n(380377));
n(667393);
var m = n(573714),
h = n(806794);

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

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
var _ = ["#newwebcadFrame"];
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t), (n = y(this, t, [e])).defaultZoomable = void 0, n.draggableModal = void 0, n.cancelEventIframes = void 0, n.clearCancelIframeEvents = n.clearCancelIframeEvents.bind(n), n.startMoveOrZoom = n.startMoveOrZoom.bind(n), n.endMoveOrZoom = n.endMoveOrZoom.bind(n), n.setSize = n.setSize.bind(n), n.setZoomable = n.setZoomable.bind(n), n.defaultZoomable = {

            onZoomStart: n.startMoveOrZoom,
            onZoomEnd: n.endMoveOrZoom
        }, n.state = {

        width: e.width  ||  300,
        height: e.height  ||  470,
        zoomable: v(v({

            used: !1
        }, e.zoomAble), n.defaultZoomable)
}, n.draggableModal = d.default.createRef(), window.addEventListener("click", n.clearCancelIframeEvents), n
}
return (0, c.default)(t, e), (0, r.default)(t, [{

        key: "componentWillUnmount",
        value: function() {

            this.clearCancelIframeEvents(), window.removeEventListener("click", this.clearCancelIframeEvents)
        }
}, {

key: "startMoveOrZoom",
value: function() {

    this.clearCancelIframeEvents(), this.cancelIframeEvents()
}
}, {

key: "endMoveOrZoom",
value: function() {

    this.clearCancelIframeEvents()
}
}, {

key: "setSize",
value: function(e, t) {

    var n, o, a = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "left",
    i = (null   == =  (n = this.draggableModal.current)  ||  void 0   == =  n ? void 0 : n.state.positionX)  ||  0,
    r = null   == =  (o = this.draggableModal.current)  ||  void 0   == =  o ? void 0 : o.getModalSize();
    if ("left"   == =  a) {

        var l, s, c;
        if (null   == =  (l = this.draggableModal)  ||  void 0   == =  l  ||  null   == =  (l = l.current)  ||  void 0   == =  l  ||  null   == =  (s = l.setModalSize)  ||  void 0   == =  s  ||  s.call(l, e, t), i + e > window.innerWidth) null   == =  (c = this.draggableModal.current)  ||  void 0   == =  c  ||  c.changePosition(window.innerWidth - e - 10)
    } else {

    var u, d, p;
    null   == =  (u = this.draggableModal)  ||  void 0   == =  u  ||  null   == =  (u = u.current)  ||  void 0   == =  u  ||  null   == =  (d = u.setModalSize)  ||  void 0   == =  d  ||  d.call(u, e, t);
    var g = i - e + r.width;
    g = Math.max(g, 0), null   == =  (p = this.draggableModal.current)  ||  void 0   == =  p  ||  p.changePosition(g)
}
}
}, {

key: "setZoomable",
value: function(e) {

    this.setState({

        zoomable: v(v({
        }, this.defaultZoomable), e)
})
}
}, {

key: "getDraggableModalContextValue",
value: function() {

    return {

        setSize: this.setSize,
        setZoomable: this.setZoomable,
        modalData: this.props.data
    }
}
}, {

key: "cancelIframeEvents",
value: function() {

    var e = [];
    _.forEach((function(t) {

        var n = document.querySelector(t);
        n  &&  (e.push({

            dom: n,
            pointerEvents: n.style.pointerEvents
        }), n.style.pointerEvents = "none")
}));
var t = ReactDOM.findDOMNode(this);
if (t  &&  t instanceof Element)
for (var n = t.querySelectorAll("iframe"), o = 0; o < n.length; o++) {

    var a = n[o];
    a  &&  (e.push({

        dom: a,
        pointerEvents: a.style.pointerEvents
    }), a.style.pointerEvents = "none")
}
return this.cancelEventIframes = e, e
}
}, {

key: "clearCancelIframeEvents",
value: function() {

    var e;
    null  ! ==   (e = this.cancelEventIframes)  &&  void 0  ! ==   e  &&  e.length  &&  (this.recoveryIframeEvents(this.cancelEventIframes), this.cancelEventIframes = void 0)
}
}, {

key: "recoveryIframeEvents",
value: function(e) {

    var t;
    null  ==  e  ||  null   == =  (t = e.forEach)  ||  void 0   == =  t  ||  t.call(e, (function(e) {

        (null  ==  e ? void 0 : e.dom)  &&  (e.dom.style.pointerEvents = e.pointerEvents)
    }))
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.width,
    n = e.height,
    o = e.zoomable,
    a = this.props,
    i = a.close,
    r = a.defaultPositionX,
    l = a.defaultPositionY,
    s = a.data,
    c = {

        handle: "drag-title",
        onStart: this.startMoveOrZoom,
        onStop: this.endMoveOrZoom
    };
return d.default.createElement(p.DraggableModal, {

    ref: this.draggableModal,
    className: "teaching-modal ".concat(this.context),
    initialWidth: t,
    initialHeight: n,
    defaultPositionX: r,
    defaultPositionY: l,
    draggable: c,
    zoomable: o
}, d.default.createElement(m.modalContext.Provider, {

value: this.getDraggableModalContextValue()
}, d.default.createElement(g.default, {

close: i,
data: s
}), d.default.createElement("div", {

className: "drag-title"
}, d.default.createElement(p.IconfontView, {

showType: "hs_motaihua_tuozhuai",
customStyle: {

    color: "#D8D8D8",
    fontSize: "10px"
},
bgExtendSize: 0
}))))
}
}])
}(d.default.Component)).contextType = h.ThemeContext
}
