/**
 * Module: module_641018
 * Original ID: 641018
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(797560)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(451422)),
s = o(n(691598));

function c(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function u(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? c(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(740892);
t.default = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this._disableLeft = !1, this._disableRight = !1, this._showLeft = !0, this._showRight = !0
    }), [{

        key: "init_",
        value: function(e, t) {

            this._app = e, this._rootElement = null, this._ItemsMap = new Map, this._init(), this._signalHook = new HSCore.Util.SignalHook(this), window.addEventListener("resize", this.handleResize, !1)
        }
}, {

key: "uninit_",
value: function() {

    this._signalHook.unlistenAll()
}
}, {

key: "_init",
value: function() {

    if (!this._rootElement) {

        this._rootElement = $('<div class="status-bar"></div>'), this._rootElement.hide(), this.show()
    }
}
}, {

key: "positionLeftChange",
value: function(e) {

    if (this._rootElement) {

        var t = HSApp.App.getApp().environmentManager.activeEnvironmentId;
        if (![HSFPConstants.Environment.Render, HSFPConstants.Environment.ManualLighting].includes(t)) {

            var n = e.isShow ? 60 + e.width : 60;
            $(this._rootElement).css("left", "".concat(n, "px")), this._app.layoutMgr.update("StatusBar", {

                updateLeft: !0,
                left: n
            })
    }
}
}
}, {

key: "positionChange",
value: function(e) {

    if (this._rootElement) {

        if (void 0  ! ==   e.isModal) e.isModal ? $(this._rootElement).css("right", "".concat(0, "px")) : $(this._rootElement).css("right", "".concat(248, "px"));
        else if (void 0  ! ==   e.left) {

            var t = document.documentElement.clientWidth - e.left,
            n = t > 0 ? t + 8 : t;
            $(this._rootElement).css("right", "".concat(n, "px"))
        } else "block"   == =  e.display ? $(this._rootElement).css("right", "248px") : "none"   == =  e.display  &&  $(this._rootElement).css("right", "0px");
    var o = this.getLeftPosition(),
    a = document.querySelector(".right-status-bar");
    o > 700  &&  window.innerWidth  >=  1390  ||  o  <=  700 ? a  &&  $(a).css("display", "flex") : a  &&  $(a).css("display", "none")
}
}
}, {

key: "getLeftPosition",
value: function() {

    var e = document.querySelector(".detail-page-independent-container-wrapper"),
    t = ($(".entry-container").is(":hidden") ? 0 : $(".entry-container").width()) + ($(".detail-page-container-wrapper").is(":hidden") ? 0 : $(".detail-page-container-wrapper").width());
    if (e  &&  e.offsetWidth  &&  (t = e.offsetWidth), t  ||  (t = 0), HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Bom) {

        var n = document.querySelector(".construction-list-wrap");
        n  &&  (t = n.offsetWidth  ||  0)
    }
return t
}
}, {

key: "show",
value: function(e) {

    var t = this,
    n = e;
    if (n  ||  (n = $("#plugin-container")), n.append(this._rootElement), HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Bom) {

        var o = document.querySelector(".bom-property");
        if (o) {

            var a = o.offsetWidth;
            $(this._rootElement).css("right", "".concat(a, "px"))
        }
}
ReactDOM.render(React.createElement(l.default, {

    showLeft: this._showLeft,
    showRight: this._showRight,
    disableLeft: this._disableLeft,
    disableRight: this._disableRight,
    itemsMap: this._ItemsMap,
    onopenpopup: this.onopenpopup,
    onclosepopup: this.onclosepopup
}), this._rootElement[0], (function() {

var e = HSApp.App.getApp().layoutMgr;
e.register("StatusBar", t._rootElement[0]), e.addConstrain("RightPropertyBar", "StatusBar", (function(e) {

    return t.positionChange(e)
})), e.addConstrain("CatalogLib", "StatusBar", (function(e) {

return t.positionLeftChange(e)
})), e.addConstrain("PropertyBar", "StatusBar", (function(e) {

return t.positionChange(e)
}))
})), this._rootElement.show()
}
}, {

key: "hide",
value: function() {

    this._init(), this._rootElement.hide(), this._rootElement.detach()
}
}, {

key: "clear",
value: function() {

    this._removeAll(), this._init()
}
}, {

key: "addItem",
value: function(e, t) {

    return this._addItem(e, t)
}
}, {

key: "update",
value: function(e, t, n) {

    var o = this;
    this.clear(), e  &&  e.forEach((function(e) {

        o._addItem(e, "left")
    })), t  &&  t.forEach((function(e) {

    o._addItem(e, "left")
})), n  &&  n.forEach((function(e) {

e.position  &&  "rightFloat"   == =  e.position ? o._addItem(e, "rightFloat") : o._addItem(e, "right")
})), this.show()
}
}, {

key: "getItemById",
value: function(e) {

    return this._ItemsMap.get(e)
}
}, {

key: "_removeAll",
value: function() {

    this._ItemsMap.clear()
}
}, {

key: "disableStatusBarByType",
value: function(e) {

    "left"   == =  e ? this._disableLeft = !0 : "right"   == =  e  &&  (this._disableRight = !0), this.show()
}
}, {

key: "enableStatusBarByType",
value: function(e) {

    "left"   == =  e ? this._disableLeft = !1 : "right"   == =  e  &&  (this._disableRight = !1), this.show()
}
}, {

key: "showStatusBar",
value: function(e, t) {

    switch (e) {

        case "left":
        this._showLeft = t;
        break;
        case "right":
        this._showRight = t;
        break;
        case "all":
        this._showLeft = t, this._showRight = t
    }
this.show()
}
}, {

key: "isDisabled",
value: function(e) {

    return "left"   == =  e ? this._disableLeft : "right"   == =  e  &&  this._disableRight
}
}, {

key: "disableAllItems",
value: function() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    this._ItemsMap.forEach((function(t) {

        t.data.disable = e
    }))
}
}, {

key: "setToolbarEditModel",
value: function() {

    this.disableAllItems(!1)
}
}, {

key: "setToolbarViewerModel",
value: function() {
}
}, {

key: "setToolbarReadonlyModel",
value: function() {
}
}, {

key: "_addItem",
value: function(e, t) {

    var n = u(u({
    }, e.data), {
}, {

id: e.id
});
void 0   == =  n.visible  &&  (n.visible = !n.hidden);
var o = e.id  ||  n.className;
o  ||  (o = HSCore.Util.String.randomGUID());
var a = new s.default(n, e.type, this, t);
return this._ItemsMap.set(o, a), a
}
}])
}()
}
