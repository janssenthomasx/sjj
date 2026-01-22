/**
 * Module: AddPictureButton
 * Original ID: 571555
 * Exports: AddPictureButton
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = a(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddPictureButton = void 0;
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
a(185013);
var d = n(a(343095)),
p = n(a(489415));

function f(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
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
t.AddPictureButton = function(e) {

    function t(e) {

        var a;
        return (0, o.default)(this, t),
        (a = f(this, t, [e])).picInfo = void 0,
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
a._onMouseLeavePicture = function() {

    var e = a.refs.picView;
    if (e.getPictureMaskEnum_()   == =  d.default.Empty) e.changePictureMask_(d.default.None);
    a.setState({

        mouseEnterPicture: !1
    })
},
a._onPictureClick = function(e) {

    e.stopPropagation(),
    e.preventDefault(),
    a.props.onPictureClick  &&  a.props.onPictureClick()
},
a._onIconClick = function(e) {

    e.stopPropagation(),
    a.props.onIconClick  &&  a.props.onIconClick()
},
a.getCurrentPicInfo_ = function() {

    return a.refs.picView.getCurrentPicInfo_()
},
a.changePicture_ = function(e, t) {

    a.refs.picView.changePicture_(e, t),
    a.picInfo = e
},
a.changePictureMask_ = function(e) {

    var t = a.refs.picView;
    e   == =  d.default.None  &&  a.state.mouseEnterPicture  &&  (e = d.default.Empty),
    t.changePictureMask_(e)
},
a.picInfo = a.props.initialPictureInfo,
a.state = {

    mouseEnterPicture: !1
},
a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this,
            t = this.props.pictureRedLine ? this.props.pictureRedLine : "",
            a = this.picInfo,
            n = this.state.mouseEnterPicture,
            r = "add-picture-button-container ",
            o = "add-picture-button-content ";
            a  &&  a.url  &&  !n  &&  (o  +=  "add-picture-button-content-hide "), n  &&  (r  +=  "add-picture-button-container-hover "), t  &&  (r  +=  t);
            var i = "pictureView ";
            return a  &&  a.url  ||  (i  +=  "hide"), u.default.createElement("div", {

                className: r,
                onMouseEnter: this._onMouseEnterPicture,
                onMouseLeave: this._onMouseLeavePicture,
                onClick: this._onPictureClick
            }, u.default.createElement(p.default, {

            className: i,
            initialPictureInfo: a,
            maskSizePercent: 50,
            ref: "picView"
        }), u.default.createElement("div", {

        className: o
    }, u.default.createElement("div", {

    className: "add-picture-button",
    onClick: function(t) {

        return e._onIconClick(t)
    }
}), u.default.createElement("div", {

className: "add-picture-button-label"
}, ResourceManager.getString("autoStyler_select_cover"))))
}
}])
}(u.Component)
}
