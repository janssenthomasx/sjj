/**
 * Module: module_962780
 * Original ID: 962780
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o,
i = r(n(564919)),
l = r(n(1244)),
u = r(n(446170)),
c = r(n(929216)),
s = r(n(447006)),
f = r(n(556071)),
d = r(n(664245)),
p = function(e, t) {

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
v = r(n(922411)),
h = r(n(606595)),
y = r(n(166861)),
m = r(n(462388)),
g = r(n(345182));
! function(e) {

    e[e.NONE = 0] = "NONE",
    e[e.RESIZING = 1] = "RESIZING",
    e[e.RESIZED = 2] = "RESIZED"
}(o  ||  (o = {
}));
var b = function(e) {

    (0, f.default)(n, e);
    var t = (0, d.default)(n);

    function n(e) {

        var r;
        return (0, c.default)(this, n),
        (r = t.call(this, e)).nextFrameActionId = void 0,
        r.resizeFrameId = void 0,
        r.textArea = void 0,
        r.saveTextArea = function(e) {

            r.textArea = e
        },
    r.handleResize = function(e) {

        var t = r.state.resizeStatus,
        n = r.props,
        a = n.autoSize,
        i = n.onResize;
        t   == =  o.NONE  &&  ("function"  ==  typeof i  &&  i(e), a  &&  r.resizeOnNextFrame())
    },
r.resizeOnNextFrame = function() {

    cancelAnimationFrame(r.nextFrameActionId),
    r.nextFrameActionId = requestAnimationFrame(r.resizeTextarea)
},
r.resizeTextarea = function() {

    var e = r.props.autoSize;
    if (e  &&  r.textArea) {

        var t = e.minRows,
        n = e.maxRows,
        a = (0, m.default)(r.textArea, !1, t, n);
        r.setState({

            textareaStyles: a,
            resizeStatus: o.RESIZING
        }, (function() {

        cancelAnimationFrame(r.resizeFrameId), r.resizeFrameId = requestAnimationFrame((function() {

            r.setState({

                resizeStatus: o.RESIZED
            }, (function() {

            r.resizeFrameId = requestAnimationFrame((function() {

                r.setState({

                    resizeStatus: o.NONE
                }), r.fixFirefoxAutoScroll()
        }))
}))
}))
}))
}
},
r.renderTextArea = function() {

    var e = r.props,
    t = e.prefixCls,
    n = void 0   == =  t ? "rc-textarea" : t,
    a = e.autoSize,
    c = e.onResize,
    s = e.className,
    f = e.disabled,
    d = r.state,
    m = d.textareaStyles,
    g = d.resizeStatus,
    b = (0, h.default)(r.props, ["prefixCls", "onPressEnter", "autoSize", "defaultValue", "onResize"]),
    w = (0, y.default)(n, s, (0, u.default)({
    }, "".concat(n, "-disabled"), f));
"value" in b  &&  (b.value = b.value  ||  "");
var k = (0, l.default)((0, l.default)((0, l.default)({
}, r.props.style), m), g   == =  o.RESIZING ? {

overflowX: "hidden",
overflowY: "hidden"
} : null);
return p.createElement(v.default, {

    onResize: r.handleResize,
    disabled: !(a  ||  c)
}, p.createElement("textarea", (0, i.default)({
}, b, {

className: w,
style: k,
ref: r.saveTextArea
})))
},
r.state = {

    textareaStyles: {
    },
resizeStatus: o.NONE
},
r
}
return (0, s.default)(n, [{

        key: "componentDidUpdate",
        value: function(e) {

            e.value   == =  this.props.value  &&  (0, g.default)(e.autoSize, this.props.autoSize)  ||  this.resizeTextarea()
        }
}, {

key: "componentWillUnmount",
value: function() {

    cancelAnimationFrame(this.nextFrameActionId), cancelAnimationFrame(this.resizeFrameId)
}
}, {

key: "fixFirefoxAutoScroll",
value: function() {

    try {

        if (document.activeElement   == =  this.textArea) {

            var e = this.textArea.selectionStart,
            t = this.textArea.selectionEnd;
            this.textArea.setSelectionRange(e, t)
        }
} catch (e) {
}
}
}, {

key: "render",
value: function() {

    return this.renderTextArea()
}
}]),
n
}(p.Component);
t.default = b
}
