/**
 * Module: EditableInput
 * Original ID: 433868
 * Exports: EditableInput
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EditableInput = void 0;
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
o = n(304883),
i = u(o),
l = u(n(338082));

function u(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var c = [38,
    40],
s = t.EditableInput = function(e) {

    function t(e) {

        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    var n = function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).call(this));
return n.handleBlur = function() {

    n.state.blurValue  &&  n.setState({

        value: n.state.blurValue,
        blurValue: null
    })
},
n.handleChange = function(e) {

    n.setUpdatedValue(e.target.value, e)
},
n.handleKeyDown = function(e) {

    var t,
    r = function(e) {

        return Number(String(e).replace(/%/g, ""))
    }(e.target.value);
if (!isNaN(r)  &&  (t = e.keyCode, c.indexOf(t) > -1)) {

    var a = n.getArrowOffset(),
    o = 38   == =  e.keyCode ? r + a : r - a;
    n.setUpdatedValue(o, e)
}
},
n.handleDrag = function(e) {

    if (n.props.dragLabel) {

        var t = Math.round(n.props.value + e.movementX);
        t  >=  0  &&  t  <=  n.props.dragMax  &&  n.props.onChange  &&  n.props.onChange(n.getValueObjectWithLabel(t), e)
    }
},
n.handleMouseDown = function(e) {

    n.props.dragLabel  &&  (e.preventDefault(), n.handleDrag(e), window.addEventListener("mousemove", n.handleDrag), window.addEventListener("mouseup", n.handleMouseUp))
},
n.handleMouseUp = function() {

    n.unbindEventListeners()
},
n.unbindEventListeners = function() {

    window.removeEventListener("mousemove", n.handleDrag),
    window.removeEventListener("mouseup", n.handleMouseUp)
},
n.state = {

    value: String(e.value).toUpperCase(),
    blurValue: String(e.value).toUpperCase()
},
n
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

        key: "componentWillReceiveProps",
        value: function(e) {

            var t = this.input;
            e.value  ! ==   this.state.value  &&  (t   == =  document.activeElement ? this.setState({

                blurValue: String(e.value).toUpperCase()
            }) : this.setState({

            value: String(e.value).toUpperCase(),
            blurValue: !this.state.blurValue  &&  String(e.value).toUpperCase()
        }))
}
}, {

key: "componentWillUnmount",
value: function() {

    this.unbindEventListeners()
}
}, {

key: "getValueObjectWithLabel",
value: function(e) {

    return function(e, t, n) {

        return t in e ? Object.defineProperty(e, t, {

            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = n, e
}({
}, this.props.label, e)
}
}, {

key: "getArrowOffset",
value: function() {

    return this.props.arrowOffset  ||  1
}
}, {

key: "setUpdatedValue",
value: function(e, t) {

    var n = null  ! ==   this.props.label ? this.getValueObjectWithLabel(e) : e;
    this.props.onChange  &&  this.props.onChange(n, t);
    var r, a = function(e) {

        return String(e).indexOf("%") > -1
    }(t.target.value);
this.setState({

    value: a ? (r = e, r + "%") : e
})
}
}, {

key: "render",
value: function() {

    var e = this,
    t = (0, l.default)({

        default: {

            wrap: {

                position: "relative"
            }
    },
"user-override": {

    wrap: this.props.style  &&  this.props.style.wrap ? this.props.style.wrap : {
    },
input: this.props.style  &&  this.props.style.input ? this.props.style.input : {
},
label: this.props.style  &&  this.props.style.label ? this.props.style.label : {
}
},
"dragLabel-true": {

    label: {

        cursor: "ew-resize"
    }
}
}, {

"user-override": !0
}, this.props);
return i.default.createElement("div", {

    style: t.wrap
}, i.default.createElement("input", {

style: t.input,
ref: function(t) {

    return e.input = t
},
value: this.state.value,
onKeyDown: this.handleKeyDown,
onChange: this.handleChange,
onBlur: this.handleBlur,
placeholder: this.props.placeholder,
spellCheck: "false"
}), this.props.label  &&  !this.props.hideLabel ? i.default.createElement("span", {

style: t.label,
onMouseDown: this.handleMouseDown
}, this.props.label) : null)
}
}]),
t
}(o.PureComponent  ||  o.Component);
t.default = s
}
