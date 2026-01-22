/**
 * Module: module_950407
 * Original ID: 950407
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "ResizableTextArea", {

    enumerable: !0,
    get: function() {

        return f.default
    }
}),
t.default = void 0;
var o = r(n(564919)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(556071)),
c = r(n(664245)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
f = r(n(962780));
var d = function(e) {

    (0, u.default)(n, e);
    var t = (0, c.default)(n);

    function n(e) {

        var r;
        (0, i.default)(this, n),
        (r = t.call(this, e)).resizableTextArea = void 0,
        r.focus = function() {

            r.resizableTextArea.textArea.focus()
        },
    r.saveTextArea = function(e) {

        r.resizableTextArea = e
    },
r.handleChange = function(e) {

    var t = r.props.onChange;
    r.setValue(e.target.value, (function() {

        r.resizableTextArea.resizeTextarea()
    })),
t  &&  t(e)
},
r.handleKeyDown = function(e) {

    var t = r.props,
    n = t.onPressEnter,
    a = t.onKeyDown;
    13   == =  e.keyCode  &&  n  &&  n(e),
    a  &&  a(e)
};
var a = void 0   == =  e.value  ||  null   == =  e.value ? e.defaultValue : e.value;
return r.state = {

    value: a
},
r
}
return (0, l.default)(n, [{

        key: "setValue",
        value: function(e, t) {

            "value" in this.props  ||  this.setState({

                value: e
            }, t)
    }
}, {

key: "blur",
value: function() {

    this.resizableTextArea.textArea.blur()
}
}, {

key: "render",
value: function() {

    return s.createElement(f.default, (0, o.default)({
    }, this.props, {

    value: this.state.value,
    onKeyDown: this.handleKeyDown,
    onChange: this.handleChange,
    ref: this.saveTextArea
}))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e) {

    return "value" in e ? {

        value: e.value
    } : null
}
}]),
n
}(s.Component);
t.default = d
}
