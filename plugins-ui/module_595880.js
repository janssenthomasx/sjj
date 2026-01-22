/**
 * Module: module_595880
 * Original ID: 595880
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = function(e, t) {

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
d = (i(n(526209)), n(948579)),
p = i(n(753130)),
h = i(n(320933)),
f = n(579490);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var v = function(e) {

    return ResourceManager.injectSVGImage(e)
},
y = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t, [e]))._listItem = null,
        n._setListItem = function(e) {

            n._listItem = e
        },
    n.signalHook = new HSCore.Util.SignalHook(n),
    n._onSelectedItem = n._onSelectedItem.bind(n),
    n._onEditClick = n._onEditClick.bind(n),
    n._deleteClick = n._deleteClick.bind(n),
    n._onEditOkClick = n._onEditOkClick.bind(n),
    n._onhandlekeyup = n._onhandlekeyup.bind(n),
    n._onChange = n._onChange.bind(n),
    n._onSrearchClick = n._onSrearchClick.bind(n),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            $(this._listItem).addClass(" editok"), $(this._listItem).removeClass(" redBorder"), $(this._listItem).removeClass(" editing");
            var e = this.props.groupItem.name;
            "default"   == =  this.props.groupItem.fid  &&  (e = ResourceManager.getString("favorite_default_group")), $(this._listItem).find(".text").text(e)
        }
}, {

key: "_onSelectedItem",
value: function(e, t) {

    var n = $(this._listItem);
    this.props.onSelectedItem(e, t, n)
}
}, {

key: "_onSrearchClick",
value: function() {

    if (!$(this._listItem).hasClass("editing")) {

        var e = ResourceManager.getString("favorite_default_group");
        "default"   == =  this.props.groupItem.fid ? this.props.setCurrentFavgroup(ResourceManager.getString("favorite_default_group"), this.props.groupItem.fid) : (e = this.props.groupItem.name, this.props.setCurrentFavgroup(this.props.groupItem.name, this.props.groupItem.fid));
        var t, n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
        t = "all"  ! ==   this.props.groupItem.fid ? this.props.groupItem.fid : "", n.signalFavoritegroupJump.dispatch({

            fid: t,
            name: e
        })
}
}
}, {

key: "_onEditClick",
value: function(e) {

    if (e.stopPropagation(), $(this._listItem).parent(".allGroup").find(".editing")) {

        var t = $(this._listItem).parent(".allGroup").find(".editing");
        t.addClass(" editok"), t.removeClass(" editing"), t.removeClass(" redBorder")
    }
var n = $(this._listItem).find(".text").text();
this.originTextValue = n, $(this._listItem).addClass(" editing"), $(this._listItem).removeClass(" editok"), $(this._listItem).find(".textInput .input").val("").focus().val(n)
}
}, {

key: "_onEditOkClick",
value: function(e) {

    e.stopPropagation();
    var t = $(this._listItem).find(".textInput .input").val().trim();
    p.default.isDuplicateInName(this.props.groupItems, t, this.originTextValue)  ||  !t ? ($(this._listItem).addClass(" redBorder"), LiveHint.show(ResourceManager.getString("favorite_favorite_add_to_group_fail"), 4500, void 0, {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    })) : ($(this._listItem).addClass(" editok"), $(this._listItem).removeClass(" editing"), $(this._listItem).removeClass(" redBorder"), $(this._listItem).find(".text").text(t), this.props.dispatch((0, f.updateGroup)(this.props.groupItem.fid, t)), this.props.selectedId   == =  this.props.groupItem.fid  &&  this.props.setCurrentFavgroup(t, this.props.groupItem.fid))
}
}, {

key: "_onChange",
value: function(e) {

    e.stopPropagation();
    var t = $(this._listItem).find(".textInput .input").val().trim();
    p.default.isDuplicateInName(this.props.groupItems, t, this.originTextValue) ? $(this._listItem).addClass(" redBorder") : $(this._listItem).removeClass(" redBorder")
}
}, {

key: "_onhandlekeyup",
value: function(e) {

    13   == =  e.keyCode  &&  this._onEditOkClick(e)
}
}, {

key: "_deleteClick",
value: function(e) {

    var t = this;
    e.stopPropagation();
    var n = ResourceManager.getString("favorite_confirm_delete_group_title"),
    i = ResourceManager.getString("favorite_confirm_delete_group_content"),
    o = ResourceManager.getString("favorite_confirm_delete_group_btn0"),
    a = ResourceManager.getString("cancel");
    MessageBox.create(i, [a, o], 1, {

        title: n
    }, !1, !1).show((function(e) {

    if (0   == =  e) {

        if (t.props.selectedId   == =  t.props.groupItem.fid) {

            t.props.setCurrentFavgroup(ResourceManager.getString("favorite_all_group"), "all");
            var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
            i = n.getCurrentConfig();
            i.fid = "", n.setCurrentConfig(i)
        }
    t.props.dispatch((0, f.deleteGroup)(t.props.groupItem.fid, t.props.groupItem.name))
}
}))
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.isFavoriteProductPage,
    n = e.checked,
    i = e.productGroupInfo,
    o = e.groupItem,
    a = "",
    r = "",
    s = "",
    l = "";
    return t ? t  &&  "all"  ! ==   o.fid  &&  0  ! ==   o.whetherDefault  &&  (l = u.default.createElement("div", {

        className: "iconbox"
    }, u.default.createElement("div", {

    className: "iconboxItem",
    onClick: this._onEditClick
}, u.default.createElement("span", {

ref: function(e) {

    v(e)
},
"data-src": p.default.parseURL("edit.svg")
})), u.default.createElement("div", {

className: "iconboxItem",
onClick: this._deleteClick
}, u.default.createElement("span", {

ref: function(e) {

    v(e)
},
"data-src": p.default.parseURL("delete.svg")
}))), s = u.default.createElement("div", {

className: "textInput"
}, u.default.createElement("input", {

className: "input",
type: "text",
onKeyUp: this._onhandlekeyup,
onChange: this._onChange
}), u.default.createElement("img", {

src: h.default,
className: "input_add_group_img",
onClick: this._onEditOkClick
}))) : (a = n ? " radio_input_checked" : "", r = u.default.createElement("span", {

className: "radio_input".concat(a)
}, u.default.createElement("span", {

className: "radio_input_inner"
}))), u.default.createElement("li", {

onMouseEnter: this._onMouseEnter,
onMouseLeave: this._onMouseLeave,
onClick: this.props.isFavoriteProductPage ? this._onSrearchClick.bind(this) : this._onSelectedItem.bind(this, o.fid, i.seekId),
ref: this._setListItem
}, r, u.default.createElement("span", {

className: "text"
}), s, l)
}
}])
}(u.Component);
t.default = (0, d.connect)((function(e, t) {

    return {

        groupItems: e.groupItems
    }
}))(y)
}
