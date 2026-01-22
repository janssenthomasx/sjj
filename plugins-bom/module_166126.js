/**
 * Module: module_166126
 * Original ID: 166126
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var a = new WeakMap,
    n = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? n : a) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, t)
}(a(304883));
a(245882);
var d = n(a(343095)),
p = n(a(489415)),
f = n(a(989885));

function m(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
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
var h = function(e) {

    function t(e) {

        var a;
        return (0, o.default)(this, t),
        (a = m(this, t, [e]))._iconSvgUrl = void 0,
        a._onMouseEnterPicture = function(e) {

            var t = a.refs.picView;
            switch (t.getPictureMaskEnum_()) {

                case d.default.Error:
                case d.default.None:
                t.changePictureMask_(d.default.Empty)
            }
        a.setState({

            mouseEnterPicture: !0
        })
},
a._onMouseLeavePicture = function(e) {

    var t = a.refs.picView;
    if (t.getPictureMaskEnum_()   == =  d.default.Empty) t.changePictureMask_(d.default.None);
    a.setState({

        mouseEnterPicture: !1
    })
},
a._onPictureClick = function(e) {

    a.props.onPictureClick  &&  a.props.onPictureClick()
},
a.getCurrentPicInfo_ = function() {

    return a.refs.picView.getCurrentPicInfo_()
},
a.changePicture_ = function(e, t) {

    a.refs.picView.changePicture_(e, t)
},
a.changePictureMask_ = function(e) {

    var t = a.refs.picView;
    e   == =  d.default.None  &&  a.state.mouseEnterPicture  &&  (e = d.default.Empty),
    t.changePictureMask_(e)
},
a.state = {

    mouseEnterPicture: !1
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "UNSAFE_componentWillMount",
        value: function() {

            this._iconSvgUrl = f.default.parseURL("editor.svg")
        }
}, {

key: "componentDidMount",
value: function() {

    ResourceManager.injectSVGImage(this.refs.iconSvg)
}
}, {

key: "render",
value: function() {

    return u.default.createElement("div", {

        className: "changePictureButton",
        onMouseEnter: this._onMouseEnterPicture,
        onMouseLeave: this._onMouseLeavePicture,
        onClick: this._onPictureClick
    }, u.default.createElement(p.default, {

    className: "pictureView",
    initialPictureInfo: this.props.initialPictureInfo,
    maskSizePercent: 34,
    ref: "picView"
}), u.default.createElement("div", {

className: "icon",
style: {

    display: this.state.mouseEnterPicture ? "block" : "none"
}
}, u.default.createElement("span", {

"data-src": this._iconSvgUrl,
ref: "iconSvg"
})))
}
}])
}(u.Component);
t.default = h
}
