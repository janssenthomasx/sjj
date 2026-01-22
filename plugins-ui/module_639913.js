/**
 * Module: module_639913
 * Original ID: 639913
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
d = (i(n(526209)), n(948579), i(n(808083)), i(n(363863))),
p = i(n(320933)),
h = i(n(753130));

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = f(this, t, [e])).state = {

            isFocus: !1
        },
    n._onClick = n._onClick.bind(n),
    n._onFocus = n._onFocus.bind(n),
    n._onBlur = n._onBlur.bind(n),
    n._onhandlekeyup = n._onhandlekeyup.bind(n),
    n._onChange = n._onChange.bind(n),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "_onClick",
        value: function(e) {

            e.stopPropagation();
            var t = $(this.refs.add_group_text).val().trim();
            h.default.isDuplicateInName(this.props.groupItems, t)  ||  !t.trim() ? ($(this.refs.add_group_text).addClass(" redBorder"), LiveHint.show(ResourceManager.getString("favorite_favorite_add_to_group_fail"), 4500, void 0, {

                status: LiveHint.statusEnum.warning,
                canclose: !0
            })) : (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "create_favorate_folder"), $(this.refs.add_group_text).removeClass(" redBorder"), this.props.onAddClick(t), $(this.refs.add_group_text).val(""))
    }
}, {

key: "_onChange",
value: function(e) {

    e.stopPropagation();
    var t = $(this.refs.add_group_text).val().trim();
    h.default.isDuplicateInName(this.props.groupItems, t) ? $(this.refs.add_group_text).addClass(" redBorder") : $(this.refs.add_group_text).removeClass(" redBorder")
}
}, {

key: "_onhandlekeyup",
value: function(e) {

    13   == =  e.keyCode  &&  this._onClick(e)
}
}, {

key: "_onFocus",
value: function(e) {

    this.setState({

        isFocus: !0
    })
}
}, {

key: "_onBlur",
value: function() {

    this.setState({

        isFocus: !1
    })
}
}, {

key: "render",
value: function() {

    var e = ResourceManager.getString("favorite_placeholder_string");
    return u.default.createElement("div", {

        className: "add_group"
    }, u.default.createElement("input", {

    className: "add_group_text",
    ref: "add_group_text",
    type: "text",
    placeholder: e,
    onFocus: this._onFocus,
    onBlur: this._onBlur,
    onKeyUp: this._onhandlekeyup,
    onChange: this._onChange
}), u.default.createElement("img", {

src: this.state.isFocus ? p.default : d.default,
className: "add_group_img",
alt: "add_group_img",
onClick: this._onClick
}))
}
}])
}(u.Component)
}
