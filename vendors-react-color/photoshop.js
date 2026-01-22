/**
 * Module: Photoshop
 * Original ID: 340419
 * Exports: Photoshop
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Photoshop = void 0;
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
o = h(n(304883)),
i = h(n(526209)),
l = h(n(338082)),
u = h(n(308579)),
c = n(581680),
s = h(n(139682)),
f = h(n(109402)),
d = h(n(218830)),
p = h(n(98991)),
v = h(n(514074));

function h(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var y = t.Photoshop = function(e) {

    function t(e) {

        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    var n = function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).call(this));
return n.state = {

    currentColor: e.hex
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

        key: "render",
        value: function() {

            var e = this.props,
            t = e.styles,
            n = void 0   == =  t ? {
            } : t,
        r = e.className,
        a = void 0   == =  r ? "" : r,
        i = (0, l.default)((0, u.default)({

            default: {

                picker: {

                    background: "#DCDCDC",
                    borderRadius: "4px",
                    boxShadow: "0 0 0 1px rgba(0, 0, 0, .25), 0 8px 16px rgba(0, 0, 0, .15)",
                    boxSizing: "initial",
                    width: "513px"
                },
            head: {

                backgroundImage: "linear-gradient(-180deg, #F0F0F0 0%, #D4D4D4 100%)",
                borderBottom: "1px solid #B1B1B1",
                boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, .2), inset 0 -1px 0 0 rgba(0, 0, 0, .02)",
                height: "23px",
                lineHeight: "24px",
                borderRadius: "4px 4px 0 0",
                fontSize: "13px",
                color: "#4D4D4D",
                textAlign: "center"
            },
        body: {

            padding: "15px 15px 0",
            display: "flex"
        },
    saturation: {

        width: "256px",
        height: "256px",
        position: "relative",
        border: "2px solid #B3B3B3",
        borderBottom: "2px solid #F0F0F0",
        overflow: "hidden"
    },
hue: {

    position: "relative",
    height: "256px",
    width: "19px",
    marginLeft: "10px",
    border: "2px solid #B3B3B3",
    borderBottom: "2px solid #F0F0F0"
},
controls: {

    width: "180px",
    marginLeft: "10px"
},
top: {

    display: "flex"
},
previews: {

    width: "60px"
},
actions: {

    flex: "1",
    marginLeft: "20px"
}
}
}, n));
return o.default.createElement("div", {

    style: i.picker,
    className: "photoshop-picker " + a
}, o.default.createElement("div", {

style: i.head
}, this.props.header), o.default.createElement("div", {

style: i.body,
className: "flexbox-fix"
}, o.default.createElement("div", {

style: i.saturation
}, o.default.createElement(c.Saturation, {

hsl: this.props.hsl,
hsv: this.props.hsv,
pointer: f.default,
onChange: this.props.onChange
})), o.default.createElement("div", {

style: i.hue
}, o.default.createElement(c.Hue, {

direction: "vertical",
hsl: this.props.hsl,
pointer: d.default,
onChange: this.props.onChange
})), o.default.createElement("div", {

style: i.controls
}, o.default.createElement("div", {

style: i.top,
className: "flexbox-fix"
}, o.default.createElement("div", {

style: i.previews
}, o.default.createElement(v.default, {

rgb: this.props.rgb,
currentColor: this.state.currentColor
})), o.default.createElement("div", {

style: i.actions
}, o.default.createElement(p.default, {

label: "OK",
onClick: this.props.onAccept,
active: !0
}), o.default.createElement(p.default, {

label: "Cancel",
onClick: this.props.onCancel
}), o.default.createElement(s.default, {

onChange: this.props.onChange,
rgb: this.props.rgb,
hsv: this.props.hsv,
hex: this.props.hex
}))))))
}
}]),
t
}(o.default.Component);
y.propTypes = {

    header: i.default.string,
    styles: i.default.object
},
y.defaultProps = {

    header: "Color Picker",
    styles: {
    }
},
t.default = (0, c.ColorWrap)(y)
}
