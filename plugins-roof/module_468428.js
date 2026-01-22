/**
 * Module: module_468428
 * Original ID: 468428
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(526209)),
c = a(n(705450)),
d = a(n(952428));

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var g = React.Component,
h = t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = p(this, t, [e])).state = {

            hover: !1,
            enable: e.enable,
            isPressed: e.isPressed,
            isFocus: !1,
            searchStr: ""
        },
    n._onMouseEnter = n._onMouseEnter.bind(n),
    n._onMouseLeave = n._onMouseLeave.bind(n),
    n._onClick = n._onClick.bind(n),
    n._onFocus = n._onFocus.bind(n),
    n._onBlur = n._onBlur.bind(n),
    n._handleChange = n._handleChange.bind(n),
    n._searchTextOnKeyUp = n._searchTextOnKeyUp.bind(n),
    n._handleClearUp = n._handleClearUp.bind(n),
    n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_isEnabled",
        value: function() {

            return this.props.enable
        }
}, {

key: "_onMouseEnter",
value: function() {

    this._isEnabled()  &&  this.setState({

        hover: !0
    })
}
}, {

key: "_onMouseLeave",
value: function() {

    this.state.hover  &&  this.setState({

        hover: !1
    })
}
}, {

key: "_onHandleClick",
value: function(e) {

    e.stopPropagation(), e.preventDefault()
}
}, {

key: "_onFocus",
value: function() {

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

key: "_handleClearUp",
value: function(e) {

    e  &&  e.stopPropagation(), this.refs.searchInput = "", this.setState({

        searchStr: ""
    })
}
}, {

key: "_searchTextOnKeyUp",
value: function(e) {

    "Enter"   == =  (e.key  ||  e.keyIdentifier)  &&  this._onClick(e)
}
}, {

key: "_handleChange",
value: function(e) {

    var t = event.target.value;
    this.setState({

        searchStr: t
    })
}
}, {

key: "_onClick",
value: function(e) {

    if (this._isEnabled()) {

        var t = this.state.searchStr,
        n = HSApp.PartnerConfig.EZHOME_HELP_CENTER_VIDEOS;
        ""  ! ==   t.trim()  &&  (n = n + "search.html?s=" + t), window.open(n, "_blank", "noopener=yes, noreferrer=yes"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "searchBtn_search_help_event", {

            searchStr: "".concat(t)
        }), this._handleClearUp()
} else e.stopPropagation()
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.visible,
    n = e.enable,
    a = (e.label, e.isPressed),
    r = this.state.hover,
    o = ["helpitem", "helpsearchitem"];
    t  ||  o.push("hidden"), n  ||  o.push("disabled"), r  &&  o.push("hover"), a  &&  o.push("actived");
    var i = ""   == =  this.state.searchStr ? "hide" : "";
    return React.createElement("li", {

        className: o.join(" "),
        onMouseEnter: this._onMouseEnter,
        onMouseLeave: this._onMouseLeave
    }, React.createElement("div", {

    className: "helpsearch"
}, React.createElement("input", {

ref: "searchInput",
className: "searchinput",
placeholder: ResourceManager.getString("toolbar_help_try_input_keyword"),
value: this.state.searchStr,
onClick: this._onHandleClick,
onFocus: this._onFocus,
onBlur: this._onBlur,
onKeyUp: this._searchTextOnKeyUp,
onChange: this._handleChange
}), React.createElement("span", {

className: "clearBtn ".concat(i),
onClick: this._handleClearUp
}, React.createElement("img", {

src: d.default
})), React.createElement("div", {

className: "searchicon",
onClick: this._onClick
}, React.createElement("img", {

src: c.default
}))))
}
}])
}(g);
h.propTypes = {

    visible: u.default.bool.isRequired,
    enable: u.default.bool.isRequired,
    isPressed: u.default.bool
},
h.defaultProps = {

    visible: !0,
    isPressed: !1
}
}
