/**
 * Module: module_123979
 * Original ID: 123979
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883));

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t() {

        var e;
        (0, i.default)(this, t);
        for (var n = arguments.length, a = new Array(n), o = 0; o < n; o++) a[o] = arguments[o];
        return (e = p(this, t, [].concat(a))).messageHandle = function(t) {

            "_haohuo_ready_"   == =  t.data  &&  e.refs.commissionDom.contentWindow.postMessage({

                key: "_haohuo_jids_",
                value: e.props.seekIds
            }, "*")
    },
e
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.refs.commissionDom  &&  window.addEventListener("message", this.messageHandle)
        }
}, {

key: "componentWillUnmount",
value: function() {

    window.removeEventListener("message", this.messageHandle)
}
}, {

key: "render",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Commission).isEACommission(),
    t = "prod"   == =  HSApp.Config.ENV ? "https://market.m.taobao.com" : "https://market.wapa.taobao.com",
    n = e ? "?origin=ihomesaas" : "",
    a = "".concat(t, "/app/topping/haohuo-share-items/index.html").concat(n),
    o = e ? a : "https://".concat(HSApp.Config.EZHOME_HOST, "/hs-statics/verification.html?targetUrl=").concat(encodeURIComponent(a));
    return u.default.createElement("iframe", {

        ref: "commissionDom",
        className: "commission-download-iframe",
        src: o,
        allow: "clipboard-read;
        clipboard-write self https://market.wapa.taobao.com https://market.m.taobao.com",
        scrolling: "no",
        frameBorder: "0",
        style: {

            border: 0,
            width: 300,
            height: 500
        }
})
}
}])
}(u.Component)
}
