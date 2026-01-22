/**
 * Module: module_489415
 * Original ID: 489415
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294));
a(474129);
var s = n(a(304883)),
u = n(a(343095)),
d = n(a(129243)),
p = n(a(340708)),
f = n(a(836494)),
m = n(a(276522));

function g(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e) {

    var a;
    return (0, r.default)(this, t), (a = g(this, t, [e]))._isLoadingNewImg = void 0, a._pictureMaskEnum = void 0, a.state = {

        pictureMaskEnum: u.default.Loading,
        pictureInfo: a.props.initialPictureInfo
    }, a._renderPictureMask = a._renderPictureMask.bind(a), a._onImgLoaded = a._onImgLoaded.bind(a), a.getCurrentPicInfo_ = a.getCurrentPicInfo_.bind(a), a.changePicture_ = a.changePicture_.bind(a), a.getPictureMaskEnum_ = a.getPictureMaskEnum_.bind(a), a.changePictureMask_ = a.changePictureMask_.bind(a), a._changingPicFinishCallback = a._changingPicFinishCallback.bind(a), a._isLoadingNewImg = !0, a._pictureMaskEnum = u.default.Loading, a
}
return (0, c.default)(t, e), (0, o.default)(t, [{

        key: "_changingPicFinishCallback",
        value: function() {

            this._pictureMaskEnum = u.default.None, this.setState({

                pictureMaskEnum: u.default.None
            })
    }
}, {

key: "_renderPictureMask",
value: function() {

    var e = this;
    if (this.state.pictureMaskEnum  ! ==   u.default.None) {

        return s.default.createElement("div", {

            className: "maskBkg"
        }, function() {

        var t = e.props.maskSizePercent.toFixed(0) + "%",
        a = {

            width: t,
            height: t
        };
    switch (e.state.pictureMaskEnum) {

        case u.default.Loading:
        return s.default.createElement("img", {

            className: "loadingMaskSymbol",
            src: f.default,
            style: a
        });
    case u.default.Error:
    return s.default.createElement("img", {

        className: "errorMaskSymbol",
        src: m.default,
        style: a
    });
case u.default.Empty:
default:
return
}
}())
}
}
}, {

key: "_onImgLoaded",
value: function() {

    this._isLoadingNewImg  &&  (this._isLoadingNewImg = !1, this._pictureMaskEnum  ! ==   u.default.None  &&  this._changingPicFinishCallback())
}
}, {

key: "getCurrentPicInfo_",
value: function() {

    return this.state.pictureInfo
}
}, {

key: "changePicture_",
value: function(e, t) {

    this.state.pictureInfo.url   == =  e.url  &&  this.state.pictureInfo.id   == =  e.id ? (this._isLoadingNewImg = !1, t()) : (this._isLoadingNewImg = !0, this._changingPicFinishCallback = t, this.setState({

        pictureInfo: e
    }))
}
}, {

key: "getPictureMaskEnum_",
value: function() {

    return this._pictureMaskEnum
}
}, {

key: "changePictureMask_",
value: function(e) {

    e  ! ==   this._pictureMaskEnum  &&  (this._pictureMaskEnum = e, this.setState({

        pictureMaskEnum: e
    }))
}
}, {

key: "render",
value: function() {

    var e = this.state.pictureInfo.url;
    e  &&  ""  ! ==   e  ||  (e = p.default);
    var t = "pictureView";
    return this.props.className  &&  ""  ! ==   this.props.className  &&  "pictureView"  ! ==   this.props.className  &&  (t  +=  " " + this.props.className), s.default.createElement("div", {

        className: t
    }, s.default.createElement(d.default, {

    className: "img",
    src: e,
    onLoad: this._onImgLoaded
}), this._renderPictureMask())
}
}])
}(s.default.Component)).defaultProps = {

className: "",
initialPictureInfo: {

    id: "",
    url: ""
},
maskSizePercent: 50
}
}
