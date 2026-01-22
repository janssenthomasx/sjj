/**
 * Module: module_28394
 * Original ID: 28394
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
u = a(n(276033)),
p = n(635589);
n(420305);
var d = n(678797);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).signalPopupSubmitted = new p.HSCore.Util.Signal(n),
        n.handleCancelClick = function() {

            return n._closePopup(),
            !1
        },
    n.state = {

        isHovering: !1
    },
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.signalPopupSubmitted.listen(this.props.submitcall, this)
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.signalPopupSubmitted.unlisten(this.props.submitcall, this)
}
}, {

key: "handleMouseOver",
value: function() {

    this.setState({

        isHovering: !0
    })
}
}, {

key: "handleMouseOut",
value: function() {

    this.setState({

        isHovering: !1
    })
}
}, {

key: "_closePopup",
value: function() {

    u.default.unmountComponentAtNode(document.querySelector(".popupcontainer"))
}
}, {

key: "handleOkClick",
value: function(e) {

    return e  &&  e.stopPropagation ? e.stopPropagation() : window.event.cancelBubble = !0, e.preventDefault(), this.signalPopupSubmitted.dispatch(), this._closePopup(), !1
}
}, {

key: "render",
value: function() {

    var e = this.state.isHovering ? " hover" : " ",
    t = {

        width: this.props.winwidth
    },
n = this.props.oklabel ? " " : " hidden ",
a = this.props.cancellable ? " " : " hidden ";
return c.default.createElement("div", {

    className: this.props.windowname
}, c.default.createElement("div", {

style: t,
ref: "popupwindow",
className: "popupwindows md-modal md-show"
}, c.default.createElement("div", {

className: "windowWrapper"
}, c.default.createElement("div", {

className: "windowHeader"
}, c.default.createElement("h2", {

className: "title"
}, this.props.headername), c.default.createElement("span", {

className: "popupwindow-close-btn",
onClick: this.handleCancelClick
}, c.default.createElement(d.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), c.default.createElement("div", {

className: "windowContents"
}, c.default.createElement("div", {

className: "contentsWrapper"
}, this.props.contents), c.default.createElement("div", {

className: "footerbuttons"
}, c.default.createElement("button", {

type: "button",
onClick: this.handleOkClick,
onMouseOver: this.handleMouseOver,
onMouseOut: this.handleMouseOut,
className: "btn btn-primary" + n + e
}, this.props.oklabel), c.default.createElement("button", {

type: "button",
onClick: this.handleCancelClick,
className: "btn btn-default" + a
}, this.props.cancellable))))), c.default.createElement("div", {

className: "popupoverlay md-overlay",
onClick: this.handleCancelClick
}))
}
}])
}(c.default.Component)
}
