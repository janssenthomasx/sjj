/**
 * Module: module_760712
 * Original ID: 760712
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(416996)),
i = o(n(684190)),
r = o(n(999944));
n(303696);
var l = o(n(448412)),
s = o(n(276033)),
c = o(n(80719)),
u = o(n(776959));

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
t.default = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e)
    }), [{

        key: "init",
        value: function(e, t, n) {

            var o = this;
            this.signalPopulateMinBar = n.signalPopulateMinBar, this.signalPopulateCustomizedItems = n.signalPopulateCustomizedItems, this.signalItemClickEventTrack = n.signalItemClickEventTrack, this._showRightMenu = !1;
            getXMLResource(l.default, (function(e) {

                $("#editor").append($(e))
            }), ".rightmenu"), $(document).bind("keydown", "esc", this.escHideRightMenu.bind(this)), window.oncontextmenu = function() {

            return !1
        }, this.enableMenu = !1, this.enableMenu  &&  HSDevice.Mouse.bind(this, (function(e) {

        var t = e.data.event  ||  window.event;
        if (e.data.type   == =  HSDevice.MouseEvents.Click  &&  3   == =  t.which) {

            var n = o.initData(o.signalPopulateCustomizedItems);
            return o.showRightMenuBar({

                x: t.pageX,
                y: t.pageY
            }, n), !0
    }
})), this.documentClicked = this.documentClicked.bind(this), document.addEventListener("mousedown", this.documentClicked)
}
}, {

key: "documentClicked",
value: function(e) {

    var t, n, o, a = (null   == =  (t = e = e  ||  window.event)  ||  void 0   == =  t ? void 0 : t.path)  ||  (null   == =  (n = e)  ||  void 0   == =  n  ||  null   == =  (o = n.composedPath)  ||  void 0   == =  o ? void 0 : o.call(n))  ||  [];
    e.target  &&  a.find((function(e) {

        return "rightmenu"   == =  e.className
    }))  ||  this.hideRightMenu()
}
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll(), document.removeEventListener("mousedown", this.documentClicked)
}
}, {

key: "onItemClickEventTrack",
value: function() {

    this.signalItemClickEventTrack.dispatch()
}
}, {

key: "renderMenu",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    o = document.querySelector(".rightmenu");
    n  &&  s.default.unmountComponentAtNode(o), s.default.render(React.createElement(c.default, {

        data: t,
        onItemClickEventTrack: this.onItemClickEventTrack.bind(this)
    }), o), o.style.display = "block", this._showRightMenu = !0;
var a = ".mintoolbarcontainer";
$(a).hide(), this.signalPopulateMinBar.dispatch({

    selector: a
}), this.autoFitMenu(e, t, o)
}
}, {

key: "autoFitMenu",
value: function(e, t, n) {

    var o = document.documentElement.clientWidth,
    a = document.documentElement.clientHeight,
    i = e.x + 3,
    r = e.y + 3,
    l = 0;
    t.forEach((function(e) {

        e.type  ! ==   PropertyBarControlTypeEnum.divider  &&  l++
    }));
i + 140 > o  &&  (i = o - 140);
var s = 25 * l;
r + s > a / 1.1  &&  (r  -=  s + 25 - 3, i  -=  3), n.style.left = "".concat(i, "px"), n.style.top = "".concat(r, "px")
}
}, {

key: "filterSortItems",
value: function(e) {

    return (e = e.filter((function(e) {

        return e.keep  ||  !e.disable
    }))).forEach((function(e, t) {

    e  &&  void 0   == =  e.order  &&  (e.order = t)
})), e.sort((function(e, t) {

return e.order - t.order
})), this.filterRepetitiveItems(e)
}
}, {

key: "filterRepetitiveItems",
value: function(e) {

    var t, n = [],
    o = d(e.entries());
    try {

        for (o.s(); !(t = o.n()).done;) {

            var i = (0, a.default)(t.value, 2),
            r = i[0],
            l = i[1];
            !(!e[r + 1]  ||  l.type  ! ==   e[r + 1].type  ||  l.type  ! ==   PropertyBarControlTypeEnum.divider)  ||  !e[r + 1]  &&  l.type   == =  PropertyBarControlTypeEnum.divider  ||  n.push(l)
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
return n = n.filter((function(e, t) {

    return 0  ! ==   t  ||  e.type  ! ==   PropertyBarControlTypeEnum.divider
})), n
}
}, {

key: "initData",
value: function(e) {

    return u.default.getRightMenuItem(this._cabinetApp, e)
}
}, {

key: "showRightMenuBar",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2];
    !this._isDisableRightmenu  &&  this.enableMenu  &&  (t  ||  (t = this.initData(this.signalPopulateCustomizedItems)), 0  ! ==   (t = this.filterSortItems(t)).length  &&  this.renderMenu(e, t, n))
}
}, {

key: "showRightMenu",
value: function() {

    this._cabinetApp = !0
}
}, {

key: "disableRightmenu",
value: function() {

    this._isDisableRightmenu = !0
}
}, {

key: "enableRightmenu",
value: function() {

    this._isDisableRightmenu = !1
}
}, {

key: "isRightMenuShowed",
value: function() {

    return this._showRightMenu
}
}, {

key: "hideRightMenu",
value: function() {

    this._showRightMenu = !1;
    var e = document.querySelector(".rightmenu");
    e  &&  (e.style.display = "none")
}
}, {

key: "escHideRightMenu",
value: function(e) {

    "Escape"  ==  (e = e  ||  window.event).originalEvent.code  &&  this.hideRightMenu()
}
}, {

key: "setRightMenuStatusMap",
value: function(e) {

    u.default.setRightMenuStatusMap(e)
}
}, {

key: "setRightMenuStatus",
value: function(e) {

    this.enableMenu = e
}
}])
}()
}
