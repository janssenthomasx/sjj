/**
 * Module: module_904073
 * Original ID: 904073
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = i(n(383383)),
d = n(500992);
n(303601);
var p = n(661218);

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var g = ["toolbar_hotkeys_draw_arc_wall"];
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = h(this, t, [e])).draggableModal = void 0,
        n._scrollBarRef = void 0,
        n.hotkeyDataKeys = void 0,
        n.scrollScopeArr = void 0,
        n.draggableModal = c.default.createRef(),
        n.state = {

            selectedCategory: e.selectedCategory  ||  0
        },
    n.handleScrollUp = n.handleScrollUp.bind(n),
    n.handleScrollDown = n.handleScrollDown.bind(n),
    n.updateScrollView = n.updateScrollView.bind(n),
    "fp"  ! ==   HSApp.Config.TENANT  ||  HSApp.Config.ENABLE_CW2_GLOBAL  ||  g.push("concealedwork_catalog_model"),
    n.hotkeyDataKeys = "fp"   == =  HSApp.Config.TENANT ? Object.keys(p.hotkeyData).filter((function(e) {

        return -1   == =  g.indexOf(e)
    })) : Object.keys(p.hotkeyData),
n.scrollScopeArr = n.getScrollScope(),
n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this.state.selectedCategory;
            e > 0  &&  this.refs.scrollContainer.setScrollTop(this.scrollScopeArr[e - 1])
        }
}, {

key: "getScrollScope",
value: function() {

    var e = [],
    t = 0;
    return this.hotkeyDataKeys.map((function(n) {

        var i = p.hotkeyData[n];
        t  +=  28, i.map((function(e) {

            var n = e.filter((function(e) {

                return -1   == =  g.indexOf(null  ==  e ? void 0 : e.key)
            }));
        t  +=  12 + 38 * n.length
    })), e.push(t)
})), e
}
}, {

key: "handleScrollUp",
value: function(e) {

    var t = this,
    n = e.scrollTop,
    i = this.state.selectedCategory,
    o = i;
    this.scrollScopeArr.some((function(e, a) {

        if (0   == =  a  &&  n < e  ||  n < e  &&  n > t.scrollScopeArr[a - 1]  &&  i  ! ==   a - 1) return o = a, !0
    })), i  ! ==   o  &&  this.setState({

    selectedCategory: o
})
}
}, {

key: "handleScrollDown",
value: function(e) {

    var t = this,
    n = e.scrollTop,
    i = this.state.selectedCategory,
    o = i;
    this.scrollScopeArr.some((function(e, a) {

        if (n > e  &&  n < t.scrollScopeArr[a + 1]  &&  i  ! ==   a + 1) return o = a + 1, !0
    })), i  ! ==   o  &&  this.setState({

    selectedCategory: o
})
}
}, {

key: "updateScrollView",
value: function(e) {

    this.setState({

        selectedCategory: e
    }), this.refs.scrollContainer.setScrollTop(this.scrollScopeArr[e - 1])
}
}, {

key: "hasDot",
value: function(e) {

    return !!e.flat().find((function(e) {

        return e.newDot
    }))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.close,
    i = t.theme,
    o = this.state.selectedCategory,
    a = document.documentElement.clientWidth  ||  0,
    r = Math.max(0, a - 500 - 50),
    s = Math.max(0, 50);
    return c.default.createElement(d.DraggableModal, {

        ref: this.draggableModal,
        className: "hotkey-modal " + i,
        initialWidth: 500,
        initialHeight: 470,
        defaultPositionX: r,
        defaultPositionY: s,
        draggable: {

            handle: "hotkey-drag-area"
        },
    zoomable: {

        used: !1
    }
}, c.default.createElement(c.default.Fragment, null, c.default.createElement("div", {

className: "hotkey-title"
}, c.default.createElement("div", {

className: "hotkey-title-text hotkey-drag-area"
}, ResourceManager.getString("toolbar_hotkeys")), c.default.createElement("div", {

className: "close-icon",
onClick: function() {

    return n()
}
}, c.default.createElement(d.Icons, {

className: "icon",
type: "hs_xian_guanbi"
}))), c.default.createElement("div", {

className: "hotkey-container"
}, c.default.createElement("div", {

className: "hotkey-container-left"
}, this.hotkeyDataKeys.map((function(t, n) {

var i = n   == =  o ? "selected" : null;
return c.default.createElement("div", {

    className: "hotkey-container-left-item ".concat(i),
    key: n,
    onClick: function() {

        return e.updateScrollView(n)
    }
}, ResourceManager.getString(t), e.hasDot(p.hotkeyData[t])  &&  c.default.createElement("div", {

className: "red-dot"
}))
}))), c.default.createElement(u.default, {

className: "hotkey-container-right",
ref: "scrollContainer",
onScrollUp: this.handleScrollUp,
onScrollDown: this.handleScrollDown
}, this.hotkeyDataKeys.map((function(e) {

var t = p.hotkeyData[e];
return c.default.createElement("div", {

    className: "hotkey-container-right-card"
}, c.default.createElement("div", {

className: "hotkey-container-right-title"
}, ResourceManager.getString(e)), t.map((function(e) {

return c.default.createElement("div", {

    className: "hotkey-container-right-item-wrapper"
}, e.map((function(e) {

if (!("fp"   == =  HSApp.Config.TENANT  &&  g.indexOf(e.key) > -1)) return c.default.createElement("div", {

    className: "hotkey-container-right-item"
}, c.default.createElement("div", null, c.default.createElement("div", {

className: "hotkey-container-right-item-text"
}, ResourceManager.getString(e.key)), e.newDot  &&  c.default.createElement("div", {

className: "new-red-icon"
}, c.default.createElement("span", {

className: "new-red-icon-text"
}, "NEW"))), c.default.createElement("div", {

className: "item-box-wrapper"
}, e.value.map((function(t, n) {

var i = t;
if (Object.keys(p.hotkeySymbol).includes(t)) {

    var o = HSApp.Util.UserAgent.isMAC() ? "mac" : "windows";
    i = p.hotkeySymbol[t][o]
}
return c.default.createElement(c.default.Fragment, null, c.default.createElement("div", {

    className: "item-box"
}, i), n  ! ==   e.value.length - 1  &&  !e.noAddIcon  &&  c.default.createElement("span", {

className: "item-box-add"
}, "+"))
}))))
})))
})))
}))))))
}
}])
}(c.default.Component)
}
