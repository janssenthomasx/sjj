/**
 * Module: App
 * Original ID: 313621
 * Exports: App
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.App = void 0;
var i = o(n(332541)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(126007)),
c = o(n(474653)),
u = o(n(690294)),
d = function(e, t) {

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
}(n(304883)),
p = n(269094),
g = o(n(166861)),
m = n(32071),
h = n(538639);
n(508776);
var f = n(360251),
v = n(694142),
y = n(500992),
b = n(88305);

function _(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
var w = h.Layout.Content,
C = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = _(this, t, [e])).tabs = [{

                value: "1",
                label: ResourceManager.getString("merchant_fav_folder")
            },
        {

            value: "2",
            label: ResourceManager.getString("plugin_spark_pic_all_images")
        }],
n.fetchSparkPicCoupon = function() {

    return b.Action.getCouponNum()
},
n.updateSparkPicCoupon = function() {

    n.fetchSparkPicCoupon().then((function(e) {

        n.setState({

            sparkPicCoupon: e.totalNum
        })
}))
},
n.handleTabChange = function(e) {

    void 0  ! ==   e  &&  (n.setDefaultTask(void 0), n.setState({

        activeTab: 0   == =  e ? "1" : "2"
    }))
},
n.headerBackClick = n.headerBackClick.bind(n),
n.state = {

    disable: !0,
    activeTab: "1",
    sparkPicCoupon: 0
},
n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "headerBackClick",
        value: function() {

            var e = this.props.quitImageList;
            null  ==  e  ||  e(), this.disableView(!0)
        }
}, {

key: "disableView",
value: function(e) {

    this.setState({

        disable: e
    }), e  ||  (this.updateSparkPicCoupon(), this.setState({

    activeTab: "1"
}))
}
}, {

key: "setDefaultTask",
value: function(e) {

    this.setState({

        defaultTask: e
    })
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.disable,
    o = e.activeTab,
    a = e.sparkPicCoupon;
    return d.default.createElement(h.Layout, {

        className: (0, g.default)("spark_pic_image_Layout", {

            layout_disable: t
        })
}, d.default.createElement(p.Header, {

onBackClick: this.headerBackClick,
title: (0, m.getString)("plugin_spark_pic_header_back")
}), d.default.createElement("div", {

className: "spark_pic_album_logo"
}, d.default.createElement("img", {

src: n(63251)
})), d.default.createElement(h.Layout, null, !t  &&  d.default.createElement(w, null, d.default.createElement("div", {

className: "content-header"
}, d.default.createElement("div", {

className: "left-part"
}, d.default.createElement(y.Tabs, {

className: "tabs",
tabs: this.tabs,
size: "small",
onChange: this.handleTabChange
}), d.default.createElement("span", {

className: "coupon-left-tips",
dangerouslySetInnerHTML: {

    __html: ResourceManager.getString("plugin_spark_pic_coupon_left").replace("{
        num
    }", a)
}
}), d.default.createElement("div", {

className: "image-browser-left-portal"
})), d.default.createElement("div", {

className: "image-browser-bottom-portal"
})), d.default.createElement(v.TaskViewPanel, {

show: "1"   == =  o,
updateSparkPicCoupon: this.updateSparkPicCoupon,
defaultTask: this.state.defaultTask
}), d.default.createElement(f.GridViewerContainer, {

show: "2"   == =  o,
updateSparkPicCoupon: this.updateSparkPicCoupon
}))))
}
}])
}(d.Component);
t.App = (0, d.forwardRef)((function(e, t) {

    var n = (0, d.useRef)(null);
    return (0, d.useImperativeHandle)(t, (function() {

        return {

            disableView: function(e) {

                n.current.disableView(e)
            },
        setDefaultTask: function(e) {

            n.current.setDefaultTask(e)
        }
}
}), []), d.default.createElement(C, (0, i.default)({
}, e, {

ref: n
}))
}))
}
