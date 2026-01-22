/**
 * Module: module_869350
 * Original ID: 869350
 */

(e, t, n) => {

    var r = n(836596),
    a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(332541)),
i = a(n(797560)),
l = a(n(684190)),
u = a(n(999944)),
c = a(n(690294)),
s = a(n(181255)),
f = r(n(304883)),
d = a(n(276033)),
p = a(n(166861)),
v = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n() {

        var e;
        (0, l.default)(this, n);
        for (var r = arguments.length, a = new Array(r), o = 0; o < r; o++) a[o] = arguments[o];
        return (e = t.call.apply(t, [this].concat(a))).closeTimer = null,
        e.close = function(t) {

            t  &&  t.stopPropagation(),
            e.clearCloseTimer();
            var n = e.props,
            r = n.onClose,
            a = n.noticeKey;
            r  &&  r(a)
        },
    e.startCloseTimer = function() {

        e.props.duration  &&  (e.closeTimer = window.setTimeout((function() {

            e.close()
        }), 1e3 * e.props.duration))
},
e.clearCloseTimer = function() {

    e.closeTimer  &&  (clearTimeout(e.closeTimer), e.closeTimer = null)
},
e
}
return (0, u.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.startCloseTimer()
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    (this.props.duration  ! ==   e.duration  ||  this.props.updateMark  ! ==   e.updateMark  ||  this.props.visible  ! ==   e.visible  &&  this.props.visible)  &&  this.restartCloseTimer()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.clearCloseTimer()
}
}, {

key: "restartCloseTimer",
value: function() {

    this.clearCloseTimer(), this.startCloseTimer()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.prefixCls,
    r = t.className,
    a = t.closable,
    l = t.closeIcon,
    u = t.style,
    c = t.onClick,
    s = t.children,
    v = t.holder,
    h = "".concat(n, "-notice"),
    y = Object.keys(this.props).reduce((function(t, n) {

        return "data-"  ! ==   n.substr(0, 5)  &&  "aria-"  ! ==   n.substr(0, 5)  &&  "role"  ! ==   n  ||  (t[n] = e.props[n]), t
    }), {
}),
m = f.createElement("div", (0, o.default)({

    className: (0, p.default)(h, r, (0, i.default)({
    }, "".concat(h, "-closable"), a)),
style: u,
onMouseEnter: this.clearCloseTimer,
onMouseLeave: this.startCloseTimer,
onClick: c
}, y), f.createElement("div", {

className: "".concat(h, "-content")
}, s), a ? f.createElement("a", {

tabIndex: 0,
onClick: this.close,
className: "".concat(h, "-close")
}, l  ||  f.createElement("span", {

className: "".concat(h, "-close-x")
})) : null);
return v ? d.default.createPortal(m, v) : m
}
}]),
n
}(f.Component);
t.default = v,
v.defaultProps = {

    onClose: function() {
    },
duration: 1.5
}
}
