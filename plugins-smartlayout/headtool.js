/**
 * Module: HeadTool
 * Original ID: 697710
 * Exports: HeadToolComp, HeadTool
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HeadToolComp = t.HeadTool = void 0;
var a = o(n(126007)),
i = o(n(474653)),
r = o(n(690294)),
l = o(n(332541)),
s = o(n(684190)),
c = o(n(999944)),
u = o(n(304883)),
d = n(500992);

function p(e, t, n) {

    return t = (0, i.default)(t),
    (0, a.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, i.default)(e).constructor) : t.apply(e, n))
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
t.HeadToolComp = function() {

    return (0, c.default)((function e(t, n) {

        var o = this;
        (0, s.default)(this, e), this._context = t, this.domContainer = void 0, this._headTool = void 0, this.domContainer = document.createElement("div"), this.domContainer.className = "tgwall-headedit-container", this._context.canvas.parentNode.appendChild(this.domContainer), ReactDOM.render(u.default.createElement(m, (0, l.default)({

            ref: function(e) {

                return o._headTool = e
            }
    }, n)), this.domContainer)
}), [{

    key: "dispose",
    value: function() {

        this.domContainer.parentNode  &&  (ReactDOM.unmountComponentAtNode(this.domContainer), this._context.canvas.parentNode.removeChild(this.domContainer))
    }
}])
}();
var m = t.HeadTool = function(e) {

    function t(e) {

        var n;
        (0, s.default)(this, t),
        (n = p(this, t, [e]))._onCheckBoxChange = function(e, t, o) {

            var a = new Map(n.state.checkMap);
            a.set(t, e),
            n.setState({

                checkMap: a
            }),
        o(e)
    };
var o = new Map;
return n.props.items.forEach((function(e) {

    return e.checkBox  &&  o.set(e.checkBox.name, !!e.checkBox.checked)
})),
n.state = {

    checkMap: o
},
n
}
return (0, r.default)(t, e),
(0, c.default)(t, [{

        key: "render",
        value: function() {

            var e = this,
            t = this.props.items,
            n = this.state.checkMap,
            o = {

                initialWidth: 100,
                initialHeight: 40,
                barPosition: "left"
            },
        a = t.map((function(t) {

            var o;
            if (t.select ? o = u.default.createElement(d.Select, {

                defaultValue: t.select.defaultValue,
                size: t.size,
                onChange: t.select.onChange,
                editable: t.select.editable
            }, t.select.list.map((function(e) {

            return u.default.createElement(d.Option, {

                key: e.value,
                value: e.value,
                title: e.name
            }, e.name)
    }))) : t.checkBox  &&  (o = u.default.createElement(d.CheckBox, {

    checked: n.get(t.checkBox.name),
    onChange: function(n) {

        return e._onCheckBoxChange(n, t.checkBox.name, t.checkBox.onChange)
    }
}, t.checkBox.name)), o) return u.default.createElement("div", {

style: {

    display: "flex",
    alignItems: "center",
    margin: "0px 8px",
    height: "24px"
}
}, u.default.createElement("span", {

style: {

    marginRight: 6,
    fontSize: "12px"
}
}, t.label), o)
}));
return u.default.createElement("div", (0, l.default)({

    style: {

        minWidth: 100
    },
className: "tgwall-headtool"
}, o), a)
}
}])
}(u.default.Component)
}
