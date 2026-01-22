/**
 * Module: module_91658
 * Original ID: 91658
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
c = a(n(970102)),
u = a(n(526209)),
p = a(n(515365));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
n(438612);
n(157769);
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t), (n = d(this, t, [e])).state = {

            isHovering: !1
        }, n.x = e.winright, n.y = e.wintop  ||  0, n.signalPopupSubmitted = new HSCore.Util.Signal(n), n.signalPopupCanceled = new HSCore.Util.Signal(n), n.handleCancelClick = n.handleCancelClick.bind(n), n.handleOkClick = n.handleOkClick.bind(n), n.moving = !1, n.lastX = null, n.lastY = null, document.onmouseup = function(e) {

        return n.onMouseUp(e)
    }, document.onmousemove = function(e) {

    return n.onMouseMove(e)
}, n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.signalPopupSubmitted.listen(this.props.submitcall, this), this.props.cancelcall  &&  this.signalPopupCanceled.listen(this.props.cancelcall, this), this.props.hasHelp  &&  p.default.create(this.refs.tooltipContainer, {

                src: "plugin/commonUI/res/question.svg",
                tooltip: this.props.tooltip,
                popover: this.props.popover
            })
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.signalPopupSubmitted.unlisten(this.props.submitcall, this), this.props.cancelcall  &&  this.signalPopupCanceled.unlisten(this.props.cancelcall, this)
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

key: "onMouseDown",
value: function(e) {

    this.moving = !0, this.lastX = e.clientX, this.lastY = e.clientY, this.beginX = this.x, this.beginY = this.y
}
}, {

key: "onMouseUp",
value: function() {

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
    this.x = this.beginX - t, this.y = this.beginY + n, this.refs.dragPopupWindow.style.right = this.x + "px", this.refs.dragPopupWindow.style.top = this.y + "px"
}
}, {

key: "handleCancelClick",
value: function(e, t) {

    return e  &&  e.stopPropagation ? e.stopPropagation() : window.event.cancelBubble = !0, e  &&  e.preventDefault(), t  ||  this.props.cancelCmd(), this.signalPopupCanceled.dispatch(), this._closePopup(), !1
}
}, {

key: "_closePopup",
value: function() {

    try {

        ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
    } catch (t) {

    c.default.logger.error(t);
    var e = "Close dragPopup window error";
    HSApp.App.getApp().errorLogger.push(e, {

        errorStack: new Error(e),
        description: e,
        errorInfo: {

            info: t,
            path: {

                file: "homestyler-tools-web/web/plugin/commonUI/widgets/newdragpopupwindow.js",
                functionName: "_closePopup()"
            }
    }
})
}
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

        width: this.props.winwidth,
        right: this.props.winright  ||  (document.body.clientWidth - this.props.winwidth) / 2
    };
this.props.winheight  &&  (t.height = this.props.winheight), t.top = this.props.wintop  ||  0, this.props.winMaxheight  &&  (t.maxHeight = this.props.winMaxheight);
var n = this.props.oklabel ? " " : " hidden ",
a = this.props.cancellabel ? " " : " hidden ";
return React.createElement("div", {

    className: this.props.windowname
}, React.createElement("div", {

style: t,
ref: "dragPopupWindow",
className: "DragPopupWindows md-modal-c md-effect-1 md-show"
}, React.createElement("div", {

className: "windowWrapper popup-window"
}, React.createElement("div", {

className: "windowHeader window-header",
ref: "tooltipContainer",
onMouseDown: this.onMouseDown.bind(this)
}, React.createElement("h2", {

className: "title"
}, this.props.headername)), React.createElement("div", {

className: "windowContents window-contents"
}, React.createElement("div", {

className: "contentsWrapper"
}, this.props.contents)), React.createElement("div", {

className: "footerbuttons footer-buttons"
}, React.createElement("button", {

type: "button",
onClick: this.handleOkClick,
onMouseOver: this.handleMouseOver,
onMouseOut: this.handleMouseOut,
className: "btn btn-primary" + n + e
}, this.props.oklabel), React.createElement("button", {

type: "button",
onClick: this.handleCancelClick,
className: "btn btn-default" + a
}, this.props.cancellabel)))), React.createElement("div", {

className: "popupoverlay md-overlay",
onClick: this.handleCancelClick
}))
}
}])
}(React.Component)).propTypes = {

submitcall: u.default.func,
cancelcall: u.default.func,
cancelCmd: u.default.func,
windowname: u.default.string,
oklabel: u.default.string,
cancellabel: u.default.string,
headername: u.default.string,
contents: u.default.element,
winwidth: u.default.number,
winleft: u.default.number,
winheight: u.default.number,
hasHelp: u.default.bool
}
}
