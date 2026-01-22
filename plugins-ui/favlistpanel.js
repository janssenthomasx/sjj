/**
 * Module: FavListPanel
 * Original ID: 481420
 * Exports: FavListPanel
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FavListPanel = void 0;
var a = i(n(796219)),
r = i(n(797560)),
s = i(n(751224)),
l = i(n(416996)),
c = function(e, t) {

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
}(n(304883)),
u = n(500992);
n(171752);
var d = i(n(189947)),
p = n(914511);

function h(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.FavListPanel = function(e) {

    var t = e.favoriteGroups,
    n = e.changeViewPosition,
    i = e.showCloseBtn,
    o = e.entityName,
    r = e.showEditName,
    h = e.isBatchMove,
    g = e.isTopicBatchMove,
    m = e.hasFaved,
    v = e.className,
    y = e.removeDom,
    b = e.addGroup,
    _ = e.updateFavorite,
    C = e.handleAddFavorite,
    k = e.handleUpdateEntityName,
    x = e.onCancelCallback,
    S = e.onSubmitCallback,
    w = t.find((function(e) {

        return !0   == =  e.collected
    }))  ||  t[0],
T = (0, c.useState)(w),
M = (0, l.default)(T, 2),
P = M[0],
E = M[1],
A = (0, c.useRef)(o),
H = (0, c.useState)(m),
I = (0, l.default)(H, 2),
R = I[0],
D = I[1],
z = ResourceManager.getString(R ? "plugin_fav_group_move_to" : "plugin_fav_group_collect_to");
(0, c.useEffect)((function() {

    n  &&  n()
}), []);
var F,
O = function(e, t) {

    return t ? g  ||  h  ||  R  &&  e ? _(e, t) : R ? void 0 : C(t) : Promise.reject()
},
L = function(e) {

    var n = e.entityName,
    i = e.sourceFolderId,
    o = e.folderId,
    r = e.folderName,
    l = o  ||  P.fid,
    c = new Promise(function() {

        var e = (0, s.default)(a.default.mark((function e(o, s) {

            var c, u;
            return a.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (!n) {

                        e.next = 4;
                        break
                    }
                return e.prev = 1, e.next = 2, k  &&  k(n);
                case 2:
                e.next = 4;
                break;
                case 3:
                e.prev = 3, e.catch(1), s(ResourceManager.getString("catalog_update_model_name_failed"));
                case 4:
                if (!r) {

                    e.next = 6;
                    break
                }
            return e.next = 5, b(r).catch((function(e) {

                var t = e.ret;
                if (t  &&  t.includes("FAIL_BIZ_NAME_SPECIAL_CHARACTERS")) {

                    var n = {

                        status: LiveHint.statusEnum.warning,
                        canclose: !0
                    };
                LiveHint.show(ResourceManager.getString("favorite_special_characters_error_message"), 2e3, void 0, n)
            } else s(ResourceManager.getString("catalog_add_group_failed"))
    }));
case 5:
c = e.sent, l = null  ==  c ? void 0 : c.fid;
case 6:
if (l) {

    e.next = 7;
    break
}
return e.abrupt("return");
case 7:
u = t.find((function(e) {

    return e.fid   == =  l
})), O(i, l).then((function() {

return o(r  ||  u  &&  u.name)
})).catch((function() {

return s(ResourceManager.getString("catalog_fav_failed"))
}));
case 8:
case "end":
return e.stop()
}
}), e, null, [
[1, 3]
])
})));
return function(t, n) {

    return e.apply(this, arguments)
}
}());
c.then((function(e) {

    var t = ResourceManager.getString(R ? "plugin_fav_group_moved" : "plugin_fav_group_collected");
    $({

        favStatus: 1,
        succeededTitle: ResourceManager.getString(t),
        name: e
    }), D(!0), null  ==  S  ||  S()
})).catch((function(e) {

$({

    favStatus: 0,
    failedTitle: e
}), D(!1), null  ==  x  ||  x()
})),
Y(!1),
y  &&  y()
},
N = function(e) {

    var t = e.entityName  ||  A.current;
    r  &&  !t  ||  L  &&  L(f(f({
    }, e), {
}, {

sourceFolderId: w.fid,
entityName: t
}))
},
B = (0, c.useRef)(!1),
V = function(e) {

    B.current = e
},
G = function(e) {

    V(!0);
    var n = t.find((function(t) {

        return t.fid   == =  e
    })),
i = g ? ResourceManager.getString("plugin_fav_group_topic_batch_move") : ResourceManager.getString("plugin_fav_group_batch_move"),
o = g ? ResourceManager.getString("plugin_fav_group_topic_batch_move_content") : ResourceManager.getString("plugin_fav_group_batch_move_from_tip").replace("%from", w.name).replace("%to", n  &&  n.name);
u.Modal.basic({

    title: i,
    content: o,
    okButtonContent: ResourceManager.getString("messageDialog_OK"),
    cancelButtonContent: ResourceManager.getString("cancel"),
    enableCheckbox: !1,
    onOk: function() {

        N(n ? {

            folderId: e
        } : g ? {

        folderName: e
    } : {

    folderId: e
}), V(!1)
},
onCancel: function() {

    V(!1), Q()
},
onClose: function() {

    V(!1), Q()
}
})
},
U = (0, c.useState)(!0),
j = (0, l.default)(U, 2),
W = j[0],
q = j[1],
X = (0, c.useState)(!0),
Z = (0, l.default)(X, 2),
K = Z[0],
Y = Z[1],
Q = function() {

    Y(!1),
    y  &&  y()
},
$ = function(e) {

    var t = e.favStatus,
    n = e.succeededTitle,
    i = e.failedTitle,
    o = e.name;
    1   == =  t ? LiveHint.show("".concat(n, " 【").concat(o, "】").concat(ResourceManager.getString("merchant_fav_folder")), 3e3, void 0, {

        status: LiveHint.statusEnum.completed
    }) : LiveHint.show(i, 3e3, void 0, {

    status: LiveHint.statusEnum.warning
})
};
return c.default.createElement(c.default.Fragment, null, K  &&  c.default.createElement("div", {

    className: "hsc-fav-group-panel ".concat(v),
    onMouseEnter: function() {

        F  &&  clearTimeout(F), e.handleMouseEnter  &&  e.handleMouseEnter()
    },
onMouseLeave: function() {

    B  &&  B.current  ||  (F  &&  clearTimeout(F), F = window.setTimeout((function() {

        R ? Q() : N({

            folderId: w.fid
        })
}), 1e3))
}
}, c.default.createElement("div", {

className: "header"
}, r ? c.default.createElement("div", {

className: "edit-name"
}, W ? c.default.createElement("div", {

className: "normal-status",
onClick: function() {

    q(!1)
}
}, c.default.createElement(d.default.IconfontView, {

customClass: "edit",
showType: "hs_mian_bianji",
customStyle: {

    fontSize: "14px",
    color: "#1c1c1c"
}
}), c.default.createElement("div", {

className: "name"
}, o)) : c.default.createElement(p.FavInput, {

type: "small",
onSubmit: function(e) {

    N({

        entityName: e
    })
},
value: o,
getValue: function(e) {

    A.current = e
},
checkValid: function(e) {

    return !!e.trim()
},
errorTips: "输入模型名称",
initialValid: !0,
primaryFocus: !0
})) : c.default.createElement("p", {

className: "title"
}, z), i  &&  c.default.createElement("div", {

className: "close-area",
onClick: Q
}, c.default.createElement(d.default.IconfontRadiusView, {

customClass: "close-icon",
showType: "hs_xian_guanbi",
customStyle: {

    fontSize: "14px",
    color: "#9B9FAB"
},
background: {

    width: "20px",
    height: "20px",
    borderRadius: "10px",
    background: "#f5f5f5"
}
}))), c.default.createElement("div", {

className: "item-group"
}, r  &&  c.default.createElement("p", {

className: "title"
}, z), c.default.createElement(u.RadioGroup, {

value: P.fid,
onChange: function(e) {

    return function(e) {

        var n = t.find((function(t) {

            return t.fid   == =  e
        }));
    E(n);
    var i = h  ||  g;
    !i  &&  R  ||  i ? G(e) : N({

        folderId: e
    })
}(e)
}
}, t.map((function(e) {

var t = e.fid,
n = e.name;
return c.default.createElement("div", {

    className: "item-content"
}, c.default.createElement(u.Radio, {

value: t
}, n))
})))), c.default.createElement("div", {

className: "footer"
}, c.default.createElement(p.FavInput, {

type: "small",
favoriteGroups: t,
onSubmit: function(e) {

    g ? G(e) : N({

        folderName: e
    })
},
placeholder: ResourceManager.getString("plugin_catalog_new_group")
}))))
}
}
