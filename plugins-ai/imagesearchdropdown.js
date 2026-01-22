/**
 * Module: ImageSearchDropdown
 * Original ID: 303769
 * Exports: ImageSearchDropdown
 */

(e, t, n) => {

    "use strict";
    var a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageSearchDropdown = void 0;
var o = function(e, t) {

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
i = n(500992);
t.ImageSearchDropdown = function(e) {

    var t = e.categoryName,
    n = e.categoryList,
    a = e.disabledCategories,
    r = e.onCategoryClick,
    l = e.selectedMoreCategory,
    s = function(e) {

        var t = [];
        return e.forEach((function(e) {

            if (!a.some((function(t) {

                return t.code   == =  e.code
            }))) {

            var n = l  &&  l.code   == =  e.code;
            e.children  &&  e.children.length ? t.push(o.default.createElement(i.SubMenu, {

                key: e.code,
                className: "image-search-category-dropdown-submenu",
                subItems: s(e.children),
                trigger: "hover"
            }, e.name)) : t.push(o.default.createElement(i.MenuItem, {

            key: e.code,
            className: "image-search-category-dropdown-menu-item".concat(n ? " selected" : ""),
            onClick: function() {

                r(e)
            }
    }, e.name))
}
})),
t
};
return (0, o.useEffect)((function() {

    var e = document.querySelectorAll(".sub-menu-ul"),
    t = new IntersectionObserver((function(e) {

        e.forEach((function(e) {

            if (e.intersectionRatio > 0  &&  e.intersectionRatio < 1) {

                var t = e.boundingClientRect.bottom  ||  0,
                n = e.rootBounds.bottom  ||  0;
                e.target.style.marginTop = "".concat(n - t - 14, "px")
            }
    }))
}));
return e.forEach((function(e) {

    t.observe(e)
})),
function() {

    e.forEach((function(e) {

        t.unobserve(e)
    }))
}
}), []),
o.default.createElement(i.Menu, {

    className: "image-search-category-dropdown",
    subItems: s(n),
    trigger: "click",
    placement: "bottomLeft"
}, o.default.createElement("div", {

className: "image-category-name image-category-more".concat(l ? " selected-item" : ""),
onClick: function(e) {

    return e.preventDefault()
}
}, o.default.createElement("div", {

className: "image-category-more-text"
}, o.default.createElement(i.SmartText, {

className: "text"
}, t), o.default.createElement("div", {

className: "image-category-dropdown-button"
}, o.default.createElement(i.Icons, {

type: "hs_xiao_danjiantou_xia"
})))))
}
}
