/**
 * Module: PopupWindow
 * Original ID: 167160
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

    var t = React.createElement("div", {

        className: "popup"
    }, React.createElement(l, {

    windowname: "createnewwishlist",
    headername: ResourceManager.getString("create_wish_list"),
    winwidth: 500,
    submitcall: e,
    oklabel: ResourceManager.getString("wish_list_add_text"),
    cancellable: ResourceManager.getString("cancel")
}));
ReactDOM.render(t, document.querySelector(".popupcontainer"))
};
var o = a(n(526209)),
i = a(n(186503)),
r = n(678797);
n(220403);
var l = t.PopupWindow = (0, i.default)({

    propTypes: {

        submitcall: o.default.func,
        windowname: o.default.string,
        oklabel: o.default.string,
        cancellable: o.default.string,
        headername: o.default.string,
        contents: o.default.element,
        winwidth: o.default.number
    },
getInitialState: function() {

    return {

        isHovering: !1
    }
},
componentDidMount: function() {

    this.signalPopupSubmitted.listen(this.props.submitcall, this)
},
componentDidUpdate: function() {
},
componentWillUnmount: function() {

    this.signalPopupSubmitted.unlisten(this.props.submitcall, this)
},
handleMouseOver: function() {

    this.setState({

        isHovering: !0
    })
},
handleMouseOut: function() {

    this.setState({

        isHovering: !1
    })
},
handleCancelClick: function() {

    return this._closePopup(), !1
},
_closePopup: function() {

    try {

        ReactDOM.unmountComponentAtNode(document.querySelector(".popupcontainer"))
    } catch (t) {

    log.logger("plugin.customizedmodeling").error(t);
    var e = "plugin.customizedmodeling error";
    HSApp.App.getApp().errorLogger.push(e, {

        errorStack: new Error(e),
        description: e,
        errorInfo: {

            info: error,
            path: {

                file: "homestyler-tools-web/web/plugin/customizedmodeling/ui/widgets/popupwindow.js",
                functionName: "_closePopup()"
            }
    }
})
}
},
handleOkClick: function(e) {

    return e  &&  e.stopPropagation ? e.stopPropagation() : window.event.cancelBubble = !0, e.preventDefault(), this.signalPopupSubmitted.dispatch(), this._closePopup(), !1
},
signalPopupSubmitted: new HSCore.Util.Signal(void 0),
render: function() {

    var e = this.state.isHovering ? " hover" : " ",
    t = {

        width: this.props.winwidth,
        left: (document.body.clientWidth - this.props.winwidth) / 2
    },
n = this.props.oklabel ? " " : " hidden ",
a = this.props.cancellable ? " " : " hidden ";
return React.createElement("div", {

    className: this.props.windowname
}, React.createElement("div", {

style: t,
ref: "popupwindow",
className: "diy-popupwindows md-modal md-effect-1 md-show"
}, React.createElement("div", {

className: "windowWrapper"
}, React.createElement("div", {

className: "windowHeader"
}, React.createElement("h2", {

className: "title"
}, this.props.headername), React.createElement("span", {

className: "popupwindow-close-btn",
onClick: this.handleCancelClick
}, React.createElement(r.IconfontView, {

showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "20px"
},
clickColor: "#396EFE",
hoverBgColor: "#f5f5f5",
bgExtendSize: 10
}))), React.createElement("div", {

className: "windowContents"
}, React.createElement("div", {

className: "contentsWrapper"
}, this.props.contents), React.createElement("div", {

className: "footerbuttons"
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
}, this.props.cancellable))))), React.createElement("div", {

className: "popupoverlay md-overlay",
onClick: this.handleCancelClick
}), React.createElement("div", {

className: "diy-files-uploader-container-mask"
}))
}
})
}
