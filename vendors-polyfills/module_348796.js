/**
 * Module: module_348796
 * Original ID: 348796
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o,
i = r(t(929216)),
l = r(t(447006)),
c = r(t(43994)),
s = r(t(556071)),
u = r(t(664245)),
d = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
f = t(703701),
p = r(t(772496)),
m = t(367524),
h = t(608650);

function b(e) {

    return !e  ||  null   == =  e.offsetParent  ||  e.hidden
}(n.default = function(e) {

(0, s.default)(t, e);
var n = (0, u.default)(t);

function t() {

    var e;
    return (0, i.default)(this, t), (e = n.apply(this, arguments)).containerRef = d.createRef(), e.animationStart = !1, e.destroyed = !1, e.onClick = function(n, t) {

        if (!(!n  ||  b(n)  ||  n.className.indexOf("-leave")  >=  0)) {

            var r = e.props.insertExtraNode;
            e.extraNode = document.createElement("div");
            var a = (0, c.default)(e).extraNode,
            i = e.context.getPrefixCls;
            a.className = "".concat(i(""), "-click-animating-node");
            var l, s = e.getAttributeName();
            n.setAttribute(s, "true"), o = o  ||  document.createElement("style"), !t  ||  "#ffffff"   == =  t  ||  "rgb(255, 255, 255)"   == =  t  ||  (l = (t  ||  "").match(/rgba?\((\d*), (\d*), (\d*)(, [\d.]*)?\)/))  &&  l[1]  &&  l[2]  &&  l[3]  &&  l[1]   == =  l[2]  &&  l[2]   == =  l[3]  ||  /rgba\((?:\d*, ){
                3
            }0\)/.test(t)  ||  "transparent"   == =  t  ||  (e.csp  &&  e.csp.nonce  &&  (o.nonce = e.csp.nonce), a.style.borderColor = t, o.innerHTML = "\n [".concat(i(""), "-click-animating-without-extra-node='true']::after, .").concat(i(""), "-click-animating-node {
            \n --antd-wave-shadow-color: ").concat(t, ";
            \n
        }"), document.body.contains(o)  ||  document.body.appendChild(o)), r  &&  n.appendChild(a), ["transition", "animation"].forEach((function(t) {

        n.addEventListener("".concat(t, "start"), e.onTransitionStart), n.addEventListener("".concat(t, "end"), e.onTransitionEnd)
    }))
}
}, e.onTransitionStart = function(n) {

if (!e.destroyed) {

    var t = e.containerRef.current;
    n  &&  n.target   == =  t  &&  !e.animationStart  &&  e.resetEffect(t)
}
}, e.onTransitionEnd = function(n) {

n  &&  "fadeEffect"   == =  n.animationName  &&  e.resetEffect(n.target)
}, e.bindAnimationEvent = function(n) {

if (n  &&  n.getAttribute  &&  !n.getAttribute("disabled")  &&  !(n.className.indexOf("disabled")  >=  0)) {

    var t = function(t) {

        if ("INPUT"  ! ==   t.target.tagName  &&  !b(t.target)) {

            e.resetEffect(n);
            var r = getComputedStyle(n).getPropertyValue("border-top-color")  ||  getComputedStyle(n).getPropertyValue("border-color")  ||  getComputedStyle(n).getPropertyValue("background-color");
            e.clickWaveTimeoutId = window.setTimeout((function() {

                return e.onClick(n, r)
            }), 0), p.default.cancel(e.animationStartId), e.animationStart = !0, e.animationStartId = (0, p.default)((function() {

            e.animationStart = !1
        }), 10)
}
};
return n.addEventListener("click", t, !0), {

    cancel: function() {

        n.removeEventListener("click", t, !0)
    }
}
}
}, e.renderWave = function(n) {

var t = n.csp,
r = e.props.children;
if (e.csp = t, !d.isValidElement(r)) return r;
var a = e.containerRef;
return (0, f.supportRef)(r)  &&  (a = (0, f.composeRef)(r.ref, e.containerRef)), (0, h.cloneElement)(r, {

    ref: a
})
}, e
}
return (0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this.containerRef.current;
            e  &&  1   == =  e.nodeType  &&  (this.instance = this.bindAnimationEvent(e))
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.instance  &&  this.instance.cancel(), this.clickWaveTimeoutId  &&  clearTimeout(this.clickWaveTimeoutId), this.destroyed = !0
}
}, {

key: "getAttributeName",
value: function() {

    var e = this.context.getPrefixCls,
    n = this.props.insertExtraNode;
    return "".concat(e(""), n ? "-click-animating" : "-click-animating-without-extra-node")
}
}, {

key: "resetEffect",
value: function(e) {

    var n = this;
    if (e  &&  e  ! ==   this.extraNode  &&  e instanceof Element) {

        var t = this.props.insertExtraNode,
        r = this.getAttributeName();
        e.setAttribute(r, "false"), o  &&  (o.innerHTML = ""), t  &&  this.extraNode  &&  e.contains(this.extraNode)  &&  e.removeChild(this.extraNode), ["transition", "animation"].forEach((function(t) {

            e.removeEventListener("".concat(t, "start"), n.onTransitionStart), e.removeEventListener("".concat(t, "end"), n.onTransitionEnd)
        }))
}
}
}, {

key: "render",
value: function() {

    return d.createElement(m.ConfigConsumer, null, this.renderWave)
}
}]), t
}(d.Component)).contextType = m.ConfigContext
}
