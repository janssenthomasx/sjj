/**
 * Module: PopupWindow
 * Original ID: 424414
 * Exports: PopupWindow
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PopupWindow = void 0,
t.showPopup = function(e) {

    var t = g.default.createElement("p", null, g.default.createElement(u.CatalogInput, {

        inputtype: u.InputTypeEnum.Text,
        className: "wishlistname",
        placeholder: "Name this wish list"
    })),
n = g.default.createElement("div", {

    className: "popup"
}, g.default.createElement(h, {

windowname: "createnewwishlist",
headername: ResourceManager.getString("create_wish_list"),
contents: t,
winwidth: 500,
submitcall: e,
oklabel: ResourceManager.getString("wish_list_add_text"),
cancellabel: ResourceManager.getString("cancel")
}));
ReactDOM.render(n, document.querySelector(".popupcontainer"))
};
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(970102)),
u = n(969498),
p = a(n(515365)),
d = n(678797);
n(138867);
var g = a(n(304883));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var h = t.PopupWindow = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = f(this, t, [e])).signalPopupSubmitted = void 0,
        n.signalPopupCanceled = void 0,
        n.state = {

            isHovering: !1,
            isCloseIconHover: !1,
            visible: !0
        },
    n.handleMouseOver = n.handleMouseOver.bind(n),
    n.handleMouseOut = n.handleMouseOut.bind(n),
    n.handleCloseIconMouseOver = n.handleCloseIconMouseOver.bind(n),
    n.handleCloseIconMouseOut = n.handleCloseIconMouseOut.bind(n),
    n.handleCancelClick = n.handleCancelClick.bind(n),
    n.handleOkClick = n.handleOkClick.bind(n),
    n.signalPopupSubmitted = new HSCore.Util.Signal(n),
    n.signalPopupCanceled = new HSCore.Util.Signal(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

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

key: "handleCloseIconMouseOver",
value: function() {

    this.setState({

        isCloseIconHover: !0
    })
}
}, {

key: "handleCloseIconMouseOut",
value: function() {

    this.setState({

        isCloseIconHover: !1
    })
}
}, {

key: "handleCancelClick",
value: function(e) {

    return this.props.maskClosable  ||  (e  &&  e.stopPropagation ? e.stopPropagation() : window.event  &&  (window.event.cancelBubble = !0), e  &&  e.preventDefault(), this.signalPopupCanceled.dispatch(), this._closePopup()), !1
}
}, {

key: "setVisible",
value: function(e) {

    this.setState({

        visible: e
    })
}
}, {

key: "_closePopup",
value: function() {

    try {

        ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
    } catch (e) {

    c.default.logger().error(e)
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

        width: this.props.winwidth
    };
this.props.winheight  &&  (t.height = this.props.winheight);
var n = this.props.oklabel ? " " : " hidden ",
a = this.props.cancellabel ? " " : " hidden ";
return g.default.createElement("div", {

    className: "".concat(this.props.windowname, " popupwindows-wrapper"),
    style: {

        display: this.state.visible ? "block" : "none",
        paddingTop: 15
    }
}, g.default.createElement("div", {

style: t,
ref: "popupwindow",
className: "popupwindows md-modal md-effect-1 md-show"
}, g.default.createElement("div", {

className: "windowWrapper"
}, g.default.createElement("div", {

className: "windowHeader",
ref: "tooltipContainer"
}, g.default.createElement("h2", {

className: "title"
}, this.props.headername), g.default.createElement("span", {

className: "popupwindow-close-btn",
onClick: this.handleCancelClick
}, g.default.createElement(d.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), g.default.createElement("div", {

className: "windowContents"
}, g.default.createElement("div", {

className: "contentsWrapper"
}, this.props.contents), g.default.createElement("div", {

className: "footerbuttons"
}, g.default.createElement("button", {

type: "button",
onClick: this.handleCancelClick,
className: "btn btn-default" + a
}, this.props.cancellabel), g.default.createElement("button", {

type: "button",
onClick: this.handleOkClick,
onMouseOver: this.handleMouseOver,
onMouseOut: this.handleMouseOut,
className: "btn btn-primary" + n + e
}, this.props.oklabel))))), g.default.createElement("div", {

className: "popupoverlay md-overlay",
onClick: this.handleCancelClick
}))
}
}])
}(g.default.Component)
}
