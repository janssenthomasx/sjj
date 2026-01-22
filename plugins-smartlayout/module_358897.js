/**
 * Module: module_358897
 * Original ID: 358897
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209));
n(141953);
var u = n(678797),
d = n(500992);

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
var m = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e]))._lastRenderMode = void 0,
        n.state = {

            showList: !1
        },
    n.signalHook = new HSCore.Util.SignalHook(n),
    n.documentClickedHidePopup = n.documentClickedHidePopup.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_renderingModeValueChange",
        value: function(e) {

            "renderingMode"   == =  e.data.fieldName  &&  (this._lastRenderMode = e.data.oldValue, this.forceUpdate())
        }
}, {

key: "componentDidMount",
value: function() {

    this.signalHook.listen(HSApp.App.getApp().appSettings.signalValueChanged, this._renderingModeValueChange), document.addEventListener("mousedown", this.documentClickedHidePopup)
}
}, {

key: "componentWillUnmount",
value: function() {

    this.signalHook.dispose(), document.removeEventListener("mousedown", this.documentClickedHidePopup)
}
}, {

key: "documentClickedHidePopup",
value: function(e) {

    if (this.state.showList) {

        var t = $(".material-dropdown-list");
        (!t.is(e.target)  &&  0   == =  t.has(e.target).length  ||  3   == =  e.which)  &&  this.setState({

            showList: !1
        })
}
}
}, {

key: "currentmaterialOnClick",
value: function() {

    this.state.showList ? this.setState({

        showList: !1
    }) : this.setState({

    showList: !0
})
}
}, {

key: "selectItemImgHoverStatus",
value: function() {

    this.setState({

        selectItemImgHover: !0
    })
}
}, {

key: "selectItemImgNormalStatus",
value: function() {

    this.setState({

        selectItemImgHover: !1
    })
}
}, {

key: "render",
value: function() {

    var e, t, n = this,
    o = this.props.data,
    a = o.disable,
    i = void 0  ! ==   a  &&  a,
    r = "",
    l = [],
    s = this.state.showList,
    c = "current-material",
    p = HSApp.App.RenderingMode.Shading,
    g = HSApp.App.getApp().appSettings.renderingMode  ||  p,
    m = o.options.find((function(e) {

        return e.id   == =  g
    }));
return o.options.forEach((function(a) {

    var i;
    m ? g   == =  a.id  &&  (e = a.iconType, i = "active", t = a.label) : a.id   == =  n._lastRenderMode  &&  (e = a.iconType, i = "active", t = a.label), l.push(React.createElement("div", {

        className: "dropdown-ul-item ".concat(i),
        onClick: function() {

            o.onchange(a.id), n.setState({

                showList: !1
            })
    }
}, React.createElement("span", {

className: "ul-item-img"
}, React.createElement(u.IconfontView, {

showType: a.iconType,
customStyle: {

    fontSize: "20px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
})), React.createElement("span", {

className: "ul-item-label"
}, " ", a.label), React.createElement("span", {

className: "ul-item-hotkey"
}, " ", a.hotKey)))
})), this.state.selectItemImgHover  &&  (c  +=  " hover-material"), r = React.createElement(d.Tooltip, {

placement: "top",
trigger: "hover",
title: t,
color: "dark"
}, React.createElement("div", {

className: c,
onMouseEnter: function() {

    return n.selectItemImgHoverStatus()
},
onMouseLeave: function() {

    return n.selectItemImgNormalStatus()
},
onClick: function() {

    return n.currentmaterialOnClick()
}
}, React.createElement(u.IconfontView, {

showType: e,
customClass: "current-material-img",
customStyle: {

    fontSize: "20px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
}), React.createElement("div", {

className: "current-material-drop-icon"
}, React.createElement(u.IconfontView, {

showType: "hs_xiao_shijiantou_tuozhan",
customStyle: {

    fontSize: "6px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
})))), s  &&  (r = React.createElement("div", {

className: c,
onMouseEnter: function() {

    return n.selectItemImgHoverStatus()
},
onMouseLeave: function() {

    return n.selectItemImgNormalStatus()
},
onClick: function() {

    return n.currentmaterialOnClick()
}
}, React.createElement(u.IconfontView, {

showType: e,
customClass: "current-material-img",
customStyle: {

    fontSize: "20px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
}), React.createElement("div", {

className: "current-material-drop-icon"
}, React.createElement(u.IconfontView, {

showType: "hs_xiao_shijiantou_tuozhan",
customStyle: {

    fontSize: "6px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
})))), React.createElement("div", {

className: "material-dropdown-list ".concat(i  &&  "disable")
}, r, s  &&  React.createElement("ul", {

role: "menu",
className: "material-dropdown-ul"
}, l))
}
}])
}(React.Component);
m.propTypes = {

    data: c.default.object
},
m.defaultProps = {

    data: {
    }
}
}
