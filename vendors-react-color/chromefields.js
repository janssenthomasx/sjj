/**
 * Module: ChromeFields
 * Original ID: 630276
 * Exports: ChromeFields
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChromeFields = void 0;
var a = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var r = t[n];
            r.enumerable = r.enumerable  ||  !1,
            r.configurable = !0,
            "value" in r  &&  (r.writable = !0),
            Object.defineProperty(e, r.key, r)
        }
}
return function(t, n, r) {

    return n  &&  e(t.prototype, n),
    r  &&  e(t, r),
    t
}
}(),
o = s(n(304883)),
i = s(n(338082)),
l = s(n(922918)),
u = n(581680),
c = s(n(594154));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}

function f(e, t) {

    if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
}
var d = t.ChromeFields = function(e) {

    function t() {

        var e,
        n,
        r;
        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    for (var a = arguments.length, o = Array(a), i = 0; i < a; i++) o[i] = arguments[i];
    return n = r = f(this, (e = t.__proto__  ||  Object.getPrototypeOf(t)).call.apply(e, [this].concat(o))),
    r.state = {

        view: ""
    },
r.toggleViews = function() {

    "hex"   == =  r.state.view ? r.setState({

        view: "rgb"
    }) : "rgb"   == =  r.state.view ? r.setState({

    view: "hsl"
}) : "hsl"   == =  r.state.view  &&  (1   == =  r.props.hsl.a ? r.setState({

view: "hex"
}) : r.setState({

view: "rgb"
}))
},
r.handleChange = function(e, t) {

    e.hex ? l.default.isValidHex(e.hex)  &&  r.props.onChange({

        hex: e.hex,
        source: "hex"
    }, t) : e.r  ||  e.g  ||  e.b ? r.props.onChange({

    r: e.r  ||  r.props.rgb.r,
    g: e.g  ||  r.props.rgb.g,
    b: e.b  ||  r.props.rgb.b,
    source: "rgb"
}, t) : e.a ? (e.a < 0 ? e.a = 0 : e.a > 1  &&  (e.a = 1), r.props.onChange({

h: r.props.hsl.h,
s: r.props.hsl.s,
l: r.props.hsl.l,
a: Math.round(100 * e.a) / 100,
source: "rgb"
}, t)) : (e.h  ||  e.s  ||  e.l)  &&  ("string"  ==  typeof e.s  &&  e.s.includes("%")  &&  (e.s = e.s.replace("%", "")), "string"  ==  typeof e.l  &&  e.l.includes("%")  &&  (e.l = e.l.replace("%", "")), r.props.onChange({

h: e.h  ||  r.props.hsl.h,
s: Number(e.s  &&  e.s  ||  r.props.hsl.s),
l: Number(e.l  &&  e.l  ||  r.props.hsl.l),
source: "hsl"
}, t))
},
r.showHighlight = function(e) {

    e.currentTarget.style.background = "#eee"
},
r.hideHighlight = function(e) {

    e.currentTarget.style.background = "transparent"
},
f(r, n)
}
return function(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function, not " + r(t));
    e.prototype = Object.create(t  &&  t.prototype, {

        constructor: {

            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}),
t  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
}(t, e),
a(t, [{

        key: "componentDidMount",
        value: function() {

            1   == =  this.props.hsl.a  &&  "hex"  ! ==   this.state.view ? this.setState({

                view: "hex"
            }) : "rgb"  ! ==   this.state.view  &&  "hsl"  ! ==   this.state.view  &&  this.setState({

            view: "rgb"
        })
}
}, {

key: "componentWillReceiveProps",
value: function(e) {

    1  ! ==   e.hsl.a  &&  "hex"   == =  this.state.view  &&  this.setState({

        view: "rgb"
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = (0, i.default)({

        default: {

            wrap: {

                paddingTop: "16px",
                display: "flex"
            },
        fields: {

            flex: "1",
            display: "flex",
            marginLeft: "-6px"
        },
    field: {

        paddingLeft: "6px",
        width: "100%"
    },
alpha: {

    paddingLeft: "6px",
    width: "100%"
},
toggle: {

    width: "32px",
    textAlign: "right",
    position: "relative"
},
icon: {

    marginRight: "-4px",
    marginTop: "12px",
    cursor: "pointer",
    position: "relative"
},
iconHighlight: {

    position: "absolute",
    width: "24px",
    height: "28px",
    background: "#eee",
    borderRadius: "4px",
    top: "10px",
    left: "12px",
    display: "none"
},
input: {

    fontSize: "11px",
    color: "#333",
    width: "100%",
    borderRadius: "2px",
    border: "none",
    boxShadow: "inset 0 0 0 1px #dadada",
    height: "21px",
    textAlign: "center"
},
label: {

    textTransform: "uppercase",
    fontSize: "11px",
    lineHeight: "11px",
    color: "#969696",
    textAlign: "center",
    display: "block",
    marginTop: "12px"
},
svg: {

    fill: "#333",
    width: "24px",
    height: "24px",
    border: "1px transparent solid",
    borderRadius: "5px"
}
},
disableAlpha: {

    alpha: {

        display: "none"
    }
}
}, this.props, this.state),
n = void 0;
return "hex"   == =  this.state.view ? n = o.default.createElement("div", {

    style: t.fields,
    className: "flexbox-fix"
}, o.default.createElement("div", {

style: t.field
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "hex",
value: this.props.hex,
onChange: this.handleChange
}))) : "rgb"   == =  this.state.view ? n = o.default.createElement("div", {

style: t.fields,
className: "flexbox-fix"
}, o.default.createElement("div", {

style: t.field
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "r",
value: this.props.rgb.r,
onChange: this.handleChange
})), o.default.createElement("div", {

style: t.field
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "g",
value: this.props.rgb.g,
onChange: this.handleChange
})), o.default.createElement("div", {

style: t.field
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "b",
value: this.props.rgb.b,
onChange: this.handleChange
})), o.default.createElement("div", {

style: t.alpha
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "a",
value: this.props.rgb.a,
arrowOffset: .01,
onChange: this.handleChange
}))) : "hsl"   == =  this.state.view  &&  (n = o.default.createElement("div", {

style: t.fields,
className: "flexbox-fix"
}, o.default.createElement("div", {

style: t.field
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "h",
value: Math.round(this.props.hsl.h),
onChange: this.handleChange
})), o.default.createElement("div", {

style: t.field
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "s",
value: Math.round(100 * this.props.hsl.s) + "%",
onChange: this.handleChange
})), o.default.createElement("div", {

style: t.field
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "l",
value: Math.round(100 * this.props.hsl.l) + "%",
onChange: this.handleChange
})), o.default.createElement("div", {

style: t.alpha
}, o.default.createElement(u.EditableInput, {

style: {

    input: t.input,
    label: t.label
},
label: "a",
value: this.props.hsl.a,
arrowOffset: .01,
onChange: this.handleChange
})))), o.default.createElement("div", {

style: t.wrap,
className: "flexbox-fix"
}, n, o.default.createElement("div", {

style: t.toggle
}, o.default.createElement("div", {

style: t.icon,
onClick: this.toggleViews,
ref: function(t) {

    return e.icon = t
}
}, o.default.createElement(c.default, {

style: t.svg,
onMouseOver: this.showHighlight,
onMouseEnter: this.showHighlight,
onMouseOut: this.hideHighlight
}))))
}
}]),
t
}(o.default.Component);
t.default = d
}
