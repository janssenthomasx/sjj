/**
 * Module: module_511363
 * Original ID: 511363
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(526209));
n(692278);
var d = n(500992),
p = n(678797);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var h = t.default = function(e) {

    function t(e) {

        var n;
        (0, i.default)(this, t),
        n = g(this, t, [e]);
        var o = e.data,
        a = o.isActive,
        r = o.showRedDot;
        return void 0   == =  a  &&  (a = !1),
        n.signal = o.signal,
        n.signal  &&  n.signal.listen(n.update, n),
        n.state = {

            isHover: !1,
            isActive: a,
            showRedDot: r
        },
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data.isActive;
            void 0   == =  t  &&  (t = !1);
            var n = e.data.signal;
            n  &&  (this.signal = n, this.signal.listen(this.update, this)), this.setState({

                isActive: t
            })
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.signal  &&  this.signal.unlisten(this.update, this), this.imageButtonToolTip  &&  this.imageButtonToolTip.close()
}
}, {

key: "onclick",
value: function(e) {

    this.props.data.onclick  &&  this.props.data.onclick(e);
    var t = this.state.isActive;
    this.setState({

        isActive: !t,
        showRedDot: !1
    })
}
}, {

key: "onmouseenter",
value: function() {

    this.setState({

        isHover: !0
    })
}
}, {

key: "onmouseleave",
value: function() {

    this.setState({

        isHover: !1
    })
}
}, {

key: "update",
value: function(e) {

    e  &&  e.data  &&  void 0  ! ==   e.data.isActive  &&  this.setState({

        isActive: e.data.isActive
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.className,
    o = t.tooltipClassName,
    a = t.tooltipColor,
    i = t.tooltip,
    r = t.hasBottomTriangle,
    l = t.keepClickStatus,
    s = t.imgShowType,
    c = t.getImageShowType,
    u = t.imgNormalColor,
    g = void 0   == =  u ? "#1C1C1C" : u,
    m = t.imgHoverColor,
    h = void 0   == =  m ? "#1C1C1C" : m,
    f = t.imgClickColor,
    v = void 0   == =  f ? "#396EFE" : f,
    y = t.keepHoverStatus,
    b = t.disable,
    _ = "imagebutton-wrapper ";
    n  &&  (_  +=  n), b  &&  (_  +=  " disable"), void 0   == =  l  &&  (l = !1), void 0   == =  y  &&  (y = !0);
    var S = g,
    w = this.state,
    C = w.isHover,
    k = w.isActive,
    x = w.showRedDot;
    k  &&  l ? (S = v, y  ||  (i = void 0)) : C  &&  (S = h), void 0   == =  r  &&  (r = !1);
    var P = "imagebutton-triangle ";
    r  ||  (P  +=  "hide ");
    var E = React.createElement("div", {

        className: _,
        onMouseEnter: function() {

            return e.onmouseenter()
        },
    onClick: function(t) {

        return e.onclick(t)
    },
onMouseLeave: function() {

    return e.onmouseleave()
}
}, React.createElement("div", {

className: "imagebutton-center"
}, React.createElement(p.IconfontView, {

showType: s  ||  c  &&  c(),
customStyle: {

    color: S,
    fontSize: "20px"
},
clickColor: v
}), x  &&  React.createElement("span", {

className: "statusbar-new-func-dot"
}), React.createElement("div", {

className: P
}, React.createElement(p.IconfontView, {

showType: "hs_xiao_shijiantou_tuozhan",
customStyle: {

    color: S,
    fontSize: "6px"
},
bgExtendSize: 0
}))));
return i  &&  !b ? React.createElement(d.Tooltip, {

    overlayClassName: o,
    placement: "top",
    delayOpen: "200",
    delayClose: "200",
    color: a  ||  "light",
    title: i,
    ref: function(t) {

        e.imageButtonToolTip = t
    }
}, E) : E
}
}])
}(React.Component);
h.propTypes = {

    data: u.default.object
},
h.defaultProps = {

    data: {

        className: "",
        imgShowType: "",
        getImageShowType: function() {

            return u.string
        },
    imgNormalColor: "",
    imgHoverColor: "",
    imgClickColor: "",
    isActive: !1,
    tooltip: "",
    hasBottomTriangle: !1,
    onclick: function() {
    },
signal: "",
keepClickStatus: !1
}
}
}
