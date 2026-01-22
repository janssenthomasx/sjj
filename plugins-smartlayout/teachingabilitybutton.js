/**
 * Module: TeachingAbilityButton
 * Original ID: 409255
 * Exports: TeachingAbilityButtonOptions, TeachingAbilityButton
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TeachingAbilityButtonOptions = t.TeachingAbilityButton = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = function(e, t) {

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
}(n(304883));
n(624643);
var s = n(500992);
var c = t.TeachingAbilityButton = l.forwardRef((function(e, t) {

    var n = ResourceManager.getString("plugin_teaching_ability_title"),
    o = e.onClick,
    a = e.theme,
    i = e.className;
    return l.createElement("div", {

        className: "teaching-ability-button-container"
    }, l.createElement(s.Tooltip, {

    color: "dark",
    title: l.createElement("span", {

        className: "title"
    }, n)
}, l.createElement("div", {

className: "teaching-ability-button-wrapper ".concat(i  ||  "", " ").concat(a),
ref: t
}, l.createElement("div", {

className: "button",
onClick: function() {

    o  &&  o()
}
}, l.createElement(s.Icons, {

type: "hs_xian_gongnengjiaocheng1",
style: {

    fontSize: "20px"
},
className: "menu-arrow"
})))))
}));
t.TeachingAbilityButtonOptions = function() {

    return (0, r.default)((function e(t) {

        (0, i.default)(this, e), this.showModel = void 0, this.closeModel = void 0, this.order = void 0, this.theme = void 0, this.showModel = t.showModel, this.closeModel = t.closeModel, this.theme = t.theme  ||  "teaching-light", this.order = 10
    }), [{

        key: "getRenderItem",
        value: function() {

            return l.createElement(c, {

                defaultShowTip: !0,
                onClick: this.showModel,
                closeModel: this.closeModel,
                theme: this.theme
            })
    }
}])
}()
}
