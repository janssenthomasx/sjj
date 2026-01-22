/**
 * Module: module_884202
 * Original ID: 884202
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(304883)),
c = a(n(602889)),
d = n(500992);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
n(572825);
var g = function(e) {

    function t(e) {

        var n,
        a;
        return (0, r.default)(this, t),
        (a = p(this, t, [e])).hoverActionTimer = void 0,
        a.sliderInputGroupRef = void 0,
        a.handleProportionalClick = a.handleProportionalClick.bind(a),
        a.sliderInputGroupRef = u.default.createRef(),
        a.hoverActionTimer = null,
        a.state = {

            showTooltip: null   == =  (n = a.props.data.proportionalOption)  ||  void 0   == =  n ? void 0 : n.showTooltip,
            isHoverAction: !1,
            proportionalIconOffset: void 0
        },
    a
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t, n;
            (null   == =  (t = e.data.proportionalOption)  ||  void 0   == =  t ? void 0 : t.showTooltip)  ! ==   this.state.showTooltip  &&  this.setState({

                showTooltip: null   == =  (n = e.data.proportionalOption)  ||  void 0   == =  n ? void 0 : n.showTooltip,
                isHoverAction: !1
            });
        this.hoverActionTimer  &&  (clearTimeout(this.hoverActionTimer), this.hoverActionTimer = null)
    }
}, {

key: "handleProportionalClick",
value: function() {

    var e = this.props.data.proportionalOption;
    null  !=  e  &&  e.disabled  ||  (null  ==  e ? void 0 : e.onChange)  &&  e.onChange(!e.checked)
}
}, {

key: "getproportionalIcon",
value: function(e, t, n) {

    var a = this;
    this.state.isHoverAction  ||  (this.hoverActionTimer  &&  (clearTimeout(this.hoverActionTimer), this.hoverActionTimer = null), this.hoverActionTimer = setTimeout((function() {

        a.setState({

            isHoverAction: !0
        })
}), 500));
var r = u.default.createElement("span", {

    className: "property-bar-slider-input-proportional-icon",
    onClick: this.handleProportionalClick,
    style: {

        top: t
    }
}, u.default.createElement(d.IconfontView, {

showType: "".concat(null  !=  e  &&  e.checked ? "hs_mian_lianjie" : "hs_mian_jiebang"),
customStyle: {

    color: null  !=  e  &&  e.disabled ? "#EAECF1" : this.state.isHoverAction ? null  !=  e  &&  e.checked ? "#33353B" : "#979797" : "#396EFE",
    fontSize: "".concat(16, "px")
},
bgExtendSize: 0
}));
return n ? u.default.createElement(d.Tooltip, {

    title: null  !=  e  &&  e.checked ? ResourceManager.getString("plugin_cancel_scalecontent_su") : ResourceManager.getString("plugin_scalecontent_su"),
    placement: "topRight",
    arrowPointAtCenter: !0,
    overlayClassName: "property-bar-slider-input-proportional-tooltip",
    color: "dark"
}, r) : r
}
}, {

key: "renderContent",
value: function(e) {

    var t = this.props.data.parentTips;
    return t ? u.default.createElement(d.Tooltip, {

        placement: "left",
        title: t,
        color: "dark",
        getPopupContainer: function(e) {

            return e
        },
    overlayClassName: "property-bar-parent-tips"
}, e) : e
}
}, {

key: "getElementSize",
value: function(e) {

    return e.getBoundingClientRect()
}
}, {

key: "computerProportionalIconOffset",
value: function() {

    var e = this.getElementSize(this.sliderInputGroupRef.current),
    t = this.sliderInputGroupRef.current.querySelectorAll(".property-bar-slider-input-wrapper");
    if (!(t.length  <=  1)) {

        var n = t[0],
        a = t[t.length - 1],
        r = this.getElementSize(n),
        o = (this.getElementSize(a), r.height - 12 - 7),
        i = e.height - 12 - 7;
        this.setState({

            proportionalIconOffset: (o + i) / 2
        })
}
}
}, {

key: "componentDidMount",
value: function() {

    this.computerProportionalIconOffset()
}
}, {

key: "render",
value: function() {

    var e = this.props.data,
    t = e.sliderInputOptions,
    n = e.proportionalOption,
    a = this.state.proportionalIconOffset;
    return this.renderContent(u.default.createElement("div", {

        className: "property-bar-slider-input-group-wrapper"
    }, u.default.createElement("div", {

    ref: this.sliderInputGroupRef,
    className: "property-bar-slider-input-group \n ".concat(n ? "property-bar-slider-input-group-proportional" : "", " \n ").concat(null  !=  n  &&  n.checked ? "property-bar-slider-input-group-proportional-checked" : "", "\n ").concat(null  !=  n  &&  n.disabled ? "property-bar-slider-input-group-proportional-disabled" : "")
}, t.map((function(e) {

return u.default.createElement("div", {

    className: "property-bar-slider-input-wrapper"
}, u.default.createElement(c.default, {

data: e
}))
})), n  &&  !!a  &&  this.getproportionalIcon(n, a, !!this.state.showTooltip))))
}
}])
}(u.default.Component);
t.default = g
}
