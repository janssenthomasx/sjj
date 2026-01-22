/**
 * Module: module_479704
 * Original ID: 479704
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
p = a(n(515365)),
d = n(678797);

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
n(438612);
n(157769);
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t), (n = g(this, t, [e])).state = {

            isHovering: !1
        }, n.signalPopupSubmitted = new HSCore.Util.Signal(n), n.signalPopupCanceled = new HSCore.Util.Signal(n), n.handleCancelClick = n.handleCancelClick.bind(n), n.handleOkClick = n.handleOkClick.bind(n), n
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

key: "handleCancelClick",
value: function(e) {

    return e  &&  e.stopPropagation ? e.stopPropagation() : window.event.cancelBubble = !0, e  &&  e.preventDefault(), this.signalPopupCanceled.dispatch(), this._closePopup(), !1
}
}, {

key: "_closePopup",
value: function() {

    try {

        ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
    } catch (t) {

    c.default.logger.error(t);
    var e = "Close popup window error";
    HSApp.App.getApp().errorLogger.push(e, {

        errorStack: new Error(e),
        description: e,
        errorInfo: {

            info: t,
            path: {

                file: "homestyler-tools-web/web/plugin/commonUI/widgets/newpopupwindow.js",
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
        left: (document.body.clientWidth - this.props.winwidth) / 2
    };
this.props.winheight  &&  (t.height = this.props.winheight, t.top = this.props.wintop);
var n = this.props.oklabel ? " " : " hidden ",
a = this.props.cancellabel ? " " : " hidden ";
return React.createElement("div", {

    className: this.props.windowname
}, React.createElement("div", {

style: t,
ref: "popupwindow",
className: "popupwindows md-modal md-effect-1 md-show"
}, React.createElement("div", {

className: "windowWrapper popup-window"
}, React.createElement("div", {

className: "windowHeader window-header",
ref: "tooltipContainer"
}, React.createElement("h2", {

className: "title"
}, this.props.headername), React.createElement("span", {

className: "popupwindow-close-btn",
onClick: this.handleCancelClick
}, React.createElement(d.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), React.createElement("div", {

className: "windowContents window-contents"
}, React.createElement("div", {

className: "contentsWrapper"
}, this.props.contents), React.createElement("div", {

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
}, this.props.cancellabel))))), React.createElement("div", {

className: "popupoverlay md-overlay",
onClick: this.handleCancelClick
}))
}
}])
}(React.Component)).propTypes = {

submitcall: u.default.func,
cancelcall: u.default.func,
windowname: u.default.string,
oklabel: u.default.string,
cancellabel: u.default.string,
headername: u.default.string,
contents: u.default.element,
winwidth: u.default.number,
winheight: u.default.number,
hasHelp: u.default.bool
}
}
