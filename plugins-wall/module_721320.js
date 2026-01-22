/**
 * Module: module_721320
 * Original ID: 721320
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(500992);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(648186);
var p = function(e) {

    return e.Valid = "Valid",
    e.OutOfRange = "OutOfRange",
    e.OutOfWall = "OutOfWall",
    e
}(p  ||  {
});
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t, [e])).props = e,
        n.state = {

            validType: p.Valid
        },
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "_validator",
        value: function(e) {

            var t = this.props,
            n = t.unit,
            i = t.value,
            a = t.max,
            o = t.min,
            r = t.relatedValue,
            l = t.layerHeight,
            s = t.unitParam,
            c = t.outOfWallTips,
            u = !0;
            u = "in"  ! ==   n ? !isNaN(Number(e)) : /^\d+'\s*\d+''$/.test(String(e));
            var d = s * i,
            g = p.Valid;
            return !u  ||  d > a * s  ||  d < o * s ? g = p.OutOfRange : c  &&  d + (r  ||  0) * s > l * s  &&  (g = p.OutOfWall), this.setState({

                validType: g
            }), g   == =  p.Valid
    }
}, {

key: "_onValueChange",
value: function(e) {

    this.props.onValueChange(e / this.props.unitParam)
}
}, {

key: "_onEnter",
value: function(e, t) {

    this.props.onEnter(e / this.props.unitParam, t)
}
}, {

key: "_onKeyDown",
value: function(e) {

    9   == =  e.keyCode  &&  e.preventDefault()
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.value,
    n = e.relatedValue,
    i = e.layerHeight,
    a = e.max,
    o = e.min,
    r = e.unit,
    l = e.unitParam,
    s = e.outOfWallTips,
    u = e.focus,
    d = (e.onEnter, this.state.validType   == =  p.OutOfWall  ||  s  &&  t + (n  ||  0) > i),
    g = d ? s : void 0;
    return React.createElement("div", {

        className: "cad-setting-window-input-card-wrapper"
    }, React.createElement("div", {

    className: "input-card-left-part"
}, React.createElement("div", {

className: "input-card-title"
}, React.createElement("span", {

className: "input-card-title-main"
}, this.props.title))), React.createElement("div", {

className: "input-card-right-part"
}, React.createElement(c.NumberInput, {

className: "input-card-input-item",
value: t * l,
unit: r,
max: a * l,
min: o * l,
isFocus: u,
precision: -Math.log10(l / 1e3),
validator: this._validator.bind(this),
onValueChange: this._onValueChange.bind(this),
onEnter: this._onEnter.bind(this),
onKeyDown: this._onKeyDown,
status: d ? "error" : void 0
}), g  &&  React.createElement("span", {

className: "input-card-input-invalid-tips"
}, g)))
}
}])
}(React.Component)
}
