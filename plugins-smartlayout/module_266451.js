/**
 * Module: module_266451
 * Original ID: 266451
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(592136)),
i = o(n(999944)),
r = o(n(684190)),
l = ["name"],
s = ["order",
    "submenu"],
c = (0, i.default)((function e(t) {

    (0, r.default)(this, e), this._source = t, this.order = t.order
})),
u = ["visible",
    "enable",
    "badge",
    "hover",
    "command",
    "hotkey",
    "registerHotkey",
    "hotkeyOptions",
    "count",
    "isGroup",
    "defaultHoverFirstChild",
    "firstTooltip",
    "className",
    "delayDisappearTime",
    "checkStatus",
    "label",
    "labelIcon",
    "icon",
    "isImg",
    "bgImg",
    "iconhover",
    "linetype",
    "catagory",
    "tooltip",
    "width",
    "onclick",
    "isPressed",
    "styleName",
    "guidetip",
    "isChecked",
    "checkHalfStatus",
    "onchange",
    "groupId",
    "cancelRadioStatus",
    "popover",
    "onMouseEnter",
    "onMouseLeave",
    "onButtonMouseEnter",
    "onButtonMouseLeave",
    "dynamicTooltip",
    "hasDot",
    "showNew",
    "textClassName",
    "hasBadgeDot",
    "styleName",
    "hasWarning",
    "showNewCallBack",
    "showTipBySignal",
    "infoIcon",
    "getBenefitAmount",
    "showMarketModal"].reduce((function(e, t) {

    return e[t] = {

        get: function() {

            return this._source[t]
        }
}, e
}), {
});
HSCore.Util.Object.defineFields(c.prototype, u);
var d = t.default = function() {

    return (0, i.default)((function e(t, n, o, i) {

        (0, r.default)(this, e);
        var s = t.name,
        u = (0, a.default)(t, l);
        this.name = s  ||  n.name, this._source = n, this._changeCallback = i, this._folderImpl = o, this.childItems = o.childItems, this.data = new c(n.data), this.setData(u)
    }), [{

        key: "setData",
        value: function(e) {

            if (e) {

                var t = e.order,
                n = e.submenu,
                o = (0, a.default)(e, s);
                void 0  ! ==   t  &&  (this.data.order = t), void 0  ! ==   n  &&  this._folderImpl.setData({

                    submenu: n
                }), this._source.setData(o), this._changeCallback()
        }
}
}, {

key: "type",
get: function() {

    return this._source.type
}
}, {

key: "hasBadgeDot",
get: function() {

    return !this.data.badge  &&  (this.data.hasBadgeDot  ||  this._folderImpl.hasBadgeDot)
}
}, {

key: "hasWarning",
get: function() {

    return !!this.data.hasWarning  ||  this.childItems.some((function(e) {

        return e.data.hasWarning  ||  !1
    }))
}
}, {

key: "hasChildPressed",
get: function() {

    return this._folderImpl.hasChildPressed
}
}, {

key: "count",
get: function() {

    return this.data.count  ||  0
}
}])
}();
["disable",
    "enable",
    "collapse",
    "expand",
    "show",
    "hide",
    "addBadge",
    "removeBadge",
    "addDot",
    "removeDot",
    "getPath",
    "isPressed",
    "setPressed",
    "click",
    "setChecked",
    "setDataOnly",
    "setShowDynamicTooltip"].forEach((function(e) {

    d.prototype[e] = function() {

        var t;
        return (t = this._source)[e].apply(t, arguments)
    }
}));
["getChild",
    "getAllChildren",
    "add",
    "remove",
    "onchange",
    "insertBefore",
    "insertAfter"].forEach((function(e) {

    d.prototype[e] = function() {

        var t;
        return (t = this._folderImpl)[e].apply(t, arguments)
    }
}))
}
