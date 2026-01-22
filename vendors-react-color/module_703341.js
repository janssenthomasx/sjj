/**
 * Module: module_703341
 * Original ID: 703341
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(1244)),
o = r(n(446170)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(556071)),
c = r(n(664245)),
s = r(n(304883)),
f = r(n(448206)),
d = r(n(166861)),
p = r(n(730722)),
v = n(496387),
h = r(n(689855));

function y() {
}
var m = function(e) {

    (0, u.default)(n, e);
    var t = (0, c.default)(n);

    function n(e) {

        var r;
        (0, i.default)(this, n),
        (r = t.call(this, e)).stars = void 0,
        r.rate = void 0,
        r.onHover = function(e, t) {

            var n = r.props.onHoverChange,
            a = r.getStarValue(t, e.pageX);
            a  ! ==   r.state.cleanedValue  &&  r.setState({

                hoverValue: a,
                cleanedValue: null
            }),
        n(a)
    },
r.onMouseLeave = function() {

    var e = r.props.onHoverChange;
    r.setState({

        hoverValue: void 0,
        cleanedValue: null
    }),
e(void 0)
},
r.onClick = function(e, t) {

    var n = r.props.allowClear,
    a = r.state.value,
    o = r.getStarValue(t, e.pageX),
    i = !1;
    n  &&  (i = o   == =  a),
    r.onMouseLeave(),
    r.changeValue(i ? 0 : o),
    r.setState({

        cleanedValue: i ? o : null
    })
},
r.onFocus = function() {

    var e = r.props.onFocus;
    r.setState({

        focused: !0
    }),
e  &&  e()
},
r.onBlur = function() {

    var e = r.props.onBlur;
    r.setState({

        focused: !1
    }),
e  &&  e()
},
r.onKeyDown = function(e) {

    var t = e.keyCode,
    n = r.props,
    a = n.count,
    o = n.allowHalf,
    i = n.onKeyDown,
    l = "rtl"   == =  n.direction,
    u = r.state.value;
    t   == =  p.default.RIGHT  &&  u < a  &&  !l ? (u  +=  o ? .5 : 1, r.changeValue(u), e.preventDefault()) : t   == =  p.default.LEFT  &&  u > 0  &&  !l  ||  t   == =  p.default.RIGHT  &&  u > 0  &&  l ? (u  -=  o ? .5 : 1, r.changeValue(u), e.preventDefault()) : t   == =  p.default.LEFT  &&  u < a  &&  l  &&  (u  +=  o ? .5 : 1, r.changeValue(u), e.preventDefault()),
    i  &&  i(e)
},
r.saveRef = function(e) {

    return function(t) {

        r.stars[e] = t
    }
},
r.saveRate = function(e) {

    r.rate = e
};
var a = e.value;
return void 0   == =  a  &&  (a = e.defaultValue),
r.stars = {
},
r.state = {

    value: a,
    focused: !1,
    cleanedValue: null
},
r
}
return (0, l.default)(n, [{

        key: "componentDidMount",
        value: function() {

            var e = this.props,
            t = e.autoFocus,
            n = e.disabled;
            t  &&  !n  &&  this.focus()
        }
}, {

key: "getStarDOM",
value: function(e) {

    return (0, f.default)(this.stars[e])
}
}, {

key: "getStarValue",
value: function(e, t) {

    var n = this.props,
    r = n.allowHalf,
    a = "rtl"   == =  n.direction,
    o = e + 1;
    if (r) {

        var i = this.getStarDOM(e),
        l = (0, v.getOffsetLeft)(i),
        u = i.clientWidth;
        (a  &&  t - l > u / 2  ||  !a  &&  t - l < u / 2)  &&  (o  -=  .5)
    }
return o
}
}, {

key: "focus",
value: function() {

    this.props.disabled  ||  this.rate.focus()
}
}, {

key: "blur",
value: function() {

    this.props.disabled  ||  this.rate.blur()
}
}, {

key: "changeValue",
value: function(e) {

    var t = this.props.onChange;
    "value" in this.props  ||  this.setState({

        value: e
    }), t(e)
}
}, {

key: "render",
value: function() {

    for (var e = this.props, t = e.count, n = e.allowHalf, r = e.style, a = e.id, i = e.prefixCls, l = e.disabled, u = e.className, c = e.character, f = e.characterRender, p = e.tabIndex, v = e.direction, y = this.state, m = y.value, g = y.hoverValue, b = y.focused, w = [], k = l ? "".concat(i, "-disabled") : "", C = 0; C < t; C  +=  1) w.push(s.default.createElement(h.default, {

        ref: this.saveRef(C),
        index: C,
        count: t,
        disabled: l,
        prefixCls: "".concat(i, "-star"),
        allowHalf: n,
        value: void 0   == =  g ? m : g,
        onClick: this.onClick,
        onHover: this.onHover,
        key: C,
        character: c,
        characterRender: f,
        focused: b
    }));
var E = (0, d.default)(i, k, u, (0, o.default)({
}, "".concat(i, "-rtl"), "rtl"   == =  v));
return s.default.createElement("ul", {

    className: E,
    style: r,
    id: a,
    onMouseLeave: l ? null : this.onMouseLeave,
    tabIndex: l ? -1 : p,
    onFocus: l ? null : this.onFocus,
    onBlur: l ? null : this.onBlur,
    onKeyDown: l ? null : this.onKeyDown,
    ref: this.saveRate,
    role: "radiogroup"
}, w)
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    return "value" in e  &&  void 0  ! ==   e.value ? (0, a.default)((0, a.default)({
    }, t), {
}, {

value: e.value
}) : t
}
}]),
n
}(s.default.Component);
m.defaultProps = {

    defaultValue: 0,
    count: 5,
    allowHalf: !1,
    allowClear: !0,
    style: {
    },
prefixCls: "rc-rate",
onChange: y,
character: "★",
onHoverChange: y,
tabIndex: 0,
direction: "ltr"
};
t.default = m
}
