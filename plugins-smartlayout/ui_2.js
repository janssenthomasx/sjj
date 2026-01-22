/**
 * Module: UI
 * Original ID: 739696
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.signalShowModel = t.UI = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(226813)),
l = n(806794),
s = o(n(276033)),
c = n(409255);
n(632934);
var u = n(265612),
d = n(384e3),
p = n(685904),
g = o(n(380377)),
m = t.signalShowModel = new u.Signal;
t.UI = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.containerDom = void 0, this.remindContainerDom = void 0, this.signalShowModel = void 0, this.showModel = this.showModel.bind(this), this.closeModel = this.closeModel.bind(this), this.signalShowModel = m
    }), [{

        key: "init",
        value: function() {

            var e = document.querySelector("#plugin-container");
            if (!this.containerDom) {

                var t = document.createElement("div");
                t.className = "teaching-ability-container", this.containerDom = t, e.appendChild(t)
            }
        if (!this.remindContainerDom) {

            var n = document.createElement("div");
            n.className = "teaching-ability-container", this.remindContainerDom = n, e.appendChild(n)
        }
}
}, {

key: "getTeachingAbilityButton",
value: function(e) {

    var t = e.buttonTheme,
    n = e.showModel,
    o = e.className;
    t = t  ||  "teaching-light";
    var a = React.createRef();
    return React.createElement(c.TeachingAbilityButton, {

        ref: a,
        onClick: function() {

            n  &&  n({

                button: a.current
            })
    },
theme: t,
className: o
})
}
}, {

key: "showModel",
value: function(e) {

    var t, n, o;
    this.signalShowModel.dispatch({
    });
var a = e.button;
if (a)
if ("string"  ==  typeof a) {

    var i, c = document.querySelector(a);
    o = null  ==  c  ||  null   == =  (i = c.getBoundingClientRect)  ||  void 0   == =  i ? void 0 : i.call(c)
} else if (a instanceof HTMLElement) {

var u, d = a;
o = null  ==  d  ||  null   == =  (u = d.getBoundingClientRect)  ||  void 0   == =  u ? void 0 : u.call(d)
} else o = a;
else {

    var p, m = document.querySelector(".teaching-ability-button-wrapper");
    o = null  ==  m  ||  null   == =  (p = m.getBoundingClientRect)  ||  void 0   == =  p ? void 0 : p.call(m)
}
var h, f = o  ||  {

    x: 0,
    y: 0,
    width: 50,
    height: 50
},
v = f.x,
y = f.y,
b = f.height,
_ = 300,
S = 470;
if (null  ! ==   (t = e.data.showPage)  &&  void 0  ! ==   t  &&  t.name  &&  null  ! ==   (n = e.data.showPage)  &&  void 0  ! ==   n  &&  n.data) {

    var w, C, k, x = g.default.getDefaultPageDrag(null   == =  (w = e.data.showPage)  ||  void 0   == =  w ? void 0 : w.name, e.data);
    _ = (null  ==  x  ||  null   == =  (C = x.pageSize)  ||  void 0   == =  C ? void 0 : C.width)  ||  300, S = (null  ==  x  ||  null   == =  (k = x.pageSize)  ||  void 0   == =  k ? void 0 : k.height)  ||  470, h = null  ==  x ? void 0 : x.zoomable
}
var P = Math.max(0, v - _ + 100),
E = Math.max(0, y + b),
T = e.theme  ||  "teaching-light";
s.default.render(React.createElement(l.ThemeContext.Provider, {

    value: T
}, React.createElement(r.default, {

width: _,
height: S,
zoomAble: h,
defaultPositionX: P,
defaultPositionY: E,
close: this.closeModel,
data: null  ==  e ? void 0 : e.data
})), this.containerDom)
}
}, {

key: "showRemind",
value: function(e) {

    var t;
    this.remindKey = e.key, this.remindContainerDom.style.zIndex = (null   == =  (t = p.contentConfig[e.type])  ||  void 0   == =  t  ||  null   == =  (t = t.zIndex)  ||  void 0   == =  t ? void 0 : t.toString())  ||  "", s.default.render(React.createElement(d.RemindMain, e), this.remindContainerDom)
}
}, {

key: "closeRemind",
value: function() {

    this.remindContainerDom  &&  s.default.unmountComponentAtNode(this.remindContainerDom)
}
}, {

key: "closeModel",
value: function() {

    this.containerDom  &&  s.default.unmountComponentAtNode(this.containerDom)
}
}])
}()
}
