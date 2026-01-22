/**
 * Module: module_180928
 * Original ID: 180928
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(690294)),
c = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
d = n(812491);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var h = 1,
g = 3,
y = "px",
v = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = p(this, t, [e])).scrollElement = void 0,
        n.scrollTimerId = void 0,
        n.autoScrollDirection = void 0,
        n.dropPositionIndicator = void 0,
        n.cacheDragTarget = void 0,
        n.dragList = void 0,
        n.onMouseDown = n.onMouseDown.bind(n),
        n.onMouseUp = n.onMouseUp.bind(n),
        n.onDragStart = n.onDragStart.bind(n),
        n.onDragEnter = n.onDragEnter.bind(n),
        n.onDragEnd = n.onDragEnd.bind(n),
        n.autoScroll = n.autoScroll.bind(n),
        n.state = {

            fromIndex: -1,
            toIndex: -1
        },
    n.scrollElement = null,
    n.scrollTimerId = -1,
    n.autoScrollDirection = g,
    n.dropPositionIndicator = null,
    n.cacheDragTarget = null,
    n.dragList = null,
    n
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "componentWillUnmount",
        value: function() {

            this.dropPositionIndicator  &&  this.dropPositionIndicator.parentNode  &&  (this.dropPositionIndicator.parentNode.removeChild(this.dropPositionIndicator), this.dropPositionIndicator = null, this.cacheDragTarget = null)
        }
}, {

key: "onMouseDown",
value: function(e) {

    this.startDrag(e)
}
}, {

key: "onMouseUp",
value: function(e) {

    var t = this.getDragNode(e.target);
    t  &&  (t.removeAttribute("draggable"), t.ondragstart = null, t.ondragend = null, t.classList.add("hover-able"), t.parentNode  &&  t.parentNode instanceof HTMLElement  &&  (t.parentNode.ondragenter = null, t.parentNode.ondragover = null)), this.hideDragLine()
}
}, {

key: "onDragStart",
value: function(e) {

    var t = this.getDragNode(e.target);
    if (t  &&  e.dataTransfer) {

        var n = t.parentNode;
        e.dataTransfer.effectAllowed = "move", t.classList.remove("hover-able"), n  &&  n instanceof HTMLElement  &&  (n.ondragenter = this.onDragEnter, n.ondragover = function(e) {

            return e.preventDefault(), !0
        });
    var i = (0, d.getDomIndex)(t, this.props.ignoreSelector  ||  "");
    this.setState({

        fromIndex: i,
        toIndex: i
    }), this.scrollElement = (0, d.getScrollElement)(n)
}
}
}, {

key: "onDragEnter",
value: function(e) {

    var t, n = this.getDragNode(e.target);
    n ? (t = (0, d.getDomIndex)(n, this.props.ignoreSelector  ||  ""), this.props.enableScroll  &&  this.resolveAutoScroll(e, n)) : (t = -1, this.stopAutoScroll()), this.cacheDragTarget = n, this.setState({

        toIndex: t
    }), this.fixDragLine(n)
}
}, {

key: "onDragEnd",
value: function(e) {

    var t = this.getDragNode(e.target);
    this.stopAutoScroll(), t  &&  (t.removeAttribute("draggable"), t.ondragstart = null, t.ondragend = null, t.classList.add("hoverable"), t.parentNode  &&  t.parentNode instanceof HTMLElement  &&  (t.parentNode.ondragenter = null, t.parentNode.ondragover = null), this.state.fromIndex  >=  0  &&  this.state.fromIndex  ! ==   this.state.toIndex  &&  this.props.onDragEnd  &&  this.props.onDragEnd(this.state.fromIndex, this.state.toIndex)), this.hideDragLine(), this.setState({

        fromIndex: -1,
        toIndex: -1
    })
}
}, {

key: "getDragNode",
value: function(e) {

    return (0, d.closest)(e, this.props.nodeSelector, this.dragList)
}
}, {

key: "getHandleNode",
value: function(e) {

    return (0, d.closest)(e, this.props.handleSelector  ||  this.props.nodeSelector, this.dragList)
}
}, {

key: "getDragLine",
value: function() {

    return this.dropPositionIndicator  ||  (this.dropPositionIndicator = window.document.createElement("div"), this.dragList  &&  this.dragList.appendChild(this.dropPositionIndicator), this.dropPositionIndicator.className = "drag-drop-indicator"), this.dropPositionIndicator
}
}, {

key: "startDrag",
value: function(e) {

    var t = this.getHandleNode(e.target);
    if (t) {

        var n = this.props.handleSelector  &&  this.props.handleSelector  ! ==   this.props.nodeSelector ? this.getDragNode(t) : t;
        n  &&  (t.setAttribute("draggable", "false"), n.setAttribute("draggable", "true"), n.ondragstart = this.onDragStart, n.ondragend = this.onDragEnd)
    }
}
}, {

key: "resolveAutoScroll",
value: function(e, t) {

    if (this.scrollElement) {

        var n = this.scrollElement.getBoundingClientRect(),
        i = n.top,
        a = n.height,
        r = t.offsetHeight,
        o = e.pageY,
        s = r;
        this.autoScrollDirection = 0, o > i + a - s ? this.autoScrollDirection = g : o < i + s  &&  (this.autoScrollDirection = h), this.autoScrollDirection ? this.scrollTimerId < 0  &&  (this.scrollTimerId = setInterval(this.autoScroll, 20)) : this.stopAutoScroll()
    }
}
}, {

key: "stopAutoScroll",
value: function() {

    clearInterval(this.scrollTimerId), this.scrollTimerId = -1, this.fixDragLine(this.cacheDragTarget)
}
}, {

key: "autoScroll",
value: function() {

    if (this.scrollElement) {

        var e = this.scrollElement.scrollTop;
        this.autoScrollDirection   == =  g ? (this.scrollElement.scrollTop = e + this.props.scrollSpeed, e   == =  this.scrollElement.scrollTop  &&  this.stopAutoScroll()) : this.autoScrollDirection   == =  h ? (this.scrollElement.scrollTop = e - this.props.scrollSpeed, this.scrollElement.scrollTop  <=  0  &&  this.stopAutoScroll()) : this.stopAutoScroll()
    }
}
}, {

key: "hideDragLine",
value: function() {

    this.dropPositionIndicator  &&  (this.dropPositionIndicator.style.display = "none")
}
}, {

key: "fixDragLine",
value: function(e) {

    var t = this.getDragLine();
    if (!e  ||  this.state.fromIndex < 0  ||  this.state.fromIndex   == =  this.state.toIndex) this.hideDragLine();
    else {

        var n = e.getBoundingClientRect(),
        i = n.left,
        a = n.top,
        r = n.width,
        o = n.height,
        s = this.state.toIndex < this.state.fromIndex ? a : a + o;
        if (this.props.enableScroll  &&  this.scrollElement) {

            var l = this.scrollElement.getBoundingClientRect(),
            u = l.height,
            c = l.top;
            if (s < c - 2  ||  s > c + u + 2) return void this.hideDragLine()
        }
    t.style.left = i + y, t.style.width = r + y, t.style.top = s + y, t.style.display = "block"
}
}
}, {

key: "render",
value: function() {

    var e = this;
    return c.default.createElement("div", {

        role: "presentation",
        className: this.props.className,
        onPointerDown: this.onMouseDown,
        onPointerUp: this.onMouseUp,
        ref: function(t) {

            e.dragList = t
        }
}, this.props.children)
}
}])
}(c.Component);
t.default = v
}
