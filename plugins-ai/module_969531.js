/**
 * Module: module_969531
 * Original ID: 969531
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883)),
u = a(n(157769));

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(859630);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e]))._handlerCancel = void 0,
        n.moving = void 0,
        n.beginX = void 0,
        n.beginY = void 0,
        n.lastX = void 0,
        n.lastY = void 0,
        n.x = void 0,
        n.y = void 0,
        n.dragPopupWindow = void 0,
        n.state = {

            visible: !0
        },
    n._handlerCancel = n.handleCancel.bind(n),
    n.moving = !1,
    n.x = 0,
    n.y = 0,
    document.onmouseup = function(e) {

        return n.onMouseUp(e)
    },
document.onmousemove = function(e) {

    return n.onMouseMove(e)
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.dragPopupWindow = document.getElementById("dragPopupWindow")
        }
}, {

key: "handleCancel",
value: function() {

    this.props.onClose()
}
}, {

key: "onMouseWheel",
value: function(e) {

    var t = window.event,
    n = document.getElementById("productthumbnail"),
    a = parseInt(n.style.zoom, 10);
    return isNaN(a)  &&  (a = 100), (a  -=  t.deltaY / 12) > 10  &&  (n.style.zoom = a + "%"), !1
}
}, {

key: "onMouseDown",
value: function(e) {

    this.moving = !0, this.lastX = e.clientX, this.lastY = e.clientY, this.beginX = this.x, this.beginY = this.y
}
}, {

key: "onMouseUp",
value: function(e) {

    this.moving = !1, this.lastX = null, this.lastY = null
}
}, {

key: "onMouseMove",
value: function(e) {

    e.stopPropagation(), this.moving  &&  this.onMove(e)
}
}, {

key: "onMove",
value: function(e) {

    var t = e.clientX - this.lastX,
    n = e.clientY - this.lastY;
    this.x = this.beginX + t, this.y = this.beginY + n, this.dragPopupWindow.style.left = this.x + "px", this.dragPopupWindow.style.top = this.y + "px"
}
}, {

key: "render",
value: function() {

    return c.default.createElement("div", {

        className: "product-thumbnail",
        ref: "dragPopupWindow",
        id: "dragPopupWindow"
    }, c.default.createElement("div", {

    className: "product-thumbnail-head",
    onMouseDown: this.onMouseDown.bind(this)
}, c.default.createElement("h2", {

className: "product-thumbnail-title"
}, "产品图例"), c.default.createElement("span", {

className: "product-thumbnail-close",
onClick: this._handlerCancel
}, c.default.createElement("img", {

src: u.default
}))), c.default.createElement("div", {

className: "product-thumbnail-content"
}, c.default.createElement("img", {

className: "product-thumbnail-img",
id: "productthumbnail",
onWheel: this.onMouseWheel.bind(this),
src: this.props.imgSrc
})), c.default.createElement("div", {

className: "product-thumbnail-bottom"
}, c.default.createElement("div", {

className: "product-thumbnail-buttom",
onClick: this._handlerCancel
}, "我知道了")))
}
}])
}(c.default.Component)
}
