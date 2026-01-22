/**
 * Module: module_986984
 * Original ID: 986984
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getKeyFromChildrenIndex = function(e, t, n) {

    var r = t  ||  "";
    return e.key  ||  "".concat(r, "item_").concat(n)
},
t.getMenuIdFromSubMenuEventKey = function(e) {

    return "".concat(e, "-menu-")
},
t.isMobileDevice = t.getWidth = void 0,
t.loopMenuItem = function(e, t) {

    var n = -1;
    i.Children.forEach(e, (function(e) {

        n  +=  1, e  &&  e.type  &&  e.type.isMenuItemGroup ? i.Children.forEach(e.props.children, (function(e) {

            t(e, n  +=  1)
        })) : t(e, n)
}))
},
t.loopMenuItemRecursively = function e(t, n, r) {

    if (!t  ||  r.find) return;
    i.Children.forEach(t, (function(t) {

        if (t) {

            var a = t.type;
            if (!a  ||  !(a.isSubMenu  ||  a.isMenuItem  ||  a.isMenuItemGroup)) return; - 1  ! ==   n.indexOf(t.key) ? r.find = !0 : t.props.children  &&  e(t.props.children, n, r)
        }
}))
},
t.menuAllProps = void 0,
t.noop = function() {
},
t.setStyle = void 0;
var o = r(n(336441)),
i = function(e, t) {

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
l = r(n(661108));
t.menuAllProps = ["defaultSelectedKeys",
    "selectedKeys",
    "defaultOpenKeys",
    "openKeys",
    "mode",
    "getPopupContainer",
    "onSelect",
    "onDeselect",
    "onDestroy",
    "openTransitionName",
    "openAnimation",
    "subMenuOpenDelay",
    "subMenuCloseDelay",
    "forceSubMenuRender",
    "triggerSubMenuAction",
    "level",
    "selectable",
    "multiple",
    "onOpenChange",
    "visible",
    "focusable",
    "defaultActiveFirst",
    "prefixCls",
    "inlineIndent",
    "parentMenu",
    "title",
    "rootPrefixCls",
    "eventKey",
    "active",
    "onItemHover",
    "onTitleMouseEnter",
    "onTitleMouseLeave",
    "onTitleClick",
    "popupAlign",
    "popupOffset",
    "isOpen",
    "renderMenuItem",
    "manualRef",
    "subMenuKey",
    "disabled",
    "index",
    "isSelected",
    "store",
    "activeKey",
    "builtinPlacements",
    "overflowedIndicator",
    "motion",
    "attribute",
    "value",
    "popupClassName",
    "inlineCollapsed",
    "menu",
    "theme",
    "itemIcon",
    "expandIcon"],
t.getWidth = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = e  &&  "function"  ==  typeof e.getBoundingClientRect  &&  e.getBoundingClientRect().width;
    if (n) {

        if (t) {

            var r = getComputedStyle(e),
            a = r.marginLeft,
            o = r.marginRight;
            n  +=  +a.replace("px", "") + +o.replace("px", "")
        }
    n = +n.toFixed(6)
}
return n  ||  0
},
t.setStyle = function(e, t, n) {

    e  &&  "object"   == =  (0, o.default)(e.style)  &&  (e.style[t] = n)
},
t.isMobileDevice = function() {

    return l.default.any
}
}
