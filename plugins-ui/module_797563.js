/**
 * Module: module_797563
 * Original ID: 797563
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883));
n(696065);
var s = i(n(189947)),
l = n(914511),
c = n(500992);
t.default = function(e) {

    var t,
    n = e.addFolder,
    i = e.updateName,
    o = e.deleteFolder,
    a = e.handleClick,
    s = e.favoriteGroups,
    d = e.favInputMaxLength;
    var p = r.default.createElement(c.Popover.Item, {

        overlayClassName: "create-group-input"
    }, r.default.createElement(l.FavInput, {

    favoriteGroups: s,
    type: "small",
    onSubmit: function(e) {

        return t.close(), n  &&  n(e).catch((function(e) {

            var t = e.ret;
            if (t  &&  t.includes("FAIL_BIZ_NAME_SPECIAL_CHARACTERS")) {

                var n = {

                    status: LiveHint.statusEnum.warning,
                    canclose: !0
                };
            LiveHint.show(ResourceManager.getString("favorite_special_characters_error_message"), 2e3, void 0, n)
        }
}))
},
maxLength: d
}));
return r.default.createElement("div", {

    className: "all-group"
}, r.default.createElement("div", {

className: "favorites-group-title"
}, r.default.createElement("div", {

className: "favorites-group-title-label"
}, ResourceManager.getString("catalog_my_group")), r.default.createElement("div", {

className: "favorites-group-title-create"
}, r.default.createElement(c.Popover.Trigger, {

popover: p,
placement: "bottom",
trigger: "hover",
ref: function(e) {

    t = e
}
}, r.default.createElement(c.Button, {

className: "favorites-group-title-create-btn",
type: "text"
}, r.default.createElement(c.IconfontView, {

showType: "hs_xian_tianjia"
}), ResourceManager.getString("favorite_placeholder_string"))))), r.default.createElement("div", {

className: "item-group"
}, s  &&  s.length > 0  &&  s.map((function(e, t) {

var n = e.fid;
return r.default.createElement(u, {

    key: n,
    showEdit: t > 1,
    data: e,
    favoriteGroups: s,
    updateName: i,
    deleteFolder: o,
    handleClick: a,
    maxLength: d
})
}))))
};
var u = function(e) {

    var t = e.favoriteGroups,
    n = e.data,
    i = e.updateName,
    o = e.deleteFolder,
    u = e.handleClick,
    d = e.showEdit,
    p = void 0   == =  d  ||  d,
    h = e.maxLength,
    f = n.fid,
    g = n.name,
    m = (n.itemCount, (0, r.useState)(!1)),
    v = (0, a.default)(m, 2),
    y = v[0],
    b = v[1],
    _ = (0, r.useState)(!1),
    C = (0, a.default)(_, 2),
    k = C[0],
    x = C[1],
    S = (0, r.useRef)({
    }),
w = (0, r.useRef)(null);
return r.default.createElement("div", {

    className: "fav-item".concat(y ? " show-input" : ""),
    onMouseEnter: function() {

        x(!0)
    },
onMouseLeave: function() {

    x(!1)
},
ref: w,
onClick: function() {

    return u(n)
}
}, r.default.createElement(s.default.IconfontView, {

showType: "hs_zhanshi_wenjianjia"
}), !y  &&  r.default.createElement("div", {

className: "normal-status"
}, r.default.createElement("div", {

className: "text",
ref: S
}, r.default.createElement(c.SmartText, null, g  ||  "")), p  &&  k  &&  r.default.createElement("div", {

className: "icons"
}, r.default.createElement(s.default.IconfontView, {

customClass: "edit",
showType: "hs_mian_bianji",
hoverColor: "#396efe",
customStyle: {

    fontSize: "18px",
    color: "#9B9FAB"
},
iconOnclick: function(e) {

    return function(e) {

        e.stopPropagation(), b(!0)
    }(e)
}
}), r.default.createElement(s.default.IconfontView, {

customClass: "delete",
showType: "hs_mian_shanchu",
hoverColor: "#396efe",
customStyle: {

    fontSize: "18px",
    color: "#9B9FAB"
},
iconOnclick: function(e) {

    return function(e, t, n) {

        e.stopPropagation(), MessageBox.create(ResourceManager.getString("favorite_confirm_delete_group_content"), [ResourceManager.getString("cancel"), ResourceManager.getString("favorite_confirm_delete_group_btn0")], 0, {

            title: ResourceManager.getString("favorite_confirm_delete_group_title")
        }).show((function(e) {

        0   == =  e  &&  o(t, n)
    }))
}(e, f, g)
}
}))), y  &&  r.default.createElement(l.FavInput, {

className: "edit-status",
type: "small",
favoriteGroups: t,
onSubmit: function(e) {

    return b(!1), i(f, e).catch((function(e) {

        var t = e.ret;
        if (t  &&  t.includes("FAIL_BIZ_NAME_SPECIAL_CHARACTERS")) {

            var n = {

                status: LiveHint.statusEnum.warning,
                canclose: !0
            };
        LiveHint.show(ResourceManager.getString("favorite_special_characters_error_message"), 2e3, void 0, n)
    }
}))
},
placeholder: ResourceManager.getString("plugin_catalog_mygroups_edit"),
onBlur: function() {

    b(!1)
},
primaryFocus: !0,
maxLength: h
}))
}
}
