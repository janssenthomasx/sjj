/**
 * Module: RenderPreviewWidget
 * Original ID: 51531
 * Exports: RenderPreviewWidget
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RenderPreviewWidget = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(877740)),
u = o(n(731032));
n(772375);
var d = n(538639);

function p(e, t, n) {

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
t.RenderPreviewWidget = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = p(this, t, [e])).hidePreviewDialog = function() {

            n.setState({

                showPreviewDialog: !1,
                url: ""
            })
    },
n.showPopover = function() {

    return React.createElement("div", {

        className: "render-preview-tips-img-container"
    }, React.createElement("div", {

    className: "render-preview-tips-img-padding"
}, React.createElement("img", {

className: "render-preview-tips-img",
src: n.state.url,
alt: "",
onClick: function() {

    n.setState({

        showPreviewDialog: !0,
        showPreviewTips: !1
    })
}
}), React.createElement("img", {

className: "render-preview-tips-close",
onClick: function() {

    n.setState({

        showPreviewTips: !1,
        url: ""
    })
},
src: u.default
})))
};
var o = e.data,
i = o.isActive;
return void 0   == =  i  &&  (i = !1),
n.signalRenderPreviewCompleted = o.signalRenderPreviewCompleted,
n.signalRenderPreviewWillStart = o.signalRenderPreviewWillStart,
n.signalRenderPreviewCompleted  &&  n.signalRenderPreviewCompleted.listen(n.renderpreviewCompleted, n),
n.signalRenderPreviewWillStart  &&  n.signalRenderPreviewWillStart.listen(n.renderpreviewWillStart, n),
n.state = {

    isHover: !1,
    isActive: i,
    showPreviewDialog: !1,
    url: "",
    showPreviewTips: !1
},
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data.isActive;
            void 0   == =  t  &&  (t = !1), this.setState({

                isActive: t
            })
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.signalRenderPreviewCompleted  &&  this.signalRenderPreviewCompleted.unlisten(this.renderpreviewCompleted, this), this.signalRenderPreviewWillStart  &&  this.signalRenderPreviewWillStart.unlisten(this.renderpreviewWillStart, this), this.imageButtonToolTip  &&  this.imageButtonToolTip.close()
}
}, {

key: "onclick",
value: function(e) {

    this.props.data.onclick  &&  this.props.data.onclick(e);
    var t = this.state.isActive;
    this.setState({

        isActive: !t,
        showPreviewTips: !0
    })
}
}, {

key: "onmouseenter",
value: function() {

    this.setState({

        isHover: !0
    }), this.props.data.onmouseenter  &&  this.props.data.onmouseenter()
}
}, {

key: "onmouseleave",
value: function() {

    this.setState({

        isHover: !1
    }), this.props.data.onmouseleave  &&  this.props.data.onmouseleave()
}
}, {

key: "renderpreviewCompleted",
value: function(e) {

    var t = e.data;
    this.state.showPreviewTips  &&  this.setState({

        url: t
    })
}
}, {

key: "renderpreviewWillStart",
value: function(e) {

    this.setState({

        showPreviewTips: !0,
        url: c.default
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.className,
    o = t.tooltipClassName,
    a = t.tooltip,
    i = t.hasBottomTriangle,
    r = t.keepClickStatus,
    l = t.imgNormalSrc,
    s = t.imgHoverSrc,
    c = t.imgClickSrc,
    u = "renderpreviewwidget-wrapper ";
    n  &&  (u  +=  n), void 0   == =  r  &&  (r = !1);
    var p = l,
    g = this.state,
    m = g.isHover;
    g.isActive  &&  r ? p = c  ||  s : m  &&  (p = s), void 0   == =  i  &&  (i = !1);
    var h = "renderpreviewwidget-triangle ";
    return i  ||  (h  +=  "hide "), React.createElement(d.Popover, {

        overlayClassName: "render-component-button-popover render-submit-preview-tips",
        content: this.showPopover(),
        title: !1,
        placement: "top",
        arrowPointAtCenter: !0,
        autoAdjustOverflow: !1,
        visible: this.state.showPreviewTips
    }, React.createElement("div", {

    className: u
}, React.createElement(HSApp.UI.Popover.Tooltip, {

className: o,
placement: "top",
trigger: "hover",
delay: 200,
title: a,
ref: function(t) {

    e.imageButtonToolTip = t
}
}, React.createElement("div", {

className: "renderpreviewwidget-center",
onMouseEnter: function() {

    return e.onmouseenter()
},
onClick: function(t) {

    return e.onclick(t)
},
onMouseLeave: function() {

    return e.onmouseleave()
}
}, React.createElement("img", {

src: p,
alt: "img",
className: "renderpreviewwidget-image"
}), React.createElement("div", {

className: h
}))), React.createElement(d.Modal, {

title: ResourceManager.getString("plugin_render_preview_dialog_title"),
wrapClassName: "render-preview-dialog",
visible: this.state.showPreviewDialog,
width: "800",
true: !0,
footer: null,
onCancel: this.hidePreviewDialog
}, React.createElement("div", {

className: "render-preview-dialog-content"
}, React.createElement("div", {

className: "render-preview-dialog-img-container"
}, React.createElement("img", {

className: "render-preview-dialog-img",
src: this.state.url,
alt: ""
}))))))
}
}])
}(React.Component)
}
