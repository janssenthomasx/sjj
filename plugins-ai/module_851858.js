/**
 * Module: module_851858
 * Original ID: 851858
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));
n(539283);
var c = a(n(526209)),
u = a(n(307994)),
p = a(n(673134)),
d = n(678797);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
}(t.default = function(e) {

function t(e) {

    var n;
    return (0, o.default)(this, t), (n = g(this, t, [e])).state = {

        pictureUrl: ""
    }, n.uploadPicture = n.uploadPicture.bind(n), n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "uploadPicture",
        value: function() {

            var e = this;
            u.default.uploadPictureToS3(this.props.seekId, {
            }).then((function(t) {

            if (t instanceof Object  &&  t.isInValid) {

                if ("upload_picture_fail_size_large"   == =  t.errMsg) return void e.setState({

                    upload_picture_fail_size_large: !0
                });
            if ("upload_picture_fail_type_error"   == =  t.errMsg) return void e.setState({

                upload_picture_fail_type_error: !0
            })
    }
var n = t;
e.setState({

    pictureUrl: n.split("?")[0],
    upload_picture_fail_size_large: !1,
    upload_picture_fail_type_error: !1
})
}))
}
}, {

key: "render",
value: function() {

    var e = "",
    t = p.default;
    return this.state.pictureUrl  &&  (e = "hasPicture", t = this.state.pictureUrl), React.createElement("div", {

        className: "upload_picture"
    }, React.createElement("label", null, ResourceManager.getString("report_panel_reportpanel_report_upload_picture")), React.createElement("div", {

    className: "picture"
}, this.state.pictureUrl ? React.createElement("img", {

className: e,
src: t,
onClick: this.uploadPicture
}) : React.createElement("div", {

className: "empty-picture",
onClick: this.uploadPicture
}, React.createElement(d.IconfontView, {

showType: "hs_xian_tianjia",
customStyle: {

    color: "#1C1C1C",
    fontSize: "16px"
}
})), (this.state.upload_picture_fail_size_large  ||  this.state.upload_picture_fail_type_error)  &&  React.createElement("span", {

className: "error_info"
}, React.createElement(d.IconfontView, {

showType: "hs_zhanshi_jingshi",
customClass: "error-info-icon"
}), React.createElement("label", null, ResourceManager.getString("model_apply_content_picture_tips")))))
}
}])
}(React.Component)).propTypes = {

reason: c.default.string,
onChangeChecked: c.default.func,
checked: c.default.bool,
index: c.default.number,
isLastFlag: c.default.bool,
onChangeTextReason: c.default.number
}
}
