/**
 * Module: InputBox
 * Original ID: 440461
 * Exports: InputBoxType, InputBoxComp, InputBox
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InputBoxType = t.InputBoxComp = t.InputBox = void 0;
var a = o(n(126007)),
i = o(n(474653)),
r = o(n(690294)),
l = o(n(332541)),
s = o(n(684190)),
c = o(n(999944)),
u = o(n(304883)),
d = n(500992),
p = n(815362),
g = n(518193),
m = n(185445);

function h(e, t, n) {

    return t = (0, i.default)(t),
    (0, a.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, i.default)(e).constructor) : t.apply(e, n))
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
t.InputBoxComp = function() {

    return (0, c.default)((function e(t, n) {

        (0, s.default)(this, e), this._context = t, this.domContainer = void 0, this._inputBoxRef = void 0, this.domContainer = document.createElement("div"), this.domContainer.oncontextmenu = function() {

            return !1
        }, this.domContainer.className = "tgwall-inputbox-container", this._context.canvas.parentNode.appendChild(this.domContainer), this._inputBoxRef = u.default.createRef(), ReactDOM.render(u.default.createElement(y, (0, l.default)({

        ref: this._inputBoxRef
    }, n)), this.domContainer)
}), [{

    key: "_inputBox",
    get: function() {

        return this._inputBoxRef.current
    }
}, {

key: "updateData",
value: function(e) {

    if (this._inputBox) {

        var t = e.position,
        n = e.value,
        o = e.focus,
        a = e.config;
        if (t) {

            var i, r = (0, m.toSvgPoint)(t),
            l = new p.Vector2(g.HSApp.View.SVG.Util.CanvasPointToScreen(r, this._context)),
            s = {

                x: l.x,
                y: l.y
            },
        c = null   == =  (i = this._context.getSize())  ||  void 0   == =  i ? void 0 : i.height;
        if (c) {

            var u = c - 12;
            s.y > u  &&  (s.y = u)
        }
    this.domContainer.style.left = "".concat(s.x, "px"), this.domContainer.style.top = "".concat(s.y, "px")
}
if (void 0  ! ==   o  &&  this._inputBox.setState({

    focus: o
}), void 0  ! ==   n  &&  this._inputBox.setState({

value: n
}), a) {

var d = this._inputBox.getCloneConfig();
void 0  ! ==   a.max  &&  (d.max = a.max), void 0  ! ==   a.min  &&  (d.min = a.min), void 0  ! ==   a.precision  &&  (d.precision = a.precision), void 0  ! ==   a.unit  &&  (d.unit = a.unit), this._inputBox.setState({

    config: d
})
}
}
}
}, {

key: "focus",
get: function() {

    var e;
    return null   == =  (e = this._inputBox)  ||  void 0   == =  e ? void 0 : e.focus
}
}, {

key: "show",
value: function() {

    var e = this;
    this._inputBox  &&  this._inputBox.setState({

        show: !0
    }, (function() {

    var t = e.domContainer.clientWidth,
    n = e.domContainer.clientHeight,
    o = e._context.getSize();
    if (o  &&  o.width  &&  o.height) {

        var a = o.height - n / 2,
        i = o.width - t / 2,
        r = e.domContainer.style.top,
        l = e.domContainer.style.left;
        if (r  &&  l) {

            var s = parseFloat(r),
            c = parseFloat(l);
            (s > a  ||  c > i)  &&  e._inputBox  &&  e._inputBox.setState({

                show: !1
            })
    }
}
}))
}
}, {

key: "hide",
value: function() {

    this._inputBox  &&  this._inputBox.setState({

        show: !1,
        focus: !1
    })
}
}, {

key: "dispose",
value: function() {

    ReactDOM.unmountComponentAtNode(this.domContainer), this._context.canvas.parentNode.contains(this.domContainer)  &&  this._context.canvas.parentNode.removeChild(this.domContainer)
}
}])
}();
var v = t.InputBoxType = function(e) {

    return e.Angle = "angle",
    e.Number = "number",
    e
}({
}),
y = t.InputBox = function(e) {

    function t(e) {

        var n;
        (0, s.default)(this, t),
        (n = h(this, t, [e]))._onEnter = function(e, t, o) {

            n.props.onEnter  &&  n.props.onEnter(Number(e), t  &&  o)
        },
    n._onTab = function(e, t, o) {

        n.props.onTab  &&  n.props.onTab(Number(e), t  &&  o)
    },
n._onKeyDown = function(e) {

    var t = g.HSApp.Util.Keyboard.KeyCodes;
    [t.TAB,
        t.ENTER,
        t.SPACE].includes(e.keyCode)  &&  e.preventDefault(),
    n.props.onKeyDown  &&  n.props.onKeyDown(e.keyCode)
};
var o,
a = e.type,
i = e.value,
r = e.max,
l = e.show;
if (a   == =  v.Angle) o = {

    min: 0,
    max: void 0  ! ==   r ? r : 90,
    unit: "°",
    precision: 1
};
else {

    var c = (0, m.getUnitParam)() / 1e3;
    o = {

        min: c,
        max: void 0  ! ==   r ? r : 1e6,
        precision: -Math.log10(c)
    }
}
return n.state = {

    value: i  ||  0,
    show: void 0   == =  l  ||  l,
    focus: !1,
    config: o
},
n
}
return (0, r.default)(t, e),
(0, c.default)(t, [{

        key: "getCloneConfig",
        value: function() {

            return Object.assign({
            }, this.state.config)
    }
}, {

key: "focus",
get: function() {

    return this.state.focus
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.show,
    n = e.focus,
    o = e.value,
    a = e.config;
    if (!t) return null;
    var i = a.min,
    r = a.max,
    l = a.precision,
    s = a.unit;
    return u.default.createElement("div", {

        className: "tgwall-inputbox"
    }, u.default.createElement(d.CanvasInput, {

    isFocus: n,
    onTab: this._onTab,
    onEnter: this._onEnter,
    onKeyDown: this._onKeyDown,
    arrow: !1,
    value: o,
    unit: s  ||  g.HSApp.App.getApp().floorplan.displayLengthUnit,
    includeUnit: !1,
    min: i,
    max: r,
    precision: l,
    autoSelect: !0
}))
}
}])
}(u.default.Component)
}
